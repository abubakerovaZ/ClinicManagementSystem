import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import './DoctorHeader.css';

const DoctorHeader = () => {
    const [isLoading, setIsLoading] = useState(false);
    const navigate = useNavigate();

    // eslint-disable-next-line no-restricted-globals
    const currentPath = location.pathname;

    const handleLogout = () => {
        setIsLoading(true);
        setTimeout(() => {
            setIsLoading(false);
            navigate("/");
        }, 1000); // Задержка в 2 секунды
    };

    return (
        <header className='header'>
            <div className="headerF">
                <div className="logo">MEDILAND</div>
                <div></div>
                <div></div>
                <div></div>
                <div className="right_block">
                    <div className="admin-info">
                        Врач
                        <span style={{ fontWeight: 'normal' }}>   Позов Юрий</span><br/>
                    </div>
                    <button className="logout-button" onClick={handleLogout} disabled={isLoading}>
                        {isLoading ? 'Выйти' : 'Выйти'}
                    </button>
                </div>
            </div>
            <div className="additional-block">
                <div className={`menu-item v ${currentPath.startsWith('/doctor/doctorMainPage') ? 'active' : ''}`}
                     data-menu="1" data-submenu="1"><a href="/doctor/doctorMainPage">Главная</a></div>
                <div className={`menu-item v ${currentPath === '/doctor/doctorPatientList' ? 'active' : ''}`} data-menu="2"
                     data-submenu="2"><a href="/doctor/doctorPatientList">Пациенты</a></div>
                <div className={`menu-item v ${currentPath === '/doctor/doctorCalendar' ? 'active' : ''}`} data-menu="3"
                     data-submenu="3"><a href="/doctor/doctorCalendar">Расписание</a></div>
                <div className="menu-item"></div>
                <div className="menu-item"></div>
                <div className="menu-item"></div>
                <div className="menu-item"></div>
                <div className="menu-item"></div>
                <div className="menu-item"></div>
                <div className="menu-item"></div>
                <div className="menu-item"></div>

                <div className="menu-item"></div>

                <div className={`menu-item v ${currentPath === ('/doctor/doctorOwnInfo') ? 'active' : ''}`} data-menu="5"
                     data-submenu="5"><a href="/doctor/doctorOwnInfo">Профиль</a>
                </div>
            </div>
            <div className={`sub-menu ${currentPath === '/doctor/doctorMainPage' ? 'active' : ''}`} id="submenu-1">
            </div>
            <div className={`sub-menu ${currentPath === '/doctor/doctorPatientList' ? 'active' : ''}`} id="submenu-2">
                <div className="sub-menu-item active">Все пациенты</div>
            </div>
            <div className={`sub-menu ${currentPath === '/doctor/doctorCalendar' ? 'active' : ''}`} id="submenu-3">
                <div className="sub-menu-item active">Календарное расписание</div>
            </div>

            <div className="sub-menu" id="submenu-5">
            </div>
        </header>
    );
}

export default DoctorHeader;
