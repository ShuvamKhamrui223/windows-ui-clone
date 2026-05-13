import type { FC } from "react";
import { useNavigate } from "react-router";

interface AppIconPros {
  label: string;
  icon: string;
  url: string;
}
const AppIcon = ({ data }:{data:AppIconPros}) => {
  const navigate = useNavigate();
  return (
    <button
      onDoubleClick={() => navigate(`${data.url}`)}
      className="flex flex-col items-center gap-2 text-gray-200 capitalize "
    >
      <span className="text-4xl">{data.icon}</span> {data.label}
    </button>
  );
};

export default AppIcon;
