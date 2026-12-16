import React, {useState} from 'react';
import { useLocation, Link } from "react-router-dom";
import { useNavigate } from 'react-router-dom';
import './ManagerHeader.module.css';

const ManagerHeader = () => {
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
                        Заведующий
                        <span style={{ fontWeight: 'normal' }}>   Куликова Анастасия</span><br/>
                    </div>
                    <button className="logout-button" onClick={handleLogout} disabled={isLoading}>
                        {isLoading ? 'Выйти' : 'Выйти'}
                    </button>
                </div>
            </div>
            <div className="additional-block">
                <div className={`menu-item v ${isActiveMenuItem('/clinicManager/managerMainPage') ? 'active' : ''}`} data-menu="1"
                     data-submenu="1">
                    <Link to="/clinicManager/managerMainPage">Главная</Link>
                </div>
                <div className={`menu-item v ${isActiveMenuItem('/clinicManager/managerPatientList') ? 'active' : ''}`}
                     data-menu="2" data-submenu="2">
                    <Link to="/clinicManager/managerPatientList">Пациенты</Link>
                </div>
                <div className={`menu-item v ${isActiveMenuItem('/clinicManager/managerDoctorList') ? 'active' : ''}`} data-menu="3"
                     data-submenu="3">
                    <Link to="/clinicManager/managerDoctorList">Персонал</Link>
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
                <div className={`menu-item v ${isActiveMenuItem('/clinicManager/managerCentreInfo') ? 'active' : ''}`}
                     data-menu="4" data-submenu="4">
                    <Link to="/clinicManager/managerCentreInfo">Организация</Link>
                </div>
                <div className={`menu-item v ${isActiveMenuItem('/clinicManager/ownProfile') ? 'active' : ''}`} data-menu="5"
                     data-submenu="5">
                    <Link to="/clinicManager/ownProfile">Профиль</Link>
                </div>
            </div>
            <div className={`sub-menu ${isActiveMenuItem('/clinicManager/managerMainPage') ? 'active' : ''}`}
                 id="submenu-1">
                <div className={`sub-menu-item ${isActiveSubMenuItem('/clinicManager/managerMainPage') ? 'active' : ''}`}>
                    <Link to="/clinicManager/managerMainPage">Рабочий стол</Link>
                </div>
                <div className={`sub-menu-item ${isActiveSubMenuItem('/clinicManager/managerMainPage/reports') ? 'active' : ''}`}>
                    <Link to="/clinicManager/managerMainPage/reports">Отчеты</Link>
                </div>
            </div>
            <div className={`sub-menu ${isActiveMenuItem('/clinicManager/managerPatientList') ? 'active' : ''}`} id="submenu-2">
                <div className={`sub-menu-item ${isActiveSubMenuItem('/clinicManager/managerPatientList') ? 'active' : ''}`}>
                    <Link to="/clinicManager/managerPatientList">Все пациенты</Link>
                </div>
            </div>
            <div className={`sub-menu ${isActiveMenuItem('/clinicManager/managerDoctorList') ? 'active' : ''}`} id="submenu-3">
                <div className={`sub-menu-item ${isActiveSubMenuItem('/clinicManager/managerDoctorList') ? 'active' : ''}`}>
                    <Link to="/clinicManager/managerDoctorList">Весь персонал</Link>
                </div>
            </div>
            <div className={`sub-menu ${isActiveMenuItem('/clinicManager/managerCentreInfo') ? 'active' : ''}`} id="submenu-4">
                <div className={`sub-menu-item ${isActiveSubMenuItem('/admin/managerCentreInfo') ? 'active' : ''}`}>
                    <Link to="/clinicManager/managerCentreInfo">Осн. информация</Link>
                </div>
            </div>
            <div className={`sub-menu ${isActiveMenuItem('/clinicManager/ownProfile') ? 'active' : ''}`} id="submenu-5">
            </div>
        </header>
    );
}

export default ManagerHeader;
