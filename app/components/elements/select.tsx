import type { ChangeEvent, FC } from "react";

interface SelectProps {
  label?: string;
  onChange: (e: ChangeEvent<HTMLSelectElement>) => void;
  optionList: string[];
}
const Select: FC<SelectProps> = ({ onChange, optionList, label }) => {
  return (
    <div className="flex flex-col my-4">
      <label htmlFor="" className="text-neutral-800 dark:text-neutral-200">
        {label}
      </label>
      <select id="" onChange={onChange}>
        {optionList.map((item) => (
          <option value={item}>{item}</option>
        ))}
      </select>
    </div>
  );
};

export default Select;
