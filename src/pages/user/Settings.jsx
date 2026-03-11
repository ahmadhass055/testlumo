import DashboardLayout from '../../components/DashboardLayout/DashboardLayout';
import { Settings as SettingsIcon, Bell, Shield, User, CreditCard, ChevronRight, Moon, Zap, Smartphone } from 'lucide-react';
import styles from './Settings.module.css';

const Settings = () => {
    const sections = [
        {
            title: 'Personal Info',
            items: [
                { icon: <User size={20} />, label: 'Profile Details', sub: 'Name, email, and avatar', color: 'var(--primary-color)' },
                { icon: <Smartphone size={20} />, label: 'Verification', sub: 'KYC status: Level 2', color: 'var(--success)' },
            ]
        },
        {
            title: 'Security',
            items: [
                { icon: <Shield size={20} />, label: 'Two-Factor Auth', sub: 'Enabled (Google Authenticator)', color: 'var(--error)' },
                { icon: <Zap size={20} />, label: 'Biometrics', sub: 'Face ID / Fingerprint', color: 'var(--accent-color)' },
            ]
        },
        {
            title: 'Preferences',
            items: [
                { icon: <Bell size={20} />, label: 'Notifications', sub: 'Push, email, and price alerts', color: 'var(--warning)' },
                { icon: <Moon size={20} />, label: 'Appearance', sub: 'Dark mode, custom theme', color: 'var(--secondary-color)' },
            ]
        }
    ];

    return (
        <DashboardLayout>
            <div className={styles.container}>
                <header className={styles.header}>
                    <h1>Settings</h1>
                    <p>Manage your account preferences and security</p>
                </header>

                <div className={styles.mainGrid}>
                    <div className={styles.leftCol}>
                        {sections.map((section, i) => (
                            <div key={i} className={styles.section}>
                                <h3 className={styles.sectionTitle}>{section.title}</h3>
                                <div className={`${styles.itemList} glass`}>
                                    {section.items.map((item, j) => (
                                        <button key={j} className={styles.item}>
                                            <div className={styles.itemMain}>
                                                <div className={styles.itemIcon} style={{ color: item.color, backgroundColor: `${item.color}15` }}>
                                                    {item.icon}
                                                </div>
                                                <div className={styles.itemText}>
                                                    <p className={styles.itemLabel}>{item.label}</p>
                                                    <p className={styles.itemSub}>{item.sub}</p>
                                                </div>
                                            </div>
                                            <ChevronRight size={18} color="var(--text-secondary)" />
                                        </button>
                                    ))}
                                </div>
                            </div>
                        ))}
                    </div>

                    <div className={`${styles.rightCol} glass animate-slide-up`}>
                        <h3>Storage & Backup</h3>
                        <div className={styles.backupCard}>
                            <div className={styles.backupHeader}>
                                <CreditCard size={24} color="var(--primary-color)" />
                                <h4>Seed Phrase</h4>
                            </div>
                            <p>Your recovery phrase is the only way to restore your wallet if you lose access.</p>
                            <button className={styles.backupBtn}>Backup Now</button>
                        </div>

                        <div className={styles.dangerZone}>
                            <h4>Account Action</h4>
                            <button className={styles.deleteBtn}>Sign Out Everywhere</button>
                        </div>
                    </div>
                </div>
            </div>
        </DashboardLayout>
    );
};

export default Settings;
