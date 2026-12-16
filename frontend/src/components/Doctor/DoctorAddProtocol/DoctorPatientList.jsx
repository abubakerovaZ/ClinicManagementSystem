import { API_BASE_URL } from "../../../apiConfig";
import React, { useState, useEffect } from 'react';
import axios from 'axios';
import './DoctorPatientList.css';
import DocProtocolsAccordion from './DocProtocolsAccordion';
import CreateProtocolForm from './CreateProtocolForm';



const DoctorPatientList = () => {
    const [selectedPatient, setSelectedPatient] = useState(null);
    const [activeTab, setActiveTab] = useState('Данные пациента');
    const [patientInfo, setPatientInfo] = useState({});
    const [isCreatingProtocol, setIsCreatingProtocol] = useState(false);
    const [newProtocol, setNewProtocol] = useState(null);
    const [patientData, setPatientData] = useState([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState(null);

    useEffect(() => {
        const fetchPatients = async () => {
            try {
                const response = await axios.get(`${API_BASE_URL}/api/Admins/GetAllPatients`);
                setPatientData(response.data);
            } catch (error) {
                setError(error);
            } finally {
                setLoading(false);
            }
        };

        fetchPatients();
    }, []);

    const handleMoreInfo = (patient) => {
        setSelectedPatient(patient);
        setPatientInfo(patient);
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

    const handleCreateProtocol = () => {
        setIsCreatingProtocol(true);
    };

    const handleSaveProtocol = (savedProtocol) => {
        setNewProtocol(savedProtocol);
        setIsCreatingProtocol(false);
    };

    const handleBack = () => {
        setIsCreatingProtocol(false);
    };

    if (loading) {
        return <p>Loading...</p>;
    }

    if (error) {
        return <p>Error: {error.message}</p>;
    }

    if (selectedPatient && isCreatingProtocol) {
        return (
            <div className='protocolCreationPage'>
                <div className="back-link">
                    <a href="#" onClick={handleBack}>Назад</a>
                </div>
                <CreateProtocolForm doctorId={5} patientId={selectedPatient.patientID} patientName={`${selectedPatient.firstName} ${selectedPatient.middleName} ${selectedPatient.lastName}  `} onSave={handleSaveProtocol} />

            </div>
        );
    }

    if (selectedPatient) {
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
                        <p>ID: {`${selectedPatient.patientID}`}</p>
                    </div>
                </div>

                <div className="tabs">
                    {['Данные пациента', 'Доп информация', 'Протоколы'].map(tab => (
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
                                <input type="text" name="phone" value={patientInfo.phone} onChange={handleInputChange}/>
                            </div>
                            <div className="form-group">
                                <label><strong>Пол:</strong></label>
                                <input type="text" name="gender" value={patientInfo.gender} onChange={handleInputChange}/>
                            </div>
                            <div className="form-group">
                                <label><strong>Дата рождения:</strong></label>
                                <input type="text" name="dateOfBirth" value={patientInfo.dateOfBirth} onChange={handleInputChange}/>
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
                        </div>
                    )}
                    {activeTab === 'Протоколы' && (
                        <div>
                            <DocProtocolsAccordion patientId={selectedPatient.patientID}/>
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
                <input type="text" className="search-input" placeholder="Поиск..." />

            </div>
            {patientData.map((patient) => (
                <div key={patient.patientID} className="formsDoc">
                    <div className="patient-card">
                        <div className="patient-avatar">
                            <div className="avatar-img"/>
                        </div>
                        <div className="patient-info">
                            <p><strong>{`${patient.firstName} ${patient.middleName} ${patient.lastName}  `}</strong></p>
                            <p><strong>Телефон:</strong> {patient.phoneNum} (ID: {patient.patientID})</p>
                            <p><strong>Email:</strong> {patient.email}</p>
                            <p><strong>Статус:</strong> {patient.isActive ? "Активен" : "Неактивен"}</p>
                            <div className="options">
                                <button onClick={() => handleMoreInfo(patient)} className="menu-button">Подробнее
                                </button>
                                <button className="menu-button" onClick={() => {
                                    handleMoreInfo(patient);
                                    handleCreateProtocol()
                                }}>Создать протокол
                                </button>
                                <button className="menu-button">Создать рекомендации
                                </button>
                            </div>
                        </div>
                    </div>
                </div>
            ))}
        </div>
    );
};

export default DoctorPatientList;
