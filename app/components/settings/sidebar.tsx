import { Link, useLocation, useNavigate } from "react-router";
import { settingsAppRoutes } from "~/constants";

function Sidebar() {
  const currentPath = useLocation();
  const navigate = useNavigate();
  return (
    <aside className="bg-neutral-200 dark:bg-neutral-800 lg:basis-2/12 flex flex-col items-start py-5">
      {currentPath.pathname !== "/settings" && (
        <div className="w-full">
          <button
            onClick={() => navigate(-1)}
            className="text-2xl text-neutral-200 bg-blue-500 px-2"
          >
            ←
          </button>
          <button
            onClick={() => navigate(`/settings`)}
            className="w-full text-gray-200 capitalize p-3 hover:bg-neutral-100/15 text-left"
          >
            <span className="mr-2">🏠</span>home
          </button>
        </div>
      )}
      <ul className="w-full">
        {settingsAppRoutes.map((item) => (
          <Link to={{ pathname: item.url }}>
            <li
              className={`text-gray-600 dark:text-gray-200 capitalize px-4 py-2 hover:bg-gray-200/10  ${currentPath.pathname === item.url || currentPath.pathname.split("/")[2] === item.url ? "border-l-4" : ""}`}
            >
              {item.label}
            </li>
          </Link>
        ))}
      </ul>
    </aside>
  );
}

export default Sidebar;
