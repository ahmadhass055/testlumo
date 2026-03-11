import Sidebar from '../Sidebar/Sidebar';
import Navbar from '../Navbar/Navbar';
import styles from './DashboardLayout.module.css';

const DashboardLayout = ({ children, isAdmin, hideSidebar, showBack }) => {
    return (
        <div className={styles.layout}>
            <div className={styles.blob1}></div>
            <div className={styles.blob2}></div>
            {!hideSidebar && <Sidebar isAdmin={isAdmin} />}
            <div className={styles.contentWrapper}>
                <Navbar showBack={showBack} />
                <main className={styles.content}>
                    {children}
                </main>
            </div>
        </div>
    );
};

export default DashboardLayout;
