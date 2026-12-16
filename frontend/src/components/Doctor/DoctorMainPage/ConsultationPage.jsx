import React from 'react';
import styles from './ConsultationPage.module.css';

const ConsultationPage = ({ record, onCancel, onComplete }) => {
    if (!record) return null;

    return (
        <div className={styles.consultationPage}>
            <h2>Проведение консультации</h2>
            <p><strong>Пациент:</strong> {record.patient.firstName} {record.patient.lastName}</p>
            <div className={styles.buttons}>
                <button className={styles.button}>Создать протокол</button>
                <button className={styles.button}>Создать назначение</button>
            </div>
            <div className={styles.actions}>
                <button onClick={onComplete} className={styles.completeButton}>Провести</button>
                <button onClick={onCancel} className={styles.cancelButton}>Отмена</button>
            </div>
        </div>
    );
};

export default ConsultationPage;