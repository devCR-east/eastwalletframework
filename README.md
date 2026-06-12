# EAST WALLET Framework

A modern, non-custodial multi-chain wallet built with Next.js. Complete control over your funds, complete security.

## Features

- 🔒 **Non-Custodial**: You control your private keys
- 🌍 **Multi-Chain Support**: Access multiple blockchains
- ⚡ **Fast & Simple**: Seamless transactions
- 🎨 **Modern UI**: Beautiful gradient design
- 📱 **Responsive**: Works on all devices

## Supported Networks

- Ethereum
- Polygon (MATIC)
- Binance Smart Chain (BSC)
- Arbitrum
- Optimism

## Getting Started

### Prerequisites

- Node.js 18+
- npm or yarn

### Installation

```bash
npm install
```

### Development

```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) to view it in the browser.

### Build

```bash
npm run build
npm start
```

## Project Structure

```
.
├── app/                    # Next.js app directory
│   ├── layout.tsx         # Root layout
│   ├── page.tsx           # Home page
│   └── globals.css        # Global styles
├── components/            # React components
│   └── pages/            # Page components
│       ├── Welcome.tsx    # Welcome page
│       └── Welcome.module.css
├── public/               # Static assets
└── package.json
```

## Technologies

- [Next.js 14](https://nextjs.org/)
- [React 18](https://react.dev/)
- [TypeScript](https://www.typescriptlang.org/)
- [Ethers.js](https://docs.ethers.org/)
- [CSS Modules](https://nextjs.org/docs/basic-features/built-in-css-support)

## Design System

### Colors

- Primary Cyan: `#4FA3FF`
- Accent Violet: `#7B2FFF`
- Success Mint: `#00FFB2`
- Danger Red: `#FF3B5C`
- Background Void: `#050A14`

### Typography

- Headers: Orbitron (monospace)
- Body: Inter (sans-serif)
- Code: JetBrains Mono (monospace)

## License

MIT

## Status

Beta Test - Currently in active development
