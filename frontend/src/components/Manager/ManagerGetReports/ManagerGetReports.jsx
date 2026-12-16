import { API_BASE_URL } from "../../../apiConfig";
import React, { useEffect, useState } from 'react';
import {
    Chart as ChartJS,
    CategoryScale,
    LinearScale,
    BarElement,
    ArcElement,
    Title,
    Tooltip,
    Legend,
    LineElement,
    PointElement
} from 'chart.js';
import { Bar, Doughnut, Line } from 'react-chartjs-2';
import axios from 'axios';
import styles from './ManagerGetReports.module.css';

ChartJS.register(
    CategoryScale,
    LinearScale,
    BarElement,
    ArcElement,
    Title,
    Tooltip,
    Legend,
    LineElement,
    PointElement
);



const ManagerGetReports = () => {
    const [doctorLoadData, setDoctorLoadData] = useState(null);
    const [doctorPopularityData, setDoctorPopularityData] = useState(null);
    const [serviceFrequencyData, setServiceFrequencyData] = useState(null);
    const [startDate, setStartDate] = useState("");
    const [endDate, setEndDate] = useState("");
    const [loading, setLoading] = useState(false);

    const fetchReports = async () => {
        setLoading(true);
        try {
            const [loadResponse, popularityResponse, frequencyResponse] = await Promise.all([
                axios.get(`${API_BASE_URL}/api/Manager/GetDoctorLoadPercentage`, { params: { startDate, endDate } }),
                axios.get(`${API_BASE_URL}/api/Manager/GetDoctorPopularity`, { params: { startDate, endDate } }),
                axios.get(`${API_BASE_URL}/api/Manager/GetServiceFrequency`, { params: { startDate, endDate } })
            ]);

            setDoctorLoadData({
                labels: loadResponse.data.map(d => d.doctorName),
                datasets: [
                    {
                        label: 'Процент загруженности',
                        data: loadResponse.data.map(d => d.loadPercentage),
                        backgroundColor: 'rgba(54, 162, 235, 0.6)',
                    },
                ],
            });

            setDoctorPopularityData({
                labels: popularityResponse.data.map(d => d.doctorName),
                datasets: [
                    {
                        label: 'Популярность врачей',
                        data: popularityResponse.data.map(d => d.popularity),
                        backgroundColor: 'rgba(75, 192, 192, 0.6)',
                    },
                ],
            });

            setServiceFrequencyData({
                labels: frequencyResponse.data.map(d => d.serviceName),
                datasets: [
                    {
                        label: 'Частота услуг',
                        data: frequencyResponse.data.map(d => d.frequency),
                        backgroundColor: 'rgba(153, 102, 255, 0.6)',
                    },
                ],
            });
        } catch (error) {
            console.error('Ошибка при получении данных отчетов:', error);
        } finally {
            setLoading(false);
        }
    };

    useEffect(() => {
        if (startDate && endDate) {
            fetchReports();
        }
    }, [startDate, endDate]);

    return (
        <div className="mainPage">
            <h2 className={styles.title}>Отчеты</h2>
            <div className={styles.dateRange}>
                <div className={styles.dateInput}>
                    <label>Начальная дата:</label>
                    <input type="date" value={startDate} onChange={(e) => setStartDate(e.target.value)} />
                </div>
                <div className={styles.dateInput}>
                    <label>Конечная дата:</label>
                    <input type="date" value={endDate} onChange={(e) => setEndDate(e.target.value)} />
                </div>
            </div>
            {loading ? (
                <p>Loading...</p>
            ) : (
                <>
                    <div className={styles.chartWrapper}>
                        <div className={`${styles.chartContainer} ${!doctorLoadData && styles.emptyChart}`}>
                            <h3>Процент загруженности врачей</h3>
                            {doctorLoadData && <Bar data={doctorLoadData} options={{ responsive: true }} width={500} height={350} />}
                        </div>
                    </div>
                    <div className={styles.chartWrapper}>
                        <div className={`${styles.chartContainer} ${!doctorPopularityData && styles.emptyChart}`}>
                            <h3>Популярность врачей</h3>
                            {doctorPopularityData && <Doughnut data={doctorPopularityData} options={{ responsive: true }} width={350} height={350} />}
                        </div>
                    </div>
                    <div className={styles.chartWrapper}>
                        <div className={`${styles.chartContainer} ${!serviceFrequencyData && styles.emptyChart}`}>
                            <h3>Частота услуг</h3>
                            {serviceFrequencyData && <Line data={serviceFrequencyData} options={{ responsive: true }} width={600} height={350} />}
                        </div>
                    </div>
                </>
            )}
        </div>
    );
}

export default ManagerGetReports;
