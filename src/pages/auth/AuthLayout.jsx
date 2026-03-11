import styles from './AuthLayout.module.css';

const AuthLayout = ({ children, title, subtitle }) => {
    return (
        <div className={styles.container}>
            <div className={styles.blob}></div>
            <div className={styles.blob2}></div>
            <div className={`${styles.card} glass`}>
                <div className={styles.header}>
                    <h1 className="gradient-text">{title}</h1>
                    <p>{subtitle}</p>
                </div>
                {children}
            </div>
            <div className={styles.footer}>
                <p>&copy; 2026 Lumo Wallet. Secure. Fast. Premium.</p>
            </div>
        </div>
    );
};

export default AuthLayout;
