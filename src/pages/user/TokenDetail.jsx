import { useParams, Link } from 'react-router-dom';
import DashboardLayout from '../../components/DashboardLayout/DashboardLayout';
import {
    ArrowLeft,
    ArrowUpRight,
    ArrowDownLeft,
    RefreshCw,
    TrendingUp,
    Clock,
    MoreHorizontal,
    Star,
    ChevronDown
} from 'lucide-react';
import styles from './TokenDetail.module.css';
import PerformanceChart from '../../components/PerformanceChart/PerformanceChart';

const TokenDetail = () => {
    const { symbol } = useParams();

    const assets = [
        { name: 'Bitcoin', symbol: 'BTC', balance: '0.45', value: '$28,450.00', color: '#F7931A' },
        { name: 'Ethereum', symbol: 'ETH', balance: '12.80', value: '$32,140.00', color: '#627EEA' },
        { name: 'Solana', symbol: 'SOL', balance: '154.2', value: '$18,920.00', color: '#14F195' },
        { name: 'USD Coin', symbol: 'USDC', balance: '5,000.0', value: '$5,000.00', color: '#2775CA' },
    ];

    const currentToken = assets.find(a => a.symbol === symbol) || assets[0];

    const priceData = [
        { name: '1', value: 64000 }, { name: '2', value: 65500 }, { name: '3', value: 63000 },
        { name: '4', value: 68000 }, { name: '5', value: 67200 }, { name: '6', value: 71000 },
        { name: '7', value: 69000 }, { name: '8', value: 72000 }, { name: '9', value: 70500 },
        { name: '10', value: 75000 }, { name: '11', value: 73000 }, { name: '12', value: 78000 },
        { name: '13', value: 76000 }, { name: '14', value: 80000 }, { name: '15', value: 79000 },
        { name: '16', value: 82000 }, { name: '17', value: 81000 }, { name: '18', value: 85000 },
        { name: '19', value: 83500 }, { name: '20', value: 88000 }, { name: '21', value: 86000 },
        { name: '22', value: 89000 }, { name: '23', value: 87500 }, { name: '24', value: 92000 },
    ];

    const history = [
        { id: 1, type: 'Received', amount: '0.05', asset: 'BTC', date: 'Mar 09, 2026', status: 'Completed', meta: 'From: Outside Wallet' },
        { id: 2, type: 'Sent', amount: '0.12', asset: 'BTC', date: 'Mar 07, 2026', status: 'Completed', meta: 'To: Alice Smith' },
        { id: 3, type: 'Exchanged', amount: '0.22', asset: 'BTC to ETH', date: 'Mar 05, 2026', status: 'Completed', meta: 'Swap' },
        { id: 4, type: 'Received', amount: '0.15', asset: 'BTC', date: 'Feb 28, 2026', status: 'Completed', meta: 'From: Exchange' },
    ];

    return (
        <DashboardLayout hideSidebar={true} showBack={true}>
            <div className={styles.tokenView}>
                {/* Top Asset Selector Bar */}
                <div className={styles.assetSelector}>
                    {assets.map(asset => (
                        <Link
                            to={`/dashboard/token/${asset.symbol}`}
                            key={asset.symbol}
                            className={`${styles.selectorItem} ${asset.symbol === symbol ? styles.active : ''}`}
                        >
                            <span className={styles.selectorName}>{asset.name}</span>
                            <span className={styles.selectorBalance}>{asset.balance} {asset.symbol}</span>
                            {asset.symbol === symbol && <div className={styles.selectorLine} style={{ backgroundColor: asset.color }}></div>}
                        </Link>
                    ))}
                </div>

                {/* Centered Token Hero */}
                <div className={styles.heroSection}>
                    <div className={styles.heroControls}>
                        <Link to="/dashboard" className={styles.backBtn}>
                            <ArrowLeft size={20} />
                        </Link>
                        <div className={styles.heroRightActions}>
                            <Star size={20} className={styles.heroIcon} />
                            <MoreHorizontal size={20} className={styles.heroIcon} />
                        </div>
                    </div>

                    <div className={styles.tokenFocus}>
                        <div className={styles.mainIconWrapper} style={{ backgroundColor: `${currentToken.color}15` }}>
                            <div className={styles.mainIcon} style={{ color: currentToken.color }}>
                                {currentToken.symbol[0]}
                            </div>
                        </div>
                        <div className={styles.balanceDisplay}>
                            <h1 className={styles.cryptoBalance}>
                                {currentToken.balance} <span className={styles.symbolText}>{currentToken.symbol}</span>
                            </h1>
                            <p className={styles.fiatBalance}>{currentToken.value}</p>
                        </div>
                    </div>

                    <div className={styles.heroActions}>
                        <button className={styles.actionBtn}>
                            <ArrowUpRight size={22} />
                            <span>Send</span>
                        </button>
                        <button className={styles.actionBtn}>
                            <ArrowDownLeft size={22} />
                            <span>Receive</span>
                        </button>
                        <button className={`${styles.actionBtn} ${styles.circleBtn}`}>
                            <RefreshCw size={20} />
                        </button>
                    </div>
                </div>

                {/* Price Chart Section */}
                <div className={styles.chartContainer}>
                    <div className={styles.chartHeader}>
                        <div className={styles.priceInfo}>
                            <label>Price Chart</label>
                            <div className={styles.currentPrice}>
                                <h2>$68,032.19</h2>
                                <span className={styles.up}>
                                    <TrendingUp size={14} />
                                    +0.14% <small>24H Change</small>
                                </span>
                            </div>
                        </div>
                        <div className={styles.timeframes}>
                            <button>1D</button>
                            <button>1W</button>
                            <button className={styles.activeTime}>1M</button>
                            <button>3M</button>
                            <button>6M</button>
                            <button>1Y</button>
                        </div>
                    </div>
                    <div className={styles.fullWidthChart}>
                        <PerformanceChart
                            data={priceData}
                            height={400}
                            color={currentToken.color}
                            gradientId={`token-detail-${currentToken.symbol}`}
                        />
                    </div>
                </div>

                {/* Transaction History Section */}
                <div className={styles.historySection}>
                    <div className={styles.historyHeader}>
                        <h3>Activity</h3>
                        <div className={styles.filterBtn}>
                            <span>All</span>
                            <ChevronDown size={14} />
                        </div>
                    </div>
                    <div className={styles.historyList}>
                        {history.map(tx => (
                            <div key={tx.id} className={tx.type === 'Sent' ? styles.historyItem : styles.historyItem}>
                                <div className={styles.txIconBox} style={{ backgroundColor: tx.type === 'Sent' ? 'rgba(239, 68, 68, 0.1)' : 'rgba(34, 197, 94, 0.1)' }}>
                                    {tx.type === 'Sent' ? <ArrowUpRight size={18} color="var(--error)" /> : <ArrowDownLeft size={18} color="var(--success)" />}
                                </div>
                                <div className={styles.txInfo}>
                                    <h4>{tx.type} {tx.asset}</h4>
                                    <p>{tx.meta}</p>
                                </div>
                                <div className={styles.txRight}>
                                    <span className={styles.amount}>
                                        {tx.type === 'Sent' ? '-' : '+'}{tx.amount} {currentToken.symbol}
                                    </span>
                                    <span className={styles.date}>{tx.date}</span>
                                </div>
                            </div>
                        ))}
                    </div>
                </div>
            </div>
        </DashboardLayout>
    );
};

export default TokenDetail;
