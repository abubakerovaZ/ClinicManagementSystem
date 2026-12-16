import React, {useState} from 'react';
import { useLocation, Link } from "react-router-dom";
import { useNavigate } from 'react-router-dom';
import './AdminHeader.css';

const AdminHeader = () => {
    const location = useLocation();
    const currentPath = location.pathname;
    const [isLoading, setIsLoading] = useState(false);
    const navigate = useNavigate();


    const handleLogout = () => {
        setIsLoading(true);
        setTimeout(() => {
            setIsLoading(false);
            navigate("/");
        }, 1000); // Задержка в 2 секунды
    };


    const isActiveMenuItem = (path) => currentPath.startsWith(path);
    const isActiveSubMenuItem = (path) => currentPath === path;

    return (
        <header className='header'>
            <div className="headerF">
                <div className="logo">MEDILAND</div>
                <div></div>
                <div></div>
                <div></div>
                <div className="right_block">
                    <div className="admin-info">
                        Администратор
                        <span style={{ fontWeight: 'normal' }}>   Красненко Оксана</span><br/>
                    </div>
                    <button className="logout-button" onClick={handleLogout} disabled={isLoading}>
                        {isLoading ? 'Выйти' : 'Выйти'}
                    </button>
                </div>
            </div>
            <div className="additional-block">
                <div className={`menu-item v ${isActiveMenuItem('/admin/adminMainPage') ? 'active' : ''}`} data-menu="1"
                     data-submenu="1">
                    <Link to="/admin/adminMainPage">Главная</Link>
                </div>
                <div className={`menu-item v ${isActiveMenuItem('/admin/adminPatientList') ? 'active' : ''}`}
                     data-menu="2" data-submenu="2">
                    <Link to="adminPatientList/all">Пациенты</Link>
                </div>
                <div className={`menu-item v ${isActiveMenuItem('/admin/adminCalendar') ? 'active' : ''}`} data-menu="3"
                     data-submenu="3">
                    <Link to="/admin/adminCalendar/doctors">Расписание</Link>
                </div>
                <div className="menu-item"></div>
                <div className="menu-item"></div>
                <div className="menu-item"></div>
                <div className="menu-item"></div>
                <div className="menu-item"></div>
                <div className="menu-item"></div>
                <div className="menu-item"></div>
                <div className="menu-item"></div>
                <div className="menu-item"></div>
                <div className="menu-item"></div>

                <div className={`menu-item v ${isActiveMenuItem('/admin/adminDoctorList') ? 'active' : ''}`}
                     data-menu="4" data-submenu="4">
                    <Link to="/admin/adminDoctorList/staff">Организация</Link>
                </div>
                <div className={`menu-item v ${isActiveMenuItem('/admin/adminOwnInfo') ? 'active' : ''}`} data-menu="5"
                     data-submenu="5">
                    <Link to="/admin/adminOwnInfo">Профиль</Link>
                </div>
            </div>
            <div className={`sub-menu ${isActiveMenuItem('/admin/adminMainPage') ? 'active' : ''}`} id="submenu-1">
            </div>
            <div className={`sub-menu ${isActiveMenuItem('/admin/adminPatientList') ? 'active' : ''}`} id="submenu-2">
                <div className={`sub-menu-item ${isActiveSubMenuItem('/admin/adminPatientList/all') ? 'active' : ''}`}>
                <Link to="/admin/adminPatientList/all">Все пациенты</Link>
                </div>
                <div className={`sub-menu-item ${isActiveSubMenuItem('/admin/adminPatientList/add') ? 'active' : ''}`}>
                    <Link to="/admin/adminPatientList/add">Добавить пациента</Link>
                </div>
                <div className={`sub-menu-item ${isActiveSubMenuItem('/admin/adminPatientList/other') ? 'active' : ''}`}>
                    <Link to="/admin/adminPatientList/other">Прочее</Link>
                </div>
            </div>
            <div className={`sub-menu ${isActiveMenuItem('/admin/adminCalendar') ? 'active' : ''}`} id="submenu-3">
                <div className={`sub-menu-item ${isActiveSubMenuItem('/admin/adminCalendar/doctors') ? 'active' : ''}`}>
                    <Link to="/admin/adminCalendar/doctors">Расписание записей</Link>
                </div>
                <div className={`sub-menu-item ${isActiveSubMenuItem('/admin/adminCalendar/adminLiveQueue') ? 'active' : ''}`}>
                    <Link to="/admin/adminCalendar/adminLiveQueue">Приемы реального времени</Link>
                </div>
                <div
                    className={`sub-menu-item ${isActiveSubMenuItem('/admin/adminCalendar/schedule') ? 'active' : ''}`}>
                    <Link to="/admin/adminCalendar/schedule">График работы</Link>
                </div>
            </div>
            <div className={`sub-menu ${isActiveMenuItem('/admin/adminDoctorList') ? 'active' : ''}`} id="submenu-4">
                <div className={`sub-menu-item ${isActiveSubMenuItem('/admin/adminDoctorList/info') ? 'active' : ''}`}>
                    <Link to="/admin/adminDoctorList/info">Осн. информация</Link>
                </div>
                <div className={`sub-menu-item ${isActiveSubMenuItem('/admin/adminDoctorList/staff') ? 'active' : ''}`}>
                    <Link to="/admin/adminDoctorList/staff">Персонал</Link>
                </div>
                <div className={`sub-menu-item ${isActiveSubMenuItem('/admin/adminDoctorList/services') ? 'active' : ''}`}>
                    <Link to="/admin/adminDoctorList/services">Услуги</Link>
                </div>
            </div>
            <div className={`sub-menu ${isActiveMenuItem('/admin/adminOwnInfo') ? 'active' : ''}`} id="submenu-5">
            </div>
        </header>
    );
}

export default AdminHeader;
