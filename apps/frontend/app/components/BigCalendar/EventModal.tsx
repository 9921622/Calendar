import { useEffect, useRef, useState } from "react";
import CallyDropdown from "../Utilities/CallyDropdown";

import { ClockIcon, DownArrowIcon, CalendarIcon } from "../Utilities/Icons";


function TimeRangePicker({fromDate, toDate, setFromDate, setToDate} : {fromDate?: Date, toDate?: Date, setFromDate: (date: Date) => void, setToDate: (date: Date) => void}) {
    
    useEffect(() => {
        import("cally");
    }, []);

    return (
        <div className="flex flex-row items-center gap-2">

            <ClockIcon />
            {/* without this icon above will be super small */}
            <div className="flex flex-row items-center gap-2">
            <CallyDropdown id="cally-eventmodal-from" date={fromDate} onDateSelect={setFromDate} />
            <span>to</span>
            <CallyDropdown id="cally-eventmodal-to" date={toDate} onDateSelect={setToDate} />
            </div>

        </div>
    );
}

function CalendarSelect( {calendars, calendar, setCalendar} : {calendars: string[], calendar: string, setCalendar: (calendar: string) => void}) {

    return (
        <div className="dropdown relative">
            <div tabIndex={0} role="button" className="btn btn-sm flex items-center gap-2">
                {calendar}
                <DownArrowIcon />
            </div>

            <ul tabIndex={0} className="dropdown-content menu bg-base-100 rounded-box z-[100] w-40 p-2 shadow">

                {calendars.map(c => (
                    <li key={c}>
                        <button onClick={() => setCalendar(c)}>
                            {c}
                        </button>
                    </li>
                ))}

            </ul>
        </div>
    );
}


function ColorSelect({colors, color, setColor} : {colors: string[], color: string, setColor: (color: string) => void}) {

    return (
        <div className="dropdown relative">

            <div tabIndex={0} role="button" className="btn btn-sm flex items-center gap-2">
                <span className="w-4 h-4 rounded-full border" style={{ backgroundColor: color }} />
                <DownArrowIcon />
            </div>

            <ul tabIndex={0} className="dropdown-content menu bg-base-100 rounded-box z-[100] w-36 p-2 shadow">

                <li className="grid grid-cols-4 gap-2 p-2">

                    {colors.map((c) => (
                        <button
                            key={c}
                            onClick={() => setColor(c)}
                            className={`w-6 h-6 rounded-full border transition
                            ${color === c ? "ring-2 ring-primary ring-offset-2" : ""}`}
                            style={{ backgroundColor: c }}
                        />
                    ))}

                </li>

            </ul>

        </div>
    );
}



type EventModalProps = {
    id: string;
};
export default function EventModal({ id }: EventModalProps) {
    const calendars = ["Personal", "Work", "School"];
    const colors = [
        "#3b82f6", 
        "#2563eb", 
        "#06b6d4",
        "#14b8a6",
        "#22c55e",
        "#84cc16", 
        "#eab308", 
        "#f59e0b", 
        "#f97316",
        "#ef4444", 
        "#ec4899",
        "#d946ef", 
        "#a855f7",
        "#8b5cf6", 
        "#64748b", 
        "#6b7280",
    ];
    const [title, setTitle] = useState("");
    const [description, setDescription] = useState("");
    const [calendar, setCalendar] = useState("Personal");
    const [fromDate, setFromDate] = useState<Date>();
    const [toDate, setToDate] = useState<Date>();
    const [color, setColor] = useState(colors[0]);


    // reset state when modal is closed
    const dialogRef = useRef<HTMLDialogElement>(null);
    useEffect(() => {
        const dialog = dialogRef.current;
        if (!dialog) return;

        const handleClose = () => {
            // Reset all states when modal closes
            setCalendar("Personal");
            setFromDate(undefined);
            setToDate(undefined);
            setColor(colors[0]);
            setTitle("");
            setDescription("");
        };

        dialog.addEventListener("close", handleClose);
        return () => dialog.removeEventListener("close", handleClose);
    }, []);

    function OnSubmit(e : any) {
        e.preventDefault();
        console.log(
            title,
            description,
            calendar,
            fromDate,
            toDate,
            color
        );
    }

    return (
        <dialog id={id} ref={dialogRef} className="modal">
            <div className="modal-box overflow-visible">

                <form method="dialog">
                <button className="btn btn-sm btn-circle btn-ghost absolute right-2 top-2">✕</button>
                </form>
                
                <div className="flex justify-center">
                    <fieldset className="fieldset bg-base-200 border-base-300 rounded-box w-xs border p-4">
                    <legend className="fieldset-legend">Create Event</legend>


                    {/* title */}
                    <label className="label">Title</label>
                    <input type="text" className="input" placeholder="Title" value={title} onChange={(e) => setTitle(e.target.value)} />


                    {/* time picker */}
                    <TimeRangePicker fromDate={fromDate} toDate={toDate} setFromDate={setFromDate} setToDate={setToDate} />


                    <div className="divider my-1"></div>

                    {/* description */}
                    <label className="label">Description</label>
                    <input type="text" className="input" placeholder="Description" value={description} onChange={(e) => setDescription(e.target.value)} />


                    <div className="divider my-1"></div>

                    {/* calendar options */}

                    <div className="flex flex-row items-center gap-2">
                        <CalendarIcon />
                        <div className="w-2"></div>
                        <CalendarSelect calendars={calendars} calendar={calendar} setCalendar={setCalendar} />
                        <ColorSelect colors={colors} color={color} setColor={setColor} />
                    </div>

                    <div className="divider my-1"></div>
                    <button type="submit" className="btn btn-success" onClick={OnSubmit}>Save</button>

                    </fieldset>

                </div>
            </div>
        </dialog>
    );
}