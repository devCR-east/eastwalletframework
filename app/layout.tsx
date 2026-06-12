import type { Metadata } from 'next'
import './globals.css'

export const metadata: Metadata = {
  title: 'EAST WALLET — Secure. Simple. Borderless.',
  description: 'Non-custodial wallet - Fund secure in your hands',
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="en">
      <head>
        <meta charSet="UTF-8" />
        <meta name="viewport" content="width=device-width, initial-scale=1.0" />
        <meta name="referrer" content="no-referrer" />
        <meta httpEquiv="X-UA-Compatible" content="ie=edge" />
        <meta httpEquiv="X-Content-Type-Options" content="nosniff" />
        <meta name="description" content="EAST WALLET — Non-custodial wallet. Fund secure in your hands." />
        <meta name="theme-color" content="#050A14" />
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link
          href="https://fonts.googleapis.com/css2?family=Orbitron:wght@400;600;700;900&family=Inter:wght@300;400;500;600&family=JetBrains+Mono:wght@400;500&display=swap"
          rel="stylesheet"
        />
        <script src="https://cdn.jsdelivr.net/npm/ethers@5.7.2/dist/ethers.umd.min.js" async></script>
        <script src="https://cdn.jsdelivr.net/npm/qrcode@1.5.3/build/qrcode.min.js" async></script>
      </head>
      <body>
        <div id="root">{children}</div>
      </body>
    </html>
  )
}
