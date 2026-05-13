import { getCurrentTime } from "~/utils";

const CurrentTime = () => {
  return <span className="text-xs">{getCurrentTime()}</span>;
};

export default CurrentTime;
