import type { ReactNode } from "react";

const Container = ({ children }: { children: ReactNode }) => {
  return <div className="px-5 py-10">{children}</div>;
};

export default Container;
