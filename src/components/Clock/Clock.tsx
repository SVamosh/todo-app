
import { useState, useEffect } from 'react';

function Clock () {
    const [time, setTime] = useState(new Date());

    useEffect(() => {
        const interval = setInterval(() => {
            setTime(new Date());
        }, 1000);

        return () => clearInterval(interval);
    }, []);

    const addZero = (number: number) => (number >= 0 && number < 10) ? '0' + number : number;

    const year = time.getFullYear();
    const month = ['Января', 'Февраля', 'Марта', 'Апреля', 'Мая', 'Июня', 'Июля', 'Августа', 'Сентября', 'Октября', 'Ноября', 'Декабря'][time.getMonth()];
    const date = time.getDate();
    const hours = addZero(time.getHours());
    const minutes = addZero(time.getMinutes());
    const seconds = addZero(time.getSeconds());

    const day = `${date} ${month} ${year} года`;
    const timing = `${hours}:${minutes}:${seconds}`;

    return (
        <div>
            <p className="font-bold text-[18px]">
                {day}
            </p>

            <p className="font-bold text-[30px]">
                {timing}
            </p>
        </div>
    );
}

export { Clock };