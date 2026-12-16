import { API_BASE_URL } from "../../../apiConfig";
import React, { useState, useEffect } from 'react';
import moment from 'moment';
import 'moment/locale/ru';
import { Calendar, momentLocalizer } from 'react-big-calendar';
import 'react-big-calendar/lib/css/react-big-calendar.css';
import './AdminCalendar1.css';
import ModalForm from './ModalForm';
import AutoDismissModal from './AutoDismissModal';

// Устанавливаем локаль moment на русскую
moment.locale('ru', {
    week: {
        dow: 1, // Понедельник - первый день недели
        doy: 4, // Первые недели года по стандарту ISO
    }
});

const localizer = momentLocalizer(moment);

const doctors = [
    { id: 5, name: 'Юрий Позов Сергеевич' },
    { id: 6, name: 'Артем Копылов Вадимович' },
    { id: 7, name: 'Фатима Нухезова Ниязовна' },
];

const patients = [
    { id: 7, name: 'Иванов Иван Иванович', phone: '+996501123456' },
    { id: 9, name: 'Петров Петр Петрович', phone: '+996556654321' },
    { id: 10, name: 'Терминов Термин Терминович', phone: '+996778456789' },
    { id: 11, name: 'Умарова Ульяна Улукбековна', phone: '+996775222111' },
    { id: 12, name: 'Шамильева Шахзода Шамильевна', phone: '+996558454545' },
];

const services = [
    { id: 1, name: 'Консультация' },
    { id: 2, name: 'Мануальная терапия' },
    { id: 3, name: 'Массаж' },
    { id: 4, name: 'Магнитная терапия' },
    { id: 5, name: 'Ударно-волновая терапия' },
    { id: 7, name: 'Физиотерапия' },
    { id: 8, name: 'Лазерная терапия' },
    { id: 9, name: 'Внутривенное вливание' },
    { id: 10, name: 'Инъекция' },
    { id: 11, name: 'Гирудотерапия' },
];


const generateSundayEvents = (startDate, endDate) => {
    const sundays = [];
    let currentDate = moment(startDate).startOf('week');

    while (currentDate <= moment(endDate).endOf('week')) {
        if (currentDate.day() === 0) { // Воскресенье
            sundays.push({
                id: `sunday-${currentDate.format('YYYY-MM-DD')}`,
                title: 'Выходной',
                start: currentDate.toDate(),
                end: currentDate.clone().endOf('day').toDate(),
                allDay: true,
                className: 'holiday-event' // Добавляем класс для события "Выходной"
            });
        }
        currentDate.add(1, 'day');
    }

    return sundays;
};

