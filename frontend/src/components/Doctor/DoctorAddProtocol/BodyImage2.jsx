import React from 'react';
import './BodyImage2.css';

const BodyImage2 = ({ points }) => {
    return (
        <div className="body-image-container">
            <img src="/images/body.png" alt="Body" className="body-image" />
            {points.map((point, index) => (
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

export default BodyImage2;