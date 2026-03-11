import DashboardLayout from '../../components/DashboardLayout/DashboardLayout';
import { Users, DollarSign, Activity, AlertCircle, Search, Filter, MoreVertical } from 'lucide-react';
import styles from './AdminDashboard.module.css';

const AdminDashboard = () => {
    const stats = [
        { label: 'Total Users', value: '12,482', icon: <Users size={20} />, change: '+12%', up: true },
        { label: 'Total Volume', value: '$2.4M', icon: <DollarSign size={20} />, change: '+8%', up: true },
        { label: 'Active Sessions', value: '842', icon: <Activity size={20} />, change: '-3%', up: false },
        { label: 'Pending Issues', value: '14', icon: <AlertCircle size={20} />, change: '0%', up: null },
    ];

    const users = [
        { id: '1', name: 'John Doe', email: 'john@example.com', balance: '$12,450', status: 'Active', joined: 'Mar 12, 2024' },
        { id: '2', name: 'Sarah Chen', email: 'sarah.c@tech.com', balance: '$8,200', status: 'Active', joined: 'Feb 28, 2024' },
        { id: '3', name: 'Michael Ross', email: 'm.ross@legal.co', balance: '$45,000', status: 'Flagged', joined: 'Jan 15, 2024' },
        { id: '4', name: 'Elena Gilbert', email: 'elena@gmail.com', balance: '$1,200', status: 'Inactive', joined: 'Mar 01, 2024' },
    ];

    return (
        <DashboardLayout isAdmin={true}>
            <div className={styles.container}>
                <header className={styles.header}>
                    <h1>Admin Overview</h1>
                    <div className={styles.headerActions}>
                        <div className={styles.search}>
                            <Search size={18} />
                            <input type="text" placeholder="Search users, transactions..." />
                        </div>
                        <button className={styles.filterBtn}>
                            <Filter size={18} />
                            <span>Filters</span>
                        </button>
                    </div>
                </header>

                {/* Stats Grid */}
                <div className={styles.statsGrid}>
                    {stats.map((stat, i) => (
                        <div key={i} className={`${styles.statCard} glass`}>
                            <div className={styles.statIcon}>{stat.icon}</div>
                            <div className={styles.statInfo}>
                                <p className={styles.statLabel}>{stat.label}</p>
                                <h2 className={styles.statValue}>{stat.value}</h2>
                            </div>
                            {stat.change && (
                                <span className={`${styles.statChange} ${stat.up === true ? styles.up : stat.up === false ? styles.down : ''}`}>
                                    {stat.change}
                                </span>
                            )}
                        </div>
                    ))}
                </div>

                {/* User Management Table */}
                <section className={`${styles.tableSection} glass`}>
                    <div className={styles.sectionHeader}>
                        <h2>User Management</h2>
                        <button className={styles.viewAll}>View All Users</button>
                    </div>
                    <div className={styles.tableWrapper}>
                        <table className={styles.table}>
                            <thead>
                                <tr>
                                    <th>User</th>
                                    <th>Balance</th>
                                    <th>Status</th>
                                    <th>Joined</th>
                                    <th>Actions</th>
                                </tr>
                            </thead>
                            <tbody>
                                {users.map((user) => (
                                    <tr key={user.id}>
                                        <td>
                                            <div className={styles.userInfo}>
                                                <div className={styles.avatar}>{user.name[0]}</div>
                                                <div>
                                                    <p className={styles.userName}>{user.name}</p>
                                                    <p className={styles.userEmail}>{user.email}</p>
                                                </div>
                                            </div>
                                        </td>
                                        <td>{user.balance}</td>
                                        <td>
                                            <span className={`${styles.badge} ${styles[user.status.toLowerCase()]}`}>
                                                {user.status}
                                            </span>
                                        </td>
                                        <td>{user.joined}</td>
                                        <td>
                                            <button className={styles.moreBtn}><MoreVertical size={16} /></button>
                                        </td>
                                    </tr>
                                ))}
                            </tbody>
                        </table>
                    </div>
                </section>

                {/* System Health / Analytics Mockup */}
                <div className={styles.bottomGrid}>
                    <section className={`${styles.analyticsCard} glass`}>
                        <h3>Transaction Velocity</h3>
                        <div className={styles.chartMockup}>
                            {/* Visual chart bars */}
                            {[40, 70, 45, 90, 65, 80, 50, 95, 75, 60, 85].map((h, i) => (
                                <div
                                    key={i}
                                    className={styles.bar}
                                    style={{ height: `${h}%` }}
                                ></div>
                            ))}
                        </div>
                    </section>

                    <section className={`${styles.alertsCard} glass`}>
                        <h3>System Alerts</h3>
                        <div className={styles.alertList}>
                            <div className={styles.alertItem}>
                                <div className={`${styles.dot} ${styles.warningDot}`}></div>
                                <p>High failure rate in SEPA transfers (3.2%)</p>
                            </div>
                            <div className={styles.alertItem}>
                                <div className={`${styles.dot} ${styles.infoDot}`}></div>
                                <p>New version (v2.4.1) ready for deployment</p>
                            </div>
                        </div>
                    </section>
                </div>
            </div>
        </DashboardLayout>
    );
};

export default AdminDashboard;
