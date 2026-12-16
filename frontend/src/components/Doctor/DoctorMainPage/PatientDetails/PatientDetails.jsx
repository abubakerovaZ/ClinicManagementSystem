import { API_BASE_URL } from "../../../../apiConfig";
import React, { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import axios from 'axios';
import './PatientDetails.css';
import DocProtocolsAccordion from './DocProtocolsAccordion';



const PatientDetails = () => {
    const { patientId } = useParams();
    const [patientInfo, setPatientInfo] = useState({});
    const [activeTab, setActiveTab] = useState('Данные пациента');
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState(null);
    const navigate = useNavigate();

    useEffect(() => {
        const fetchPatientInfo = async () => {
            try {
                const response = await axios.get(`${API_BASE_URL}/api/Admins/GetOnePatient/${patientId}`);
                setPatientInfo(response.data);
            } catch (error) {
                setError(error);
            } finally {
                setLoading(false);
            }
        };

        fetchPatientInfo();
    }, [patientId]);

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

    if (loading) {
        return <p>Loading...</p>;
    }

    if (error) {
        return <p>Error: {error.message}</p>;
    }

    return (
        <div className='patientDetailPage'>
            <div className="back-link">
                <button  className="backBtn" onClick={() => navigate(-1)}>Назад</button>
            </div>
            <div className="patient-card selected">
                <div className="patient-avatar">
                    <div className="avatar-img"/>
                </div>
                <div className="patient-info">
                    <p>
                        <strong>{`${patientInfo.firstName} ${patientInfo.middleName} ${patientInfo.lastName}`}</strong>
                    </p>
                    <p>ID: {patientInfo.patientID}</p>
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
                            <input type="text" name="firstName" value={patientInfo.firstName || ''} onChange={handleInputChange}/>
                        </div>
                        <div className="form-group">
                            <label><strong>Фамилия:</strong></label>
                            <input type="text" name="middleName" value={patientInfo.middleName || ''} onChange={handleInputChange}/>
                        </div>
                        <div className="form-group">
                            <label><strong>Отчество:</strong></label>
                            <input type="text" name="lastName" value={patientInfo.lastName || ''} onChange={handleInputChange}/>
                        </div>
                        <div className="form-group">
                            <label><strong>Телефон:</strong></label>
                            <input type="text" name="phone" value={patientInfo.phone || ''} onChange={handleInputChange}/>
                        </div>
                        <div className="form-group">
                            <label><strong>Пол:</strong></label>
                            <input type="text" name="gender" value={patientInfo.gender || ''} onChange={handleInputChange}/>
                        </div>
                        <div className="form-group">
                            <label><strong>Дата рождения:</strong></label>
                            <input type="text" name="dateOfBirth" value={patientInfo.dateOfBirth || ''} onChange={handleInputChange}/>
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
                        <DocProtocolsAccordion patientId={patientId} />
                    </div>
                )}
            </div>
        </div>
    );
};

export default PatientDetails;
