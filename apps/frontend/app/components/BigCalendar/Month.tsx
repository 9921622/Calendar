import { useMemo } from "react";
import Day from "./Day";



type MonthProp = {
    className?: string;
    activeDate : Date;
    selectedDate : Date;
    setSelectedDate : React.Dispatch<React.SetStateAction<Date>>;
};
export default function Month({ className, activeDate, selectedDate, setSelectedDate } : MonthProp) {
    const weekNames = ["Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"];

    // set the dates to be shown in the calendar grid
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
                <div key={w} className="text-center font-bold select-none">
                    {w}
                </div>
            ))}



            {dates.map((d, i) => {
                let state = "";
                const today = new Date();
                if (d.toDateString() === selectedDate.toDateString()) {
                    state = "active"; 
                } else if (d.toDateString() === today.toDateString()) {
                    state = "today";
                } else if (d.getMonth() !== activeDate.getMonth()) {
                    state = "mute";
                }

                return (
                    <Day 
                        className="border-s border-gray-200 rounded-md"
                        key={d.toISOString() + i} 
                        date={d} 
                        state={state}
                        OnClick={() => setSelectedDate(d)}
                    />
                );
            })}

            
        </div>
    );
}