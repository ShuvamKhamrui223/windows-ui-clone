import { useSettingsContext } from "~/context-providers/settings-provider";
import Logo from "./logo";
import { getCurrentDate, getCurrentTime } from "~/utils";
import { Link } from "react-router";

const Taskbar = () => {
  const { taskbarPosition, showOnHover } = useSettingsContext();

  const currentLanguage = navigator.language;
  const onlineStatus = navigator.onLine;
  const postionClass = [
    {
      id: "top",
      class: "top-0 left-0 w-full h-10",
    },
    {
      id: "right",
      class: "right-0 top-0 w--10 h-full",
    },
    {
      id: "bottom",
      class: "right-0 bottom-0 w-full h-10",
    },
    {
      id: "left",
      class: "left-0 top-0 w-10 h-full",
    },
  ];

  const taskbarPositionclass = postionClass.filter(
    (i) => i.id === taskbarPosition,
  )[0];
  return (
    <aside
      className={`fixed z-50 flex items-center justify-between ${taskbarPositionclass.class}  bg-gray-200 transition-transform duration-150 ease-in  ${showOnHover ? "translate-y-11/12 hover:translate-y-0" : ""}`}
    >
      <div className="flex items-center ">
        <Logo />
      </div>

      <div className="flex items-center gap-4">
        <div
          className=""
          title={onlineStatus ? "internet connected" : "No internet access"}
        >
          {onlineStatus ? "📺" : "🌐"}
        </div>
        <div className="uppercase">{currentLanguage}</div>
        <div className="flex flex-col items-center justify-center px-2 hover:bg-gray-400/25 cursor-default">
          <span className="text-sm">{getCurrentDate()}</span>
          <span className="text-xs">{getCurrentTime()}</span>
          {/* <CurrentTime /> */}
        </div>
      </div>
    </aside>
  );
};

export default Taskbar;
