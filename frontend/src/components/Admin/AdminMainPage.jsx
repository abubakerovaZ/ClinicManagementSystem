import { API_BASE_URL } from "../../apiConfig";
import React, { useState, useEffect } from 'react';
import axios from 'axios';
import './AdminMainPage.css';



const doctorsData = [
    { id: 5, name: 'Юрий Позов Сергеевич', status: 'offline' },
    { id: 6, name: 'Артем Копылов Вадимович', status: 'offline' },
    { id: 7, name: 'Фатима Нухезова Ниязовна', status: 'offline' },
];

const allPatients = [
    { id: 7, name: "Иванов Иван Иванович", phone: "+996501123456" },
    { id: 9, name: "Петров Петр Петрович", phone: "+996556654321" },
    { id: 10, name: "Терминов Термин Терминович", phone: "+996778456789" },
    { id: 11, name: "Умарова Ульяна Улукбековна", phone: "+996775222111" },
    { id: 12, name: "Шамильева Шахзода Шамильевна", phone: "+996558454545" }
];

const AdminMainPage = () => {
    const [searchQuery, setSearchQuery] = useState('');
    const [filteredPatients, setFilteredPatients] = useState([]);
    const [patientsInClinic, setPatientsInClinic] = useState([]);
    const [doctors, setDoctors] = useState([]);
    const [onlineDoctors, setOnlineDoctors] = useState([]);

    useEffect(() => {
        fetchPatientsInClinic();
        fetchDoctors();
    }, []);

    useEffect(() => {
        if (searchQuery) {
            const result = allPatients.filter(patient =>
                patient.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
                patient.phone.includes(searchQuery)
            );
            setFilteredPatients(result);
        } else {
            setFilteredPatients([]);
        }
    }, [searchQuery]);

    const fetchPatientsInClinic = async () => {
        try {
            const response = await axios.get(`${API_BASE_URL}/api/PatientAttendance/clinic`);
            const patientsInClinicData = response.data.map(pa => {
                const patientDetails = allPatients.find(p => p.id === pa.patientId);
                return {
                    ...pa,
                    patientName: patientDetails ? patientDetails.name : 'Unknown',
                    patientPhone: patientDetails ? patientDetails.phone : 'Unknown'
                };
            });
            setPatientsInClinic(patientsInClinicData);
        } catch (error) {
            console.error('Error fetching patients in clinic:', error);
        }
    };

    const fetchDoctors = () => {
        setDoctors(doctorsData);
        setOnlineDoctors(doctorsData.filter(doctor => doctor.status === 'online'));
    };

    const handleMarkArrival = async (patient) => {
        try {
            await axios.post(`${API_BASE_URL}/api/PatientAttendance/arrival`, {
                PatientId: patient.id,
                ArrivalTime: new Date().toISOString(), // Добавляем время прибытия
                DepartureTime: null
            });
            fetchPatientsInClinic();
        } catch (error) {
            console.error('Error marking arrival:', error);
        }
    };

    const handleMarkDeparture = async (id) => {
        try {
            await axios.post(`${API_BASE_URL}/api/PatientAttendance/${id}/departure`);
            fetchPatientsInClinic(); // Обновление списка пациентов после отметки ухода
        } catch (error) {
            console.error('Error marking departure:', error);
        }
    };

    const handleViewRecord = (id) => {
        alert(`Переход в мед карту пациента с ID: ${id}`);
    };

    return (
        <div className="mainPage">
            <div className="search-row">
                <h4>Главная страница</h4>
                <div className="search-container">

                    <input
                        type="text"
                        placeholder="Поиск по имени или номеру..."
                        value={searchQuery}
                        onChange={(e) => setSearchQuery(e.target.value)}
                    />
                    {searchQuery && filteredPatients.length > 0 && (
                        <div className="patient-card">
                            {filteredPatients.map(patient => (
                                <div key={patient.id}>
                                    <p>{patient.name} ({patient.phone})</p>
                                    <button className="tabBtn" onClick={() => handleMarkArrival(patient)}>Отметить
                                        приход
                                    </button>
                                    <button className="tabBtn" onClick={() => handleViewRecord(patient.id)}>Перейти в
                                        АК
                                    </button>
                                    <button className="tabBtn" onClick={() => handleMarkDeparture(patient.id)}>Отметить
                                        уход
                                    </button>
                                </div>
                            ))}
                        </div>
                    )}
                </div>
            </div>
            <div className="tables-row">
                <div className="patients-table">
                    <h4>Пациенты в клинике</h4>
                    <table>
                        <thead>
                        <tr>
                            <th>#</th>
                            <th>ФИО пациента</th>
                            <th>Номер телефона</th>
                            <th>Время прибытия</th>
                            <th>Отметить уход</th>
                            <th>Просмотреть АК</th>
                        </tr>
                        </thead>
                        <tbody>
                        {patientsInClinic.map((patient, index) => (
                            <tr key={patient.id}>
                                <td>{index + 1}</td>
                                <td>{patient.patientName}</td>
                                <td>{patient.patientPhone}</td>
                                <td>{new Date(patient.arrivalTime).toLocaleTimeString()}</td>
                                <td>
                                    <button className="tabBtn" onClick={() => handleMarkDeparture(patient.id)}>Отметить уход</button>
                                </td>
                                <td>
                                    <button className="tabBtn" onClick={() => handleViewRecord(patient.id)}>Просмотреть АК</button>
                                </td>
                            </tr>
                        ))}
                        </tbody>
                    </table>
                </div>
                <div className="doctors-table">
                    <h4>Врачи в клинике</h4>
                    <table>
                        <thead>
                        <tr>
                            <th>#</th>
                            <th>ФИО врача</th>
                            <th>Статус</th>
                        </tr>
                        </thead>
                        <tbody>
                        {doctors.map((doctor, index) => (
                            <tr key={doctor.id}>
                                <td>{index + 1}</td>
                                <td>{doctor.name}</td>
                                <td>{doctor.status}</td>
                            </tr>
                        ))}
                        </tbody>
                    </table>
                </div>
            </div>
        </div>
    );
};

export default AdminMainPage;
