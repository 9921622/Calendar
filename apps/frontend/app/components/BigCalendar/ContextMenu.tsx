

type MenuItemProps = {
  children: React.ReactNode;
  danger?: boolean;
}

function MenuItem({ children, danger }: MenuItemProps) {
  return (
    <button
      className={`flex w-full items-center gap-3 px-4 py-2 text-sm
      hover:bg-base-200 transition-colors
      ${danger ? "text-error" : ""}`}
    >
      {children}
    </button>
  );
}

type ContextMenuProps = {
    x : number;
    y : number;
}
export default function ContextMenu({x, y} : ContextMenuProps) {

    return (
        <div
            className="fixed z-50 w-52 bg-base-100 rounded-xl shadow-xl border border-base-300 py-1 animate-in fade-in zoom-in-95"
            style={{ left: x + 6, top: y + 6 }}
            >
            <MenuItem>Create Event</MenuItem>
            <MenuItem>View Day</MenuItem>

            <div className="divider my-1"></div>

            <MenuItem>Duplicate</MenuItem>
            <MenuItem danger>Delete</MenuItem>
        </div>
    );
}