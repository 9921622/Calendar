import type { Route } from "./+types/home";
import ThemeController from "~/components/ThemeController";
import Sidebar from "~/components/Sidebar/Sidebar";
import Calendar from "~/components/BigCalendar/Calendar";


export function meta({}: Route.MetaArgs) {
  return [
    { title: "Calendar" },
    { name: "description", content: "My Custom Calender App" },
  ];
}

export default function Home() {
  
  return (
    <>
      <div className="drawer lg:drawer-open">
        <input id="my-drawer-4" type="checkbox" className="drawer-toggle" defaultChecked />
        <div className="drawer-content">
            {/* Navbar */}
            <nav className="navbar w-full bg-base-300">
              <label htmlFor="my-drawer-4" aria-label="open sidebar" className="flex-none btn btn-square btn-ghost">
                  {/* Sidebar toggle icon */}
                  <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" strokeLinejoin="round" strokeLinecap="round" strokeWidth="2" fill="none" stroke="currentColor" className="my-1.5 inline-block size-4"><path d="M4 4m0 2a2 2 0 0 1 2 -2h12a2 2 0 0 1 2 2v12a2 2 0 0 1 -2 2h-12a2 2 0 0 1 -2 -2z"></path><path d="M9 4v16"></path><path d="M14 10l2 2l-2 2"></path></svg>
              </label>
              <div className="flex-1 px-4">Calendar v1.2323789364394899</div>
              <div className="flex-none"><ThemeController /></div>
              <div className="flex-none pl-5"></div>
            </nav>


            
            {/* PAGE CONTENT */}
            <div className="ml-4 mr-4">


                <Calendar className="h-128 w-256" />


            </div>
        </div>

        <div className="drawer-side is-drawer-close:overflow-visible">
            <label htmlFor="my-drawer-4" aria-label="close sidebar" className="drawer-overlay"></label>
            <div className="flex min-h-full flex-col items-start bg-base-200 is-drawer-close:w-0 is-drawer-open:w-80">
              {/* SIDEBAR */}
              <Sidebar />

            </div>
        </div>
        </div>
    </>
  );
}
