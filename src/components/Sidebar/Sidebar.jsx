import { Link, useLocation } from 'react-router-dom';
import {
    LayoutDashboard,
    CreditCard,
    ArrowUpRight,
    ArrowDownLeft,
    Settings,
    Users,
    BarChart3,
    LogOut,
    Briefcase,
    ShoppingCart,
    RefreshCw
} from 'lucide-react';
import styles from './Sidebar.module.css';

const Sidebar = ({ isAdmin }) => {
    const location = useLocation();
    const path = location.pathname;

    const userLinks = [
        { name: 'Dashboard', icon: <LayoutDashboard size={20} />, path: '/dashboard' },
        { name: 'My Cards', icon: <CreditCard size={20} />, path: '/dashboard/cards' },
        { name: 'Business', icon: <Briefcase size={20} />, path: '/dashboard/business' },
        { name: 'Buy & Sell', icon: <ShoppingCart size={20} />, path: '/dashboard/buy-sell' },
        { name: 'Swap', icon: <RefreshCw size={20} />, path: '/dashboard/swap' },
        { name: 'Send', icon: <ArrowUpRight size={20} />, path: '/dashboard/send' },
        { name: 'Receive', icon: <ArrowDownLeft size={20} />, path: '/dashboard/receive' },
        { name: 'Settings', icon: <Settings size={20} />, path: '/dashboard/settings' },
    ];

    const adminLinks = [
        { name: 'Admin Home', icon: <LayoutDashboard size={20} />, path: '/admin' },
        { name: 'Manage Users', icon: <Users size={20} />, path: '/admin/users' },
        { name: 'Analytics', icon: <BarChart3 size={20} />, path: '/admin/analytics' },
        { name: 'System Settings', icon: <Settings size={20} />, path: '/admin/settings' },
    ];

    const links = isAdmin ? adminLinks : userLinks;

    return (
        <div className={`${styles.sidebar} glass`}>
            <div className={styles.logo}>
                <h2 className="gradient-text">Lumo</h2>
            </div>

            <nav className={styles.nav}>
                {links.map((link) => (
                    <Link
                        key={link.path}
                        to={link.path}
                        className={`${styles.navItem} ${path === link.path ? styles.active : ''}`}
                    >
                        {link.icon}
                        <span>{link.name}</span>
                    </Link>
                ))}
            </nav>

            <div className={styles.footer}>
                <Link to="/login" className={styles.logoutBtn}>
                    <LogOut size={20} />
                    <span>Logout</span>
                </Link>
            </div>
        </div>
    );
};

export default Sidebar;
