import { API_BASE_URL } from "../../../../apiConfig";
import React, { useState, useEffect } from 'react';
import axios from 'axios';
import Modal from 'react-modal';
import styles from './PatientRecords.module.css'; // Импортируем CSS-модуль



const PatientRecords = ({ patientId }) => {
    const [recordsByDate, setRecordsByDate] = useState({});
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState(null);
    const [modalIsOpen, setModalIsOpen] = useState(false);
    const [recordToDelete, setRecordToDelete] = useState(null);

    useEffect(() => {
        const fetchRecords = async () => {
            try {
                console.log(`Fetching records from ${API_BASE_URL}/api/Admins/GetRecordsByPatientId/${patientId}`);
                const response = await axios.get(`${API_BASE_URL}/api/Admins/GetRecordsByPatientId/${patientId}`);
                console.log('Response:', response.data);

                // Группировка записей по дате
                const groupedRecords = response.data.reduce((acc, record) => {
                    const dateKey = record.appoinmentDate ? new Date(record.appoinmentDate).toLocaleDateString() : 'Неизвестно';
                    if (!acc[dateKey]) {
                        acc[dateKey] = [];
                    }
                    acc[dateKey].push(record);
                    return acc;
                }, {});

                setRecordsByDate(groupedRecords);
            } catch (error) {
                console.error('Ошибка при получении записей:', error);
                setError(error);
            } finally {
                setLoading(false);
            }
        };

        fetchRecords();
    }, [patientId]);

    const openModal = (record) => {
        setRecordToDelete(record);
        setModalIsOpen(true);
    };

    const closeModal = () => {
        setModalIsOpen(false);
        setRecordToDelete(null);
    };
    const handleEdit = (recordID) => {
        // Логика редактирования записи
        console.log('Редактирование записи с ID:', recordID);
    };

    const handleDelete = async () => {
        if (!recordToDelete) return;

        try {
            await axios.delete(`${API_BASE_URL}/api/Admins/DeleteRecord/${recordToDelete.recordID}`);
            // Обновите состояние, чтобы удалить удаленную запись из списка
            setRecordsByDate(prevRecords => {
                const updatedRecords = { ...prevRecords };
                for (const date in updatedRecords) {
                    updatedRecords[date] = updatedRecords[date].filter(record => record.recordID !== recordToDelete.recordID);
                    if (updatedRecords[date].length === 0) {
                        delete updatedRecords[date];
                    }
                }
                return updatedRecords;
            });
            console.log('Запись успешно удалена');
        } catch (error) {
            console.error('Ошибка при удалении записи:', error);
        } finally {
            closeModal();
        }
    };

    if (loading) {
        return <p>Загрузка...</p>;
    }

    if (error) {
        return <p>Ошибка: {error.message}</p>;
    }

    return (
        <div>
            {Object.keys(recordsByDate).length === 0 ? (
                <p>Записей для этого пациента не найдено.</p>
            ) : (
                Object.keys(recordsByDate).map(date => (
                    <div key={date} className={styles.tableContainer}>
                        <h4>Записи на {date}</h4>
                        <table className={styles.patientRecordsTable}>
                            <thead>
                            <tr>
                                <th>Врач</th>
                                <th>Услуга</th>
                                <th>Время начала</th>
                                <th>Время окончания</th>
                                <th>Примечания</th>
                                <th>Действия</th>
                            </tr>
                            </thead>
                            <tbody>
                            {recordsByDate[date].map(record => (
                                <tr key={record.recordID}>
                                    <td>{record.doctor.firstName} {record.doctor.lastName}</td>
                                    <td>{record.service.serviceName}</td>
                                    <td>{record.beginTime ? record.beginTime.slice(0, 5) : 'Н/Д'}</td>
                                    <td>{record.endTime ? record.endTime.slice(0, 5) : 'Н/Д'}</td>
                                    <td>{record.notes}</td>
                                    <td>
                                        <button className={styles.actionButton} onClick={() => handleEdit(record.recordID)}>Редактировать</button>
                                        <button className={styles.actionButton} onClick={() => openModal(record)}>Удалить</button>
                                    </td>
                                </tr>
                            ))}
                            </tbody>
                        </table>
                    </div>
                ))
            )}
            <Modal
                isOpen={modalIsOpen}
                onRequestClose={closeModal}
                contentLabel="Подтверждение удаления"
                className={styles.modal}
                overlayClassName={styles.modalOverlay}
            >
                <h2>Вы уверены, что хотите удалить эту запись?</h2>
                {recordToDelete && (
                    <div>
                        <p>Врач: {recordToDelete.doctor.firstName} {recordToDelete.doctor.lastName}</p>
                        <p>Услуга: {recordToDelete.service.serviceName}</p>
                        <p>Время начала: {recordToDelete.beginTime ? recordToDelete.beginTime.slice(0, 5) : 'Н/Д'}</p>
                        <p>Время окончания: {recordToDelete.endTime ? recordToDelete.endTime.slice(0, 5) : 'Н/Д'}</p>
                    </div>
                )}
                <button className={styles.confirmButton} onClick={handleDelete}>Удалить</button>
                <button className={styles.cancelButton} onClick={closeModal}>Отмена</button>
            </Modal>
        </div>
    );
};

export default PatientRecords;
