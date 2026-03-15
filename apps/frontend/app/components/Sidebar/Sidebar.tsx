import { useEffect } from "react";
import AccordionCalendar from "./AccordionCalendar";


export default function Sidebar() {

    useEffect(() => {
        import("cally");
    }, []);

    return (
        <ul className="mt-20 w-full grow">
            
            <li className="is-drawer-close:hidden mb-5 flex justify-center ">
                <details className="dropdown">

                <summary className="btn p-6 m-1 text-xl rounded-xl bg-gray-600 "> 
                    <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 20 20" fill="currentColor" className="size-5">
                    <path fillRule="evenodd" d="M10 4.25a.75.75 0 0 1 .75.75v4.25H15a.75.75 0 0 1 0 1.5h-4.25V15a.75.75 0 0 1-1.5 0v-4.25H5a.75.75 0 0 1 0-1.5h4.25V5a.75.75 0 0 1 .75-.75Z" clipRule="evenodd" />
                    </svg>
                    Create 
                    <svg viewBox="0 0 20 20" fill="currentColor" data-slot="icon" aria-hidden="true" className="-mr-1 size-5 text-gray-400">
                    <path d="M5.22 8.22a.75.75 0 0 1 1.06 0L10 11.94l3.72-3.72a.75.75 0 1 1 1.06 1.06l-4.25 4.25a.75.75 0 0 1-1.06 0L5.22 9.28a.75.75 0 0 1 0-1.06Z" clip-rule="evenodd" fill-rule="evenodd" />
                    </svg>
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