

type MenuItemProps = {
  children: React.ReactNode;
  danger?: boolean;
  onClick?: () => void;
}

function MenuItem({ children, danger, onClick }: MenuItemProps) {
  return (
    <button
      className={`flex w-full items-center gap-3 px-4 py-2 text-sm
      hover:bg-base-200 transition-colors
      ${danger ? "text-error" : ""}`}
      onClick={onClick}
    >
      {children}
    </button>
  );
}

type ContextMenuProps = {
    x : number;
    y : number;
    date : Date;
}
export default function ContextMenu({x, y, date} : ContextMenuProps) {

    function OnCreateEvent() {
      const modal = document.getElementById("CALENDAR_MODAL") as HTMLDialogElement | null;
      if (modal) modal.showModal();
    }

    return (
        <div
              className="fixed z-50 w-52 bg-base-100 rounded-xl shadow-xl border border-base-300 py-1 animate-in fade-in zoom-in-95"
              style={{ left: x + 6, top: y + 6 }}
            >
            <MenuItem onClick={OnCreateEvent}>Create Event</MenuItem>
            <MenuItem>View Day</MenuItem>

            <div className="divider my-1"></div>

            <MenuItem>Duplicate</MenuItem>
            <MenuItem danger>Delete</MenuItem>
        </div>
    );
}