import DashboardLayout from '../../components/DashboardLayout/DashboardLayout';
import { ArrowUpRight, ArrowDownLeft, RefreshCw, Wallet } from 'lucide-react';
import { Link } from 'react-router-dom';
import styles from './UserDashboard.module.css';
import PerformanceChart from '../../components/PerformanceChart/PerformanceChart';
import PortfolioDonut from '../../components/PortfolioDonut/PortfolioDonut';
import AssetTable from '../../components/AssetTable/AssetTable';

const UserDashboard = () => {
    const growthData = [
        { name: 'Mon', value: 72000 },
        { name: 'Tue', value: 75000 },
        { name: 'Wed', value: 73500 },
        { name: 'Thu', value: 79000 },
        { name: 'Fri', value: 82000 },
        { name: 'Sat', value: 81000 },
        { name: 'Sun', value: 84510 },
    ];

    const assets = [
        {
            name: 'Bitcoin', symbol: 'BTC', price: '$67,331.54', change: '+0.32%', color: '#F7931A', marketCap: '$1350.0B',
            sparkline: [{ value: 30 }, { value: 35 }, { value: 32 }, { value: 38 }, { value: 42 }, { value: 40 }, { value: 45 }]
        },
        {
            name: 'Ethereum', symbol: 'ETH', price: '$1,989.83', change: '+2.27%', color: '#627EEA', marketCap: '$240.0B',
            sparkline: [{ value: 50 }, { value: 48 }, { value: 52 }, { value: 51 }, { value: 49 }, { value: 47 }, { value: 46 }]
        },
        {
            name: 'Tether USD', symbol: 'USDT', price: '$0.999811', change: '+0.05%', color: '#2775CA', marketCap: '$104.8B',
            sparkline: [{ value: 10 }, { value: 10 }, { value: 10 }, { value: 10 }, { value: 10 }, { value: 10 }, { value: 10 }]
        },
        {
            name: 'Solana', symbol: 'SOL', price: '$142.50', change: '-1.2%', color: '#14F195', marketCap: '$65.0B',
            sparkline: [{ value: 20 }, { value: 22 }, { value: 25 }, { value: 28 }, { value: 32 }, { value: 35 }, { value: 40 }]
        },
        {
            name: 'BNB', symbol: 'BNB', price: '$623.62', change: '+0.82%', color: '#F3BA2F', marketCap: '$85.2B',
            sparkline: [{ value: 40 }, { value: 42 }, { value: 45 }, { value: 44 }, { value: 48 }, { value: 47 }, { value: 50 }]
        },
        {
            name: 'XRP', symbol: 'XRP', price: '$1.35', change: '-0.51%', color: '#23292F', marketCap: '$82.7B',
            sparkline: [{ value: 30 }, { value: 28 }, { value: 29 }, { value: 27 }, { value: 26 }, { value: 25 }, { value: 24 }]
        },
        {
            name: 'Cardano', symbol: 'ADA', price: '$0.45', change: '-2.1%', color: '#0033AD', marketCap: '$16.0B',
            sparkline: [{ value: 50 }, { value: 48 }, { value: 49 }, { value: 47 }, { value: 46 }, { value: 44 }, { value: 45 }]
        },
        {
            name: 'Polygon', symbol: 'MATIC', price: '$0.72', change: '+4.5%', color: '#8247E5', marketCap: '$6.7B',
            sparkline: [{ value: 20 }, { value: 22 }, { value: 25 }, { value: 28 }, { value: 30 }, { value: 32 }, { value: 35 }]
        },
    ];

    // Format data for the donut chart
    const donutData = assets.slice(0, 4).map(asset => ({
        name: asset.name,
        value: parseFloat(asset.price.replace('$', '').replace(',', '')),
        color: asset.color
    }));

    const transactions = [
        { type: 'Received', asset: 'BTC', amount: '0.05', meta: 'From: Outside Wallet', date: '2 hours ago', status: 'Completed' },
        { type: 'Sent', asset: 'ETH', amount: '1.2', meta: 'To: Alice Smith', date: '5 hours ago', status: 'Completed' },
        { type: 'Swap', asset: 'SOL to USDC', amount: '25.0', meta: 'Exchange', date: 'Yesterday', status: 'Processing' },
    ];

    return (
        <DashboardLayout>
            <div className={styles.grid}>
                {/* Exodus-Style Portfolio Hero */}
                <section className={`${styles.balanceCard} glass`}>
                    <div className={styles.heroLeft}>
                        <div className={styles.balanceHeader}>
                            <div className={styles.walletIcon}>
                                <Wallet size={24} />
                            </div>
                            <span>Portfolio Overview</span>
                        </div>
                        <div className={styles.quickStatsRow}>
                            <div className={styles.qStat}>
                                <label>Daily Profit</label>
                                <span className={styles.up}>+$1,240.50</span>
                            </div>
                            <div className={styles.qStat}>
                                <label>Staked Balance</label>
                                <span>$12,400.00</span>
                            </div>
                        </div>
                        <div className={styles.heroActions}>
                            <Link to="/dashboard/send" className={styles.heroActionBtn}>
                                <ArrowUpRight size={20} />
                                <span>Send</span>
                            </Link>
                            <Link to="/dashboard/receive" className={styles.heroActionBtn}>
                                <ArrowDownLeft size={20} />
                                <span>Receive</span>
                            </Link>
                            <Link to="/dashboard/swap" className={styles.heroActionBtn}>
                                <RefreshCw size={20} />
                                <span>Swap</span>
                            </Link>
                        </div>
                    </div>

                    <div className={styles.heroCenter}>
                        <PortfolioDonut data={donutData} totalBalance="$84,510.00" />
                    </div>

                    <div className={styles.heroRight}>
                        <div className={styles.distributionLabels}>
                            {assets.slice(0, 4).map((asset) => (
                                <div key={asset.symbol} className={styles.distLabelItem}>
                                    <div className={styles.distLabelHead}>
                                        <i style={{ backgroundColor: asset.color }}></i>
                                        <span>{asset.name}</span>
                                    </div>
                                    <div className={styles.distLabelValue}>
                                        <span>{asset.price}</span>
                                    </div>
                                </div>
                            ))}
                        </div>
                    </div>
                </section>

                {/* Top Movers Table (Full Width) */}
                <section className={styles.tableSection}>
                    <div className={styles.sectionHeader}>
                        <h2>Top Movers</h2>
                    </div>
                    <AssetTable assets={assets} />
                </section>

                {/* Recent Activity (Full Width, Horizontal) */}
                <section className={`${styles.activitySection} glass`}>
                    <div className={styles.sectionHeader}>
                        <h2>Recent Activity</h2>
                    </div>
                    <div className={styles.transactionList}>
                        {transactions.map((tx, i) => (
                            <div key={i} className={styles.txItem}>
                                <div className={styles.txIcon}>
                                    {tx.type === 'Received' ? <ArrowDownLeft size={18} /> :
                                        tx.type === 'Sent' ? <ArrowUpRight size={18} /> :
                                            <RefreshCw size={18} />}
                                </div>
                                <div className={styles.txMain}>
                                    <h4>{tx.type} {tx.asset}</h4>
                                    <p>{tx.meta}</p>
                                </div>
                                <div className={styles.txRight}>
                                    <p className={styles.txAmount}>
                                        {tx.type === 'Sent' ? '-' : '+'}{tx.amount} {tx.asset.split(' ')[0]}
                                    </p>
                                    <p className={styles.txDate}>{tx.date}</p>
                                </div>
                            </div>
                        ))}
                    </div>
                </section>
            </div>
        </DashboardLayout>
    );
};

export default UserDashboard;
