import React from "react";
import { Route, Routes} from "react-router-dom";
import Login from './Login';
import AdminProfile from './components/Admin/AdminProfile';
import DoctorProfile from './components/Doctor/DoctorProfile';
import ManagerProfile from './components/Manager/ManagerProfile';

const LoginForm = () => {
    return (
        <Routes>
            <Route path="/" element={<Login />} />
            <Route path="/admin/*" element={<AdminProfile />} />
            <Route path="/doctor/*" element={<DoctorProfile />} />
            <Route path="/clinicManager/*" element={<ManagerProfile />} />
        </Routes>
    );
};

export default LoginForm;