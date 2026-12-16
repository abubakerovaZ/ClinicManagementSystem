import React, { useState } from 'react';
import styles from './AdminAddStaff.module.css'; // Убедитесь, что CSS-файл находится в той же директории

const AdminAddStaff = ({ onBack }) => {
    const [employee, setEmployee] = useState({
        firstName: '',
        lastName: '',
        middleName: '',
        email: '',
        phoneNum: '',
        roleNAme: 'Employee', // Default role
        password: '',
        gender: '',
        dob: '',
        additionalInfo: ''
    });

    const specializationsArray = ['Терапевт', 'Хирург', 'Педиатр', 'Кардиолог', 'Невролог'];
    const servicesArray = ['Консультация', 'Массаж', 'Мануальная терапия', 'Магнитная терапия', 'Ударно-волновая терапия'];

    const [specializations, setSpecializations] = useState([]);
    const [localServices, setLocalServices] = useState([]);
    const [isDoctor, setIsDoctor] = useState(false);
    const [selectedSpecialty, setSelectedSpecialty] = useState('');
    const [selectedService, setSelectedService] = useState('');

    const handleInputChange = (e) => {
        const { name, value } = e.target;
        setEmployee(prevState => ({
            ...prevState,
            [name]: value
        }));
    };

    const handleSaveEmployee = () => {
        // Implement save employee logic here, for example, send data to the server
        alert('Сотрудник добавлен');
        if (employee.roleNAme === 'Doctor') {
            setIsDoctor(true);
        } else {
            onBack();
        }
    };

    const handleAddSpecialization = () => {
        setSpecializations([...specializations, selectedSpecialty]);
        setSelectedSpecialty('');
    };

    const handleAddService = () => {
        setLocalServices([...localServices, selectedService]);
        setSelectedService('');
    };

    const handleSaveDoctorInfo = () => {
        // Implement save doctor info logic here, for example, send data to the server
        alert('Информация о докторе добавлена');
        onBack();
    };

    if (isDoctor) {
        return (
            <div className='mainPage'>
                <div className={styles.backLink}>
                    <a onClick={onBack}> Назад</a>
                </div>
                <h4 className={styles.title}>Добавление информации о докторе</h4>
                <div className={styles.formCard}>
                    <p>Специальности</p>
                    <div className={styles.inputGroup}>
                        <label htmlFor="specialty">Специальность:</label>
                        <select id="specialty" name="specialty" value={selectedSpecialty} onChange={(e) => setSelectedSpecialty(e.target.value)}>
                            <option value="">Выберите специальность</option>
                            {specializationsArray.map((spec, index) => (
                                <option key={index} value={spec}>{spec}</option>
                            ))}
                        </select>
                        <button onClick={handleAddSpecialization}>Добавить специальность</button>
                    </div>
                    <ul className={styles.specializationsList}>
                        {specializations.map((spec, index) => (
                            <li key={index}>{spec}</li>
                        ))}
                    </ul>
                </div>
                <div className={styles.formCard}>
                    <p>Услуги</p>
                    <div className={styles.inputGroup}>
                        <label htmlFor="service">Услуга:</label>
                        <select id="service" name="service" value={selectedService} onChange={(e) => setSelectedService(e.target.value)}>
                            <option value="">Выберите услугу</option>
                            {servicesArray.map((service, index) => (
                                <option key={index} value={service}>{service}</option>
                            ))}
                        </select>
                        <button onClick={handleAddService}>Добавить услугу</button>
                    </div>
                    <ul className={styles.servicesList}>
                        {localServices.map((service, index) => (
                            <li key={index}>{service}</li>
                        ))}
                    </ul>
                </div>
                <div className={styles.buttonGroup}>
                    <button onClick={handleSaveDoctorInfo}>Сохранить информацию о докторе</button>
                </div>
            </div>
        );
    }

    return (
        <div>
            <div className='mainPage'>
                <div className={styles.backLink}>
                    <a onClick={onBack}> Назад</a>
                </div>
                <h4 className={styles.title}>Добавление сотрудника</h4>
                <div className={styles.formCard}>
                    <p>Персональная информация</p>
                    <div className={styles.inputGroup}>
                        <label htmlFor="firstName">Имя:</label>
                        <input type="text" id="firstName" name="firstName" value={employee.firstName} onChange={handleInputChange} />
                    </div>
                    <div className={styles.inputGroup}>
                        <label htmlFor="lastName">Фамилия:</label>
                        <input type="text" id="lastName" name="lastName" value={employee.lastName} onChange={handleInputChange} />
                    </div>
                    <div className={styles.inputGroup}>
                        <label htmlFor="middleName">Отчество:</label>
                        <input type="text" id="middleName" name="middleName" value={employee.middleName} onChange={handleInputChange} />
                    </div>
                    <div className={styles.inputGroup}>
                        <label htmlFor="email">Email:</label>
                        <input type="email" id="email" name="email" value={employee.email} onChange={handleInputChange} />
                    </div>
                    <div className={styles.inputGroup}>
                        <label htmlFor="phoneNum">Телефон:</label>
                        <input type="text" id="phoneNum" name="phoneNum" value={employee.phoneNum} onChange={handleInputChange} />
                    </div>
                    <div className={styles.inputGroup}>
                        <label htmlFor="password">Пароль:</label>
                        <input type="password" id="password" name="password" value={employee.password} onChange={handleInputChange} />
                    </div>
                    <div className={styles.inputGroup}>
                        <label htmlFor="roleNAme">Роль:</label>
                        <select id="roleNAme" name="roleNAme" value={employee.roleNAme} onChange={handleInputChange}>
                            <option value="Employee">Доктор</option>
                            <option value="Doctor">Администратор</option>
                        </select>
                    </div>
                </div>
                <div className={styles.formCard}>
                    <div className={styles.inputGroup}>
                        <label htmlFor="gender">Пол:</label>
                        <select id="gender" name="gender" value={employee.gender} onChange={handleInputChange}>
                            <option value="male">Мужской</option>
                            <option value="female">Женский</option>
                        </select>
                    </div>
                    <div className={styles.inputGroup}>
                        <label htmlFor="dob">Дата рождения:</label>
                        <input type="date" id="dob" name="dob" value={employee.dob} onChange={handleInputChange} />
                    </div>

                </div>
                <div className={styles.buttonGroup}>
                    <button onClick={handleSaveEmployee}>Сохранить</button>
                </div>
            </div>
        </div>
    );
};

export default AdminAddStaff;
