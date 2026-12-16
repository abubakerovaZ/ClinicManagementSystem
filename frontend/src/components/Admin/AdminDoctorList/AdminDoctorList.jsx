import React,{useState} from 'react';
import './AdminDoctorList.css';
import AdminAddStaff from './AdminAddStaff';

const AdminDoctorList = () => {

    const [showAddDoctor, setShowAddDoctor] = useState(false);

    const staffData = [
        {
            id: 7,
            name: "Нухезова Фатима Ниязовна",
            phone: "+(996) 556 322342",
            email: "fatima@gmail.com",
            specialties: ["Терапевт"],
            status: "Активен"
        },
        {
            id: 6,
            name: "Копылов Артем Вадимович",
            phone: "+(996) 556 322340",
            email: "kopylov@gmail.com",
            specialties: ["Мануалист"],
            status: "Активен"
        },
        {
            id: 5,
            name: "Позов Юрий Сергеевич",
            phone: "+(996) 555 677640",
            email: "pozov@gmail.com",
            specialties: ["Массажист"],
            status: "Активен"
        }
    ];
    const handleAddDoctor = () => {
        setShowAddDoctor(true);
    };

    const handleBack = () => {
        setShowAddDoctor(false);
    };

    if (showAddDoctor) {
        return (
            <AdminAddStaff onBack={handleBack} />
        );
    }

    return (
        <div className='mainPage'>
            <h4 className="title">Список персонала</h4>
            <div className="search-bar">
                <input type="text" className="search-input" placeholder="Поиск..." />
                <div className="add-button">
                    <button className="add-btn" onClick={handleAddDoctor}>
                        + Добавить сотрудника
                    </button>
                </div>
            </div>
            {staffData.map((staff) => (
                <div key={staff.id} className="formsDoc">
                    <div className="doctor-card">
                        <div className="doctorInfo1">
                            <div className="profile-picture"></div>
                            <div className="doctor-info">
                                <p>{staff.name}</p>
                            </div>
                            <div className="phone-number">
                                <p>{staff.phone}</p>
                            </div>
                            <div className="email">
                                <p>{staff.email}</p>
                            </div>
                            <div className="options">
                                {/* eslint-disable-next-line jsx-a11y/anchor-is-valid */}
                                <a className="menu-button">Подробнее...</a>
                            </div>
                        </div>
                        <table className="doctor-table">
                            <thead>
                            <tr>
                                <th>Специальности</th>
                                <th>Статус</th>
                            </tr>
                            </thead>
                            <tbody>
                            {staff.specialties.map((specialty, index) => (
                                <tr key={index}>
                                    <td>{specialty}</td>
                                    <td>{staff.status}</td>
                                </tr>
                            ))}
                            </tbody>
                        </table>
                    </div>
                </div>
            ))}
        </div>
    );
};

export default AdminDoctorList;