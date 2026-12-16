import axios from "axios";
import { API_BASE_URL } from "../../../apiConfig";
import React, { useState, useEffect } from 'react';
import moment from 'moment';
import './ModalForm.css';

const ModalForm = ({ isOpen, onClose, onSave, onDelete, event, doctors, patients, services }) => {
    const [formEvent, setFormEvent] = useState(event);
    const [patientSearch, setPatientSearch] = useState('');
    const [filteredPatients, setFilteredPatients] = useState([]);
    const [showDropdown, setShowDropdown] = useState(false);
    const [selectedPatient, setSelectedPatient] = useState(null);
    const [showCreateButton, setShowCreateButton] = useState(false);
    const [error, setError] = useState('');
    const [showCreatePatientForm, setShowCreatePatientForm] = useState(false);

    const [newPatient, setNewPatient] = useState({
        firstName: '',
        lastName: '',
        middleName: '',
        dateOfBirth: '',
        address: '',
        phoneNum: '',
        phoneNumDop: '',
        phoneNumDopOwner: '',
        gender: '',
        population: '',
        deseaseDop: '',
        isActive: true,
        createdOn: new Date()
    });

    useEffect(() => {
        setFormEvent(event);
        setPatientSearch('');
        setFilteredPatients([]);
        setShowDropdown(false);
        setSelectedPatient(null);
        setShowCreateButton(false);
        setError('');
    }, [event, patients]);

    const handleInputChange = (e) => {
        const { name, value } = e.target;
        setFormEvent(prevState => ({
            ...prevState,
            [name]: value
        }));
    };

    const handlePatientSearchChange = (e) => {
        const { value } = e.target;
        setPatientSearch(value);
        if (value) {
            const matchedPatients = patients.filter(patient =>
                patient.name.toLowerCase().includes(value.toLowerCase())
            );
            setFilteredPatients(matchedPatients);
            setShowDropdown(true);
            setShowCreateButton(matchedPatients.length === 0);
        } else {
            setShowDropdown(false);
            setShowCreateButton(false);
        }
    };

    const handlePatientSelect = (patient) => {
        setFormEvent(prevState => ({
            ...prevState,
            patientId: patient.id
        }));
        setPatientSearch(patient.name);
        setSelectedPatient(patient);
        setFilteredPatients([]);
        setShowDropdown(false);
        setShowCreateButton(false);
    };

    const handleSave = async () => {
        if (!formEvent.patientId || !formEvent.serviceId) {
            setError('ФИО пациента и услуга не могут быть пустыми');
            setTimeout(() => setError(''), 1000);
            return;
        }

        const start = new Date(formEvent.start);
        const end = new Date(formEvent.end);

        const isExisting = await checkExistingAppointment(formEvent.patientId, start, end);

        if (isExisting) {
            setError('У пациента уже есть запись на это время');
            setTimeout(() => setError(''), 3000);
            return;
        }

        console.log("Saving Event:", formEvent);
        onSave(formEvent);
    };

    const handleDelete = () => {
        onDelete();
    };

    const handleCreatePatient = () => {
        setShowCreatePatientForm(true);
    };

    const handleNewPatientInputChange = (e) => {
        const { name, value } = e.target;
        setNewPatient(prevState => ({
            ...prevState,
            [name]: value
        }));
    };

    const handleSaveNewPatient = async () => {
        try {
            const response = await axios.post(`${API_BASE_URL}/api/Patients`, newPatient);
            const createdPatient = response.data;
            setFormEvent(prevState => ({
                ...prevState,
                patientId: createdPatient.patientID
            }));
            setSelectedPatient(createdPatient);
            setShowCreatePatientForm(false);
        } catch (error) {
            console.error('Error creating new patient:', error);
        }
    };

    if (!isOpen) return null;

    return (
        <div className="modal-overlay">
            <div className="modal-content">
                {!showCreatePatientForm ? (
                    <>
                        <h2>Запись на прием</h2>
                        {error && <p className="error-message">{error}</p>}
                        <label>Врач:</label>
                        <input type="text" value={doctors.find(doc => doc.id === formEvent.doctorId)?.name || ''} disabled />
                        <label>Пациент:</label>
                        <div className="patient-input-container">
                            <input
                                type="text"
                                value={patientSearch}
                                onChange={handlePatientSearchChange}
                                placeholder="Введите имя пациента"
                            />
                            <input
                                type="text"
                                value={selectedPatient?.phone || ''}
                                placeholder="Номер телефона"
                                disabled
                            />
                        </div>
                        {showDropdown && (
                            <ul className="patient-dropdown">
                                {filteredPatients.map(patient => (
                                    <li key={patient.id} onClick={() => handlePatientSelect(patient)}>
                                        {patient.name}
                                    </li>
                                ))}
                            </ul>
                        )}
                        {showCreateButton && (
                            <button onClick={handleCreatePatient} className="create-patient-button">Создать АК</button>
                        )}
                        <label>Услуга:</label>
                        <select name="serviceId" value={formEvent.serviceId || ''} onChange={handleInputChange}>
                            <option value="">Выберите услугу</option>
                            {services.map(service => (
                                <option key={service.id} value={service.id}>
                                    {service.name}
                                </option>
                            ))}
                        </select>
                        <label>Начало:</label>
                        <input type="text" value={moment(formEvent.start).format('HH:mm')} disabled />
                        <label>Конец:</label>
                        <input type="text" value={moment(formEvent.end).format('HH:mm')} disabled />
                        <div className="button-group">
                            <button className="btnSave" onClick={handleSave}>Сохранить</button>
                            <button className="btnCancel" onClick={onClose}>Отмена</button>
                            <button onClick={handleDelete} className="delete-button">Удалить</button>
                        </div>
                    </>
                ) : (
                    <>
                        <h2>Создание нового пациента</h2>
                        <div className="form-group">
                            <label>Имя:</label>
                            <input type="text" name="firstName" value={newPatient.firstName} onChange={handleNewPatientInputChange} />
                        </div>
                        <div className="form-group">
                            <label>Фамилия:</label>
                            <input type="text" name="lastName" value={newPatient.lastName} onChange={handleNewPatientInputChange} />
                        </div>
                        <div className="form-group">
                            <label>Отчество:</label>
                            <input type="text" name="middleName" value={newPatient.middleName} onChange={handleNewPatientInputChange} />
                        </div>
                        <div className="form-group">
                            <label>Дата рождения:</label>
                            <input type="date" name="dateOfBirth" value={newPatient.dateOfBirth} onChange={handleNewPatientInputChange} />
                        </div>
                        <div className="form-group">
                            <label>Адрес:</label>
                            <input type="text" name="address" value={newPatient.address} onChange={handleNewPatientInputChange} />
                        </div>
                        <div className="form-group">
                            <label>Телефон:</label>
                            <input type="text" name="phoneNum"
                                   value={newPatient.phoneNum}
                                   onChange={handleNewPatientInputChange}
                            />
                        </div>
                        <div className="form-group">
                            <label>Пол:</label>
                            <input
                                type="text"
                                name="gender"
                                value={newPatient.gender}
                                onChange={handleNewPatientInputChange}
                            />
                        </div>

                        <div className="button-group">
                            <button className="btnSave" onClick={handleSaveNewPatient}>Сохранить пациента</button>
                            <button className="btnCancel" onClick={() => setShowCreatePatientForm(false)}>Отмена</button>
                        </div>
                    </>
                )}
            </div>
        </div>
    );
};

const checkExistingAppointment = async (patientId, start, end) => {
    try {
        const response = await fetch(`${API_BASE_URL}/api/Admins/records`);
        const records = await response.json();

        return records.some(record =>
            record.patientID === patientId &&
            (new Date(record.appoinmentDate).toDateString() === start.toDateString()) && // Проверяем ту же дату
            (
                (start.getTime() >= new Date(record.appoinmentDate).setHours(record.beginTime.split(':')[0], record.beginTime.split(':')[1], 0) && start.getTime() < new Date(record.appoinmentDate).setHours(record.endTime.split(':')[0], record.endTime.split(':')[1], 0)) ||
                (end.getTime() > new Date(record.appoinmentDate).setHours(record.beginTime.split(':')[0], record.beginTime.split(':')[1], 0) && end.getTime() <= new Date(record.appoinmentDate).setHours(record.endTime.split(':')[0], record.endTime.split(':')[1], 0))
            )
        );
    } catch (error) {
        console.error('Error fetching events:', error);
        return false;
    }
};

export default ModalForm;
