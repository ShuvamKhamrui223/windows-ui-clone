import StartMenu from "./start-menu";

const Logo = () => {
  return (
    <button
      className="grid relative grid-cols-2 grid-rows-2 gap-1 place-items-center bg-gray-800 w-10 h-full p-1"
      popoverTarget="startMenu"
      popoverTargetAction="toggle"
    >
      {/* <StartMenu/> */}
      <div className="size-3 bg-gray-400"></div>
      <div className="size-3 bg-gray-400"></div>
      <div className="size-3 bg-gray-400"></div>
      <div className="size-3 bg-gray-400"></div>
    </button>
  );
};

export default Logo;
