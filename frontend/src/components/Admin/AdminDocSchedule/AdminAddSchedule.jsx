import React, { useState } from 'react';
import styles from './AdminAddSchedule.module.css';

const AdminAddSchedule = () => {
    const [doctor, setDoctor] = useState('');
    const [chartType, setChartType] = useState('working');
    const [startDate, setStartDate] = useState('');
    const [endDate, setEndDate] = useState('');
    const [frequency, setFrequency] = useState('weekdays');
    const [weekdays, setWeekdays] = useState({});

    const handleDoctorChange = (event) => {
        setDoctor(event.target.value);
    };

    const handleChartTypeChange = (event) => {
        setChartType(event.target.value);
    };

    const handleStartDateChange = (event) => {
        setStartDate(event.target.value);
    };

    const handleEndDateChange = (event) => {
        setEndDate(event.target.value);
    };

    const handleFrequencyChange = (event) => {
        setFrequency(event.target.value);
    };

    const handleWeekdayChange = (event) => {
        const { name, checked } = event.target;
        setWeekdays({
            ...weekdays,
            [name]: checked
        });
    };

    const handleSubmit = (event) => {
        event.preventDefault();
        // Add form submission logic here
    };

    return (
        <div className="mainPage">
            <h5 className={styles.title}>Создание графика работы</h5>
            <form className={styles.chartContainer} onSubmit={handleSubmit}>
                <div className={styles.searchContainer}>
                    <label >Выберите врача:</label>
                    <select className={styles.selectItems} id="doctor-select" value={doctor} onChange={handleDoctorChange}>
                        <option value="" disabled>Выберите врача</option>
                        <option value="doctor1">Копылов Артем Вадимович</option>
                        <option value="doctor2">Нухезова Фатима Ниязовна</option>
                        <option value="doctor3">Позов Юрий Сергеевич</option>
                    </select>
                </div>
                <div className={styles.infoBlock} style={{ display: doctor ? 'block' : 'none' }}>
                    <p>Информация о враче: {doctor}</p>
                </div>
                <div className={styles.chartTypeContainer}>
                    <label >Выберите тип графика:</label>
                    <select className={styles.selectItems}  value={chartType} onChange={handleChartTypeChange}>
                        <option value="working">Рабочий</option>
                        <option value="day-off">Выходной</option>
                    </select>
                </div>
                <div className={styles.dateRangeContainer}>
                    <label >Дата начала:</label>
                    <input type="date" id="start-date" value={startDate} onChange={handleStartDateChange} />
                    <label htmlFor="end-date">Дата окончания:</label>
                    <input type="date" id="end-date" value={endDate} onChange={handleEndDateChange} />
                </div>
                <div className={styles.frequencyContainer}>
                    <label >Выберите периодичность:</label>
                    <select className={styles.selectItems}  value={frequency} onChange={handleFrequencyChange}>
                        <option value="weekdays">Дни недели</option>
                        <option value="alldays">Будни</option>
                    </select>
                </div>
                {frequency === 'weekdays' && (
                    <div className={styles.weekdaysContainer}>
                        {['Понедельник', 'Вторник', 'Среда', 'Четверг', 'Пятница', 'Суббота'].map(day => (
                            <div key={day} className={styles.day}>
                                <label>
                                    <input type="checkbox" name={day} checked={weekdays[day] || false} onChange={handleWeekdayChange} /> {day}
                                </label>
                                <input type="time" name={`${day}-start`} /> - <input type="time" name={`${day}-end`} />
                            </div>
                        ))}
                    </div>
                )}
                <button type="submit" className={styles.submitButton}>Создать график</button>
            </form>
        </div>
    );
};

export default AdminAddSchedule;
