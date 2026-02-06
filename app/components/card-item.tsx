export interface CardItemData {
  title: string;
  description: string;
  createdAt: string;
}

export type cardContentProps = {
  dataList: CardItemData[];
  theme?: "light";
};

export default function CardItem({ dataList, theme }: cardContentProps) {
  const base = " shadow-sm rounded-xl border border-[#E5E7EB] p-4  ";
  const themes = (theme === "light" && "bg-gray-100") || "";
  return (
    <>
      {dataList.length &&
        dataList.map((item, i) => (
          <div
            key={`cardItem${i + item?.title}`}
            className={`${base} ${themes}`}
          >
            <h3 className="font-bold text-[18px] tracking-[.5%] text-[#1F2937] mb-4">
              {item?.title || ""}
            </h3>
            <p className="text-base font-medium leading-6 tracking-wide text-[#6B7280] mb-4">
              {item?.description || ""}
            </p>
            <div className="text-base  text-[#6B7280] font-semibold">
              {item?.createdAt || ""}
            </div>
          </div>
        ))}
    </>
  );
}
