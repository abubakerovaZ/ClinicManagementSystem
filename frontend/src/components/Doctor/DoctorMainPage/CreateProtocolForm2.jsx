import { API_BASE_URL } from "../../../apiConfig";
import React, { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import axios from 'axios';
import styles from './CreateProtocolForm2.module.css';
import BodyImage from './BodyImage';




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

const CreateProtocolForm2 = () => {
    const { doctorId, patientId } = useParams();
    const navigate = useNavigate();
    const [consultDate, setConsultDate] = useState('');
    const [patientName, setPatientName] = useState('');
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
    const [showModal, setShowModal] = useState(false);
    const [modalMessage, setModalMessage] = useState('');

    useEffect(() => {
        const today = new Date().toISOString().split('T')[0];
        setConsultDate(today);
        fetchPatientName();
    }, []);

    const fetchPatientName = async () => {
        try {
            const response = await axios.get(`${API_BASE_URL}/api/Doctor/GetPatientFullName/${patientId}`);
            setPatientName(response.data);
        } catch (error) {
            console.error('Error fetching patient name:', error);
        }
    };

    const handleSaveProtocol = async () => {
        const protocol = {
            doctorId,
            patientId,
            consultDate,
            consultFirstDate: consultDate,
            complaints,
            inspections,
            diagnosis,
            treatmentServices: treatmentServices.map(ts => ({
                serviceId: ts.serviceId,
                dosage: ts.dosage,
                frequency: ts.frequency,
                duration: ts.duration,
                notes: ts.notes,
                points: ts.points.flatMap(point => [point.x, point.y]), // Flatten points array
                color: ts.color
            }))
        };

        try {
            const response = await axios.post(`${API_BASE_URL}/api/Doctor/CreateConsultation`, protocol);
            const createdConsultation = response.data;

            setModalMessage('Протокол успешно сохранен');
            setShowModal(true);
            setTimeout(() => {
                setShowModal(false);
                window.history.back();
            }, 2000);
        } catch (error) {
            setModalMessage('Ошибка при сохранении протокола');
            setShowModal(true);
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
        <div className="mainPage">
            <h3>Создать протокол</h3>
            <div className="form-group">
                <label>Дата консультации:</label>
                <input type="date" value={consultDate} readOnly />
            </div>
            <div className="form-group">
                <label>ФИО пациента:</label>
                <input type="text" value={patientName} readOnly />
            </div>
            <div className="form-group">
                <label>Жалобы:</label>
                <textarea
                    value={complaints}
                    onChange={(e) => setComplaints(e.target.value)}
                    className={styles.textarea}
                />
            </div>
            <div className="form-group">
                <label>Осмотры:</label>
                <textarea
                    value={inspections}
                    onChange={(e) => setInspections(e.target.value)}
                    className={styles.textarea}
                />
            </div>
            <div className="form-group">
                <label>Диагноз:</label>
                <textarea
                    value={diagnosis}
                    onChange={(e) => setDiagnosis(e.target.value)}
                    className={styles.textarea}
                />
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
                <label>Количество:</label>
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
                    <th>Цвет</th>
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
                        <td>{treatment.color}</td>
                    </tr>
                ))}
                </tbody>
            </table>

            <div className={styles.buttonGroup}>
                <button onClick={handleSaveProtocol}>Сохранить протокол</button>
                <button className={styles.btnCansel} onClick={() => navigate(-1)}>Отмена</button>
            </div>

            {showModal && (
                <div className={styles.modal}>
                    <div className={styles.modalContent}>
                        <p>{modalMessage}</p>
                        {modalMessage === 'Ошибка при сохранении протокола' && (
                            <button onClick={() => setShowModal(false)}>OK</button>
                        )}
                    </div>
                </div>
            )}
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

export default CreateProtocolForm2;
