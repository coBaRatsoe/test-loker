import { useState } from "react";

type selectProps = {
  id: string;
  defaultValue: any;
  data: any[] | undefined;
  name?: string;
  placeholder?: string;
  disabled?: boolean;
  handleChange: (e: any) => void;
};

export default function Select({
  data,
  defaultValue,
  name,
  placeholder,
  disabled,
  handleChange,
}: selectProps) {
  const [isOpen, setIsOpen] = useState(false);
  const listData = data || [];
  const selected =
    listData.find((item) => item.id === defaultValue)?.name ||
    placeholder ||
    "Pilih";

  const handleDelete = () => {
    setIsOpen(false);
    handleChange(null);
  };

  return (
    <div className="relative w-full text-sm ">
      <button
        onClick={() => setIsOpen(!isOpen)}
        disabled={disabled || false}
        className="w-full text-left flex items-center justify-between gap-5 bg-white border disabled:bg-neutral-200 border-gray-300 rounded-md shadow-sm px-4 py-3  text-[#1E1E1E]"
      >
        {selected}
        {(!defaultValue && (
          <svg
            className="ml-2 w-4 h-4"
            xmlns="http://www.w3.org/2000/svg"
            fill="none"
            viewBox="0 0 24 24"
            stroke="currentColor"
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeWidth="2"
              d="M19 9l-7 7-7-7"
            />
          </svg>
        )) || (
          <svg
            xmlns="http://www.w3.org/2000/svg"
            width="16"
            height="16"
            fill="currentColor"
            onClick={handleDelete}
            className="ml-2 w-4 h-4"
            viewBox="0 0 16 16"
          >
            <path d="M2.146 2.854a.5.5 0 1 1 .708-.708L8 7.293l5.146-5.147a.5.5 0 0 1 .708.708L8.707 8l5.147 5.146a.5.5 0 0 1-.708.708L8 8.707l-5.146 5.147a.5.5 0 0 1-.708-.708L7.293 8z" />
          </svg>
        )}
      </button>

      {isOpen && (
        <ul className="absolute z-10 max-w-full mt-1 bg-white border border-gray-300 rounded-md shadow-lg max-h-60 overflow-auto">
          {listData?.length &&
            listData.map((item: any, i: any) => (
              <li
                key={`option${i}`}
                onClick={() => {
                  setIsOpen(false);
                  handleChange(item.id || null);
                }}
                className="px-4 py-2 hover:bg-blue-100 cursor-pointer"
              >
                {item.name}
              </li>
            ))}
        </ul>
      )}
    </div>
  );
}
