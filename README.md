# IndiaQuant MCP – AI Stock Market Assistant

## Overview

IndiaQuant MCP is a real-time Indian stock market intelligence backend built using Node.js and free financial APIs.

The system provides live market data, trading signals, sentiment analysis, portfolio management, and market analytics.
It is designed to act as a backend intelligence layer for an AI agent such as Claude.

The goal of this project is to enable an AI assistant to answer real-time market questions and perform portfolio analysis using only free and legal APIs.

---

## Key Features

### Market Data Engine

- Fetch live NSE stock prices using Yahoo Finance
- Retrieve historical OHLC data
- Supports Nifty stocks and individual equities

### AI Trade Signal Generator

- RSI based signal detection
- BUY / SELL / HOLD signal output
- Sentiment analysis from financial news

### Options Chain Analyzer

- Fetch options chain data using Yahoo Finance
- Structured output for calls and puts
- Graceful handling when options data is unavailable

### Portfolio Risk Manager

- Virtual trading system
- SQLite based portfolio storage
- Real-time PnL calculation

### Market Intelligence Tools

- Market scanner for oversold stocks
- Sector heatmap showing sector performance
- Black-Scholes Greeks calculator

---

## Tech Stack

- Node.js
- Express.js
- SQLite
- Yahoo Finance API (yahoo-finance2)
- NewsAPI

---

## API Endpoints

### Market Data

```
GET /market/price/:symbol
```

### Trading Signals

```
GET /signal/:symbol
```

### Sentiment Analysis

```
GET /sentiment/:symbol
```

### Portfolio

```
POST /portfolio/trade
GET /portfolio/pnl
```

### Options Chain

```
GET /options/:symbol
```

### Market Scanner

```
GET /scan
```

### Sector Heatmap

```
GET /heatmap
```

---

## Setup Instructions

Clone the repository

```
git clone <repo-url>
cd indiaquant-mcp
```

Install dependencies

```
npm install
```

Run server

```
node server.js
```

Server runs at

```
http://localhost:3000
```

---

## Design Decisions

- Used Yahoo Finance free API for market data
- SQLite chosen for lightweight portfolio storage
- Modular architecture for maintainability
- Graceful error handling for missing market data
- Fully free API stack with no scraping or paid services

---

## Future Improvements

- Full MCP protocol integration
- Options unusual activity detection
- MACD and Bollinger Bands signals
- Max pain options analysis
- Real-time caching layer

---

## Author

Nitin Kushwah
