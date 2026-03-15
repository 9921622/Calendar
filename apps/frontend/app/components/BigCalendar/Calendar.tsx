import { useEffect, useState } from "react";
import CalendarNavbar from "./CalendarNavbar";
import Month from "./Month";
import EventModal from "./EventModal";


type CalendarProp = {
    className?: string;
};
export default function Calendar( {className} : CalendarProp) {
    const [selectedDate, setSelectedDate] = useState<Date>(new Date());
    const [activeDate, setActiveDate] = useState<Date>(selectedDate);

    return (
        
        <div className={`${className}`}>
            <CalendarNavbar activeDate={activeDate} setActiveDate={setActiveDate} selectedDate={selectedDate} />
            <Month className="bg-base-200 rounded-xl" activeDate={activeDate} selectedDate={selectedDate} setSelectedDate={setSelectedDate} />

            <EventModal id="CALENDAR_MODAL" />
        </div>
    );
}

