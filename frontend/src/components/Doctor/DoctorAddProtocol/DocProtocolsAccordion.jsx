import React, { useState, useEffect, useRef } from 'react';
import axios from 'axios';
import ReactToPrint from 'react-to-print';
import './ProtocolsAccordion.css';
import BodyImage2 from './BodyImage2';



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

const DocProtocolsAccordion = ({ patientId }) => {
    const [protocols, setProtocols] = useState([]);
    const [expandedProtocols, setExpandedProtocols] = useState([]);
    const componentRef = useRef();

    useEffect(() => {
        if (patientId === 9) {
            const mockProtocols = [
                {
                    id: 1,
                    consultDate: '2024-06-20',
                    complaints: 'Боли в области крестцово-подвздошного сустава',
                    inspections: 'Проведен полный осмотр',
                    diagnosis: 'Правосторонний сакроилеит',
                    treatmentServices: [
                        {
                            serviceId: 5,
                            frequency: '1 раз в два дня',
                            instruction: '-',
                            duration: '7',
                            performed: 2,
                            points: [
                                [52, 44]
                            ],
                            color: 'purple'
                        }
                    ],
                }
            ];

            setProtocols(mockProtocols);
        } else {
            setProtocols([]);
        }
    }, [patientId]);

    const handleAccordionToggle = (id) => {
        setExpandedProtocols((prev) =>
            prev.includes(id) ? prev.filter((protocolId) => protocolId !== id) : [...prev, id]
        );
    };

    return (
        <div>
            <div ref={componentRef}>
                {protocols.map((protocol) => (
                    <div key={protocol.id} className="accordion">
                        <div className="accordion-summary" onClick={() => handleAccordionToggle(protocol.id)}>
                            <h3>{protocol.consultDate} - {protocol.diagnosis}</h3>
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
                                            <th>Цвет</th>
                                        </tr>
                                        </thead>
                                        <tbody>
                                        {protocol.treatmentServices.map((service, serviceIndex) => (
                                            <tr key={`${protocol.id}-${service.serviceId}-${serviceIndex}`}>
                                                <td>{serviceIndex + 1}</td>
                                                <td>{getServiceName(service.serviceId)}</td>
                                                <td>{service.frequency}</td>
                                                <td>{service.instruction}</td>
                                                <td>{service.duration}</td>
                                                <td>{service.performed}</td>
                                                <td>{service.color}</td>
                                            </tr>
                                        ))}
                                        </tbody>
                                    </table>
                                </div>
                                <div>
                                    <p><strong>Точки на теле:</strong></p>
                                    <BodyImage2 points={protocol.treatmentServices.flatMap(service =>
                                        service.points.map((point) => ({
                                            x: point[0],
                                            y: point[1],
                                            color: service.color
                                        }))
                                    )}/>
                                </div>
                                {protocols.length > 0 && (
                                    <div className="print-button-container no-print">
                                        <ReactToPrint
                                            trigger={() => <button>Распечатать протокол</button>}
                                            content={() => componentRef.current}
                                        />
                                    </div>
                                )}
                            </div>
                        )}
                    </div>
                ))}
            </div>
        </div>
    );
};

export default DocProtocolsAccordion;
