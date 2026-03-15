import React, { useEffect, useRef, useState } from "react";
import ContextMenu from "./ContextMenu";

type DateProp = {
    className? : string;
    children? : React.ReactNode;
    date : Date;
    state?: string;
    OnClick?: () => void;
};
export default function Day( {className, children, date, state, OnClick} : DateProp ) {
    const muted = state == "mute";
    const today = state == "today";
    const active = state == "active";
    
    const isFirstDay = date.getDate() === 1;
    const isLastDay = date.getDate() === new Date(date.getFullYear(), date.getMonth() + 1, 0).getDate();
    const showMonth = muted && (isFirstDay || isLastDay);
    
    const [menu, setMenu] = useState<{
                                        x: number
                                        y: number
                                        } | null>(null);
    const menuRef = useRef<HTMLDivElement | null>(null);

    // enable menu
    function OnContextMenu(e: React.MouseEvent) {
        if (muted) return;
        OnClick && OnClick();
        e.preventDefault();
        setMenu({
            x: Math.min(e.clientX, window.innerWidth - 220),
            y: Math.min(e.clientY, window.innerHeight - 200)
        })
    }
    // click removes menu
    useEffect(() => {
        if (!menu) return;
        function handleClick(e: MouseEvent) {
            if (menuRef.current && !menuRef.current.contains(e.target as Node)) {
                setMenu(null);
            }
        }
        window.addEventListener("mousedown", handleClick);
        return () => window.removeEventListener("mousedown", handleClick);
    }, [menu]);

    //
    function OnClickWrapper() {
        if (muted) return;
        OnClick && OnClick();
    }

    return (
        <>
            <div className={`${className} min-h-24 p-2 flex flex-col select-none
                            ${muted ? "backdrop-opacity-5 backdrop-invert" : ""}`}
                    onClick={OnClickWrapper}
                    onContextMenu={OnContextMenu}>
                <div className="flex-1 flex-col items-center justify-center w-14 h-14 rounded transition">

                    <span className={`${showMonth ? "text-xs" : "text-sm"} 
                                        ${!active && today ? "bg-primary" : ""}
                                        ${active ? "bg-secondary" : ""}
                                        text-primary-content rounded-full p-0.5 font-bold mt-0.5`}>

                        {showMonth ? `${date.toLocaleString('default', { month: 'short' })}  ${date.getDate()}` : date.getDate()}

                    </span>
                </div>

                <div className="flex mt-1 text-xs">
                    {children}
                </div>
            </div>

            {menu && (
                <div ref={menuRef} className="absolute">
                    <ContextMenu x={menu.x} y={menu.y} date={date}/>
                </div>
            )}
        </>
    );
}