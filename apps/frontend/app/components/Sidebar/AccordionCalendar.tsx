

export default function AccordionCalendar() {

    const calendars : string[] = [
        "Personal",
        "Work",
        "School",
        "Holidays"
    ];

    return (
        <div className="mx-4">
        <div className="collapse collapse-arrow bg-base-100 border-base-300 border">
            
            <input type="checkbox" />

            <div className="collapse-title font-semibold text-lg">
                My Calendars
            </div>

            <div className="collapse-content">
            <ul className="flex flex-col gap-1">

                {
                    calendars.map((c, i) => (
                        <li key={i} className="ml-2 justify-start">
                            <input type="checkbox" defaultChecked className="checkbox checkbox-sm mr-2" />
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