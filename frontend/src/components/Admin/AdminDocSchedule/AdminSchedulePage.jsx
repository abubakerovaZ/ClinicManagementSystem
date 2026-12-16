import React, { useState, useEffect } from 'react';
import styles from './AdminSchedulePage.module.css';
import { Link } from "react-router-dom";

const AdminSchedulePage = () => {
    const [currentWeek, setCurrentWeek] = useState([]);

    useEffect(() => {
        setCurrentWeek(getCurrentWeek());
    }, []);

    const getCurrentWeek = (startDate = new Date()) => {
        const currentDay = startDate.getDay();
        const distanceToMonday = currentDay === 0 ? -6 : 1 - currentDay;
        const monday = new Date(startDate);
        monday.setDate(startDate.getDate() + distanceToMonday);

        const week = [];
        for (let i = 0; i < 7; i++) {
            const day = new Date(monday);
            day.setDate(monday.getDate() + i);
            week.push(day);
        }
        return week;
    };

    const formatDate = (date) => {
        const options = { day: 'numeric', month: 'long' };
        return date.toLocaleDateString('ru-RU', options);
    };

    const formatWeekDay = (date) => {
        const options = { weekday: 'short' };
        return date.toLocaleDateString('ru-RU', options);
    };

    const prevWeek = () => {
        setCurrentWeek(currentWeek.map(date => new Date(date.getTime() - 7 * 24 * 60 * 60 * 1000)));
    };

    const nextWeek = () => {
        setCurrentWeek(currentWeek.map(date => new Date(date.getTime() + 7 * 24 * 60 * 60 * 1000)));
    };

    // Static schedule data
    const scheduleData = {

        "Нухезова Фатима": [
            { date: currentWeek[0], start: '08:00', end: '20:00' },
            { date: currentWeek[1], start: '08:00', end: '20:00' },
            { date: currentWeek[2], start: '08:00', end: '20:00' },
            { date: currentWeek[3], start: '08:00', end: '20:00' },
            { date: currentWeek[4], start: '08:00', end: '20:00' },
            { date: currentWeek[5], start: '08:00', end: '12:00' },
        ],
        "Позов Юрий": [
            { date: currentWeek[0], start: '08:00', end: '20:00' },
            { date: currentWeek[1], start: '08:00', end: '20:00' },
            { date: currentWeek[2], start: '08:00', end: '20:00' },
            { date: currentWeek[3], start: '08:00', end: '20:00' },
            { date: currentWeek[4], start: '08:00', end: '20:00' },
            { date: currentWeek[5], start: '08:00', end: '12:00' },
        ],
        "Копылов Артем": [
            { date: currentWeek[0], start: '08:00', end: '20:00' },
            { date: currentWeek[1], start: '08:00', end: '20:00' },
            { date: currentWeek[2], start: '08:00', end: '20:00' },
            { date: currentWeek[3], start: '08:00', end: '20:00' },
            { date: currentWeek[4], start: '08:00', end: '20:00' },
            { date: currentWeek[5], start: '08:00', end: '12:00' },
        ]
    };

    const renderSchedule = (doctor) => {
        return currentWeek.map((date, index) => {
            const daySchedule = scheduleData[doctor].find(d => d.date?.getTime() === date.getTime());
            if (daySchedule) {
                return (
                    <td key={index} className={styles.scheduleBlock}>
                        <p>{daySchedule.start} - {daySchedule.end}</p>
                    </td>
                );
            } else {
                return <td key={index} className={styles.scheduleBlock}><p>--</p></td>;
            }
        });
    };

    return (
        <div className="mainPage">
            <div className={styles.mainContent}>
                <h4 className={styles.title}>График работы врачей</h4>
                <div className={styles.addButton}>
                    <button className={styles.addBtn}><Link to="/admin/adminCalendar/schedule/addShedule">Добавить график работы</Link></button>
                </div>
                <div className={styles.infoDocEqual}>
                    <p className={styles.docNum}>Всего 3 врача</p>
                </div>
                <div className={styles.containerSchedule}>
                    <table className={styles.scheduleTable}>
                        <thead>
                        <tr >
                            <th scope="col">Ф.И.О.</th>
                            <th scope="col"><button className={styles.btnClick} onClick={prevWeek}>&lt;</button></th>
                            {currentWeek.map((date, index) => (
                                <th key={index} scope="col">
                                    <p className={styles.dateWeek}>{formatDate(date)}</p>
                                    <p className={styles.weekDay}>{formatWeekDay(date)}</p>
                                </th>
                            ))}
                            <th scope="col"><button className={styles.btnClick} onClick={nextWeek}>&gt;</button></th>
                        </tr>
                        </thead>
                        <tbody>
                        <tr>
                            <td id="dName1" className={styles.scheduleHeadrest}>Нухезова Фатима<br /> терапевт</td>
                            <td></td>
                            {renderSchedule("Нухезова Фатима")}
                            <td></td>
                        </tr>
                        <tr>
                            <td id="dName2" className={styles.scheduleHeadrest}>Позов Юрий<br /> массажист</td>
                            <td></td>
                            {renderSchedule("Позов Юрий")}
                            <td></td>
                        </tr>
                        <tr>
                            <td id="dName3" className={styles.scheduleHeadrest}>Копылов Артем<br /> мануалист</td>
                            <td></td>
                            {renderSchedule("Копылов Артем")}
                            <td></td>
                        </tr>
                        </tbody>
                    </table>
                </div>
            </div>
        </div>
    );
};

export default AdminSchedulePage;
