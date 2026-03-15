

export default function CallyDropdown({ id, date, onDateSelect } : { id: string, date?: Date, onDateSelect: (date: Date) => void }) {



    return  (
        <>
        <button
            popoverTarget={`${id}-popover`} className="input input-border" id={`${id}`}
            style={{ anchorName: `--${id}` } as React.CSSProperties}>
            {date ? date.toLocaleDateString() : "Select Date"}
        </button>

        <div popover="auto" id={`${id}-popover`} className="dropdown bg-base-100 rounded-box shadow-lg"
                style={{ positionAnchor: `--${id}` } as React.CSSProperties}>

            <calendar-date className="cally">
                <svg aria-label="Previous" className="fill-current size-4" slot="previous" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" > <path d="M15.75 19.5 8.25 12l7.5-7.5"></path> </svg>
                <svg aria-label="Next" className="fill-current size-4" slot="next" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" > <path d="m8.25 4.5 7.5 7.5-7.5 7.5"></path> </svg>
                <calendar-month
                    onselectday={(e: any) => {
                        const sd = e.detail;
                        onDateSelect(new Date(sd.year, sd.month - 1, sd.day));
                    }} />
            </calendar-date>

        </div>
        </>
    );
};