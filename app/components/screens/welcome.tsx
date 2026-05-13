import { appsOnHomeScreen } from "~/constants";
import AppIcon from "../home/app-icon";

export function Welcome() {
  return <section className="size-full">
    {appsOnHomeScreen.map(item=>
      <AppIcon data={item} />
    )}
  </section>;
}
