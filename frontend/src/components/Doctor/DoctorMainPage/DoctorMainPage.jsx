import { API_BASE_URL } from "../../../apiConfig";
import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import axios from 'axios';
import styles from './DoctorMainPage.module.css'; // Импортируем CSS-модуль
import Modal from './Modal';



const DoctorMainPage = ({ doctorId = 5 }) => {
    const [currentTab, setCurrentTab] = useState('current');
    const [records, setRecords] = useState([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState(null);
    const [isModalOpen, setIsModalOpen] = useState(false);
    const [selectedRecord, setSelectedRecord] = useState(null);
    const [isConsultation, setIsConsultation] = useState(false);
    const navigate = useNavigate();

    useEffect(() => {
        const fetchRecords = async () => {
            setLoading(true);
            try {
                const response = await axios.get(`${API_BASE_URL}/api/Admins/GetRecordsByDoctorId/${doctorId}`);
                const fetchedRecords = response.data;
                const recordsWithStatus = await Promise.all(fetchedRecords.map(async record => {
                    const status = await getPatientStatus(record.patientID);
                    return { ...record, status };
                }));
                setRecords(recordsWithStatus);
                setError(null);
            } catch (error) {
                setError(error);
            } finally {
                setLoading(false);
            }
        };

        fetchRecords();
    }, [doctorId, currentTab]);

    const getPatientStatus = async (patientId) => {
        try {
            const response = await axios.get(`${API_BASE_URL}/api/PatientAttendance/GetStatus/${patientId}`);
            return response.data.status;
        } catch (error) {
            console.error('Error fetching patient status:', error);
            return 'NotInClinic';
        }
    };

    const now = new Date();
    const currentRecords = records.filter(record => {
        const appointmentDate = new Date(record.appoinmentDate);
        const beginTime = new Date(appointmentDate);
        const endTime = new Date(appointmentDate);
        const [beginHour, beginMinute] = record.beginTime.split(':');
        const [endHour, endMinute] = record.endTime.split(':');
        beginTime.setHours(beginHour, beginMinute);
        endTime.setHours(endHour, endMinute);
        return beginTime <= now && now <= endTime;
    });

    const formatTime = (time) => {
        const [hour, minute] = time.split(':');
        return `${hour}:${minute}`;
    };

    const handleConductProcedure = (record) => {
        setSelectedRecord(record);
        setIsConsultation(record.service.serviceName === 'Консультация');
        setIsModalOpen(true);
    };

    const closeModal = () => {
        setIsModalOpen(false);
        setSelectedRecord(null);
    };

    const saveProcedure = async (notes) => {
        try {
            const performedProcedureDto = {
                Id: selectedRecord.recordID,
                DoctorId: selectedRecord.doctorID,
                PatientId: selectedRecord.patientID,
                ServiceId: selectedRecord.serviceID,
                ServicePrice: selectedRecord.service.servicePrice,
                Quantity: '1',
                Notes: notes,
                Status: 'Completed',
                PerformedDate: new Date(),
                PerformedTime: new Date().toTimeString().split(' ')[0]
            };

            await axios.post(`${API_BASE_URL}/api/Doctor/CreatePerformedProcedure`, performedProcedureDto);

            closeModal();
        } catch (error) {
            console.error('Error saving procedure:', error);
            alert('Ошибка при сохранении процедуры');
        }
    };

    const createProtocol = () => {
        if (selectedRecord) {
            navigate(`create-protocol/${selectedRecord.doctorID}/${selectedRecord.patientID}`);
        }
    };

    const createRecommendations = () => {
        if (selectedRecord) {
            navigate(`recommendations/${selectedRecord.doctorID}/${selectedRecord.patientID}`);
        }
    };

    const handleNavigateToDetails = (patientId) => {
        navigate(`patient/${patientId}`);
    };

    const AppointmentCard = ({ record }) => (
        <div className={styles.appointmentCard}>
            <div className={styles.appointmentDetails}>
                <div className={styles.appointmentTime}>
                    <span>{formatTime(record.beginTime)} - {formatTime(record.endTime)}</span>
                </div>
                <div className={styles.patientInfo}>
                    <span className={styles.patientName}>{record.patient?.firstName} {record.patient?.lastName}</span>
                    <span>{record.patient?.phoneNum}</span>
                </div>
                <span className={record.status === "Inclinic" ? styles.statusInClinic : styles.statusNotInClinic}>
                    {record.status}
                </span>
            </div>
            <div className={styles.appointmentActions}>
                <button onClick={() => handleNavigateToDetails(record.patientID)}>Перейти в АК</button>
            </div>
            <table className={styles.servicesTable}>
                <thead>
                <tr>
                    <th style={{ width: '335px' }}>Наименование</th>
                    <th style={{ width: '50px' }}>Кол-во</th>
                    <th>Заметки</th>
                    <th style={{ width: '155px' }}>Действие</th>
                </tr>
                </thead>
                <tbody>
                <tr>
                    <td>{record.service?.serviceName}</td>
                    <td>1</td>
                    <td>{record.notes || 'Нет заметок'}</td>
                    <td>
                        <button onClick={() => handleConductProcedure(record)}>Провести</button>
                    </td>
                </tr>
                </tbody>
            </table>
        </div>
    );

    if (loading) {
        return <p>Loading...</p>;
    }

    if (error) {
        return <p>Error: {error.message}</p>;
    }

    return (
        <div className='mainPage'>
            <div className={styles.mainDocPage}>
                <h2>Главная страница Доктора</h2>
                <div className={styles.tabs}>
                    <button className={currentTab === 'current' ? styles.active : ''} onClick={() => setCurrentTab('current')}>Текущие записи</button>
                    <button className={currentTab === 'all' ? styles.active : ''} onClick={() => setCurrentTab('all')}>Все записи</button>
                </div>
                {currentTab === 'current' && (
                    <div className={styles.docCurrentApoinment}>
                        <h3>Текущие записи</h3> <span className={styles.dateToday}>{new Date().toLocaleDateString()}</span>
                        {currentRecords.length === 0 ? (
                            <p>Нет текущих записей.</p>
                        ) : (
                            currentRecords.map(record => (
                                <AppointmentCard key={record.recordID} record={record} />
                            ))
                        )}
                    </div>
                )}
                {currentTab === 'all' && (
                    <div className={styles.docAllApoinment}>
                        <h3>Все записи</h3> <span className={styles.dateToday}>{new Date().toLocaleDateString()}</span>
                        {records.length === 0 ? (
                            <p>Нет записей.</p>
                        ) : (
                            records.map(record => (
                                <AppointmentCard key={record.recordID} record={record} />
                            ))
                        )}
                    </div>
                )}
                <Modal
                    isOpen={isModalOpen}
                    onClose={closeModal}
                    onSave={saveProcedure}
                    record={selectedRecord}
                    isConsultation={isConsultation}
                    onCreateProtocol={createProtocol}
                    onCreateRecommendations={createRecommendations}
                />
            </div>
        </div>
    );
};

export default DoctorMainPage;
