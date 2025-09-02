package main

import (
	"context"
	"math/big"

	"github.com/ethereum/go-ethereum/common"
	"github.com/ethereum/go-ethereum/core/types"
	"github.com/ethereum/go-ethereum/crypto"
	"github.com/ethereum/go-ethereum/ethclient"
)

func transfer(address string, gasLimit uint64, gasPrice *big.Int, toAddress string, value *big.Int, privateKey string) (*string, error) {
	//连接到以太坊节点
	client, err := ethclient.Dial("https://eth-sepolia.g.alchemy.com/v2/DYhtDx8T8KwbQAIk4eebK")
	if err != nil {
		return nil, err
	}
	defer client.Close()

	// 获取交易计数
	fromAddress := common.HexToAddress(address)
	// common.HexToAddress 是 go-ethereum（geth）库中的一个工具函数，用于将以太坊地址的字符串（如 "0x..."）转换为 geth 内部使用的 Address 类型（common.Address）。
	nonce, err := client.PendingNonceAt(context.Background(), fromAddress)
	if err != nil {
		return nil, err
	}

	// 获取 chainID
	chainID, err := client.NetworkID(context.Background())
	if err != nil {
		return nil, err
	}

	// 创建交易

	// 	types.NewTransaction 是 go-ethereum（geth）库中的一个函数，用于创建一笔新的以太坊交易（未签名的原始交易）。
	// 它的作用是：
	// 根据你提供的参数（nonce、接收方地址、转账金额、gas限制、gas价格、数据等），生成一个待签名的交易对象（*types.Transaction）。

	// 将私钥字符串转换为 *ecdsa.PrivateKey
	tx := types.NewTransaction(nonce, common.HexToAddress(toAddress), value, gasLimit, gasPrice, nil)
	privateKeyECDSA, err := crypto.HexToECDSA(privateKey)
	if err != nil {
		return nil, err
	}
	// 签名交易
	signedTx, err := types.SignTx(tx, types.NewEIP155Signer(chainID), privateKeyECDSA)
	if err != nil {
		return nil, err
	}

	// 发送交易
	err = client.SendTransaction(context.Background(), signedTx)
	if err != nil {
		return nil, err
	}

	result := signedTx.Hash().Hex()
	return &result, nil
}
