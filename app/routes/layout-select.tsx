import GetProvinces, { DummyList, GetDataById } from "~/services/reference";
import { useLoaderData } from "react-router";
import Select from "~/components/select";
import { useState } from "react";
import CardItem, { type CardItemData } from "~/components/card-item";

export async function loader() {
  const [provinceRes, dummyRes] = await Promise.all([
    GetProvinces(),
    DummyList(),
  ]);
  return {
    provinces: provinceRes.data ?? [],
    dummy: dummyRes.data ?? [],
  };
}

export default function LayoutSelect() {
  const [provinsiId, setProvinsiId] = useState<any>(null);
  const [kabupatenId, setKabupatenId] = useState<any>(null);
  const [kecamatanId, setKecamatanId] = useState<any>(null);
  const [desaId, setDesaId] = useState<any>(null);
  const [kabupatenList, setKabupatenList] = useState<any>([]);
  const [kecamatanList, setKecamatanList] = useState<any>([]);
  const [desaList, setDesaList] = useState<any>([]);
  const { provinces, dummy } = useLoaderData<typeof loader>();
  const getData = async (
    type: "kabupaten" | "kecamatan" | "desa",
    id: any,
  ): Promise<any> => {
    if (!id) return;
    switch (type) {
      case "kabupaten":
        setProvinsiId(id);
        setKabupatenId(null);
        setKecamatanId(null);
        setDesaId(null);
        const tmpKabupaten = await GetDataById(
          `https://test.jemari.com/api/v1/reference/regencies_of/${id}`,
        );
        setKabupatenList(tmpKabupaten.data ?? []);
        break;
      case "kecamatan":
        setKabupatenId(id);
        setKecamatanId(null);
        setDesaId(null);
        const tmpKecamatan = await GetDataById(
          `https://test.jemari.com/api/v1/reference/regencies_of/${id}`,
        );
        setKecamatanList(tmpKecamatan.data ?? []);
        break;
      case "desa":
        setKecamatanId(id);
        setDesaId(null);
        const tmpDesa = await GetDataById(
          `https://test.jemari.com/api/v1/reference/regencies_of/${id}`,
        );
        setDesaList(tmpDesa.data ?? []);
        break;
    }
  };

  return (
    <div className="flex flex-col md:flex-row gap-8">
      <aside className=" bg-neutral-200 p-5 rounded-xl">
        <h3 className="font-bold text-lg mb-2">Filter</h3>
        <div className="w-full mb-4">
          <label className="font-semibold text-sm">Provinsi</label>
          <Select
            id="provinsi"
            name="provinsi"
            data={provinces}
            defaultValue={provinsiId}
            placeholder="Pilih Provinsi"
            handleChange={(val: any) => getData("kabupaten", val)}
          />
        </div>
        <div className="w-full mb-4">
          <label className="font-semibold text-sm">Kabupaten</label>
          <Select
            id="kabupaten"
            name="kabupaten"
            defaultValue={kabupatenId}
            data={kabupatenList}
            disabled={!kabupatenList.length}
            placeholder="Pilih Kabupaten"
            handleChange={(val: any) => getData("kecamatan", val)}
          />
        </div>
        <div className="w-full mb-4">
          <label className="font-semibold text-sm">Kecamatan</label>
          <Select
            id="kecamatan"
            name="kecamatan"
            defaultValue={kecamatanId}
            data={kecamatanList}
            disabled={!kecamatanList.length}
            placeholder="Pilih Kecamatan"
            handleChange={(val: any) => getData("desa", val)}
          />
        </div>
        <div className="w-full mb-4">
          <label className="font-semibold text-sm">Desa</label>
          <Select
            id="desa"
            name="desa"
            defaultValue={desaId}
            data={desaList}
            disabled={!desaList.length}
            placeholder="Pilih Desa"
            handleChange={(val: any) => setDesaId(val)}
          />
        </div>
      </aside>
      <div className="flex-1 flex flex-col gap-4 col-span-4">
        <CardItem dataList={dummy} />
      </div>
    </div>
  );
}
