import { useState, type ChangeEvent } from "react";
import Select from "~/components/elements/select";
import Container from "~/components/global/container";
import { backgroundTypes, colors, wallpapers } from "~/constants";

export default function Background() {
  const [bgType, setBgType] = useState<string>();
  const handleBgTypeChange = (e: ChangeEvent<HTMLSelectElement>) => {
    setBgType(e.currentTarget.value);
  };
  return (
    <Container>
      <section className="w-full">
        <h2 className="text-accent-color">background</h2>
        <Select
          optionList={backgroundTypes}
          label="background"
          onChange={handleBgTypeChange}
        />

        {bgType === "picture" ? (
          <>
            <p  className="dark:text-neutral-200">
              choose your picture
            </p>
            <div className="flex items-center justify-center gap-2">
              {wallpapers.map((item) => (
                <label htmlFor={item} className="">
                  <input
                    type="radio"
                    name={"image"}
                    id={item}
                    hidden
                    className="peer"
                  />
                  <img
                    src={item}
                    className="size-20 peer-checked:border-2"
                    height={50}
                    width={50}
                    alt={item}
                  />
                </label>
              ))}
            </div>
          </>
        ) : (
          <>
            <p className="first-letter:uppercase mb-4 dark:text-neutral-200">
              choose a background color
            </p>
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
                  <div
                    className={`size-12 ${item} peer-checked:border-2`}
                  ></div>
                </label>
              ))}
            </div>
          </>
        )}
      </section>
    </Container>
  );
}
