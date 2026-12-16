import styles from "./DoctorMainPage.module.css";
import React, { useState, useEffect } from "react";

const Modal = ({ isOpen, onClose, onSave, record, isConsultation, onCreateProtocol, onCreateRecommendations }) => {
    const [notes, setNotes] = useState('');

    if (!isOpen) return null;

    return (
        <div className={styles.modalOverlay}>
            <div className={styles.modal}>
                <h2>Проведение {isConsultation ? 'консультации' : 'процедуры'}</h2>
                <p><strong>Врач:</strong> {record.doctor.firstName} {record.doctor.lastName}</p>
                <p><strong>Процедура:</strong> {record.service.serviceName}</p>
                <p><strong>Пациент:</strong> {record.patient.firstName} {record.patient.lastName}</p>
                <div className={styles.formGroup}>
                    <label>Комментарий:</label>
                    <textarea className={styles.textarea} value={notes} onChange={(e) => setNotes(e.target.value)}></textarea>
                </div>
                {isConsultation && (
                    <div className={styles.additionalActions}>
                        <button onClick={onCreateProtocol} className={styles.createButton}>Создать протокол</button>
                        <button onClick={onCreateRecommendations} className={styles.createButton}>Создать рекомендации</button>
                    </div>
                )}
                <div className={styles.modalActions}>
                    <button onClick={() => onSave(notes)} className={styles.saveButton}>Сохранить</button>
                    <button onClick={onClose} className={styles.cancelButton}>Отмена</button>
                </div>
            </div>
        </div>
    );
};


export default Modal;