// AutoDismissModal.jsx
import React, { useEffect } from 'react';
import './AutoDismissModal.css';

const AutoDismissModal = ({ message, isVisible, onClose }) => {
    useEffect(() => {
        if (isVisible) {
            const timer = setTimeout(() => {
                onClose();
            }, 1000); // Модальное окно исчезает через 1 секунду

            return () => clearTimeout(timer);
        }
    }, [isVisible, onClose]);

    if (!isVisible) return null;

    return (
        <div className="auto-dismiss-modal-overlay">
            <div className="auto-dismiss-modal-content">
                <p>{message}</p>
            </div>
        </div>
    );
};

export default AutoDismissModal;