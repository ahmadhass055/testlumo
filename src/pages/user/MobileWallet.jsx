import React, { useState } from 'react';
import { Search, ArrowUpRight, ArrowDownLeft, RefreshCw, Plus, ChevronDown } from 'lucide-react';
import styles from './MobileWallet.module.css';

const MobileWallet = () => {
    const [activeTab, setActiveTab] = useState('crypto');

    const assets = [
        { name: 'Bitcoin', symbol: 'BTC', price: '$21,553', change: '-02%', color: '#F7931A', icon: 'B' },
        { name: 'Ethereum', symbol: 'ETH', price: '$1,55309218', change: '+10%', color: '#627EEA', icon: 'E' },
        { name: 'Solana', symbol: 'SOL', price: '$1,09218', change: '-09%', color: '#14F195', icon: 'S' },
        { name: 'BNB', symbol: 'BNB', price: '$21,553', change: '-02%', color: '#F3BA2F', icon: 'B' },
        { name: 'Solana', symbol: 'SOL', price: '$1,09218', change: '-09%', color: '#14F195', icon: 'S' },
    ];

    return (
        <div className={styles.pageWrapper}>
            <div className={styles.phoneFrame}>
                <div className={styles.header}>
                    <div className={styles.headerTop}>
                        <div className={styles.logoCircle}>
                            <div className={styles.logoInner}></div>
                        </div>
                        <button className={styles.searchBtn}>
                            <Search size={20} />
                        </button>
                    </div>

                    <div className={styles.balanceSection}>
                        <div className={styles.balanceType}>
                            <span>All Accounts</span>
                            <span className={styles.dot}>•</span>
                            <span>Total Balance</span>
                        </div>
                        <div className={styles.balanceMain}>
                            <h1>$17,200</h1>
                            <span className={styles.changeMini}>+$233</span>
                        </div>
                        <div className={styles.currencySelector}>
                            <span>UST</span>
                            <ChevronDown size={14} />
                        </div>
                    </div>

                    <div className={styles.actionsRow}>
                        <button className={styles.actionCircle}>
                            <ArrowUpRight size={24} />
                        </button>
                        <button className={styles.actionCircle}>
                            <ArrowDownLeft size={24} />
                        </button>
                        <button className={styles.actionCircle}>
                            <RefreshCw size={24} />
                        </button>
                        <button className={`${styles.actionCircle} ${styles.plusBtn}`}>
                            <Plus size={32} />
                        </button>
                    </div>

                    <div className={styles.waveLayer}>
                        <svg viewBox="0 0 400 150" preserveAspectRatio="none">
                            <path d="M0,80 C100,20 200,120 400,60" stroke="rgba(139, 92, 246, 0.3)" strokeWidth="2" fill="none" />
                            <path d="M0,100 C150,40 250,140 400,80" stroke="rgba(139, 92, 246, 0.2)" strokeWidth="1" fill="none" />
                        </svg>
                    </div>
                </div>

                <div className={styles.content}>
                    <div className={styles.tabSwitcher}>
                        <button
                            className={`${styles.tab} ${activeTab === 'crypto' ? styles.active : ''}`}
                            onClick={() => setActiveTab('crypto')}
                        >
                            Crypto
                        </button>
                        <button
                            className={`${styles.tab} ${activeTab === 'transactions' ? styles.active : ''}`}
                            onClick={() => setActiveTab('transactions')}
                        >
                            Transextions
                        </button>
                    </div>

                    <div className={styles.assetList}>
                        {assets.map((asset, i) => (
                            <div key={i} className={styles.assetCard}>
                                <div className={styles.assetIcon} style={{ backgroundColor: asset.color }}>
                                    {asset.icon}
                                </div>
                                <div className={styles.assetMain}>
                                    <div className={styles.assetInfo}>
                                        <span className={styles.assetName}>{asset.name}</span>
                                        <div className={styles.assetPriceRow}>
                                            <span className={styles.assetPrice}>{asset.price}</span>
                                            <span className={asset.change.startsWith('+') ? styles.up : styles.down}>
                                                {asset.change}
                                            </span>
                                        </div>
                                    </div>
                                    <span className={styles.assetSymbol}>{asset.symbol}</span>
                                </div>
                            </div>
                        ))}
                    </div>
                </div>

                <div className={styles.homeIndicator}></div>
            </div>
        </div>
    );
};

export default MobileWallet;
