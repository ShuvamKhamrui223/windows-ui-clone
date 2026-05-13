import { Outlet } from "react-router";
import Sidebar from "~/components/settings/sidebar";
import { useSettingsContext } from "~/context-providers/settings-provider";

export default function Settings() {
  const { globalTheme } = useSettingsContext();
  return (
    <section
      className={`${globalTheme === "light" ? "bg-gray-200 " : "bg-neutral-900"} min-h-screen flex w-full`}
    >
      <Sidebar />
      <Outlet />
    </section>
  );
}
