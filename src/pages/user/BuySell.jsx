import { useState } from 'react';
import DashboardLayout from '../../components/DashboardLayout/DashboardLayout';
import {
    CreditCard,
    Smartphone,
    Banknote,
    ChevronDown,
    AlertCircle,
    CheckCircle2
} from 'lucide-react';
import styles from './BuySell.module.css';

const BuySell = () => {
    const [mode, setMode] = useState('buy');
    const [spendAmount, setSpendAmount] = useState('500');
    const [paymentMethod, setPaymentMethod] = useState('card');
    const [selectedProvider, setSelectedProvider] = useState('ramp');

    const providers = [
        {
            id: 'moonpay',
            name: 'MoonPay',
            rate: '1 BTC = $67,331.54',
            receiveAmount: '0.007166',
            fee: '3.5% ($17.50)',
            color: '#7B1FA2'
        },
        {
            id: 'ramp',
            name: 'Ramp Network',
            rate: '1 BTC = $67,150.2',
            receiveAmount: '0.007297',
            fee: '2% ($10.00)',
            isBest: true,
            color: '#00C853'
        },
        {
            id: 'transak',
            name: 'Transak',
            rate: '1 BTC = $67,500',
            receiveAmount: '0.007185',
            fee: '3% ($15.00)',
            color: '#2979FF'
        }
    ];

    return (
        <DashboardLayout>
            <div className={styles.container}>
                {/* Left Column */}
                <div className={styles.leftSection}>
                    <div className={styles.toggleWrapper}>
                        <div className={styles.toggleContainer}>
                            <button
                                className={`${styles.toggleBtn} ${mode === 'buy' ? styles.active : ''}`}
                                onClick={() => setMode('buy')}
                            >
                                Buy
                            </button>
                            <button
                                className={`${styles.toggleBtn} ${mode === 'sell' ? styles.active : ''}`}
                                onClick={() => setMode('sell')}
                            >
                                Sell
                            </button>
                        </div>
                    </div>

                    <div className={`${styles.card} glass animate-slide-up`}>
                        <div className={styles.inputGroup}>
                            <label className={styles.inputLabel}>Spend</label>
                            <div className={styles.inputWrapper}>
                                <input
                                    type="text"
                                    value={spendAmount}
                                    onChange={(e) => setSpendAmount(e.target.value)}
                                    className={styles.amountInput}
                                />
                                <div className={styles.currencySelector}>
                                    <span>USD</span>
                                    <ChevronDown size={16} />
                                </div>
                            </div>
                        </div>

                        <div className={styles.inputGroup}>
                            <label className={styles.inputLabel}>Receive</label>
                            <div className={styles.inputWrapper}>
                                <input
                                    type="text"
                                    value="0.007426"
                                    readOnly
                                    className={styles.amountInput}
                                />
                                <div className={styles.currencySelector}>
                                    <div className={styles.currencyIcon}>BT</div>
                                    <span>BTC</span>
                                </div>
                            </div>
                        </div>
                    </div>

                    <div className={`${styles.card} glass animate-slide-up stagger-1`}>
                        <h3 className={styles.cardTitle}>Payment Method</h3>
                        <div className={styles.paymentList}>
                            <div
                                className={`${styles.paymentItem} ${paymentMethod === 'card' ? styles.active : ''}`}
                                onClick={() => setPaymentMethod('card')}
                            >
                                <div className={styles.paymentInfo}>
                                    <CreditCard className={styles.paymentIcon} size={20} />
                                    <div className={styles.paymentDetails}>
                                        <span className={styles.paymentName}>Credit/Debit Card</span>
                                        <span className={styles.paymentSubtext}>Arrives: Instant</span>
                                    </div>
                                </div>
                                <div className={styles.feeInfo}>
                                    <span className={styles.feeLabel}>Est. Fee</span>
                                    <span className={styles.feeValue}>2.5%</span>
                                </div>
                            </div>

                            <div
                                className={`${styles.paymentItem} ${paymentMethod === 'bank' ? styles.active : ''}`}
                                onClick={() => setPaymentMethod('bank')}
                            >
                                <div className={styles.paymentInfo}>
                                    <Banknote className={styles.paymentIcon} size={20} />
                                    <div className={styles.paymentDetails}>
                                        <span className={styles.paymentName}>Bank Transfer</span>
                                        <span className={styles.paymentSubtext}>Arrives: 1-3 days</span>
                                    </div>
                                </div>
                                <div className={styles.feeInfo}>
                                    <span className={styles.feeLabel}>Est. Fee</span>
                                    <span className={styles.feeValue}>0%</span>
                                </div>
                            </div>

                            <div
                                className={`${styles.paymentItem} ${paymentMethod === 'apple' ? styles.active : ''}`}
                                onClick={() => setPaymentMethod('apple')}
                            >
                                <div className={styles.paymentInfo}>
                                    <Smartphone className={styles.paymentIcon} size={20} />
                                    <div className={styles.paymentDetails}>
                                        <span className={styles.paymentName}>Apple Pay</span>
                                        <span className={styles.paymentSubtext}>Arrives: Instant</span>
                                    </div>
                                </div>
                                <div className={styles.feeInfo}>
                                    <span className={styles.feeLabel}>Est. Fee</span>
                                    <span className={styles.feeValue}>2.0%</span>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>

                {/* Right Column */}
                <div className={styles.rightSection}>
                    <div className={`${styles.alert} animate-slide-up`}>
                        <AlertCircle className={styles.alertIcon} size={20} />
                        <div className={styles.alertContent}>
                            <h4>Identity Verification Required</h4>
                            <p>Purchases over $150 require standard KYC verification. Have your ID ready.</p>
                        </div>
                    </div>

                    <div className={`${styles.card} glass animate-slide-up stagger-1`}>
                        <div className={styles.providerHeader}>
                            <h3 className={styles.cardTitle}>Provider Offers</h3>
                            <span className={styles.refreshTimer}>Auto-refreshing in 12s</span>
                        </div>

                        <div className={styles.offerList}>
                            {providers.map((provider) => (
                                <div
                                    key={provider.id}
                                    className={`${styles.offerItem} ${selectedProvider === provider.id ? styles.selected : ''}`}
                                    onClick={() => setSelectedProvider(provider.id)}
                                >
                                    <div className={styles.providerInfo}>
                                        <div
                                            className={styles.providerLogo}
                                            style={{ backgroundColor: provider.color }}
                                        >
                                            {provider.name[0]}
                                        </div>
                                        <div className={styles.providerNameContainer}>
                                            <div className={styles.providerName}>
                                                {provider.name}
                                                {provider.isBest && <span className={styles.bestRateBadge}>Best Rate</span>}
                                            </div>
                                            <span className={styles.providerRate}>{provider.rate}</span>
                                        </div>
                                    </div>

                                    <div className={styles.offerAmount}>
                                        <div className={styles.amountContainer}>
                                            <div className={styles.amountValue}>
                                                {provider.receiveAmount} <span className={styles.amountUnit}>BTC</span>
                                            </div>
                                            <div className={styles.offerFee}>Fee: {provider.fee}</div>
                                        </div>
                                        <div className={styles.radioCircle}>
                                            <div className={styles.radioDot} />
                                        </div>
                                    </div>
                                </div>
                            ))}
                        </div>
                    </div>

                    <button className={`${styles.reviewBtn} animate-slide-up stagger-2`}>
                        Review Purchase
                    </button>
                </div>
            </div>
        </DashboardLayout>
    );
};

export default BuySell;
