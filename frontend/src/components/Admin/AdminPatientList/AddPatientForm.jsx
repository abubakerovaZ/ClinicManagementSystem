import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import styles from './AddPatientForm.module.css';

const AddPatientForm = () => {
    const navigate = useNavigate();
    const [patientInfo, setPatientInfo] = useState({
        firstName: '',
        middleName: '',
        lastName: '',
        phone: '',
        email: '',
        status: 'Активен',
        gender: '',
        dateOfBirth: '',
        address: '',
        phoneNumDop: '',
        phoneNumDopOwner: '',
        referredBy: '',
        population: '',
        deseaseDop: '',
        primaryDoctor: ''
    });

    const handleInputChange = (e) => {
        const { name, value } = e.target;
        setPatientInfo(prevState => ({
            ...prevState,
            [name]: value
        }));
    };

    const handleSave = () => {
        // Implement save patient logic here, for example, send data to the server
        alert('Пациент добавлен');
        navigate('/admin/adminPatientList/all');
    };

    return (
        <div className='mainPage'>        <div className={styles.patientDetailPage}>
            <div className={styles.backLink}>
                <a href="#" onClick={() => navigate('/admin/adminPatientList/all')}>Список пациентов</a>
            </div>
            <div className={styles.patientCard}>
                <div className={styles.patientAvatar}>
                    <div className={styles.avatarImg}/>
                </div>
                <div className={styles.patientInfo}>
                    <p><strong>Добавление нового пациента</strong></p>
                </div>
            </div>
            <div className={styles.tabContent}>
                <div className={styles.patientInfoForm}>
                    <div className={styles.formGroup}>
                        <label><strong>Имя:</strong></label>
                        <input type="text" name="firstName" value={patientInfo.firstName} onChange={handleInputChange}/>
                    </div>
                    <div className={styles.formGroup}>
                        <label><strong>Фамилия:</strong></label>
                        <input type="text" name="middleName" value={patientInfo.middleName} onChange={handleInputChange}/>
                    </div>
                    <div className={styles.formGroup}>
                        <label><strong>Отчество:</strong></label>
                        <input type="text" name="lastName" value={patientInfo.lastName} onChange={handleInputChange}/>
                    </div>
                    <div className={styles.formGroup}>
                        <label><strong>Телефон:</strong></label>
                        <input type="text" name="phone" value={patientInfo.phone} onChange={handleInputChange}/>
                    </div>
                    <div className={styles.formGroup}>
                        <label><strong>Email:</strong></label>
                        <input type="text" name="email" value={patientInfo.email} onChange={handleInputChange}/>
                    </div>
                    <div className={styles.formGroup}>
                        <label><strong>Пол:</strong></label>
                        <input type="text" name="gender" value={patientInfo.gender} onChange={handleInputChange}/>
                    </div>
                    <div className={styles.formGroup}>
                        <label><strong>Дата рождения:</strong></label>
                        <input type="date" name="dateOfBirth" value={patientInfo.dateOfBirth} onChange={handleInputChange}/>
                    </div>
                    <div className={styles.formGroup}>
                        <label><strong>Адрес:</strong></label>
                        <input type="text" name="address" value={patientInfo.address} onChange={handleInputChange}/>
                    </div>
                    <div className={styles.formGroup}>
                        <label><strong>Доп. телефон:</strong></label>
                        <input type="text" name="phoneNumDop" value={patientInfo.phoneNumDop} onChange={handleInputChange}/>
                    </div>
                    <div className={styles.formGroup}>
                        <label><strong>Владелец доп. телефона:</strong></label>
                        <input type="text" name="phoneNumDopOwner" value={patientInfo.phoneNumDopOwner} onChange={handleInputChange}/>
                    </div>
                    <div className={styles.formGroup}>
                        <label><strong>Направлен:</strong></label>
                        <select name="referredBy" value={patientInfo.referredBy} onChange={handleInputChange}>
                            <option value="">Выберите...</option>
                            <option value="Доктор">Доктор</option>
                            <option value="Больница">Больница</option>
                            <option value="Друг">Друг</option>
                        </select>
                    </div>
                    <div className={styles.formGroup}>
                        <label><strong>Популяция:</strong></label>
                        <input type="text" name="population" value={patientInfo.population} onChange={handleInputChange}/>
                    </div>
                    <div className={styles.formGroup}>
                        <label><strong>Доп. заболевания:</strong></label>
                        <input type="text" name="deseaseDop" value={patientInfo.deseaseDop} onChange={handleInputChange}/>
                    </div>
                    <div className={styles.formGroup}>
                        <label><strong>Основной врач:</strong></label>
                        <select name="primaryDoctor" value={patientInfo.primaryDoctor} onChange={handleInputChange}>
                            <option value="">Выберите...</option>
                            <option value="Доктор Смит">Доктор Смит</option>
                            <option value="Доктор Джонсон">Доктор Джонсон</option>
                            <option value="Доктор Браун">Доктор Браун</option>
                        </select>
                    </div>
                    <div className={styles.buttonGroup}>
                        <button onClick={handleSave} className={styles.saveButton}>Сохранить пациента</button>
                    </div>
                </div>
            </div>
        </div>
        </div>
    );
};

export default AddPatientForm;
