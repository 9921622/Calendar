

export default function AccordionCalendar() {

    const calendars : string[] = [
        "Personal",
        "Work",
        "School",
        "Holidays"
    ];

    return (
        <div className="w-full">
        <div className="collapse collapse-arrow">
            
            <input type="checkbox" />

            <div className="collapse-title font-semibold text-lg">
                My Calendars
            </div>

            <div className="collapse-content">
            <ul className="flex flex-col gap-1">

                {
                    calendars.map(c => (
                        <li className="ml-5 justify-start">
                            <input type="checkbox" defaultChecked className="checkbox checkbox-l mr-2" />
                            {c}
                        </li>
                    ))
                }


            </ul>
            </div>

        </div>
        </div>
    );
}