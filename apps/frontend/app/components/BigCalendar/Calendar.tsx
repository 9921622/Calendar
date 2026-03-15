import { useEffect, useState } from "react";
import Month from "./Month";
import CalendarNavbar from "./CalendarNavbar";



type CalendarProp = {
    className?: string;
};
export default function Calendar( {className} : CalendarProp) {
    const [currDate, setCurrDate] = useState<Date>(new Date());
    const [activeDate, setActiveDate] = useState<Date>(currDate);

    useEffect(() => {
        
    }, [activeDate]);

    return (
        
        <div className={`${className}`}>
            <CalendarNavbar activeDate={activeDate} setActiveDate={setActiveDate} currDate={currDate} />
            <Month className="bg-base-200 rounded-xl" activeDate={activeDate} currDate={currDate} />
        </div>
    );
}

