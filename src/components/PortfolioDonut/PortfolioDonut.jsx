import { PieChart, Pie, Cell, ResponsiveContainer, Tooltip } from 'recharts';
import styles from './PortfolioDonut.module.css';

const PortfolioDonut = ({ data, totalBalance }) => {
    return (
        <div className={styles.donutContainer}>
            <ResponsiveContainer width="100%" height="100%">
                <PieChart>
                    <Pie
                        data={data}
                        cx="50%"
                        cy="50%"
                        innerRadius={135}
                        outerRadius={155}
                        paddingAngle={5}
                        dataKey="value"
                        stroke="none"
                    >
                        {data.map((entry, index) => (
                            <Cell key={`cell-${index}`} fill={entry.color} />
                        ))}
                    </Pie>
                    <Tooltip
                        contentStyle={{
                            backgroundColor: 'rgba(15, 23, 42, 0.95)',
                            border: '1px solid var(--glass-border)',
                            borderRadius: '12px',
                            color: 'var(--text-primary)',
                            fontSize: '12px',
                            padding: '10px'
                        }}
                    />
                </PieChart>
            </ResponsiveContainer>
            <div className={styles.centerContent}>
                <label>Total Balance</label>
                <h1 className="gradient-text">{totalBalance}</h1>
            </div>
        </div>
    );
};

export default PortfolioDonut;
