import { useState } from 'react';
import DashboardLayout from '../../components/DashboardLayout/DashboardLayout';
import { Send as SendIcon, ChevronDown, Info, ShieldCheck } from 'lucide-react';
import styles from './Send.module.css';

const Send = () => {
    const [selectedToken, setSelectedToken] = useState({ symbol: 'BTC', name: 'Bitcoin', balance: '0.45' });
    const [address, setAddress] = useState('');
    const [amount, setAmount] = useState('');

    const tokens = [
        { symbol: 'BTC', name: 'Bitcoin', balance: '0.45' },
        { symbol: 'ETH', name: 'Ethereum', balance: '12.80' },
        { symbol: 'SOL', name: 'Solana', balance: '154.2' },
    ];

    const handleSubmit = (e) => {
        e.preventDefault();
        alert(`Sending ${amount} ${selectedToken.symbol} to ${address}`);
    };

    return (
        <DashboardLayout>
            <div className={styles.container}>
                <div className={`${styles.card} glass animate-slide-up`}>
                    <div className={styles.header}>
                        <div className={styles.titleGroup}>
                            <div className={styles.icon}>
                                <SendIcon size={24} />
                            </div>
                            <h2>Send Funds</h2>
                        </div>
                        <button className={styles.infoBtn}><Info size={18} /></button>
                    </div>

                    <form onSubmit={handleSubmit} className={styles.form}>
                        {/* Asset Selection */}
                        <div className={styles.field}>
                            <label>Select Asset</label>
                            <div className={styles.tokenSelector}>
                                <div className={styles.tokenInfo}>
                                    <div className={styles.tokenAvatar}>{selectedToken.symbol[0]}</div>
                                    <div>
                                        <p className={styles.tokenName}>{selectedToken.name}</p>
                                        <p className={styles.tokenBalance}>Available: {selectedToken.balance} {selectedToken.symbol}</p>
                                    </div>
                                </div>
                                <ChevronDown size={20} color="var(--text-secondary)" />
                            </div>
                        </div>

                        {/* Recipient Address */}
                        <div className={styles.field}>
                            <label>Recipient Address</label>
                            <div className={styles.inputWrapper}>
                                <input
                                    type="text"
                                    placeholder="Paste address or ENS domain"
                                    value={address}
                                    onChange={(e) => setAddress(e.target.value)}
                                    className={styles.input}
                                    required
                                />
                            </div>
                        </div>

                        {/* Amount */}
                        <div className={styles.field}>
                            <div className={styles.labelRow}>
                                <label>Amount</label>
                                <button type="button" className={styles.maxBtn}>Use Max</button>
                            </div>
                            <div className={styles.amountWrapper}>
                                <input
                                    type="number"
                                    placeholder="0.00"
                                    value={amount}
                                    onChange={(e) => setAmount(e.target.value)}
                                    className={styles.amountInput}
                                    required
                                />
                                <span className={styles.symbol}>{selectedToken.symbol}</span>
                            </div>
                            <p className={styles.usdValue}>≈ ${amount ? (parseFloat(amount) * 64200).toLocaleString() : '0.00'}</p>
                        </div>

                        <div className={styles.securityNote}>
                            <ShieldCheck size={16} color="var(--success)" />
                            <p>Transactions are secured by Lumo's end-to-end encryption.</p>
                        </div>

                        <button type="submit" className={styles.submitBtn} disabled={!amount || !address}>
                            {amount ? 'Review Transaction' : 'Enter Details'}
                        </button>
                    </form>
                </div>

                <aside className={`${styles.statsSidebar} glass animate-slide-up stagger-1`}>
                    <h3>Transaction Summary</h3>
                    <div className={styles.summaryList}>
                        <div className={styles.summaryItem}>
                            <span>Estimated Gas Fee</span>
                            <span>$4.20</span>
                        </div>
                        <div className={styles.summaryItem}>
                            <span>Network</span>
                            <span>Mainnet</span>
                        </div>
                        <div className={styles.summaryItem}>
                            <span>Execution Time</span>
                            <span>~2 mins</span>
                        </div>
                    </div>
                    <div className={styles.warning}>
                        <p>Always double-check the recipient address. Crypto transactions are irreversible.</p>
                    </div>
                </aside>
            </div>
        </DashboardLayout>
    );
};

export default Send;
