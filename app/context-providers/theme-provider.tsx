import {
  createContext,
  useContext,
  useState,
  type Dispatch,
  type ReactNode,
  type SetStateAction,
} from "react";

interface IThemeContextValues {
  theme: "dark" | "light";
  setTheme: Dispatch<SetStateAction<"light" | "dark">>;
}

const themeContext = createContext<IThemeContextValues | null>(null);

export const ThemeProvider = ({ children }: { children: ReactNode }) => {
  const [theme, setTheme] = useState<"dark" | "light">("dark");
  return (
    <themeContext.Provider value={{ theme, setTheme }}>
      {children}
    </themeContext.Provider>
  );
};

export const useThemeContext = () => {
  const ctx = useContext(themeContext);

  if (!ctx) {
    throw new Error("theme context is not found");
  }

  return ctx;
};
