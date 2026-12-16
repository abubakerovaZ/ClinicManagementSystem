import { API_BASE_URL } from "./apiConfig";
import React, { Fragment, useState } from 'react';
import axios from 'axios';
import { useNavigate } from "react-router-dom";
import s from './Login.module.css'; // Подключаем файл стилей

function Login() {
    const navigate = useNavigate();
    const [email, setEmail] = useState('');
    const [password, setPassword] = useState('');

    const handleEmailChange = (value) => {
        setEmail(value);
    }
    const handlePasswordChange = (value) => {
        setPassword(value);
    }

    const handleLogin = () => {
        const data = {
            email: email,
            password: password
        }

        const url = `${API_BASE_URL}/api/Users/Login`;
        axios.post(url, data)
            .then((result) => {
                if (result.data === 1) {
                    navigate(`/admin/adminMainPage`);
                } else if (result.data === 2) {
                    navigate(`/doctor/doctorMainPage`);
                } else {
                    navigate(`/clinicManager/managerMainPage`);
                }
            })
            .catch((error) => {
                alert('Ошибка: ' + error.message);
            });

    }

    return (
        <Fragment>
            <div className={s.headerLogin}>
                MEDILAND
            </div>
            <div className={s.login_container}> {/* Обертка для всей формы */}
                <div>WELLCOME</div>

                <label> Email</label>
                <input type="text" id="txtEmail" placeholder='Enter Email' className={s.inputLogin}
                       onChange={(e) => handleEmailChange(e.target.value)} /> <br></br>

                <label> Password</label>
                <input type="password" id="txtPassword" placeholder='Enter Password' className={s.inputPassword}
                       onChange={(e) => handlePasswordChange(e.target.value)} /> <br></br>

                <button className={s.btnLogin} onClick={handleLogin} id="buttonLogin">Login</button>
            </div>
        </Fragment>
    )
}

export default Login;
