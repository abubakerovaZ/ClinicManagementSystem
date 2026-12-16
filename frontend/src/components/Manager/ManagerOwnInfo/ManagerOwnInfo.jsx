import { API_BASE_URL } from "../../../apiConfig";
import React, { useEffect, useState } from 'react';
import axios from 'axios';
import './ManagerOwnInfo.module.css';



const ManagerOwnInfo = ({ userId=8 }) => {
    const [profile, setProfile] = useState({});

    useEffect(() => {
        const fetchProfile = async () => {
            try {
                const response = await axios.get(`${API_BASE_URL}/api/Manager/GetOwnProfile`, {
                    params: { userId }
                });
                setProfile(response.data);
            } catch (error) {
                console.error('Ошибка при получении данных профиля:', error);
            }
        };

        if (userId) {
            fetchProfile();
        }
    }, [userId]);

    return (
        <div className="mainPage">
            <div className="profileCard">
                <div className="profileHeader">
                    <div className="profileAvatar">
                        <img src="https://via.placeholder.com/100" alt="Profile" className="avatarImg" />
                    </div>
                    <div className="profileInfo">
                        <h2 className="profileName">{`${profile.fullName}`}</h2>
                        <p className="profileRole">{profile.roleName}</p>
                    </div>
                </div>
                <div className="profileDetails">
                    <div className="detailItem">
                        <label></label>
                        <span>{profile.email}</span>
                    </div>
                    <div className="detailItem">
                        <label></label>
                        <span>{profile.phoneNum}</span>
                    </div>
                    <div className="detailItem">
                        <label></label>
                        <span>{profile.roleName}</span>
                    </div>
                </div>
            </div>
        </div>
    );
}

export default ManagerOwnInfo;
