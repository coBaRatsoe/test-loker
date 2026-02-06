export interface ApiResponse<T> {
  data: T;
}

export interface Province {
  id: number;
  name: string;
}

export interface Dummy {
  title: string;
  description: string;
  createdAt: string;
}

export default async function GetProvinces(): Promise<ApiResponse<Province[]>> {
  const res = await fetch("https://test.jemari.com/api/v1/reference/provinces");
  const data: Province[] = await res.json();
  return { data };
}

export async function GetDataById<T>(url: string): Promise<ApiResponse<T>> {
  const res = await fetch(url);
  const data: T = await res.json();
  return { data };
}

export async function DummyList(): Promise<ApiResponse<Dummy[]>> {
  return {
    data: [
      {
        title: "Sendangrejo",
        description:
          "Some quick example text to build on the card title and make up the bulk of the card's content.",
        createdAt: "Last updated 5 mins ago",
      },
      {
        title: "Sleman",
        description:
          "Some quick example text to build on the card title and make up the bulk of the card's content.",
        createdAt: "Last updated 5 mins ago",
      },
      {
        title: "Minggir",
        description:
          "Some quick example text to build on the card title and make up the bulk of the card's content.",
        createdAt: "Last updated 5 mins ago",
      },
    ],
  };
}
