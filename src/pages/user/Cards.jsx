import { useState } from 'react';
import DashboardLayout from '../../components/DashboardLayout/DashboardLayout';
import { Plus, CreditCard, ShieldCheck, Eye, EyeOff, Copy } from 'lucide-react';
import styles from './Cards.module.css';

const Cards = () => {
    const [showNumbers, setShowNumbers] = useState(false);

    const cards = [
        { id: 1, type: 'Virtual', provider: 'Visa', number: '•••• •••• •••• 4291', balance: '$1,250.00', color: 'linear-gradient(135deg, #6366f1 0%, #a855f7 100%)', status: 'Active' },
        { id: 2, type: 'Subscription', provider: 'Mastercard', number: '•••• •••• •••• 8832', balance: '$450.00', color: 'linear-gradient(135deg, #06b6d4 0%, #3b82f6 100%)', status: 'Active' },
    ];

    return (
        <DashboardLayout>
            <div className={styles.container}>
                <header className={styles.header}>
                    <div>
                        <h1>My Cards</h1>
                        <p>Manage your virtual and physical spending cards</p>
                    </div>
                    <button className={styles.addBtn}>
                        <Plus size={20} />
                        <span>New Card</span>
                    </button>
                </header>

                <div className={styles.cardGrid}>
                    {cards.map((card) => (
                        <div
                            key={card.id}
                            className={styles.cardWrapper}
                            style={{ background: card.color }}
                        >
                            <div className={styles.cardContent}>
                                <div className={styles.cardTop}>
                                    <span className={styles.cardType}>{card.type} Card</span>
                                    <div className={styles.chip}></div>
                                </div>

                                <div className={styles.cardInfo}>
                                    <div className={styles.cardNumber}>
                                        <span>{showNumbers ? '4291 8832 1092 4291' : card.number}</span>
                                        <button onClick={() => setShowNumbers(!showNumbers)}>
                                            {showNumbers ? <EyeOff size={16} /> : <Eye size={16} />}
                                        </button>
                                        <button><Copy size={16} /></button>
                                    </div>
                                    <div className={styles.cardFooter}>
                                        <div>
                                            <p className={styles.label}>Balance</p>
                                            <p className={styles.val}>{card.balance}</p>
                                        </div>
                                        <div className={styles.cardBrand}>
                                            {card.provider}
                                        </div>
                                    </div>
                                </div>
                            </div>
                            <div className={styles.glassOverlay}></div>
                        </div>
                    ))}

                    {/* Empty/Add Card Skeleton */}
                    <div className={`${styles.addCardPlaceholder} glass`}>
                        <div className={styles.placeholderIcon}>
                            <Plus size={32} />
                        </div>
                        <p>Create a specialized virtual card for your subscriptions</p>
                        <button className={styles.createBtn}>Get Started</button>
                    </div>
                </div>

                <section className={`${styles.securitySection} glass`}>
                    <div className={styles.securityHeader}>
                        <ShieldCheck size={24} color="var(--success)" />
                        <h2>Security Features</h2>
                    </div>
                    <div className={styles.securityGrid}>
                        <div className={styles.securityItem}>
                            <h3>Instant Freeze</h3>
                            <p>Immediately disable any card if you suspect unusual activity.</p>
                            <button className={styles.manageBtn}>Configure</button>
                        </div>
                        <div className={styles.securityItem}>
                            <h3>Spending Limits</h3>
                            <p>Set daily or monthly limits to control your budget.</p>
                            <button className={styles.manageBtn}>Configure</button>
                        </div>
                    </div>
                </section>
            </div>
        </DashboardLayout>
    );
};

export default Cards;
