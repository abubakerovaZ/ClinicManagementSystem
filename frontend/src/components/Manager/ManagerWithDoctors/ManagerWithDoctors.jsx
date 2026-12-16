import { API_BASE_URL } from "../../../apiConfig";
import React, { useEffect, useState } from 'react';
import axios from 'axios';
import Modal from 'react-modal';
import styles from './ManagerWithDoctors.module.css';



Modal.setAppElement('#root'); // Set the app element for accessibility

const ManagerWithDoctors = () => {
    const [users, setUsers] = useState([]);
    const [selectedUserId, setSelectedUserId] = useState(null);
    const [selectedUserName, setSelectedUserName] = useState("");
    const [isModalOpen, setIsModalOpen] = useState(false);

    useEffect(() => {
        const fetchUsers = async () => {
            try {
                const response = await axios.get(`${API_BASE_URL}/api/Manager/GetAllUsersWithRoles`);
                setUsers(response.data);
            } catch (error) {
                console.error('Ошибка при получении данных пользователей:', error);
            }
        };

        fetchUsers();
    }, []);

    const openModal = (userId, userName) => {
        setSelectedUserId(userId);
        setSelectedUserName(userName);
        setIsModalOpen(true);
    };

    const closeModal = () => {
        setSelectedUserId(null);
        setSelectedUserName("");
        setIsModalOpen(false);
    };

    const handleRevokeAccess = async () => {
        if (selectedUserId !== null) {
            try {
                await axios.post(`${API_BASE_URL}/api/Manager/RevokeAccess`, { userId: selectedUserId });
                setUsers(prevUsers => prevUsers.map(user =>
                    user.userID === selectedUserId ? { ...user, isActive: false } : user
                ));
                closeModal();
            } catch (error) {
                console.error('Ошибка при отзыве доступа:', error);
            }
        }
    };

    return (
        <div className= "mainPage">
            <h4 className={styles.title}>Список пользователей</h4>
            {users.length === 0 ? (
                <p>No users available.</p>
            ) : (
                <table className={styles.usersTable}>
                    <thead>
                    <tr>
                        <th>ФИО</th>
                        <th>Телефон</th>
                        <th>Email</th>
                        <th>Роль</th>
                        <th>Статус</th>
                        <th>Действия</th>
                    </tr>
                    </thead>
                    <tbody>
                    {users.map(user => (
                        <tr key={user.userID}>
                            <td>{user.fullName}</td>
                            <td>{user.phoneNum}</td>
                            <td>{user.email}</td>
                            <td>{user.roleName}</td>
                            <td>{user.isActive ? 'true' : 'false'}</td>
                            <td>
                                {user.isActive ? (
                                    <button onClick={() => openModal(user.userID, user.fullName)}>
                                        Отозвать доступ
                                    </button>
                                ) : (
                                    <span>Доступ отозван</span>
                                )}
                            </td>
                        </tr>
                    ))}
                    </tbody>
                </table>
            )}

            <Modal
                isOpen={isModalOpen}
                onRequestClose={closeModal}
                contentLabel="Подтверждение отзыва доступа"
                className={styles.modal}
                overlayClassName={styles.overlay}
            >
                <h2>Подтверждение</h2>
                <p>Вы уверены, что хотите отозвать доступ для пользователя <strong>{selectedUserName}</strong>?</p>
                <button onClick={handleRevokeAccess}>Да</button>
                <button className={styles.btnCancel} onClick={closeModal}>Нет</button>
            </Modal>
        </div>
    );
}

export default ManagerWithDoctors;
