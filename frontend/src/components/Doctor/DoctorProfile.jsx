// Пример использования userId в компоненте Admin
import React from 'react';
import {Route, Routes} from 'react-router-dom';
import DoctorHeader from './DoctorHeader';
import DoctorMainPage from './DoctorMainPage/DoctorMainPage';
import DoctorCalendar from './DoctorCalendar/DoctorCalendar';
import DoctorPatientList from './DoctorAddProtocol/DoctorPatientList';
import DoctorOwnInfo from './DoctorOwnInfo/DoctorOwnInfo';
import CreateProtocolForm from './DoctorMainPage/CreateProtocolForm2';
import RecommendationForm from './DoctorMainPage/RecommendationForm';
import PatientDetails from  './DoctorMainPage/PatientDetails/PatientDetails';

import './DoctorProfile.css';


function DoctorProfile() {
    return (

        <div className="app-wrapper">

            <DoctorHeader/>

            <div className="container">
                <Routes>
                    <Route path="doctorCalendar" element={<DoctorCalendar />} />
                    <Route path="doctorMainPage" element={<DoctorMainPage />} />
                    <Route path="doctorPatientList" element={<DoctorPatientList />} />
                    <Route path="doctorOwnInfo" element={<DoctorOwnInfo />} />
                    <Route path="doctorMainPage/create-protocol/:doctorId/:patientId" element={<CreateProtocolForm />} />
                    <Route path="doctorMainPage/recommendations/:doctorId/:patientId" element={<RecommendationForm />} />
                    <Route path="doctorMainPage/patient/:patientId" element={<PatientDetails />} />
                </Routes>
            </div>

        </div>


    );
};

export default DoctorProfile;
