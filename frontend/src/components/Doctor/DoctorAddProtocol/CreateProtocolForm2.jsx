import { API_BASE_URL } from "../../../apiConfig";
import React, { useState } from 'react';
import styles from './CreateProtocolForm.module.css';
import BodyImage from './BodyImage';
import axios from 'axios';



const serviceColors = {
    "1": "red",           // Консультация
    "2": "blue",          // Мануальная терапия
    "3": "green",         // Массаж
    "4": "orange",        // Магнитная терапия
    "5": "purple",        // Ударно-волновая терапия
    "7": "cyan",          // Физиотерапия
    "8": "magenta",       // Лазерная терапия
    "9": "yellow",        // Внутривенное вливание
    "10": "lime",         // Инъекция
    "11": "brown"         // Гирудотерапия
};

const CreateProtocolForm = ({ doctorId, patientId }) => {
    const [consultDate, setConsultDate] = useState('');
    const [consultFirstDate, setConsultFirstDate] = useState('');
    const [complaints, setComplaints] = useState('');
    const [inspections, setInspections] = useState('');
    const [diagnosis, setDiagnosis] = useState('');
    const [treatmentServices, setTreatmentServices] = useState([]);
    const [service, setService] = useState({
        serviceId: '',
        dosage: '',
        frequency: '',
        duration: '',
        notes: '',
        points: [],
        color: ''
    });
    const [allPoints, setAllPoints] = useState([]);

    const handleSaveProtocol = async () => {
        const protocol = {
            doctorId,
            patientId,
            consultDate,
            consultFirstDate,
            complaints,
            inspections,
            diagnosis,
            treatmentServices: treatmentServices.map(ts => ({
                serviceId: ts.serviceId,
                dosage: ts.dosage,
                frequency: ts.frequency,
                duration: ts.duration,
                notes: ts.notes,
                points: JSON.stringify(ts.points),
                color: ts.color
            }))
        };

        try {
            const response = await axios.post(`${API_BASE_URL}/api/Doctor/CreateConsultation`, protocol);
            const createdConsultation = response.data;

            alert('Protocol saved successfully');
        } catch (error) {
            console.error('Error saving protocol:', error);
        }
    };

    const handleAddService = () => {
        setTreatmentServices([...treatmentServices, service]);
        setAllPoints([...allPoints, ...service.points]);
        setService({ serviceId: '', dosage: '', frequency: '', duration: '', notes: '', points: [], color: '' });
    };

    const handleServiceChange = (e) => {
        const { name, value } = e.target;
        setService(prevService => ({
            ...prevService,
            [name]: value
        }));
    };

    const handlePointSelect = (points) => {
        setService(prevService => ({
            ...prevService,
            points: points,
            color: serviceColors[prevService.serviceId] || 'black'
        }));
    };

    return (
        <div>
            <h3>Создать протокол</h3>
            <div className="form-group">
                <label>Дата консультации:</label>
                <input type="date" value={consultDate} onChange={(e) => setConsultDate(e.target.value)} />
            </div>
            <div className="form-group">
                <label>Дата первой консультации:</label>
                <input type="date" value={consultFirstDate} onChange={(e) => setConsultFirstDate(e.target.value)} />
            </div>
            <div className="form-group">
                <label>Жалобы:</label>
                <textarea value={complaints} onChange={(e) => setComplaints(e.target.value)} />
            </div>
            <div className="form-group">
                <label>Осмотры:</label>
                <textarea value={inspections} onChange={(e) => setInspections(e.target.value)} />
            </div>
            <div className="form-group">
                <label>Диагноз:</label>
                <textarea value={diagnosis} onChange={(e) => setDiagnosis(e.target.value)} />
            </div>

            <h4>Назначения</h4>
            <div className="form-group">
                <label>Услуга:</label>
                <select name="serviceId" value={service.serviceId} onChange={handleServiceChange}>
                    <option value="">Выберите услугу</option>
                    <option value="1">Консультация</option>
                    <option value="2">Мануальная терапия</option>
                    <option value="3">Массаж</option>
                    <option value="4">Магнитная терапия</option>
                    <option value="5">Ударно-волновая терапия</option>
                    <option value="7">Физиотерапия</option>
                    <option value="8">Лазерная терапия</option>
                    <option value="9">Внутривенное вливание</option>
                    <option value="10">Инъекция</option>
                    <option value="11">Гирудотерапия</option>
                </select>
            </div>
            <div className="form-group">
                <label>Дозировка:</label>
                <input type="text" name="dosage" value={service.dosage} onChange={handleServiceChange} />
            </div>
            <div className="form-group">
                <label>Частота:</label>
                <input type="text" name="frequency" value={service.frequency} onChange={handleServiceChange} />
            </div>
            <div className="form-group">
                <label>Продолжительность:</label>
                <input type="text" name="duration" value={service.duration} onChange={handleServiceChange} />
            </div>
            <div className="form-group">
                <label>Заметки:</label>
                <input type="text" name="notes" value={service.notes} onChange={handleServiceChange} />
            </div>

            <div className="form-group">
                <label>Отметить на теле:</label>
                <BodyImage onPointSelect={handlePointSelect} points={allPoints.concat(service.points)} pointColor={service.color} />
            </div>

            <div className={styles.buttonGroup}>
                <button onClick={handleAddService}>Добавить услугу</button>
            </div>

            <h4>Список назначений</h4>
            <table>
                <thead>
                <tr>
                    <th>Услуга</th>
                    <th>Дозировка</th>
                    <th>Частота</th>
                    <th>Продолжительность</th>
                    <th>Заметки</th>
                    <th>Точки</th>
                </tr>
                </thead>
                <tbody>
                {treatmentServices.map((treatment, index) => (
                    <tr key={index}>
                        <td>{getServiceName(treatment.serviceId)}</td>
                        <td>{treatment.dosage}</td>
                        <td>{treatment.frequency}</td>
                        <td>{treatment.duration}</td>
                        <td>{treatment.notes}</td>
                        <td>{treatment.points.map((point, i) => (
                            <span key={i} className="point-marker" style={{ color: point.color }}>
                                {point.color}
                            </span>
                        ))}</td>
                    </tr>
                ))}
                </tbody>
            </table>

            <div className={styles.buttonGroup}>
                <button onClick={handleSaveProtocol}>Сохранить протокол</button>
            </div>
        </div>
    );
};

const getServiceName = (serviceId) => {
    switch(serviceId) {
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
            return "";
    }
};

export default CreateProtocolForm;
