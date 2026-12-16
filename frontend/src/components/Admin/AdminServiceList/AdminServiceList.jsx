import React, { useState } from "react";
import styles from './AdminServiceList.module.css';

const AdminServiceList = () => {
    const [services, setServices] = useState([
        { ServiceID: 1, ServiceName: "Консультация", ServicePrice: 800.00 },
        { ServiceID: 2, ServiceName: "Мануальная терапия", ServicePrice: 1000.00 },
        { ServiceID: 3, ServiceName: "Массаж", ServicePrice: 1000.00 },
        { ServiceID: 4, ServiceName: "Магнитная терапия", ServicePrice: 800.00 },
        { ServiceID: 5, ServiceName: "Ударно-волновая терапия", ServicePrice: 2000.00 },
        { ServiceID: 6, ServiceName: "Физиотерапия", ServicePrice: 800.00 },
        { ServiceID: 7, ServiceName: "Лазерная терапия", ServicePrice: 2000.00 },
        { ServiceID: 8, ServiceName: "Внутривенное вливание", ServicePrice: 350.00 },
        { ServiceID: 9, ServiceName: "Инъекция", ServicePrice: 200.00 },
        { ServiceID: 10, ServiceName: "Гирудотерапия", ServicePrice: 300.00 }
    ]);
    const [showModal, setShowModal] = useState(false);
    const [newServiceName, setNewServiceName] = useState("");
    const [newServicePrice, setNewServicePrice] = useState("");

    const handleAddService = () => {
        setShowModal(true);
    };

    const handleSaveService = () => {
        const newService = {
            ServiceID: services.length + 1,
            ServiceName: newServiceName,
            ServicePrice: parseFloat(newServicePrice),
        };
        setServices([...services, newService]);
        setShowModal(false);
        setNewServiceName("");
        setNewServicePrice("");
    };

    const handleDeleteService = (id) => {
        setServices(services.filter(service => service.ServiceID !== id));
    };

    const handleEditService = (id) => {
        // Добавьте функционал редактирования услуги здесь
        alert(`Редактировать услугу с ID: ${id}`);
    };

    return (
        <div className="mainPage">
            <div className={styles.container}>
                <button className={styles.addButton} onClick={handleAddService}>Добавить услугу</button>
                <table className={styles.serviceTable}>
                    <thead>
                    <tr>
                        <th>№</th>
                        <th>Наименование услуги</th>
                        <th>Цена</th>
                        <th>Действия</th>
                    </tr>
                    </thead>
                    <tbody>
                    {services.map(service => (
                        <tr key={service.ServiceID}>
                            <td>{service.ServiceID}</td>
                            <td>{service.ServiceName}</td>
                            <td>{service.ServicePrice}</td>
                            <td>
                                <button className={styles.addButton} onClick={() => handleEditService(service.ServiceID)}>Изменить</button>
                            </td>
                        </tr>
                    ))}
                    </tbody>
                </table>

                {showModal && (
                    <div className={styles.modal}>
                        <div className={styles.modalContent}>
                            <h2>Добавить услугу</h2>
                            <input
                                type="text"
                                placeholder="Наименование услуги"
                                value={newServiceName}
                                onChange={(e) => setNewServiceName(e.target.value)}
                            />
                            <input
                                type="number"
                                placeholder="Цена"
                                value={newServicePrice}
                                onChange={(e) => setNewServicePrice(e.target.value)}
                            />
                            <button onClick={handleSaveService}>Сохранить</button>
                            <button className={styles.btnCancel} onClick={() => setShowModal(false)}>Отмена</button>
                        </div>
                    </div>
                )}
            </div>
        </div>
    );
};

export default AdminServiceList;
