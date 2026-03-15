import React from "react";


type DateProp = {
    className? : string;
    children? : React.ReactNode;
    date : Date;
    state?: string;
};
export default function Day( {className, children, date, state} : DateProp ) {
    const muted = state == "mute";
    const today = state == "today";
    const active = state == "active";
    
    const isFirstDay = date.getDate() === 1;
    const isLastDay = date.getDate() === new Date(date.getFullYear(), date.getMonth() + 1, 0).getDate();
    const showMonth = muted && (isFirstDay || isLastDay);

    return (
        <>
            <div className={`${className} min-h-24 p-2 flex flex-col 
                            ${muted ? "backdrop-opacity-5 backdrop-invert" : ""}`}>
                <div className="flex-1 flex-col items-center justify-center w-14 h-14 rounded transition">
                    <span className={`${showMonth ? "text-xs" : "text-sm"} font-bold mt-0.5`}>
                        {showMonth ? `${date.toLocaleString('default', { month: 'short' })}  ${date.getDate()}` : date.getDate()}
                    </span>
                </div>

                <div className="flex mt-1 text-xs">
                    {children}
                </div>
            </div>
        </>
    );
}