// Пример использования userId в компоненте Admin
import React from 'react';
import {Route, Routes} from 'react-router-dom';
import AdminHeader from './AdminHeader';
import AdminMainPage from './AdminMainPage';
import AdminCalendar from './AdminDocCalendar/AdminCalendar';
import AdminPatientList from './AdminPatientList/AdminPatientList';
import AdminDoctorList from "./AdminDoctorList/AdminDoctorList";
import AddPatientForm from "./AdminPatientList/AddPatientForm";
import AdminSchedulePage from "./AdminDocSchedule/AdminSchedulePage";
import AdminServicesList from "./AdminServiceList/AdminServiceList";
import './AdminProfile.css';
import DoctorCalendar from "../Doctor/DoctorCalendar/DoctorCalendar";
import AdminDisplayAppointmentsPage from './AdminDoctorsLiveQueue/AdminDisplayAppointmentsPage';
import AdminAddSchedule from "./AdminDocSchedule/AdminAddSchedule";
import AdminOwnInfo from "./AdminOwnInfo/AdminOwnInfo";


function AdminProfile() {
    return (

            <div className="app-wrapper">

                <AdminHeader/>

                <div className="container">
                <Routes>
                        <Route path="adminCalendar/doctors" element={<AdminCalendar />} />
                        <Route path="adminCalendar/schedule" element={<AdminSchedulePage />} />
                        <Route path="adminMainPage" element={<AdminMainPage />} />
                        <Route path="adminCalendar/schedule/addShedule" element={<AdminAddSchedule />} />
                        <Route path="adminPatientList/all" element={<AdminPatientList />} />
                        <Route path="adminPatientList/add" element={<AddPatientForm />} />
                        <Route path="adminDoctorList/staff" element={<AdminDoctorList />} />
                        <Route path="adminDoctorList/services" element={<AdminServicesList />} />
                        <Route path="adminOwnInfo" element={<AdminOwnInfo />} />

                        <Route  path="adminCalendar/adminLiveQueue" element={<AdminDisplayAppointmentsPage />} />

                </Routes>
                </div>

            </div>


    );
};

export default AdminProfile
