import { API_BASE_URL } from "../../../apiConfig";
import React, { useState, useEffect, useRef } from 'react';
import { useNavigate, useParams } from 'react-router-dom';
import axios from 'axios';
import ReactToPrint from 'react-to-print';
import styles from './RecommendationForm.module.css';



const RecommendationForm = () => {
    const { doctorId, patientId } = useParams();
    const [doctorName, setDoctorName] = useState('');
    const [patientName, setPatientName] = useState('');
    const [currentDate, setCurrentDate] = useState('');
    const [examination, setExamination] = useState('');
    const [documents, setDocuments] = useState('');
    const [recommendation, setRecommendation] = useState('');
    const [recommendations, setRecommendations] = useState([]);
    const componentRef = useRef();
    const navigate = useNavigate();

    useEffect(() => {
        const today = new Date().toISOString().split('T')[0];
        setCurrentDate(today);
        fetchDoctorName();
        fetchPatientInfo();
    }, []);

    const fetchDoctorName = async () => {
        try {
            const response = await axios.get(`${API_BASE_URL}/api/Doctor/GetDoctorFullName/${doctorId}`);
            setDoctorName(response.data);
        } catch (error) {
            console.error('Error fetching doctor name:', error);
        }
    };

    const fetchPatientInfo = async () => {
        try {
            const response = await axios.get(`${API_BASE_URL}/api/Doctor/GetPatientFullName/${patientId}`);
            setPatientName(response.data);
        } catch (error) {
            console.error('Error fetching patient info:', error);
        }
    };

    const handleAddRecommendation = () => {
        if (recommendation.trim()) {
            setRecommendations([...recommendations, recommendation]);
            setRecommendation('');
        }
    };

    return (
        <div className={styles.mainPage}>
            <div className={styles.printButton}>
                <ReactToPrint
                    trigger={() => <button>Распечатать рекомендации</button>}
                    content={() => componentRef.current}
                />
                <button className={styles.btnCansel} onClick={() => navigate(-1)}>Назад</button>
            </div>
            <div className={styles.formContent}>
                <div className="form-group">
                    <label>Консультация врача:</label>
                    <input type="text" value={doctorName || ''} readOnly />
                </div>
                <div className="form-group">
                    <label>Дата:</label>
                    <input type="date" value={currentDate || ''} readOnly />
                </div>
                <div className="form-group">
                    <label>Пациент:</label>
                    <input type="text" value={patientName} readOnly/>
                </div>
                <div className="form-group">
                <label>Осмотр:</label>
                    <textarea
                        value={examination}
                        onChange={(e) => setExamination(e.target.value)}
                        className={styles.textarea}
                        style={{ width: '400px' }}
                    />
                </div>
                <div className="form-group">
                    <label>Предоставленные анализы:</label>
                    <textarea
                        value={documents}
                        onChange={(e) => setDocuments(e.target.value)}
                        className={styles.textarea}
                        style={{ width: '400px' }}
                    />
                </div>
                <div className="form-group">
                    <label>Рекомендации:</label>
                    <textarea
                        value={recommendation}
                        onChange={(e) => setRecommendation(e.target.value)}
                        className={styles.textarea}
                        style={{ width: '400px' }}
                    />
                    <button className={styles.btnAddRecom} onClick={handleAddRecommendation}>Добавить рекомендацию</button>
                </div>
                <h4>Список рекомендаций</h4>
                <ul>
                    {recommendations.map((rec, index) => (
                        <li key={index}>{rec}</li>
                    ))}
                </ul>
            </div>
            <div ref={componentRef} className={styles.printable}>
                <h3>MEDILAND</h3>
                <h3>________________________________________________________________________</h3>
                <p><strong>Консультация врача:</strong> {doctorName}</p>
                <p><strong>Дата:</strong> {currentDate}</p>
                <h3>-</h3>
                <p><strong>Пациент:</strong> {patientName}</p>
                <h3>-</h3>
                <p><strong>Осмотр:</strong> {examination}</p>
                <h3></h3>
                <h3></h3>
                <p><strong>Предоставленные анализы:</strong> {documents}</p>
                <h3></h3>
                <h3></h3>
                <h4>Рекомендации:</h4>
                <ul>
                    {recommendations.map((rec, index) => (
                        <li key={index}>{rec}</li>
                    ))}
                </ul>
            </div>
        </div>
    );
};

export default RecommendationForm;
