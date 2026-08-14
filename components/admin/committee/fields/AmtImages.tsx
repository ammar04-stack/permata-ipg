"use client";

import ImageUpload from "@/components/admin/common/ImageUpload";
import { uploadCommitteeImage } from "@/lib/services/storage.service";

interface Props {
  image: string;
  setImage: (value: string) => void;

  frontImage: string;
  setFrontImage: (value: string) => void;

  backImage: string;
  setBackImage: (value: string) => void;
}

export default function AmtImages({
  image,
  setImage,
  frontImage,
  setFrontImage,
  backImage,
  setBackImage,
}: Props) {
  return (
    <div className="space-y-8">

      <div>
        <h3 className="mb-4 text-lg font-semibold">
          Thumbnail CMS
          (Gambar kecil yang dipaparkan dalam senarai admin)
        </h3>

        <ImageUpload
          value={image}
          onChange={setImage}
          uploadFunction={uploadCommitteeImage}
        />
      </div>
<hr className="my-6"/>
      <div>
        <h3 className="mb-4 text-lg font-semibold text-slate-800">
          🟢 Gambar Hadapan (Flip Card Depan)
        </h3>

        <ImageUpload
          value={frontImage}
          onChange={setFrontImage}
          uploadFunction={uploadCommitteeImage}
        />
      </div>
<hr className="my-6"/>
      <div>
        <h3 className="mb-4 text-lg font-semibold text-slate-800">
          🔄 Gambar Belakang (Apabila Kad Dipusing)
        </h3>

        <ImageUpload
          value={backImage}
          onChange={setBackImage}
          uploadFunction={uploadCommitteeImage}
        />
      </div>

    </div>
  );
}