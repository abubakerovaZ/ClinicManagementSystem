import React from 'react';
import {Outlet, Navigate} from "react-router-dom";

const PrivateRoutes = () => {
    // Проверяем, есть ли у пользователя токен JWT
    const jwtToken = sessionStorage.getItem('jwttoken');

    // Если токен существует и не является пустым, пользователь аутентифицирован
    const isAuthenticated = jwtToken && jwtToken !== '';

    return (
        isAuthenticated ? <Outlet /> : <Navigate to="/login" />
    );
};

export default PrivateRoutes;