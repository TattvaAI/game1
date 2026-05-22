-- 001_initial_schema.sql

-- Enable UUID extension
CREATE EXTENSION IF NOT EXISTS "uuid-ossp";

-- 1. Identity
CREATE TABLE users (
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    phone_number VARCHAR(20) UNIQUE NOT NULL,
    password_hash VARCHAR(255) NOT NULL,
    referral_code VARCHAR(50) UNIQUE NOT NULL,
    referred_by UUID REFERENCES users(id),
    created_at TIMESTAMP WITH TIME ZONE DEFAULT CURRENT_TIMESTAMP,
    status VARCHAR(20) DEFAULT 'ACTIVE'
);

-- 2. Wallets (No balance column! Balances are computed)
CREATE TABLE wallets (
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    user_id UUID REFERENCES users(id) ON DELETE CASCADE,
    currency VARCHAR(10) DEFAULT 'INR',
    created_at TIMESTAMP WITH TIME ZONE DEFAULT CURRENT_TIMESTAMP,
    UNIQUE(user_id, currency)
);

-- 3. The Append-Only Ledger
CREATE TYPE transaction_type AS ENUM (
    'DEPOSIT', 
    'WITHDRAWAL', 
    'BET_DEBIT', 
    'WIN_CREDIT', 
    'COMMISSION', 
    'ADMIN_ADJUSTMENT'
);

CREATE TABLE ledger_transactions (
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    wallet_id UUID REFERENCES wallets(id) NOT NULL,
    type transaction_type NOT NULL,
    amount DECIMAL(16, 4) NOT NULL, -- Positive for credits, negative for debits
    reference_id UUID, -- Links to bet_id, deposit_id, etc.
    idempotency_key VARCHAR(255) UNIQUE NOT NULL,
    description TEXT,
    created_at TIMESTAMP WITH TIME ZONE DEFAULT CURRENT_TIMESTAMP
);

-- Index for fast balance computation: SUM(amount) WHERE wallet_id = ?
CREATE INDEX idx_ledger_wallet ON ledger_transactions(wallet_id);

-- 4. Game Rounds
CREATE TABLE game_rounds (
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    game_type VARCHAR(20) NOT NULL, -- e.g., 'WINGO_1M', 'WINGO_3M'
    period_number VARCHAR(50) UNIQUE NOT NULL,
    start_time TIMESTAMP WITH TIME ZONE NOT NULL,
    end_time TIMESTAMP WITH TIME ZONE NOT NULL,
    status VARCHAR(20) DEFAULT 'ACTIVE', -- ACTIVE, COMPUTING, COMPLETED
    winning_color VARCHAR(20),
    winning_number INT,
    created_at TIMESTAMP WITH TIME ZONE DEFAULT CURRENT_TIMESTAMP
);

-- 5. Bets
CREATE TABLE bets (
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    user_id UUID REFERENCES users(id) NOT NULL,
    round_id UUID REFERENCES game_rounds(id) NOT NULL,
    selection_type VARCHAR(20) NOT NULL, -- COLOR, NUMBER, SIZE
    selection_value VARCHAR(20) NOT NULL, -- RED, GREEN, 5, BIG, SMALL
    amount DECIMAL(16, 4) NOT NULL,
    status VARCHAR(20) DEFAULT 'PENDING', -- PENDING, WON, LOST, REFUNDED
    payout_amount DECIMAL(16, 4),
    created_at TIMESTAMP WITH TIME ZONE DEFAULT CURRENT_TIMESTAMP
);

CREATE INDEX idx_bets_round ON bets(round_id);

-- 6. MLM Commissions
CREATE TABLE mlm_commission_events (
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    source_bet_id UUID REFERENCES bets(id) NOT NULL,
    recipient_user_id UUID REFERENCES users(id) NOT NULL,
    level INT NOT NULL, -- 1, 2, 3, 4
    amount DECIMAL(16, 4) NOT NULL,
    status VARCHAR(20) DEFAULT 'PENDING', -- PENDING, PROCESSED
    created_at TIMESTAMP WITH TIME ZONE DEFAULT CURRENT_TIMESTAMP
);
