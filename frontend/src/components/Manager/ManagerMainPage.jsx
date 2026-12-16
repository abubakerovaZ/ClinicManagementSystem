import React from 'react';
import styles from './ManagerMainPage.module.css';

const ManagerMainPage = () => {
    const stats = [
        { label: 'Количество пациентов', value: 5 }, // Замените значения на реальные данные
        { label: 'Количество врачей', value: 3 },
        { label: 'Количество кабинетов', value: 7 },
        { label: 'Количество услуг', value: 10 }
    ];

    return (
        <div className="mainPage">
            <div className={styles.mainPage}>
                <h2>Добро пожаловать на панель Заведующего медицинским центром</h2>
                <div className={styles.statsGrid}>
                    {stats.map((stat, index) => (
                        <div key={index} className={styles.statCard}>
                            <h4>{stat.label}</h4>
                            <p>{stat.value}</p>
                        </div>
                    ))}
                </div>
            </div>
        </div>
    );
}

export default ManagerMainPage;
