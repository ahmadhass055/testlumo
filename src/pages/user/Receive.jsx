import { useState } from 'react';
import DashboardLayout from '../../components/DashboardLayout/DashboardLayout';
import { Download, Copy, Share2, ShieldCheck, QrCode } from 'lucide-react';
import styles from './Receive.module.css';

const Receive = () => {
    const [selectedToken, setSelectedToken] = useState({ symbol: 'BTC', name: 'Bitcoin', address: 'bc1qxy2kgdygjrsqtzq2n0yrf2493p83kkfjhx0wlh' });

    const tokens = [
        { symbol: 'BTC', name: 'Bitcoin', address: 'bc1qxy2kgdygjrsqtzq2n0yrf2493p83kkfjhx0wlh' },
        { symbol: 'ETH', name: 'Ethereum', address: '0x71C7656EC7ab88b098defB751B7401B5f6d8976F' },
        { symbol: 'SOL', name: 'Solana', address: 'HN7cABqL36GNB6D1fH3ghTSR6gQ59Vv6w4RAnD7X6G' },
    ];

    const copyToClipboard = () => {
        navigator.clipboard.writeText(selectedToken.address);
        alert('Address copied to clipboard!');
    };

    return (
        <DashboardLayout>
            <div className={styles.container}>
                <div className={`${styles.card} glass animate-slide-up`}>
                    <div className={styles.header}>
                        <div className={styles.titleGroup}>
                            <div className={styles.icon}>
                                <Download size={24} />
                            </div>
                            <h2>Receive Funds</h2>
                        </div>
                        <button className={styles.shareBtn}><Share2 size={18} /></button>
                    </div>

                    <p className={styles.subtitle}>Select an asset and share your address to receive funds into your Lumo Wallet.</p>

                    <div className={styles.assetSelector}>
                        {tokens.map((token) => (
                            <button
                                key={token.symbol}
                                className={`${styles.tokenBtn} ${selectedToken.symbol === token.symbol ? styles.activeToken : ''}`}
                                onClick={() => setSelectedToken(token)}
                            >
                                <div className={styles.tokenAvatar}>{token.symbol[0]}</div>
                                <span>{token.symbol}</span>
                            </button>
                        ))}
                    </div>

                    <div className={styles.qrSection}>
                        <div className={styles.qrWrapper}>
                            <QrCode size={200} strokeWidth={1.5} color="var(--primary-color)" />
                            <div className={styles.qrOver}>LUMO</div>
                        </div>
                        <p className={styles.networkName}>{selectedToken.name} Network Only</p>
                    </div>

                    <div className={styles.addressSection}>
                        <label>Your {selectedToken.symbol} Address</label>
                        <div className={styles.addressBox}>
                            <span className={styles.addressText}>{selectedToken.address}</span>
                            <button className={styles.copyBtn} onClick={copyToClipboard}>
                                <Copy size={18} />
                            </button>
                        </div>
                    </div>

                    <div className={styles.footer}>
                        <div className={styles.securityBadge}>
                            <ShieldCheck size={16} color="var(--success)" />
                            <span>Verified Secure Address</span>
                        </div>
                    </div>
                </div>

                <aside className={`${styles.tipsSidebar} glass animate-slide-up stagger-1`}>
                    <h3>Safety Tips</h3>
                    <ul className={styles.tipList}>
                        <li>Ensure you're using the correct network ({selectedToken.name}).</li>
                        <li>Small test deposits are recommended for large amounts.</li>
                        <li>Double-check every character before sharing.</li>
                    </ul>
                    <div className={styles.supportLink}>
                        Need help? <a href="#">Contact Support</a>
                    </div>
                </aside>
            </div>
        </DashboardLayout>
    );
};

export default Receive;
