import { API_BASE_URL } from "../../../apiConfig";
import React, { useState, useEffect } from 'react';
import axios from 'axios';
import moment from 'moment';
import styles from './AdminDisplayAppointmentsPage.module.css';
import Modal from './Modal';



const doctorId = 5;
const serviceName = 'ЛФК лечебная физкультура';
const doctorName = 'Позов Юрий Сергеевич';

const AdminDisplayAppointmentsPage = () => {
    const [appointments, setAppointments] = useState([]);
    const [error, setError] = useState('');
    const [isModalOpen, setIsModalOpen] = useState(false);
    const [searchQuery, setSearchQuery] = useState('');
    const [patients, setPatients] = useState([]);

    useEffect(() => {
        fetchAppointmentsFromApi();
    }, []);

    const fetchAppointmentsFromApi = async () => {
        const exampleAppointments = [
            // Example data, replace with real data from API later
            {
                recordID: 1,
                doctorID: 5,
                patientID: 7,
                serviceID: 1,
                appointmentDate: new Date(2024, 5, 20),
                beginTime: moment().subtract(30, 'minutes').toDate(),
                endTime: moment().add(30, 'minutes').toDate(),
                notes: "Первый пациент",
                isActual: true,
                patientName: "Иванов Иван Иванович",
                slot: 1
            },
            {
                recordID: 2,
                doctorID: 5,
                patientID: 9,
                serviceID: 1,
                appointmentDate: new Date(2024, 5, 20),
                beginTime: moment().subtract(15, 'minutes').toDate(),
                endTime: moment().add(45, 'minutes').toDate(),
                notes: "Второй пациент",
                isActual: true,
                patientName: "Петров Петр Петрович",
                slot: 2
            },
            {
                recordID: 3,
                doctorID: 5,
                patientID: 10,
                serviceID: 1,
                appointmentDate: new Date(2024, 5, 20),
                beginTime: moment().toDate(),
                endTime: moment().add(60, 'minutes').toDate(),
                notes: "Третий пациент",
                isActual: true,
                patientName: "Терминов Термин Терминович",
                slot: 3
            }
        ];

        exampleAppointments.sort((a, b) => new Date(a.beginTime) - new Date(b.beginTime));

        setAppointments(exampleAppointments);
    };

    const handleSearchChange = async (e) => {
        setSearchQuery(e.target.value);
        if (e.target.value.length > 2) {
            try {
                const response = await axios.get(`${API_BASE_URL}/api/Patients/Search?query=${e.target.value}`);
                setPatients(response.data);
            } catch (error) {
                console.error('Error fetching patients:', error);
            }
        } else {
            setPatients([]);
        }
    };

    const handleAddPatientClick = () => {
        setIsModalOpen(true);
    };

    const handleCloseModal = () => {
        setIsModalOpen(false);
    };

    const handleAddPatient = (patientId) => {
        // Logic to add patient to appointment
        const newPatient = {
            recordID: appointments.length + 1,
            doctorID: 5,
            patientID: patientId,
            serviceID: 1,
            appointmentDate: new Date(),
            beginTime: new Date(),
            endTime: moment().add(1, 'hours').toDate(),
            notes: "",
            isActual: true,
            patientName: patients.find(patient => patient.id === patientId).name,
            slot: appointments.length + 1
        };
        setAppointments([...appointments, newPatient]);
        setIsModalOpen(false);
    };

    const handleRemovePatient = (recordID) => {
        setAppointments(appointments.filter(appt => appt.recordID !== recordID));
    };

    const filledSlots = appointments.length;

    return (
        <div className={styles.doctorSubTab}>
            <div className={styles.header}>
                <div className={styles.headerText}>
                    <div>{doctorName}</div>
                    <div>{serviceName}</div>
                </div>
                <button className={styles.addButton} onClick={handleAddPatientClick}>
                    Добавить пациента на прием
                </button>
            </div>
            {error && <div className={styles.error}>{error}</div>}
            <div className={styles.table}>
                {appointments.map((appt, index) => (
                    <div key={index} className={styles.tableRow}>
                        <div className={styles.occupiedSlot}>
                            <div className={styles.slotTime}>
                                {moment(appt.beginTime).format('HH:mm')}
                            </div>
                            <div className={styles.slotInfo}>
                                {appt.patientName}
                            </div>
                            <button
                                className={styles.removeButton}
                                onClick={() => handleRemovePatient(appt.recordID)}
                            >
                                Удалить
                            </button>
                        </div>
                    </div>
                ))}
            </div>

            {isModalOpen && (
                <Modal onClose={handleCloseModal}>
                    <div className={styles.modalContent}>
                        <h3>Добавить пациента на прием</h3>
                        <div className={styles.formGroup}>
                            <label>ФИО врача:</label>
                            <input type="text" value={doctorName} readOnly />
                        </div>
                        <div className={styles.formGroup}>
                            <label>Услуга:</label>
                            <input type="text" value={serviceName} readOnly />
                        </div>
                        <div className={styles.formGroup}>
                            <label>Поиск пациента:</label>
                            <input
                                type="text"
                                value={searchQuery}
                                onChange={handleSearchChange}
                                placeholder="Введите ФИО или номер"
                            />
                        </div>
                        <div className={styles.patientList}>
                            {patients.map(patient => (
                                <div
                                    key={patient.id}
                                    className={styles.patientItem}
                                    onClick={() => handleAddPatient(patient.id)}
                                >
                                    {patient.name} ({patient.phone})
                                </div>
                            ))}
                        </div>
                    </div>
                </Modal>
            )}
        </div>
    );
};
export default AdminDisplayAppointmentsPage;