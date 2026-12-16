import { API_BASE_URL } from "../../../apiConfig";
import React, { useState, useEffect, useRef } from 'react';
import axios from 'axios';
import { useReactToPrint } from 'react-to-print';
import { useNavigate } from 'react-router-dom';
import Modal from 'react-modal';
import './AdminPatientList.css';
import ProtocolsAccordion from './ProtocolsAccordion';
import PatientRecords from './PatientRecords/PatientRecords';



Modal.setAppElement('#root');

const AdminPatientList = () => {
    const navigate = useNavigate();
    const [patients, setPatients] = useState([]);
    const [selectedPatient, setSelectedPatient] = useState(null);
    const [activeTab, setActiveTab] = useState('Данные пациента');
    const [patientInfo, setPatientInfo] = useState({});
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState(null);
    const [performedProcedures, setPerformedProcedures] = useState([]);
    const printRef = useRef(null);
    const [filteredPatients, setFilteredPatients] = useState([]);
    const [searchTerm, setSearchTerm] = useState("");

    useEffect(() => {
        const fetchPatients = async () => {
            try {
                const response = await axios.get(`${API_BASE_URL}/api/Admins/GetAllPatients`);
                setPatients(response.data);
                setFilteredPatients(response.data);
            } catch (error) {
                setError(error);
            } finally {
                setLoading(false);
            }
        };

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

    const fetchPerformedProcedures = async (patientId) => {
        setLoading(true);
        try {
            const response = await axios.get(`${API_BASE_URL}/api/Admins/GetPerformedProceduresByPatientId/${patientId}`);
            setPerformedProcedures(response.data);
        } catch (error) {
            setError(error);
        } finally {
            setLoading(false);
        }
    };

    const handleMoreInfo = (patient) => {
        setSelectedPatient(patient);
        setPatientInfo(patient);
        fetchPerformedProcedures(patient.patientID);
    };

    const handleTabClick = (tab) => {
        setActiveTab(tab);
    };

    const handleInputChange = (e) => {
        const { name, value } = e.target;
        setPatientInfo(prevState => ({
            ...prevState,
            [name]: value
        }));
    };

    const handleSaveChanges = () => {
        alert('Изменения сохранены');
    };

    const handleArchivePatient = () => {
        alert('Пациент добавлен в архив');
    };

    const handleDeletePatient = () => {
        alert('Пациент добавлен в архив');
        setSelectedPatient(null);
    };

    const handlePrint = useReactToPrint({
        content: () => printRef.current,
    });

    const renderProceduresForDate = (date, procedures, index) => {
        const totalAmount = procedures.reduce((sum, procedure) => sum + (procedure.servicePrice * procedure.quantity), 0);

        return (
            <div key={index} className="performed-procedures" ref={printRef}>
                <h4>{date}</h4>
                <p><strong>Пациент:</strong> {`${selectedPatient.firstName} ${selectedPatient.middleName} ${selectedPatient.lastName}`}</p>
                <table className="procedures-table">
                    <thead>
                    <tr>
                        <th>Наименование</th>
                        <th>Количество</th>
                        <th>Цена</th>
                        <th>Заметки</th>
                        <th>Итог</th>
                    </tr>
                    </thead>
                    <tbody>
                    {procedures.map((procedure) => (
                        <tr key={procedure.id}>
                            <td>{procedure.serviceName}</td>
                            <td>{procedure.quantity}</td>
                            <td>{procedure.servicePrice}</td>
                            <td>{procedure.notes || 'Нет заметок'}</td>
                            <td>{procedure.servicePrice * procedure.quantity}</td>
                        </tr>
                    ))}
                    <tr>
                        <td colSpan="4" className="total">Итого:</td>
                        <td>{totalAmount}</td>
                    </tr>
                    </tbody>
                </table>
                <div className="actions">
                    <button onClick={handlePrint} className='btnRecordHistories'>Отобразить чек</button>
                </div>
            </div>
        );
    };

    const groupProceduresByDate = (procedures) => {
        const grouped = procedures.reduce((acc, procedure) => {
            const date = new Date(procedure.performedDate).toLocaleDateString();
            if (!acc[date]) {
                acc[date] = [];
            }
            acc[date].push(procedure);
            return acc;
        }, {});

        return grouped;
    };

    if (loading) {
        return <p>Loading...</p>;
    }

    if (error) {
        return <p>Error: {error.message}</p>;
    }

    if (selectedPatient) {
        const groupedProcedures = groupProceduresByDate(performedProcedures);

        return (
            <div className='patientDetailPage'>
                <div className="back-link">
                    <a href="#" onClick={() => setSelectedPatient(null)}>Назад</a>
                </div>
                <div className="patient-card selected">
                    <div className="patient-avatar">
                        <div className="avatar-img"/>
                    </div>
                    <div className="patient-info">
                        <p>
                            <strong>{`${selectedPatient.firstName} ${selectedPatient.middleName} ${selectedPatient.lastName}  `}</strong>
                        </p>
                        <p>
                            ID: {`${selectedPatient.patientID}  `}
                        </p>
                    </div>
                </div>
                <div className="tabs">
                    {['Данные пациента', 'Доп информация', 'Протоколы', 'Расписание приемов', 'История приемов'].map(tab => (
                        <button
                            key={tab}
                            className={activeTab === tab ? 'active' : ''}
                            onClick={() => handleTabClick(tab)}
                        >
                            {tab}
                        </button>
                    ))}
                </div>
                <div className="tabContent">
                    {activeTab === 'Данные пациента' && (
                        <div className="patient-info-form">
                            <div className="form-group">
                                <label><strong>Имя:</strong></label>
                                <input type="text" name="firstName" value={patientInfo.firstName} onChange={handleInputChange}/>
                            </div>
                            <div className="form-group">
                                <label><strong>Фамилия:</strong></label>
                                <input type="text" name="middleName" value={patientInfo.middleName} onChange={handleInputChange}/>
                            </div>
                            <div className="form-group">
                                <label><strong>Отчество:</strong></label>
                                <input type="text" name="lastName" value={patientInfo.lastName} onChange={handleInputChange}/>
                            </div>
                            <div className="form-group">
                                <label><strong>Телефон:</strong></label>
                                <input type="text" name="phoneNum" value={patientInfo.phoneNum} onChange={handleInputChange}/>
                            </div>
                            <div className="form-group">
                                <label><strong>Пол:</strong></label>
                                <input type="text" name="gender" value={patientInfo.gender} onChange={handleInputChange}/>
                            </div>
                            <div className="form-group">
                                <label><strong>Дата рождения:</strong></label>
                                <input type="text" name="dateOfBirth" value={patientInfo.dateOfBirth} onChange={handleInputChange}/>
                            </div>
                            <div className="button-group">
                                <button onClick={handleSaveChanges} className="save-button">Сохранить изменения</button>
                                <div className="right-buttons">
                                    <button onClick={handleArchivePatient} className="archive-button">Добавить в архив</button>
                                    <button onClick={handleDeletePatient} className="delete-button">Удалить пациента</button>
                                </div>
                            </div>
                        </div>
                    )}
                    {activeTab === 'Доп информация' && (
                        <div className="additional-info-form">
                            <div className="form-group">
                                <label><strong>Адрес:</strong></label>
                                <input type="text" name="address" value={patientInfo.address || ''} onChange={handleInputChange} />
                            </div>
                            <div className="form-group">
                                <label><strong>Дополнительный Телефон:</strong></label>
                                <input type="text" name="phoneNumDop" value={patientInfo.phoneNumDop || ''} onChange={handleInputChange} />
                            </div>
                            <div className="form-group">
                                <label><strong>Владелец Дополнительного Телефона:</strong></label>
                                <input type="text" name="phoneNumDopOwner" value={patientInfo.phoneNumDopOwner || ''} onChange={handleInputChange} />
                            </div>
                            <div className="form-group">
                                <label><strong>Направлен:</strong></label>
                                <select name="referredBy" value={patientInfo.referredBy || ''} onChange={handleInputChange}>
                                    <option value="">Выберите...</option>
                                    <option value="Доктор">Доктор</option>
                                    <option value="Больница">Больница</option>
                                    <option value="Друг">Друг</option>
                                </select>
                            </div>
                            <div className="form-group">
                                <label><strong>Популяция:</strong></label>
                                <input type="text" name="population" value={patientInfo.population || ''} onChange={handleInputChange} />
                            </div>
                            <div className="form-group">
                                <label><strong>Дополнительные Заболевания:</strong></label>
                                <input type="text" name="deseaseDop" value={patientInfo.deseaseDop || ''} onChange={handleInputChange} />
                            </div>
                            <div className="form-group">
                                <label><strong>Основной Врач:</strong></label>
                                <select name="primaryDoctor" value={patientInfo.primaryDoctor || ''} onChange={handleInputChange}>
                                    <option value="">Выберите...</option>
                                    <option value="Доктор Смит">Доктор Смит</option>
                                    <option value="Доктор Джонсон">Доктор Джонсон</option>
                                    <option value="Доктор Браун">Доктор Браун</option>
                                </select>
                            </div>
                            <div className="button-group">
                                <button onClick={handleSaveChanges} className="save-button">Сохранить изменения</button>
                            </div>
                        </div>
                    )}
                    {activeTab === 'Протоколы' && (
                        <div>
                            <ProtocolsAccordion patientId={selectedPatient.patientID} />
                        </div>
                    )}
                    {activeTab === 'Расписание приемов' && (
                        <div>
                            <PatientRecords patientId={selectedPatient.patientID}/>
                        </div>
                    )}
                    {activeTab === 'История приемов' && (
                        <div className="history-appointments">
                            {Object.entries(groupedProcedures).map(([date, procedures], index) => renderProceduresForDate(date, procedures, index))}
                        </div>
                    )}
                </div>
            </div>
        );
    }

    return (
        <div className='mainPage'>
            <h4 className="title">Список пациентов</h4>
            <div className="search-bar">
                <input
                    type="text"
                    className="search-input"
                    placeholder="Поиск по имени или номеру телефона..."
                    value={searchTerm}
                    onChange={(e) => setSearchTerm(e.target.value)}
                />
                <div className="add-button">
                    <button className="add-btn">
                        <a href="#" onClick={() => navigate('/admin/adminPatientList/add')}>+ Добавить пациента</a>
                    </button>
                </div>
            </div>
            {filteredPatients.map((patient) => (
                <div key={patient.patientID} className="formsDoc">
                    <div className="patient-card">
                        <div className="patient-avatar">
                            <div className="avatar-img"/>
                        </div>
                        <div className="patient-info">
                            <p><strong>{`${patient.firstName} ${patient.middleName} ${patient.lastName}  `}</strong></p>
                            <p><strong>Телефон:</strong> {patient.phoneNum} (ID: {patient.patientID})</p>
                            <p><strong>Email:</strong> {patient.email}</p>
                            <p><strong>Статус:</strong> {patient.isActive ? 'Активен' : 'Неактивен'}</p>
                            <div className="options">
                                <button onClick={() => handleMoreInfo(patient)} className="menu-button">Подробнее</button>
                                <button className="menu-button" onClick={() => handleMoreInfo(patient)}>Редактировать</button>
                            </div>
                        </div>
                    </div>
                </div>
            ))}
        </div>
    );
};

export default AdminPatientList;
