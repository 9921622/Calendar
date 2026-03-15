import { useMemo } from "react";
import Day from "./Day";


function getTotalDays(date : Date) {
    return (new Date(date.getFullYear(), date.getMonth() + 1, 0)).getDate();
}
function getDaysInMonth(date : Date) {
    // get all days in the given date based on month and year
    const days: Date[] = [];
    for (let i = 1; i <= getTotalDays(date); i++)
        days.push(new Date(date.getFullYear(), date.getMonth(), i));
    return days;   
}

type MonthProp = {
    className?: string;
    activeDate : Date;
    currDate : Date;
};
export default function Month({ className, activeDate, currDate } : MonthProp) {
    const weekNames = ["Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"];

    const dates = useMemo(() => {
        const firstOfMonth = new Date(activeDate.getFullYear(), activeDate.getMonth(), 1);
        const start = new Date(firstOfMonth);
        start.setDate(firstOfMonth.getDate() - firstOfMonth.getDay());

        const grid: Date[] = [];
        for (let i = 0; i < 42; i++) {
            const d = new Date(start);
            d.setDate(start.getDate() + i);
            grid.push(d);
        }
        
        return grid;
    }, [activeDate.getFullYear(), activeDate.getMonth()]);


    

    return (
        <div className={`${className} grid grid-cols-7`}>

            {weekNames.map(w => (
                <div key={w} className="text-center font-bold">
                    {w}
                </div>
            ))}

            {dates.map((d, i) => (
                <Day 
                    className="border-s border-gray-200 rounded-md"
                    key={d.toISOString() + i} date={d} 
                    state={
                        d.getMonth() !== activeDate.getMonth()
                        ? "mute"
                        : d.toDateString() === activeDate.toDateString()
                        ? "active"
                        : ""
                }></Day>
            ))}
            
        </div>
    );
}