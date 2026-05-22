package main

import (
	"context"
	"database/sql"
	"encoding/json"
	"log"
	"time"

	"github.com/google/uuid"
	_ "github.com/lib/pq"
	"github.com/redis/go-redis/v9"
	"github.com/streadway/amqp"
)

var (
	db    *sql.DB
	rdb   *redis.Client
	rmq   *amqp.Connection
	ch    *amqp.Channel
	ctx   = context.Background()
)

type BetEvent struct {
	BetID           uuid.UUID `json:"bet_id"`
	UserID          uuid.UUID `json:"user_id"`
	RoundID         uuid.UUID `json:"round_id"`
	SelectionType   string    `json:"selection_type"`
	SelectionValue  string    `json:"selection_value"`
	Amount          float64   `json:"amount"`
}

func main() {
	log.Println("Starting Apex Go Game Engine...")

	// 1. Init Database
	initDB()
	defer db.Close()

	// 2. Init Redis
	initRedis()

	// 3. Init RabbitMQ
	initRabbitMQ()
	defer rmq.Close()
	defer ch.Close()

	// 4. Start Game Loops
	go startGameLoop("WINGO_1M", 1*time.Minute)
	go startGameLoop("WINGO_3M", 3*time.Minute)
	go startGameLoop("WINGO_5M", 5*time.Minute)

	// 5. Start Bet Consumer
	go consumeBets()

	// Block forever
	select {}
}

func initDB() {
	connStr := "postgres://apex:apex_password@localhost:5432/apex_db?sslmode=disable"
	var err error
	db, err = sql.Open("postgres", connStr)
	if err != nil {
		log.Fatalf("Failed to connect to PostgreSQL: %v", err)
	}
	db.SetMaxOpenConns(50)
	log.Println("Connected to PostgreSQL")
}

func initRedis() {
	rdb = redis.NewClient(&redis.Options{
		Addr:     "localhost:6379",
		Password: "", // no password set
		DB:       0,  // use default DB
	})
	_, err := rdb.Ping(ctx).Result()
	if err != nil {
		log.Fatalf("Failed to connect to Redis: %v", err)
	}
	log.Println("Connected to Redis")
}

func initRabbitMQ() {
	var err error
	rmq, err = amqp.Dial("amqp://apex:apex_password@localhost:5672/")
	if err != nil {
		log.Fatalf("Failed to connect to RabbitMQ: %v", err)
	}

	ch, err = rmq.Channel()
	if err != nil {
		log.Fatalf("Failed to open a channel: %v", err)
	}

	err = ch.ExchangeDeclare(
		"apex.bets", // name
		"topic",     // type
		true,        // durable
		false,       // auto-deleted
		false,       // internal
		false,       // no-wait
		nil,         // arguments
	)
	if err != nil {
		log.Fatalf("Failed to declare exchange: %v", err)
	}
	log.Println("Connected to RabbitMQ")
}

func startGameLoop(gameType string, duration time.Duration) {
	ticker := time.NewTicker(duration)
	defer ticker.Stop()

	log.Printf("Started game loop: %s\n", gameType)

	for range ticker.C {
		log.Printf("[%s] Round finished, computing results...", gameType)
		// TODO: Implement Anti-loss liability computation here
		// 1. Read all bets for the round
		// 2. Determine winning color/number that minimizes payout
		// 3. Update game_rounds table
		// 4. Settle bets in ledger_transactions
		// 5. Publish to apex.commissions for MLM
		// 6. Publish to Redis Pub/Sub for WebSockets
	}
}

func consumeBets() {
	q, err := ch.QueueDeclare(
		"q.bets.ingest", // name
		true,            // durable
		false,           // delete when unused
		false,           // exclusive
		false,           // no-wait
		nil,             // arguments
	)
	if err != nil {
		log.Fatalf("Failed to declare queue: %v", err)
	}

	err = ch.QueueBind(
		q.Name,      // queue name
		"bet.#",     // routing key
		"apex.bets", // exchange
		false,
		nil,
	)
	if err != nil {
		log.Fatalf("Failed to bind queue: %v", err)
	}

	msgs, err := ch.Consume(
		q.Name, // queue
		"",     // consumer
		false,  // auto-ack
		false,  // exclusive
		false,  // no-local
		false,  // no-wait
		nil,    // args
	)
	if err != nil {
		log.Fatalf("Failed to register a consumer: %v", err)
	}

	log.Println("Waiting for bet messages...")
	for d := range msgs {
		var bet BetEvent
		if err := json.Unmarshal(d.Body, &bet); err != nil {
			log.Printf("Error unmarshaling bet: %v\n", err)
			d.Nack(false, false)
			continue
		}

		log.Printf("Received bet: %v\n", bet)
		// TODO: Write to PostgreSQL ledger, update Redis cache
		d.Ack(false)
	}
}
