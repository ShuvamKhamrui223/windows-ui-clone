import { startTransition, type ChangeEvent } from "react";
import Select from "~/components/elements/select";
import Container from "~/components/global/container";
import { colors, themes } from "~/constants";
import { useSettingsContext } from "~/context-providers/settings-provider";

export default function Theme() {
  const { setGlobalTheme ,globalTheme } = useSettingsContext();
  const handleThemeChange = (e: ChangeEvent<HTMLSelectElement>) => {
    startTransition(() => setGlobalTheme(e.currentTarget.value));
  };
  console.log(globalTheme)
  return (
    <Container>
      <section className="w-full flex flex-col">
        <h2 className="">theme</h2>

        <Select
          label="choose your color"
          onChange={handleThemeChange}
          optionList={themes}
        />

        <div className="grid grid-cols-4 gap-2">
          {colors.map((item) => (
            <label htmlFor={item}>
              <input
                type="radio"
                className="peer"
                name="bg-color"
                id={item}
                hidden
              />
              <div className={`size-12 ${item} peer-checked:border-2`}></div>
            </label>
          ))}
        </div>
      </section>
    </Container>
  );
}
