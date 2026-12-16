// Пример использования userId в компоненте Admin
import React from 'react';
import {Route, Routes} from 'react-router-dom';
import ManagerHeader from './ManagerHeader';
import ManagerMainPage from './ManagerMainPage';
import ManagerPatientList from './ManagerWithPatients/ManagerWithPatients';
import ManagerDoctorList from "./ManagerWithDoctors/ManagerWithDoctors";
import ManagerReports from "./ManagerGetReports/ManagerGetReports";
import ManagerOwnInfo from "./ManagerOwnInfo/ManagerOwnInfo";
import ManagerCentreInfo from "./ManagerCentreInfo/ManagerCentreInfo";
import './ManagerProfile.module.css';


function ManagerProfile() {
    return (

        <div className="app-wrapper">

            <ManagerHeader/>

            <div className="container">
                <Routes>
                    <Route path="managerMainPage" element={<ManagerMainPage />} />
                    <Route path="managerMainPage/reports" element={<ManagerReports />} />
                    <Route path="managerPatientList" element={<ManagerPatientList />} />
                    <Route path="managerDoctorList" element={<ManagerDoctorList />} />
                    <Route path="managerCentreInfo" element={<ManagerCentreInfo />} />
                    <Route path="ownProfile" element={<ManagerOwnInfo />} />





                </Routes>
            </div>

        </div>


    );
};

export default ManagerProfile
