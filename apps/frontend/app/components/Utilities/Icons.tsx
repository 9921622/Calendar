
function CreateIcon(svg: string) {
    return (
        <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="2" className="size-5"> <path strokeLinecap="round" strokeLinejoin="round" d={svg}/> </svg>
    );
}

export function CrossIcon() {
    return CreateIcon("M10 4.25a.75.75 0 0 1 .75.75v4.25H15a.75.75 0 0 1 0 1.5h-4.25V15a.75.75 0 0 1-1.5 0v-4.25H5a.75.75 0 0 1 0-1.5h4.25V5a.75.75 0 0 1 .75-.75Z");
}

export function ClockIcon() {
    return CreateIcon("M12 7V12L14.5 10.5M21 12C21 16.97 16.97 21 12 21S3 16.97 3 12 7.03 3 12 3s9 4.03 9 9Z");
}

export function DownArrowIcon() {
    return CreateIcon("M6 9l6 6 6-6");
}

export function CalendarIcon() {
    return CreateIcon("M3 10H21M7 3V5M17 3V5M6.2 21H17.8C18.9201 21 19.4802 21 19.908 20.782C20.2843 20.5903 20.5903 20.2843 20.782 19.908C21 19.4802 21 18.9201 21 17.8V8.2C21 7.07989 21 6.51984 20.782 6.09202C20.5903 5.71569 20.2843 5.40973 19.908 5.21799C19.4802 5 18.9201 5 17.8 5H6.2C5.0799 5 4.51984 5 4.09202 5.21799C3.71569 5.40973 3.40973 5.71569 3.21799 6.09202C3 6.51984 3 7.07989 3 8.2V17.8C3 18.9201 3 19.4802 3.21799 19.908C3.40973 20.2843 3.71569 20.5903 4.09202 20.782C4.51984 21 5.07989 21 6.2 21Z");
}