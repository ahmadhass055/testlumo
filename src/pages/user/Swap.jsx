import { useState } from 'react';
import DashboardLayout from '../../components/DashboardLayout/DashboardLayout';
import { RefreshCw, ArrowDown, Info, ChevronDown, Wallet } from 'lucide-react';
import styles from './Swap.module.css';

const Swap = () => {
    const [fromToken, setFromToken] = useState({ symbol: 'ETH', name: 'Ethereum', balance: '12.80' });
    const [toToken, setToToken] = useState({ symbol: 'USDC', name: 'USD Coin', balance: '5,000.0' });
    const [fromAmount, setFromAmount] = useState('');

    const handleSwap = (e) => {
        e.preventDefault();
        // Simulate swap logic
        alert('Swap initiated!');
    };

    const exchangeRate = "1 ETH = 2,510.45 USDC";

    return (
        <DashboardLayout>
            <div className={styles.container}>
                <div className={styles.swapCard + ' glass animate-slide-up'}>
                    <div className={styles.cardHeader}>
                        <h2>Swap Tokens</h2>
                        <button className={styles.settingsBtn}><Info size={18} /></button>
                    </div>

                    <form onSubmit={handleSwap} className={styles.form}>
                        {/* From Token */}
                        <div className={styles.inputContainer}>
                            <div className={styles.inputHeader}>
                                <span>From</span>
                                <span className={styles.balance}>Balance: {fromToken.balance} {fromToken.symbol}</span>
                            </div>
                            <div className={styles.inputRow}>
                                <input
                                    type="number"
                                    placeholder="0.00"
                                    value={fromAmount}
                                    onChange={(e) => setFromAmount(e.target.value)}
                                    className={styles.amountInput}
                                />
                                <button type="button" className={styles.tokenSelector}>
                                    <div className={styles.tokenIcon}>{fromToken.symbol[0]}</div>
                                    <span>{fromToken.symbol}</span>
                                    <ChevronDown size={16} />
                                </button>
                            </div>
                        </div>

                        {/* Switch Button */}
                        <div className={styles.switchWrapper}>
                            <button type="button" className={styles.switchBtn}>
                                <ArrowDown size={20} />
                            </button>
                        </div>

                        {/* To Token */}
                        <div className={styles.inputContainer}>
                            <div className={styles.inputHeader}>
                                <span>To (Estimated)</span>
                                <span className={styles.balance}>Balance: {toToken.balance} {toToken.symbol}</span>
                            </div>
                            <div className={styles.inputRow}>
                                <input
                                    type="number"
                                    placeholder="0.00"
                                    readOnly
                                    value={fromAmount ? (parseFloat(fromAmount) * 2510.45).toFixed(2) : ''}
                                    className={styles.amountInput}
                                />
                                <button type="button" className={styles.tokenSelector}>
                                    <div className={styles.tokenIcon} style={{ background: '#2775CA20', color: '#2775CA' }}>
                                        {toToken.symbol[0]}
                                    </div>
                                    <span>{toToken.symbol}</span>
                                    <ChevronDown size={16} />
                                </button>
                            </div>
                        </div>

                        {/* Price Info */}
                        <div className={styles.priceInfo}>
                            <div className={styles.priceRow}>
                                <span>Rate</span>
                                <span>{exchangeRate}</span>
                            </div>
                            <div className={styles.priceRow}>
                                <span>Slippage Tolerance</span>
                                <span>0.5%</span>
                            </div>
                        </div>

                        <button type="submit" className={styles.submitBtn} disabled={!fromAmount}>
                            {fromAmount ? 'Review Swap' : 'Enter Amount'}
                        </button>
                    </form>
                </div>

                <section className={`${styles.statsSidebar} glass animate-slide-up stagger-1`}>
                    <div className={styles.sidebarHeader}>
                        <Wallet size={20} color="var(--primary-color)" />
                        <h3>Your Wallet</h3>
                    </div>
                    <div className={styles.miniAssets}>
                        <div className={styles.miniAsset}>
                            <span>ETH</span>
                            <span>12.80</span>
                        </div>
                        <div className={styles.miniAsset}>
                            <span>USDC</span>
                            <span>5,000.00</span>
                        </div>
                        <div className={styles.miniAsset}>
                            <span>SOL</span>
                            <span>154.20</span>
                        </div>
                    </div>
                    <div className={styles.gasInfo}>
                        <RefreshCw size={14} />
                        <span>Network Cost: ~$4.20</span>
                    </div>
                </section>
            </div>
        </DashboardLayout>
    );
};

export default Swap;
