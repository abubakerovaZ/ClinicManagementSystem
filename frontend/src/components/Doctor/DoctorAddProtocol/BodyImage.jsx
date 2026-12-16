import React, { useState } from 'react';
import './BodyImage.css';

const BodyImage = ({ onPointSelect, points, pointColor }) => {
    const [localPoints, setLocalPoints] = useState(points);

    const handleImageClick = (e) => {
        const rect = e.target.getBoundingClientRect();
        const x = ((e.clientX - rect.left) / rect.width) * 100;
        const y = ((e.clientY - rect.top) / rect.height) * 100;
        const newPoint = { x, y, color: pointColor };

        const updatedPoints = [...localPoints, newPoint];
        setLocalPoints(updatedPoints);
        onPointSelect(updatedPoints);
    };

    return (
        <div className="body-image-container" onClick={handleImageClick}>
            <img src="/images/body.png" alt="Body" className="body-image" />
            {localPoints.map((point, index) => (
                <div
                    key={index}
                    className="point-marker"
                    style={{
                        left: `${point.x}%`,
                        top: `${point.y}%`,
                        backgroundColor: point.color
                    }}
                />
            ))}
        </div>
    );
};

export default BodyImage;
