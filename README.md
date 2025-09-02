
# 以太坊钱包 Web 应用

本项目是一个基于 Go（Gin）后端和 React 前端的以太坊钱包 Web 应用，支持以太坊地址余额查询和转账功能，并可扩展调用 Solidity 智能合约。

## 目录结构

```
wallet/
├── contracts/           # Solidity智能合约源码及编译输出
│   ├── src/             # 合约源码
│   └── build/           # 编译后的ABI和字节码
├── backend/             # 后端服务（Go，Gin，区块链交互）
│   ├── src/
│   └── ...
├── frontend/            # 前端应用（React）
│   ├── src/
│   └── ...
├── scripts/             # 部署、测试、运维脚本
├── .env                 # 环境变量（如RPC地址、私钥等，注意安全）
├── README.md            # 项目说明
└── package.json         # 根目录依赖管理（如monorepo时可用）
```

## 后端启动

1. 进入后端目录：
	 ```bash
	 cd backend/src
	 go run .
	 ```
2. 默认监听 8080 端口。

## 前端启动

1. 进入前端目录：
	 ```bash
	 cd frontend
	 npm install
	 npm start
	 ```
2. 默认监听 3000 端口。

## 主要接口说明

### 查询余额
- **POST** `/balance`
- 请求体：
	```json
	{ "address": "0x..." }
	```
- 返回：
	```json
	{ "balance": "1.2345" }
	```

### 转账
- **POST** `/transfer`
- 请求体：
	```json
	{
		"from": "0x...",         // 发送方地址
		"to": "0x...",           // 接收方地址
		"value": "0.01",         // 金额（ETH）
		"gasLimit": 21000,        // Gas上限
		"gasPrice": "10",        // Gas价格（Gwei）
		"privateKey": "..."      // 发送方私钥（十六进制，不含0x）
	}
	```
- 返回：
	```json
	{ "txHash": "0x..." }
	```

## 前端使用说明

1. 访问 http://localhost:3000
2. 首页有“查询余额”和“转账”两个入口，点击进入对应功能页。
3. 查询余额：输入以太坊地址，点击“查询余额”按钮。
4. 转账：填写所有信息，点击“发起转账”按钮。
