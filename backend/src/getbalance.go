package main

import (
	"context"
	"math/big"

	"github.com/ethereum/go-ethereum/common"
	"github.com/ethereum/go-ethereum/ethclient"
)

func GetBalance(address string) (*string, error) {
	client, err := ethclient.Dial("https://eth-sepolia.g.alchemy.com/v2/DYhtDx8T8KwbQAIk4eebK")
	if err != nil {
		return nil, err
	}
	defer client.Close()

	// Get the balance of the address
	balance, err := client.BalanceAt(context.Background(), common.HexToAddress(address), nil)
	if err != nil {
		return nil, err
	}

	ethValue := new(big.Float).Quo(new(big.Float).SetInt(balance), big.NewFloat(1e18))
	result := ethValue.Text('f', -1)
	return &result, nil
}
