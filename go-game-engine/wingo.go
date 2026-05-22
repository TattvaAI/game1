package main

import (
	"database/sql"
	"log"

	"github.com/google/uuid"
)

// CalculateLiability determines the winning number that minimizes the total payout for the house.
// It directly translates the 'addWinGo' logic from the legacy system.
func CalculateLiability(db *sql.DB, roundID uuid.UUID) (int, error) {
	log.Printf("Calculating liability for round: %v", roundID)
	// Calculate the total payout if each number (0-9) were to win
	payouts := make([]float64, 10)

	rows, err := db.Query(`SELECT amount, selection_type, selection_value FROM bets WHERE round_id = $1 AND status = 'PENDING'`, roundID)
	if err != nil {
		return 0, err
	}
	defer rows.Close()

	for rows.Next() {
		var amount float64
		var selType, selValue string
		if err := rows.Scan(&amount, &selType, &selValue); err != nil {
			return 0, err
		}

		// Calculate what this bet would pay out for every possible winning number (0-9)
		for i := 0; i <= 9; i++ {
			payout := calculatePayout(amount, selType, selValue, i)
			payouts[i] += payout
		}
	}

	// Find the number that results in the minimum total payout for the house
	minPayout := payouts[0]
	winningNumber := 0
	for i := 1; i <= 9; i++ {
		if payouts[i] < minPayout {
			minPayout = payouts[i]
			winningNumber = i
		}
	}

	log.Printf("Anti-Loss Algorithm selected %d (Projected Payout: %f)", winningNumber, minPayout)
	return winningNumber, nil
}

// SettleBets processes the payouts for all bets in a round based on the winning number.
// It uses a single atomic database transaction.
func SettleBets(db *sql.DB, roundID uuid.UUID, winningNumber int) error {
	log.Printf("Settling bets for round %v with winning number %d", roundID, winningNumber)

	tx, err := db.Begin()
	if err != nil {
		return err
	}
	defer tx.Rollback()

	// 1. Fetch all pending bets for this round
	rows, err := tx.Query(`SELECT id, user_id, amount, selection_type, selection_value FROM bets WHERE round_id = $1 AND status = 'PENDING'`, roundID)
	if err != nil {
		return err
	}
	defer rows.Close()

	for rows.Next() {
		var betID, userID uuid.UUID
		var amount float64
		var selType, selValue string
		if err := rows.Scan(&betID, &userID, &amount, &selType, &selValue); err != nil {
			return err
		}

		payout := calculatePayout(amount, selType, selValue, winningNumber)

		if payout > 0 {
			// Won
			_, err = tx.Exec(`UPDATE bets SET status = 'WON', payout_amount = $1 WHERE id = $2`, payout, betID)
			if err != nil {
				return err
			}

			// Credit wallet via append-only ledger
			_, err = tx.Exec(`
				INSERT INTO ledger_transactions (wallet_id, type, amount, reference_id, idempotency_key, description)
				SELECT id, 'WIN_CREDIT', $1, $2, $3, 'Win payout'
				FROM wallets WHERE user_id = $4
			`, payout, betID, betID.String()+"_win", userID)
			if err != nil {
				return err
			}
		} else {
			// Lost
			_, err = tx.Exec(`UPDATE bets SET status = 'LOST', payout_amount = 0 WHERE id = $1`, betID)
			if err != nil {
				return err
			}
		}

		// Queue MLM commission event (simplified)
		_, err = tx.Exec(`
			INSERT INTO mlm_commission_events (source_bet_id, recipient_user_id, level, amount)
			VALUES ($1, $2, 1, $3)
		`, betID, userID, amount*0.01) // mock 1% for level 1
		if err != nil {
			return err
		}
	}

	// Update game round status
	_, err = tx.Exec(`UPDATE game_rounds SET status = 'COMPLETED', winning_number = $1 WHERE id = $2`, winningNumber, roundID)
	if err != nil {
		return err
	}

	return tx.Commit()
}

func calculatePayout(amount float64, selType string, selValue string, winningNumber int) float64 {
	// Apply 2% fee
	netAmount := amount * 0.98

	switch selType {
	case "NUMBER":
		// winningNumber matches exactly
		if selValue == fmtNumber(winningNumber) {
			if winningNumber == 0 || winningNumber == 5 {
				return netAmount * 4.5
			}
			return netAmount * 9.0
		}
	case "SIZE":
		isBig := winningNumber >= 5
		if (selValue == "l" && isBig) || (selValue == "n" && !isBig) {
			return netAmount * 2.0
		}
	case "COLOR":
		isRed := winningNumber == 2 || winningNumber == 4 || winningNumber == 6 || winningNumber == 8
		isGreen := winningNumber == 1 || winningNumber == 3 || winningNumber == 7 || winningNumber == 9
		isVioletRed := winningNumber == 0
		isVioletGreen := winningNumber == 5

		if selValue == "d" { // Red
			if isRed {
				return netAmount * 2.0
			} else if isVioletRed {
				return netAmount * 1.5
			}
		} else if selValue == "x" { // Green
			if isGreen {
				return netAmount * 2.0
			} else if isVioletGreen {
				return netAmount * 1.5
			}
		} else if selValue == "t" { // Violet
			if isVioletRed || isVioletGreen {
				return netAmount * 4.5
			}
		}
	}
	return 0
}

func fmtNumber(n int) string {
	return string(rune('0' + n))
}
