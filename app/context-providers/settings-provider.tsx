import {
  createContext,
  useContext,
  useState,
  type Dispatch,
  type ReactNode,
  type SetStateAction,
} from "react";
import { taskbarPositions } from "~/types/global";

interface ISettingContextValues {
  taskbarPosition: keyof typeof taskbarPositions;
  setTaskbarPosition: (
    position: keyof typeof taskbarPositions,
  ) => Dispatch<SetStateAction<string>>;
  showOnHover: boolean;
  setShowOnHover?: Dispatch<SetStateAction<boolean>>;
  backgroundType: "solid color" | "picture";
  setBackgroundType: (
    type: "solid color" | "picture",
  ) => Dispatch<SetStateAction<"solid color" | "picture">>;
  globalTheme: "light" | "dark";
  setGlobalTheme: (
    type: "light" | "dark",
  ) => Dispatch<SetStateAction<"light" | "dark">>;
}
const settingsContext = createContext<ISettingContextValues | null>(null);

export const SettingsProvider = ({ children }: { children: ReactNode }) => {
  const [taskbarPosition, setTaskbarPosition] = useState<
    keyof typeof taskbarPositions
  >(taskbarPositions.bottom);

  const [showOnHover, setShowOnHover] = useState(true);
  const [globalTheme, setGlobalTheme] = useState("light");
  const [backgroundType, setBackgroundType] = useState<
    "solid color" | "picture"
  >("picture");
  return (
    <settingsContext.Provider
      value={{
        taskbarPosition,
        setTaskbarPosition,
        showOnHover,
        setShowOnHover,
        backgroundType,
        setBackgroundType,
        globalTheme,
        setGlobalTheme,
      }}
    >
      {children}
    </settingsContext.Provider>
  );
};

export const useSettingsContext = () => {
  const ctx = useContext(settingsContext);

  if (!ctx) {
    throw new Error("settings context is not found");
  }

  return ctx;
};