const AdminCalendar = () => {
    const [events, setEvents] = useState([]);
    const [filteredEvents, setFilteredEvents] = useState([]);
    const [selectedDoctor, setSelectedDoctor] = useState(doctors[0].id);
    const [modalIsOpen, setModalIsOpen] = useState(false);
    const [modalEvent, setModalEvent] = useState({ title: '', start: null, end: null, doctorId: selectedDoctor });
    const [error, setError] = useState('');
    const [errorModalVisible, setErrorModalVisible] = useState(false);

    useEffect(() => {
        fetchEventsFromApi();
    }, []);

    useEffect(() => {
        const filtered = events.filter(event => event.doctorId === selectedDoctor || event.title === 'Выходной');
        setFilteredEvents(filtered);
    }, [selectedDoctor, events]);

    const fetchEventsFromApi = async () => {
        try {
            const response = await fetch(`${API_BASE_URL}/api/Admins/records`);
            const records = await response.json();

            const transformedEvents = records.map(record => {
                const doctor = doctors.find(doc => doc.id === record.doctorID);
                const patient = patients.find(pat => pat.id === record.patientID);
                const service = services.find(serv => serv.id === record.serviceID);

                const startDateTime = new Date(record.appoinmentDate);
                startDateTime.setHours(parseInt(record.beginTime.split(':')[0]));
                startDateTime.setMinutes(parseInt(record.beginTime.split(':')[1]));

                const endDateTime = new Date(record.appoinmentDate);
                endDateTime.setHours(parseInt(record.endTime.split(':')[0]));
                endDateTime.setMinutes(parseInt(record.endTime.split(':')[1]));

                return {
                    id: record.recordID,
                    title: `${patient?.name || 'Неизвестный пациент'} - ${service?.name || 'Неизвестная услуга'}`,
                    start: startDateTime,
                    end: endDateTime,
                    doctorId: record.doctorID,
                };
            });

            const sundayEvents = generateSundayEvents(new Date(2024, 0, 1), new Date(2024, 11, 31)); // Генерация событий на воскресенье на весь год
            setEvents([...transformedEvents, ...sundayEvents]);
        } catch (error) {
            console.error('Error fetching events:', error);
        }
    };

    const handleSelectSlot = ({ start, end }) => {
        if (start < new Date(new Date().getTime() - 2 * 60 * 60 * 1000)) {
            setError('Невозможно создать событие в прошлом');
            setErrorModalVisible(true);
            return;
        }
        if (start.getDay() === 0) { // Воскресенье
            setError('Невозможно создать событие в воскресенье');
            setErrorModalVisible(true);
            return;
        }
        setModalEvent({ title: '', start, end, doctorId: selectedDoctor });
        setModalIsOpen(true);
    };

    const handleSelectEvent = (event) => {
        if (event.title === 'Выходной') {
            setError('Невозможно изменить событие выходного дня');
            setErrorModalVisible(true);
            return;
        }
        setModalEvent(event);
        setModalIsOpen(true);
    };

    const closeModal = () => {
        setModalIsOpen(false);
        setModalEvent({ title: '', start: null, end: null, doctorId: selectedDoctor });
    };

    const saveEvent = async (event) => {
        console.log("Event to save:", event);
        const selectedPatient = patients.find(patient => patient.id === parseInt(event.patientId));
        const selectedService = services.find(service => service.id === parseInt(event.serviceId));
        console.log("Selected Patient:", selectedPatient);
        console.log("Selected Service:", selectedService);

        const updatedEvent = {
            ...event,
            title: `${selectedPatient?.name || 'Неизвестный пациент'} - ${selectedService?.name || 'Неизвестная услуга'}`,
            doctorId: selectedDoctor
        };

        try {
            const response = await fetch(`${API_BASE_URL}/api/Admins/postRecords`, {
                method: 'POST',
                headers: {
                    'Content-Type': 'application/json',
                },
                body: JSON.stringify({
                    RecordID: event.id || 0,
                    DoctorID: updatedEvent.doctorId,
                    PatientID: parseInt(event.patientId),
                    ServiceID: parseInt(event.serviceId),
                    AppoinmentDate: updatedEvent.start.toISOString().split('T')[0],
                    BeginTime: moment(updatedEvent.start).format('HH:mm:ss'),
                    EndTime: moment(updatedEvent.end).format('HH:mm:ss'),
                    Notes: event.notes || '',
                    IsActual: true
                })
            });

            if (response.ok) {
                await fetchEventsFromApi(); // Повторный запрос для обновления списка событий
            } else {
                console.error('Failed to save the event');
            }
        } catch (error) {
            console.error('Error saving event:', error);
        }

        closeModal();
    };

    const deleteEvent = (eventId) => {
        setEvents(prevEvents => prevEvents.filter(event => event.id !== eventId));
        closeModal();
    };

    return (
        <div className='mainPage'>
            <div className="doctor-selection">
                <label htmlFor="doctor">Выберите врача:</label>
                <select
                    id="doctor"
                    value={selectedDoctor}
                    onChange={(e) => setSelectedDoctor(parseInt(e.target.value))}
                >
                    {doctors.map((doctor) => (
                        <option key={doctor.id} value={doctor.id}>
                            {doctor.name}
                        </option>
                    ))}
                </select>
            </div>

            <Calendar
                localizer={localizer}
                events={filteredEvents}
                startAccessor="start"
                endAccessor="end"
                selectable
                onSelectSlot={handleSelectSlot}
                onSelectEvent={handleSelectEvent}
                defaultView='week'
                views={['week']}
                step={30}
                timeslots={1}
                min={new Date(2024, 0, 1, 8, 0, 0)}
                max={new Date(2024, 0, 1, 20, 0, 0)}
                messages={{
                    today: 'Сегодня',
                    previous: 'Назад',
                    next: 'Вперед',
                    month: 'Месяц',
                    week: 'Неделя',
                    day: 'День',
                    agenda: 'Повестка дня',
                    date: 'Дата',
                    time: 'Время',
                    event: 'Событие',
                    noEventsInRange: 'Нет событий в этом диапазоне.',
                    showMore: total => `+ Показать ещё (${total})`
                }}
                formats={{
                    dateFormat: 'D',
                    dayFormat: (date, culture, localizer) =>
                        localizer.format(date, 'dddd DD MMMM', culture), // Полный день недели и день
                    dayRangeHeaderFormat: ({ start, end }, culture, localizer) =>
                        `${localizer.format(start, 'MMMM DD', culture)} – ${localizer.format(end, 'MMMM DD', culture)}`,
                    monthHeaderFormat: (date, culture, localizer) =>
                        localizer.format(date, 'MMMM YYYY', culture),
                    timeGutterFormat: (date, culture, localizer) =>
                        localizer.format(date, 'HH:mm', culture)
                }}
                dayLayoutAlgorithm={'no-overlap'}
                components={{
                    event: ({ event }) => (
                        <div className="custom-event">
                            {event.title}
                        </div>
                    ),
                }}
            />

            <ModalForm
                isOpen={modalIsOpen}
                onClose={closeModal}
                onSave={saveEvent}
                onDelete={() => deleteEvent(modalEvent.id)}
                event={modalEvent}
                doctors={doctors}
                patients={patients}
                services={services}
            />

            <AutoDismissModal
                message={error}
                isVisible={errorModalVisible}
                onClose={() => setErrorModalVisible(false)}
            />
        </div>
    );
};

export default AdminCalendar;
