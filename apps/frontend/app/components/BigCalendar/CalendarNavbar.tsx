
/*
    TODO:
        1. need previous month 
        2. need next month 

        days of the week on top
*/

import type React from "react";

type CNavProps = {
    activeDate : Date;
    setActiveDate : React.Dispatch<Date>;
    selectedDate : Date;
};

export default function CalendarNavbar({ activeDate, setActiveDate, selectedDate } : CNavProps) {

    const PrevMonth = () => {
        const newDate = new Date(activeDate.getFullYear(), activeDate.getMonth() - 1, 1);
        setActiveDate(newDate);
    };
    const NextMonth = () => {
        const newDate = new Date(activeDate.getFullYear(), activeDate.getMonth() + 1, 1);
        setActiveDate(newDate);
    };



    return (
        <div className="navbar bg-base-100 shadow-sm">

            <div className="flex-none border border-gray-50 rounded-md p-2 text-m cursor-pointer"
                onClick={() => setActiveDate(new Date())}
                >
                Today
            </div>


            <div className="flex-none p-2 join">
                <button className="join-item btn btn-ghost rounded-lg" onClick={PrevMonth}>«</button>
                <button className="join-item btn btn-ghost rounded-lg" onClick={NextMonth}>»</button>
            </div>
            <div className="flex-none p-2 text-xl"> {activeDate.getFullYear()} {activeDate.toLocaleString('default', { month: 'long' })} </div>


            

            
        </div>
    );
}