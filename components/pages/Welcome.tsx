'use client';

import { useState } from 'react';
import styles from './Welcome.module.css';

const chains = [
  { name: 'Ethereum', symbol: 'ETH' },
  { name: 'Polygon', symbol: 'MATIC' },
  { name: 'BSC', symbol: 'BNB' },
  { name: 'Arbitrum', symbol: 'ARB' },
  { name: 'Optimism', symbol: 'OP' },
];

export default function Welcome() {
  const [showToast, setShowToast] = useState(false);
  const [toastMessage, setToastMessage] = useState('');
  const [toastType, setToastType] = useState<'success' | 'error' | 'info'>('info');

  const handleCreateWallet = () => {
    setToastMessage('Creating new wallet...');
    setToastType('info');
    setShowToast(true);
    setTimeout(() => setShowToast(false), 3000);
  };

  const handleImportWallet = () => {
    setToastMessage('Opening import wallet...');
    setToastType('info');
    setShowToast(true);
    setTimeout(() => setShowToast(false), 3000);
  };

  return (
    <div className={styles.container}>
      <div className={styles.background} />
      
      <div className={styles.content}>
        {/* Hero Section */}
        <div className={styles.hero}>
          <h1 className={styles.mainTitle}>SECURE IN YOUR HANDS</h1>
          <p className={styles.subtitle}>Non-Custodial Wallet</p>
          <p className={styles.tagline}>Full control over your funds. Complete security.</p>
        </div>

        {/* Supported Chains */}
        <div className={styles.chainsSection}>
          <p className={styles.chainsLabel}>SUPPORTED NETWORKS</p>
          <div className={styles.chainsList}>
            {chains.map((chain) => (
              <div key={chain.symbol} className={styles.chainPill}>
                <span className={styles.chainDot}></span>
                <span>{chain.name}</span>
              </div>
            ))}
          </div>
        </div>

        {/* Action Buttons */}
        <div className={styles.actions}>
          <button
            className={`${styles.btn} ${styles.btnPrimary}`}
            onClick={handleCreateWallet}
          >
            CREATE NEW WALLET
          </button>
          <button
            className={`${styles.btn} ${styles.btnSecondary}`}
            onClick={handleImportWallet}
          >
            IMPORT WALLET
          </button>
        </div>

        {/* Features */}
        <div className={styles.features}>
          <div className={styles.featureItem}>
            <div className={styles.featureIcon}>🔒</div>
            <div className={styles.featureText}>
              <p className={styles.featureTitle}>Non-Custodial</p>
              <p className={styles.featureDesc}>You control your private keys</p>
            </div>
          </div>
          <div className={styles.featureItem}>
            <div className={styles.featureIcon}>🌍</div>
            <div className={styles.featureText}>
              <p className={styles.featureTitle}>Multi-Chain</p>
              <p className={styles.featureDesc}>Access multiple blockchains</p>
            </div>
          </div>
          <div className={styles.featureItem}>
            <div className={styles.featureIcon}>⚡</div>
            <div className={styles.featureText}>
              <p className={styles.featureTitle}>Fast & Simple</p>
              <p className={styles.featureDesc}>Seamless transactions</p>
            </div>
          </div>
        </div>
      </div>

      {/* Toast Container */}
      {showToast && (
        <div className={styles.toastContainer}>
          <div className={`${styles.toast} ${styles[`toast-${toastType}`]}`}>
            {toastMessage}
          </div>
        </div>
      )}
    </div>
  );
}
