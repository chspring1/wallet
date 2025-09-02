package main

import (
	"math/big"

	"github.com/gin-contrib/cors"
	"github.com/gin-gonic/gin"
)

type BalanceRequest struct {
	Address string `json:"address"`
}

func main() {
	r := gin.Default()
	r.Use(cors.Default())
	r.GET("/balance/:address", func(c *gin.Context) {
		address := c.Param("address")
		balance, err := GetBalance(address)
		if err != nil {
			c.JSON(500, gin.H{"error": err.Error()})
			return
		}
		c.JSON(200, gin.H{"balance": balance})
	})
	r.POST("/transfer", func(c *gin.Context) {
		type TransferRequest struct {
			From       string `json:"from"`
			To         string `json:"to"`
			Value      string `json:"value"` // 单位：ETH
			GasLimit   uint64 `json:"gasLimit"`
			GasPrice   string `json:"gasPrice"` // 单位：Gwei
			PrivateKey string `json:"privateKey"`
		}
		var req TransferRequest
		if err := c.ShouldBindJSON(&req); err != nil {
			c.JSON(400, gin.H{"error": "Invalid request"})
			return
		}
		// 转换金额和gasPrice为*big.Int
		valueEth, ok := new(big.Float).SetString(req.Value)
		if !ok {
			c.JSON(400, gin.H{"error": "Invalid value"})
			return
		}
		valueWei := new(big.Float).Mul(valueEth, big.NewFloat(1e18))
		value := new(big.Int)
		valueWei.Int(value)

		gasPriceGwei, ok := new(big.Float).SetString(req.GasPrice)
		if !ok {
			c.JSON(400, gin.H{"error": "Invalid gasPrice"})
			return
		}
		gasPriceWei := new(big.Float).Mul(gasPriceGwei, big.NewFloat(1e9))
		gasPrice := new(big.Int)
		gasPriceWei.Int(gasPrice)

		result, err := transfer(req.From, req.GasLimit, gasPrice, req.To, value, req.PrivateKey)
		if err != nil {
			c.JSON(500, gin.H{"error": err.Error()})
			return
		}
		c.JSON(200, gin.H{"txHash": result})
	})
	r.POST("/balance", func(c *gin.Context) {
		var req BalanceRequest
		if err := c.ShouldBindJSON(&req); err != nil {
			c.JSON(400, gin.H{"error": "Invalid request"})
			return
		}
		balance, err := GetBalance(req.Address)
		if err != nil {
			c.JSON(500, gin.H{"error": err.Error()})
			return
		}
		c.JSON(200, gin.H{"balance": balance})
	})
	r.Run()
}
