import { useEffect } from "react";
import AccordionCalendar from "./AccordionCalendar";
import { CrossIcon, DownArrowIcon } from "../Utilities/Icons";


export default function Sidebar() {

    useEffect(() => {
        import("cally");
    }, []);

    return (
        <ul className="mt-20 w-full grow">
            
            <li className="is-drawer-close:hidden mb-5 flex justify-center ">
                <details className="dropdown">

                <summary className="btn p-6 m-1 text-xl rounded-xl bg-gray-600 "> 
                    <CrossIcon />
                    Create 
                    <DownArrowIcon />
                </summary>

                <ul className="menu dropdown-content bg-base-100 rounded-box z-1 w-64 p-2 shadow-sm">
                    <li><a>Event</a></li>
                    <li><a>Task</a></li>
                </ul>

                </details>
            </li>

            <li className="is-drawer-close:hidden mb-5 flex justify-center">
                <calendar-date className="cally bg-base-100 border border-base-300 shadow-lg rounded-box">
                    <svg aria-label="Previous" className="fill-current size-4" slot="previous" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24"><path fill="currentColor" d="M15.75 19.5 8.25 12l7.5-7.5"></path></svg>
                    <svg aria-label="Next" className="fill-current size-4" slot="next" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24"><path fill="currentColor" d="m8.25 4.5 7.5 7.5-7.5 7.5"></path></svg>
                    <calendar-month></calendar-month>
                </calendar-date>
            </li>

            <li className="is-drawer-close:hidden mb-5">
                <AccordionCalendar />
            </li>
        </ul>
    );
}