import React, { useState } from 'react';
import moment from 'moment';
import { Calendar, momentLocalizer } from 'react-big-calendar';
import 'react-big-calendar/lib/css/react-big-calendar.css';
import './AdminCalendar2.css';

const localizer = momentLocalizer(moment);

const AdminCalendar2 = () => {
    const [events, setEvents] = useState([]);

    const handleSelectSlot = ({ start, end }) => {
        const title = window.prompt('Введите название события:');
        if (title) {
            setEvents([...events, { start, end, title }]);
        }
    };

    const handleSelectEvent = (event) => {
        const title = window.prompt('Изменить название события:', event.title);
        if (title) {
            setEvents(events.map(ev => (ev === event ? { ...ev, title } : ev)));
        } else if (window.confirm('Удалить это событие?')) {
            setEvents(events.filter(ev => ev !== event));
        }
    };

    return (
        <div className='mainPage'>
            <Calendar
                localizer={localizer}
                events={events}
                startAccessor="start"
                endAccessor="end"
                style={{ height: 500 }}
                selectable
                onSelectSlot={handleSelectSlot}
                onSelectEvent={handleSelectEvent}
                defaultView='week'
                views={['week']}
                step={20}
                timeslots={1}
                min={new Date(2024, 0, 1, 8, 0, 0)}
                max={new Date(2024, 0, 1, 20, 0, 0)}
            />
        </div>
    );
};

export default AdminCalendar2;
