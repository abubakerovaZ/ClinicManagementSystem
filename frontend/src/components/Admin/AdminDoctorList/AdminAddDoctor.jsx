import React from 'react';
import './AdminAddDoctor.css'; // Убедитесь, что CSS-файл находится в той же директории


const AdminAddDoctor = ({ onBack }) => {
    return (
        <div>
            <div className="mainPage">
                <div className="back-link">
                    {/* eslint-disable-next-line jsx-a11y/anchor-is-valid */}
                <a onClick={onBack}> Назад</a>
                </div>
                    <h4 className="title">Добавление сотрудника</h4>
                <div className="form-card">
                    <p>Персональная информация</p>
                    <div className="input-group">
                        <label htmlFor="surname">Фамилия:</label>
                        <input type="text" id="surname" name="surname" />
                    </div>
                    <div className="input-group">
                        <label htmlFor="name">Имя:</label>
                        <input type="text" id="name" name="name" />
                    </div>
                    <div className="input-group">
                        <label htmlFor="patronymic">Отчество:</label>
                        <input type="text" id="patronymic" name="patronymic" />
                    </div>
                </div>
                <div className="form-card">
                    <p>Дополнительная информация</p>
                    <div className="input-group">
                        <label htmlFor="gender">Пол:</label>
                        <select id="gender" name="gender">
                            <option value="male">Мужской</option>
                            <option value="female">Женский</option>
                        </select>
                    </div>
                    <div className="input-group">
                        <label htmlFor="dob">Дата рождения:</label>
                        <input type="date" id="dob" name="dob" />
                    </div>
                    <div className="input-group">
                        <label htmlFor="additional-info">Дополнительная информация:</label>
                        <textarea id="additional-info" name="additional-info"></textarea>
                    </div>
                </div>
                <div className="form-card">
                    <p>Специальность</p>
                    <div className="input-group">
                        <label htmlFor="specialty">Специальность:</label>
                        <input type="text" id="specialty" name="specialty" />
                    </div>
                    <div className="input-group">
                        <label htmlFor="specialtyDop">Доп. специальность:</label>
                        <input type="text" id="specialtyDop" name="specialtyDop" />
                    </div>
                </div>
                <div className="button-groupper">
                    <button>Сохранить</button>
                </div>
            </div>
        </div>
    );
};

export default AdminAddDoctor;
