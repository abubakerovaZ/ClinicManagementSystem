import { API_BASE_URL } from "../../../apiConfig";
import React, { useState, useEffect } from 'react';
import axios from 'axios';
import './ProtocolsAccordion.css';



const getServiceName = (serviceId) => {
    switch(serviceId.toString()) {
        case "1":
            return "Консультация";
        case "2":
            return "Мануальная терапия";
        case "3":
            return "Массаж";
        case "4":
            return "Магнитная терапия";
        case "5":
            return "Ударно-волновая терапия";
        case "7":
            return "Физиотерапия";
        case "8":
            return "Лазерная терапия";
        case "9":
            return "Внутривенное вливание";
        case "10":
            return "Инъекция";
        case "11":
            return "Гирудотерапия";
        default:
            return "Неизвестная услуга";
    }
};

const ProtocolsAccordion = ({ patientId }) => {
    const [protocols, setProtocols] = useState([]);
    const [expandedProtocols, setExpandedProtocols] = useState([]);

    useEffect(() => {
        const fetchProtocols = async () => {
            try {
                const response = await axios.get(`${API_BASE_URL}/api/Doctor/GetProtocolsByPatientId/${patientId}`);
                console.log('Fetched Protocols:', response.data); // Добавлено журналирование
                setProtocols(response.data);
            } catch (error) {
                console.error('Error fetching protocols:', error);
            }
        };

        fetchProtocols();
    }, [patientId]);

    const handleAccordionToggle = (id) => {
        setExpandedProtocols((prev) =>
            prev.includes(id) ? prev.filter((protocolId) => protocolId !== id) : [...prev, id]
        );
    };

    return (
        <div>
            {protocols.length === 0 && <p>No protocols found for patient ID {patientId}</p>}
            {protocols.map((protocol) => (
                <div key={protocol.id} className="accordion">
                    <div className="accordion-summary" onClick={() => handleAccordionToggle(protocol.id)}>
                        <h3>{new Date(protocol.consultDate).toLocaleDateString()} - {protocol.diagnosis}</h3>
                    </div>
                    {expandedProtocols.includes(protocol.id) && (
                        <div className="accordion-details">
                            <div>
                                <p><strong>Жалобы:</strong> {protocol.complaints}</p>
                                <p><strong>Осмотры:</strong> {protocol.inspections}</p>
                                <p><strong>Диагноз:</strong> {protocol.diagnosis}</p>
                            </div>
                            <div>
                                <p><strong>Назначенные процедуры:</strong></p>
                                <table className="protocol-table">
                                    <thead>
                                    <tr>
                                        <th>№</th>
                                        <th>Наименование</th>
                                        <th>Частота</th>
                                        <th>Инструкция</th>
                                        <th>Назначено</th>
                                        <th>Проведено</th>
                                    </tr>
                                    </thead>
                                    <tbody>
                                    {protocol.treatmentServices && protocol.treatmentServices.map((service, serviceIndex) => (
                                        <tr key={service.id}> {/* Используйте уникальный идентификатор службы как ключ */}
                                            <td>{serviceIndex + 1}</td>
                                            <td>{getServiceName(service.serviceId)}</td>
                                            <td>{service.frequency}</td>
                                            <td>{service.notes || 'Нет инструкций'}</td>
                                            <td>{service.duration}</td>
                                            <td>{service.performed}</td>
                                        </tr>
                                    ))}
                                    </tbody>
                                </table>
                            </div>
                        </div>
                    )}
                </div>
            ))}
        </div>
    );
};

export default ProtocolsAccordion;
