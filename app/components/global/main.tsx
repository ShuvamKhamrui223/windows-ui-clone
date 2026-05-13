import type { ReactNode } from "react";
import Taskbar from "./taskbar-menu";
import { useSettingsContext } from "~/context-providers/settings-provider";
import Titlebar from "./title-bar";
import { useLocation } from "react-router";

export default function Main({ children }: { children: ReactNode }) {
  const { backgroundType } = useSettingsContext();
  const currentpath = useLocation();

  return (
    <main
      className={`min-h-screen w-full relative ${backgroundType === "solid color" && "bg-500"} ${backgroundType === "picture" && `bg-[url(/wallpaper-1.png)] bg-cover bg-center`}`}
    >
      {/* <StartMenu /> */}
      {currentpath.pathname !== "/" && <Titlebar />}
      {children}
      <Taskbar />
    </main>
  );
}
