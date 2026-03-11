import { Bell, Search, User, ArrowLeft } from 'lucide-react';
import { Link } from 'react-router-dom';
import styles from './Navbar.module.css';

const Navbar = ({ showBack }) => {
    return (
        <nav className={`${styles.navbar} glass`}>
            <div className={styles.left}>
                {showBack && (
                    <Link to="/dashboard" className={styles.backLink}>
                        <ArrowLeft size={20} />
                        <span>Dashboard</span>
                    </Link>
                )}
                <div className={styles.search}>
                    <Search size={18} color="var(--text-secondary)" />
                    <input type="text" placeholder="Search transactions, assets..." />
                </div>
            </div>

            <div className={styles.right}>
                <button className={styles.iconBtn}>
                    <Bell size={20} />
                    <span className={styles.badge}></span>
                </button>

                <div className={styles.profile}>
                    <div className={styles.userInfo}>
                        <span className={styles.userName}>Alex Rivers</span>
                        <span className={styles.userRole}>Premium User</span>
                    </div>
                    <div className={styles.avatar}>
                        <User size={20} />
                    </div>
                </div>
            </div>
        </nav>
    );
};

export default Navbar;
