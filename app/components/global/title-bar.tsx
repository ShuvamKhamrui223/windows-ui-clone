import { useLocation, useNavigate } from "react-router";

const Titlebar = () => {
  const navigate = useNavigate();
  const currentPath = useLocation();
  const appName = currentPath.pathname.split("/")[1];

  function handleWindowMinimise() {}
  function handleCloseWindow() {
    navigate(`/`);
  }
  return (
    <header className="bg-gray-200 dark:bg-gray-950 text-gray-600 dark:text-gray-200  relative flex items-center justify-between pl-2">
      <p className="capitalize text-sm">{appName}</p>
      <div className="flex items-center justify-center justify-self-end">
        <button
          className="px-3 py-1 hover:bg-gray-200/20 flex items-center justify-center"
          onClick={handleWindowMinimise}
        >
          —
        </button>
        <button className="px-3 py-1 hover:bg-gray-200/20 flex items-center justify-center">
          ⇲
        </button>
        <button
          onClick={handleCloseWindow}
          className="px-3 py-1 hover:bg-red-500 flex items-center justify-center"
        >
          ×
        </button>
      </div>
    </header>
  );
};

export default Titlebar;
