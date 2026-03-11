import React from 'react';
import styles from './AssetTable.module.css';
import PerformanceChart from '../PerformanceChart/PerformanceChart';

const AssetTable = ({ assets }) => {
    return (
        <div className={styles.tableContainer}>
            <table className={styles.table}>
                <thead>
                    <tr>
                        <th align="left">ASSET NAME</th>
                        <th align="left">PRICE</th>
                        <th align="center">24H CHANGE</th>
                        <th align="left">MARKET CAP</th>
                        <th align="right">30 DAY TREND</th>
                    </tr>
                </thead>
                <tbody>
                    {assets.map((asset) => (
                        <tr key={asset.symbol}>
                            <td className={styles.assetCell}>
                                <div className={styles.iconCont} style={{ color: asset.color }}>
                                    <div className={styles.iconCircle} style={{ backgroundColor: `${asset.color}20` }}>
                                        {asset.symbol[0]}
                                    </div>
                                </div>
                                <div className={styles.assetInfo}>
                                    <span className={styles.assetName}>{asset.name}</span>
                                    <span className={styles.assetSymbol}>{asset.symbol}</span>
                                </div>
                            </td>
                            <td className={styles.priceCell}>{asset.price}</td>
                            <td className={styles.changeCell}>
                                <span className={`${styles.changeTag} ${asset.change.startsWith('+') ? styles.up : styles.down}`}>
                                    {asset.change}
                                </span>
                            </td>
                            <td className={styles.marketCapCell}>{asset.marketCap}</td>
                            <td className={styles.trendCell}>
                                <div className={styles.sparklineCont}>
                                    <PerformanceChart
                                        data={asset.sparkline}
                                        color={asset.color}
                                        hideAxes={true}
                                        height={30}
                                        gradientId={`spark-${asset.symbol}`}
                                    />
                                </div>
                            </td>
                        </tr>
                    ))}
                </tbody>
            </table>
        </div>
    );
};

export default AssetTable;
