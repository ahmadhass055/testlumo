import React from 'react';
import DashboardLayout from '../../components/DashboardLayout/DashboardLayout';
import { Briefcase, Mail, Phone, Building2, CheckCircle2, Image as ImageIcon, ExternalLink } from 'lucide-react';
import styles from './BusinessProfile.module.css';

const BusinessProfile = () => {
    return (
        <DashboardLayout>
            <div className={styles.container}>
                <header className={styles.header}>
                    <div className={styles.headerTitle}>
                        <div className={styles.titleIcon}>
                            <Briefcase size={28} />
                        </div>
                        <div className={styles.titleText}>
                            <h1>Business Profile</h1>
                            <p>Manage your business presence, connected commerce platforms, and web3 payment flows from one central dashboard.</p>
                        </div>
                    </div>
                    <div className={styles.tabsCont}>
                        <button className={`${styles.tab} ${styles.activeTab}`}>PROFILE</button>
                        <button className={styles.tab}>WEBSITES</button>
                    </div>
                </header>

                <div className={styles.content}>
                    <section className={styles.mainCard}>
                        <div className={styles.cardHeader}>
                            <Building2 size={20} />
                            <h3>BASIC INFORMATION</h3>
                        </div>
                        <div className={styles.formGrid}>
                            <div className={styles.inputGroup}>
                                <label>BUSINESS LEGAL NAME</label>
                                <div className={styles.inputWrapper}>
                                    <Building2 size={18} />
                                    <input type="text" defaultValue="Kryptomind Labs" />
                                </div>
                            </div>
                            <div className={styles.inputGroup}>
                                <label>BUSINESS EMAIL</label>
                                <div className={styles.inputWrapper}>
                                    <Mail size={18} />
                                    <input type="email" defaultValue="ops@kryptomind.com" />
                                </div>
                            </div>
                            <div className={styles.inputGroup}>
                                <label>PHONE NUMBER</label>
                                <div className={styles.inputWrapper}>
                                    <Phone size={18} />
                                    <input type="text" defaultValue="+1 (555) 123-4567" />
                                </div>
                            </div>
                        </div>
                        <button className={styles.saveBtn}>Save Changes</button>
                    </section>

                    <div className={styles.secondaryGrid}>
                        <section className={styles.subCard}>
                            <div className={styles.subCardHeader}>
                                <div className={styles.subIconCont}>
                                    <Building2 size={24} />
                                </div>
                                <div className={styles.subHeaderText}>
                                    <h4>Company Branding</h4>
                                    <p>Logo and theme settings</p>
                                </div>
                            </div>
                            <button className={styles.subCardBtn}>Upload Logo</button>
                        </section>

                        <section className={styles.subCard}>
                            <div className={styles.subCardHeader}>
                                <div className={styles.subIconCont}>
                                    <CheckCircle2 size={24} />
                                </div>
                                <div className={styles.subHeaderText}>
                                    <h4>Verification</h4>
                                    <p>KYB Status: <span className={styles.verified}>Verified</span></p>
                                </div>
                            </div>
                            <button className={styles.subCardBtn}>View Certificate</button>
                        </section>
                    </div>
                </div>
            </div>
        </DashboardLayout>
    );
};

export default BusinessProfile;
