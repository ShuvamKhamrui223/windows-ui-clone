import type { ReactNode } from "react";
import { SettingsProvider } from "./settings-provider";
import { ThemeProvider } from "./theme-provider";

const ProviderWrapper = ({ children }: { children: ReactNode }) => {
  return (
    <>
      <SettingsProvider>
        <ThemeProvider>{children}</ThemeProvider>
      </SettingsProvider>
    </>
  );
};

export default ProviderWrapper;
