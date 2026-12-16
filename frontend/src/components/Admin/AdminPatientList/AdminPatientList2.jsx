import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import './AdminPatientList.css';
import ProtocolsAccordion from './ProtocolsAccordion';
import PatientRecords from './PatientRecords/PatientRecords';

const AdminPatientList = () => {
    const navigate = useNavigate();
    const [selectedPatient, setSelectedPatient] = useState(null);
    const [activeTab, setActiveTab] = useState('Данные пациента');
    const [patientInfo, setPatientInfo] = useState({});

    const patientData = [
        {
            id: 7,
            firstName: "Иванов",
            middleName: "Иван",
            lastName: "Иванович",
            phone: "+(996) 501 123456",
            email: "ivanov@gmail.com",
            status: "Активен",
            gender: "male",
            dateOfBirth: "2003-05-28"
        },
        {
            id: 8,
            firstName: "Петров",
            middleName: "Петр",
            lastName: "Петрович",
            phone: "+(996) 501 123456",
            email: "petrov@gmail.com",
            status: "Активен",
            gender: "male",
            dateOfBirth: "2003-05-12"
        }
    ];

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

    const handleSaveChanges = () => {
        // Implement save changes logic here
        alert('Изменения сохранены');
    };

    const handleArchivePatient = () => {
        // Implement archive patient logic here
        alert('Пациент добавлен в архив');
    };

    const handleDeletePatient = () => {
        // Implement delete patient logic here
        alert('Пациент удален из базы данных');
        setSelectedPatient(null);
    };

    if (selectedPatient) {
        return (
            <div className='patientDetailPage'>

                <div className="back-link">
                    {/* eslint-disable-next-line jsx-a11y/anchor-is-valid */}
                    <a href="#" onClick={() => setSelectedPatient(null)}>Назад</a>
                </div>
                <div className="patient-card selected">
                    <div className="patient-avatar">
                        {/* Пример ссылки на изображение. Замените на реальную ссылку */}
                        <div className="avatar-img"/>
                    </div>
                    <div className="patient-info">
                        <p>
                            <strong>{`${selectedPatient.firstName} ${selectedPatient.middleName} ${selectedPatient.lastName}  `}</strong>
                        </p>
                        <p>
                            ID: {`${setSelectedPatient.id}  `}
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
                                <input type="text" name="firstNname" value={patientInfo.firstName} onChange={handleInputChange}/>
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
                                <input type="text" name="dateOfBirth" value={patientInfo.dateOfBirth}
                                       onChange={handleInputChange}/>
                            </div>
                            <div className="button-group">
                                <button onClick={handleSaveChanges} className="save-button">Сохранить изменения</button>
                                <div className="right-buttons">
                                    <button onClick={handleArchivePatient} className="archive-button">Добавить в архив
                                    </button>
                                    <button onClick={handleDeletePatient} className="delete-button">Удалить пациента
                                    </button>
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
                                    {/* Добавьте больше вариантов по мере необходимости */}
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
                                    {/* Добавьте больше вариантов по мере необходимости */}
                                </select>
                            </div>
                            <div className="button-group">
                                <button onClick={handleSaveChanges} className="save-button">Сохранить изменения</button>
                            </div>
                        </div>
                    )}
                    {activeTab === 'Протоколы' && (
                        <div>
                            <ProtocolsAccordion patientId={selectedPatient.id}/>
                        </div>
                    )}
                    {activeTab === 'Расписание приемов' && (
                        <div>
                            <PatientRecords patientId={selectedPatient.id}/>
                        </div>
                    )}
                    {activeTab === 'История приемов' && (
                        <div>
                        <p>История приемов пациента...</p>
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
                <div className="add-button">
                    <button className="add-btn">
                        {/* eslint-disable-next-line jsx-a11y/anchor-is-valid */}
                        <a href="#" onClick={() => navigate('/admin/adminPatientList/add')}>+ Добавить пациента</a>
                    </button>
                </div>
            </div>
            {patientData.map((patient) => (
                <div key={patient.id} className="formsDoc">
                    <div className="patient-card">
                        <div className="patient-avatar">
                            {/* Пример ссылки на изображение. Замените на реальную ссылку */}
                            <div className="avatar-img"/>
                        </div>
                        <div className="patient-info">
                            <p><strong>{`${patient.firstName} ${patient.middleName} ${patient.lastName}  `}</strong></p>
                            <p><strong>Телефон:</strong> {patient.phone} (ID: {patient.id})</p>
                            <p><strong>Email:</strong> {patient.email}</p>
                            <p><strong>Статус:</strong> {patient.status}</p>
                            <div className="options">
                                <button onClick={() => handleMoreInfo(patient)} className="menu-button">Подробнее
                                </button>
                                {/* eslint-disable-next-line jsx-a11y/anchor-is-valid */}
                                <a href="#" className="menu-button">Редактировать</a>
                                {/* eslint-disable-next-line jsx-a11y/anchor-is-valid */}
                                <a href="#" className="menu-button">Удалить</a>
                            </div>
                        </div>

                    </div>
                </div>
            ))}
        </div>
    );
};

export default AdminPatientList;
