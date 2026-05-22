const { WebSocketServer } = require('ws');
const Redis = require('ioredis');
const jwt = require('jsonwebtoken');

const JWT_SECRET = process.env.JWT_SECRET || 'super-secret-key';

// 1. Initialize WebSocket Server
const wss = new WebSocketServer({ port: 3002 });
console.log('WebSocket Gateway running on port 3002');

// 2. Initialize Redis Subscriber
const redisSubscriber = new Redis({
  host: 'localhost',
  port: 6379,
});

redisSubscriber.on('connect', () => {
  console.log('Connected to Redis Pub/Sub');
});

// Subscribe to game channels
redisSubscriber.subscribe('game_ticks', 'game_results', (err, count) => {
  if (err) {
    console.error('Failed to subscribe: %s', err.message);
  } else {
    console.log(`Subscribed to ${count} Redis channels`);
  }
});

// Broadcast messages from Redis to all connected WS clients
redisSubscriber.on('message', (channel, message) => {
  wss.clients.forEach((client) => {
    if (client.readyState === 1) { // OPEN
      client.send(JSON.stringify({ channel, data: JSON.parse(message) }));
    }
  });
});

// 3. Handle Client Connections
wss.on('connection', (ws, req) => {
  console.log('New client connected');

  ws.on('message', (message) => {
    try {
      const msg = JSON.parse(message);
      
      // Handle Authentication
      if (msg.type === 'auth') {
        const token = msg.token;
        jwt.verify(token, JWT_SECRET, (err, decoded) => {
          if (err) {
            ws.send(JSON.stringify({ type: 'auth_error', message: 'Invalid token' }));
            ws.close();
          } else {
            ws.userId = decoded.sub;
            ws.send(JSON.stringify({ type: 'auth_success', message: 'Authenticated' }));
          }
        });
      }

      // Handle Ping/Pong
      if (msg.type === 'ping') {
        ws.send(JSON.stringify({ type: 'pong' }));
      }
    } catch (e) {
      console.error('Error parsing message:', e);
    }
  });

  ws.on('close', () => {
    console.log('Client disconnected');
  });
});
