import { API_BASE_URL } from "../../../apiConfig";
import React, { useEffect, useState } from 'react';
import Modal from 'react-modal';
import styles from './ManagerWitnPatients.module.css';

Modal.setAppElement('#root'); // Установите элемент приложения для улучшения доступности

const ManagerWitnPatients = () => {
    const [patients, setPatients] = useState([]);
    const [filteredPatients, setFilteredPatients] = useState([]);
    const [searchTerm, setSearchTerm] = useState("");
    const [selectedPatient, setSelectedPatient] = useState(null);
    const [showModal, setShowModal] = useState(false);

    useEffect(() => {
        fetchPatients();
    }, []);

    useEffect(() => {
        setFilteredPatients(
            patients.filter(patient =>
                `${patient.firstName} ${patient.middleName} ${patient.lastName}`.toLowerCase().includes(searchTerm.toLowerCase()) ||
                patient.phoneNum.includes(searchTerm)
            )
        );
    }, [searchTerm, patients]);

    const fetchPatients = async () => {
        try {
            const response = await fetch(`${API_BASE_URL}/api/Admins/GetAllPatients`);
            const data = await response.json();
            setPatients(data);
            setFilteredPatients(data);
        } catch (error) {
            console.error('Ошибка при получении данных:', error);
        }
    };

    const handleBlacklistPatient = async (patientId) => {
        try {
            const response = await fetch(`${API_BASE_URL}/api/Admins/BlacklistPatient?patientId=${patientId}`, {
                method: 'POST',
            });
            if (response.ok) {
                fetchPatients(); // Обновление списка пациентов
                setShowModal(false); // Закрытие модального окна после успешного добавления в ЧС
            } else {
                console.error('Ошибка при добавлении в черный список');
            }
        } catch (error) {
            console.error('Ошибка при добавлении в черный список:', error);
        }
    };

    const handleMoreInfo = (patient) => {
        setSelectedPatient(patient);
        setShowModal(true);
    };

    return (
        <div className="mainPage">
            <h4 className="title">Список пациентов</h4>
            <div className="search-bar">
                <input
                    type="text"
                    className="search-input"
                    placeholder="Поиск по имени или номеру телефона..."
                    value={searchTerm}
                    onChange={(e) => setSearchTerm(e.target.value)}
                />
            </div>
            {filteredPatients.map((patient) => (
                <div key={patient.patientID} className="formsDoc">
                    <div className="patient-card">
                        <div className="patient-avatar">
                            <div className="avatar-img"/>
                        </div>
                        <div className="patient-info">
                            <p><strong>{`${patient.firstName} ${patient.middleName} ${patient.lastName}`}</strong></p>
                            <p><strong>Телефон:</strong> {patient.phoneNum} (ID: {patient.patientID})</p>
                            <p><strong>Email:</strong> {patient.email}</p>
                            <p><strong>Статус:</strong> {patient.isActive ? 'Активен' : 'Неактивен'}</p>
                            <div className="options">
                                <button className="menu-button" onClick={() => handleMoreInfo(patient)}>Добавить в ЧС</button>
                            </div>
                        </div>
                    </div>
                </div>
            ))}

            <Modal
                isOpen={showModal}
                onRequestClose={() => setShowModal(false)}
                contentLabel="Confirm Blacklist Patient"
                className={styles.Modal}
                overlayClassName={styles.Overlay}
            >
                <h4>Вы уверены, что хотите добавить этого пациента в черный список?</h4>
                {selectedPatient && (
                    <p>{`${selectedPatient.firstName} ${selectedPatient.middleName} ${selectedPatient.lastName}`}</p>
                )}
                <button className={styles.confirmButton} onClick={() => handleBlacklistPatient(selectedPatient.patientID)}>Да</button>
                <button  onClick={() => setShowModal(false)}>Нет</button>
            </Modal>
        </div>
    );
}

export default ManagerWitnPatients;
