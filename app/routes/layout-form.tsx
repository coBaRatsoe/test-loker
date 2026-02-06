import { useState } from "react";
import Button from "~/components/button";
import Input from "~/components/input";
import Select from "~/components/select";

export default function LayoutForm() {
  const [uid, setUid] = useState<any>(null);

  return (
    <div className="flex flex-col md:flex-row  gap-4">
      <div className="flex sm:justify-between flex-wrap gap-3">
        <div className="items-start">
          <Button title="Tambah" type="add" theme="black" />
        </div>
        <div className="flex items-end gap-3">
          <Button title="Import" type="import" theme="light" />
          <Button title="Export" type="export" theme="light" />
        </div>
      </div>

      <div className="flex flex-col sm:flex-row md:flex-1  gap-3">
        <div className="flex-1 sm:w-full">
          <Input />
        </div>
        <div className="w-full sm:w-48">
          <Select
            id="tahun"
            name="tahun"
            defaultValue={uid}
            data={[
              { id: 2022, name: 2022 },
              { id: 2023, name: 2023 },
              { id: 2024, name: 2024 },
            ]}
            handleChange={(val: any) => setUid(val)}
          />
        </div>
      </div>
    </div>
  );
}
