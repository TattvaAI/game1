const { serve } = require('@hono/node-server');
const { Hono } = require('hono');
const { cors } = require('hono/cors');
const { jwt, sign } = require('hono/jwt');
const { Pool } = require('pg');
const amqp = require('amqplib');
const bcrypt = require('bcryptjs');

const app = new Hono();
app.use('/*', cors());

const JWT_SECRET = process.env.JWT_SECRET || 'super-secret-key';

// Database Pool
const pool = new Pool({
  user: 'apex',
  password: 'apex_password',
  host: 'localhost',
  port: 5432,
  database: 'apex_db',
});

// RabbitMQ Channel
let rabbitChannel;
async function connectRabbitMQ() {
  const connection = await amqp.connect('amqp://apex:apex_password@localhost:5672');
  rabbitChannel = await connection.createChannel();
  await rabbitChannel.assertExchange('apex.bets', 'topic', { durable: true });
  console.log('Connected to RabbitMQ');
}
connectRabbitMQ().catch(console.error);


// 1. Authentication Endpoints
app.post('/api/auth/login', async (c) => {
  const body = await c.req.json();
  const { phone, password } = body;

  try {
    const { rows } = await pool.query('SELECT id, password_hash FROM users WHERE phone_number = $1', [phone]);
    if (rows.length === 0) {
      return c.json({ error: 'User not found' }, 401);
    }

    const user = rows[0];
    const isValid = await bcrypt.compare(password, user.password_hash);
    if (!isValid) {
      return c.json({ error: 'Invalid password' }, 401);
    }

    const payload = {
      sub: user.id,
      role: 'user',
      exp: Math.floor(Date.now() / 1000) + 60 * 60 * 24, // 24 hours
    };
    const token = await sign(payload, JWT_SECRET);

    return c.json({ token, message: 'Login successful' });
  } catch (err) {
    return c.json({ error: err.message }, 500);
  }
});

// Protect all routes below this line
app.use('/api/v1/*', jwt({ secret: JWT_SECRET, alg: 'HS256' }));

// 2. User Endpoints
app.get('/api/v1/user/profile', async (c) => {
  const payload = c.get('jwtPayload');
  const userId = payload.sub;

  try {
    const { rows } = await pool.query(`
      SELECT u.id, u.phone_number, u.status,
        (SELECT COALESCE(SUM(amount), 0) FROM ledger_transactions WHERE wallet_id = w.id) as balance
      FROM users u
      JOIN wallets w ON u.id = w.user_id
      WHERE u.id = $1
    `, [userId]);

    if (rows.length === 0) return c.json({ error: 'User not found' }, 404);
    
    return c.json({ profile: rows[0] });
  } catch (err) {
    return c.json({ error: err.message }, 500);
  }
});

// 3. Bet Ingestion Endpoint
app.post('/api/v1/bet/place', async (c) => {
  const payload = c.get('jwtPayload');
  const userId = payload.sub;
  const body = await c.req.json();
  const { round_id, selection_type, selection_value, amount } = body;

  // Real logic would:
  // 1. Check if round is ACTIVE
  // 2. Check user balance in Redis
  // 3. Create a pending 'bet' in PostgreSQL 
  // 4. Publish message to RabbitMQ

  try {
    // Write pending bet to DB
    const { rows } = await pool.query(`
      INSERT INTO bets (user_id, round_id, selection_type, selection_value, amount)
      VALUES ($1, $2, $3, $4, $5) RETURNING id
    `, [userId, round_id, selection_type, selection_value, amount]);

    const betId = rows[0].id;

    // Publish to RabbitMQ
    const message = {
      bet_id: betId,
      user_id: userId,
      round_id: round_id,
      selection_type: selection_type,
      selection_value: selection_value,
      amount: amount
    };

    rabbitChannel.publish(
      'apex.bets',
      'bet.place',
      Buffer.from(JSON.stringify(message))
    );

    return c.json({ message: 'Bet queued successfully', bet_id: betId });
  } catch (err) {
    return c.json({ error: err.message }, 500);
  }
});

// Start Server
const port = 3001;
console.log(`Hono API is running on port ${port}`);
serve({
  fetch: app.fetch,
  port
});
