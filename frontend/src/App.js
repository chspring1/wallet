


import React, { useState } from "react";

const mainColor = "#4f8cff";
const bgColor = "#f7faff";
const cardShadow = "0 4px 24px 0 rgba(79,140,255,0.08)";
const inputStyle = {
  width: "100%",
  padding: 12,
  marginBottom: 16,
  border: "1px solid #dbeafe",
  borderRadius: 8,
  fontSize: 16,
  background: "#fff"
};
const buttonStyle = {
  width: "100%",
  padding: 12,
  background: mainColor,
  color: "#fff",
  border: "none",
  borderRadius: 8,
  fontSize: 18,
  fontWeight: 600,
  cursor: "pointer",
  transition: "background 0.2s"
};
const buttonHoverStyle = {
  ...buttonStyle,
  background: "#2563eb"
};
const cardStyle = {
  maxWidth: 420,
  margin: "40px auto",
  padding: 32,
  background: "#fff",
  borderRadius: 16,
  boxShadow: cardShadow
};
const homeStyle = {
  ...cardStyle,
  textAlign: "center",
  background: bgColor
};


function BalancePage({ onBack }) {
  const [address, setAddress] = useState("");
  const [balance, setBalance] = useState("");
  const [balanceError, setBalanceError] = useState("");
  const [btnHover, setBtnHover] = useState(false);

  const handleQuery = async () => {
    setBalanceError("");
    setBalance("");
    if (!address) {
      setBalanceError("请输入地址");
      return;
    }
    try {
      const res = await fetch("http://localhost:8080/balance", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ address }),
      });
      const data = await res.json();
      if (data.balance !== undefined) {
        setBalance(data.balance);
      } else {
        setBalanceError(data.error || "查询失败");
      }
    } catch (e) {
      setBalanceError("网络错误");
    }
  };

  return (
    <div style={cardStyle}>
      <h2 style={{ color: mainColor, marginBottom: 24 }}>查询以太坊余额</h2>
      <input
        style={inputStyle}
        type="text"
        placeholder="请输入以太坊地址"
        value={address}
        onChange={e => setAddress(e.target.value)}
      />
      <button
        style={btnHover ? buttonHoverStyle : buttonStyle}
        onMouseEnter={() => setBtnHover(true)}
        onMouseLeave={() => setBtnHover(false)}
        onClick={handleQuery}
      >查询余额</button>
      {balance && <div style={{ marginTop: 20, fontSize: 18, color: "#222" }}>余额：<b>{balance}</b> ETH</div>}
      {balanceError && <div style={{ marginTop: 16, color: "#e11d48" }}>{balanceError}</div>}
      <button style={{ ...buttonStyle, marginTop: 32, background: "#e0e7ef", color: mainColor }} onClick={onBack}>返回主页</button>
    </div>
  );
}


function TransferPage({ onBack }) {
  const [from, setFrom] = useState("");
  const [to, setTo] = useState("");
  const [value, setValue] = useState("");
  const [gasLimit, setGasLimit] = useState(21000);
  const [gasPrice, setGasPrice] = useState("");
  const [privateKey, setPrivateKey] = useState("");
  const [txHash, setTxHash] = useState("");
  const [transferError, setTransferError] = useState("");
  const [btnHover, setBtnHover] = useState(false);

  const handleTransfer = async () => {
    setTransferError("");
    setTxHash("");
    if (!from || !to || !value || !gasPrice || !privateKey) {
      setTransferError("请填写所有必填项");
      return;
    }
    try {
      const res = await fetch("http://localhost:8080/transfer", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          from,
          to,
          value,
          gasLimit: Number(gasLimit),
          gasPrice,
          privateKey
        }),
      });
      const data = await res.json();
      if (data.txHash) {
        setTxHash(data.txHash);
      } else {
        setTransferError(data.error || "转账失败");
      }
    } catch (e) {
      setTransferError("网络错误");
    }
  };

  return (
    <div style={cardStyle}>
      <h2 style={{ color: mainColor, marginBottom: 24 }}>以太坊转账</h2>
      <input
        style={inputStyle}
        type="text"
        placeholder="发送方地址"
        value={from}
        onChange={e => setFrom(e.target.value)}
      />
      <input
        style={inputStyle}
        type="text"
        placeholder="接收方地址"
        value={to}
        onChange={e => setTo(e.target.value)}
      />
      <input
        style={inputStyle}
        type="text"
        placeholder="转账金额（ETH）"
        value={value}
        onChange={e => setValue(e.target.value)}
      />
      <input
        style={inputStyle}
        type="number"
        placeholder="Gas Limit (默认21000)"
        value={gasLimit}
        onChange={e => setGasLimit(e.target.value)}
      />
      <input
        style={inputStyle}
        type="text"
        placeholder="Gas Price (Gwei)"
        value={gasPrice}
        onChange={e => setGasPrice(e.target.value)}
      />
      <input
        style={inputStyle}
        type="password"
        placeholder="私钥（十六进制，不含0x）"
        value={privateKey}
        onChange={e => setPrivateKey(e.target.value)}
      />
      <button
        style={btnHover ? buttonHoverStyle : buttonStyle}
        onMouseEnter={() => setBtnHover(true)}
        onMouseLeave={() => setBtnHover(false)}
        onClick={handleTransfer}
      >发起转账</button>
      {txHash && <div style={{ marginTop: 20, wordBreak: "break-all", color: mainColor }}>交易哈希：{txHash}</div>}
      {transferError && <div style={{ marginTop: 16, color: "#e11d48" }}>{transferError}</div>}
      <button style={{ ...buttonStyle, marginTop: 32, background: "#e0e7ef", color: mainColor }} onClick={onBack}>返回主页</button>
    </div>
  );
}

function App() {
  const [page, setPage] = useState("home");

  if (page === "balance") {
    return <BalancePage onBack={() => setPage("home")} />;
  }
  if (page === "transfer") {
    return <TransferPage onBack={() => setPage("home")} />;
  }

  // 主页
  return (
    <div style={homeStyle}>
      <h2 style={{ color: mainColor, marginBottom: 40 }}>以太坊钱包主页</h2>
      <button
        style={{ ...buttonStyle, marginBottom: 32, fontSize: 20 }}
        onClick={() => setPage("balance")}
        onMouseEnter={e => (e.target.style.background = "#2563eb")}
        onMouseLeave={e => (e.target.style.background = mainColor)}
      >查询余额</button>
      <button
        style={{ ...buttonStyle, fontSize: 20 }}
        onClick={() => setPage("transfer")}
        onMouseEnter={e => (e.target.style.background = "#2563eb")}
        onMouseLeave={e => (e.target.style.background = mainColor)}
      >转账</button>
    </div>
  );
}

export default App;