type ButtonProps = {
  title: string;
  type?: "add" | "import" | "export";
  theme?: "black" | "light";
};

export default function Button({
  title,
  type = "add",
  theme = "black",
}: ButtonProps) {
  const base =
    "inline-flex items-center gap-2 whitespace-nowrap px-5 py-3 rounded-md font-semibold shadow-md cursor-pointer transition";

  const themes = {
    black: "bg-[#2C2C2C]/95 text-[#F3F3F3] hover:bg-[#1E1E1E]",
    light: "bg-[#CDCDCD]/95 text-[#2C2C2C] hover:bg-[#B2B2B2]",
  };

  const icons = {
    add: (
      <svg className="h-4 w-4" fill="currentColor" viewBox="0 0 16 16">
        <path
          fillRule="evenodd"
          d="M8 2a.5.5 0 0 1 .5.5v5h5a.5.5 0 0 1 0 1h-5v5a.5.5 0 0 1-1 0v-5h-5a.5.5 0 0 1 0-1h5v-5A.5.5 0 0 1 8 2"
        />
      </svg>
    ),
    import: (
      <svg className="h-4 w-4" fill="currentColor" viewBox="0 0 16 16">
        <path d="M.5 9.9a.5.5 0 0 1 .5.5v2.5a1 1 0 0 0 1 1h12a1 1 0 0 0 1-1v-2.5a.5.5 0 0 1 1 0v2.5a2 2 0 0 1-2 2H2a2 2 0 0 1-2-2v-2.5a.5.5 0 0 1 .5-.5" />
        <path d="M7.646 11.854a.5.5 0 0 0 .708 0l3-3a.5.5 0 0 0-.708-.708L8.5 10.293V1.5a.5.5 0 0 0-1 0v8.793L5.354 8.146a.5.5 0 1 0-.708.708z" />
      </svg>
    ),
    export: (
      <svg className="h-4 w-4" fill="currentColor" viewBox="0 0 16 16">
        <path d="M.5 9.9a.5.5 0 0 1 .5.5v2.5a1 1 0 0 0 1 1h12a1 1 0 0 0 1-1v-2.5a.5.5 0 0 1 1 0v2.5a2 2 0 0 1-2 2H2a2 2 0 0 1-2-2v-2.5a.5.5 0 0 1 .5-.5" />
        <path d="M7.646 1.146a.5.5 0 0 1 .708 0l3 3a.5.5 0 0 1-.708.708L8.5 2.707V11.5a.5.5 0 0 1-1 0V2.707L5.354 4.854a.5.5 0 1 1-.708-.708z" />
      </svg>
    ),
  };

  return (
    <button className={`${base} ${themes[theme]}`}>
      {icons[type]}
      {title}
    </button>
  );
}
