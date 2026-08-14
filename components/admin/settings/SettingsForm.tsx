"use client";

import { useState } from "react";

import { SiteSettings } from "@/lib/types/settings";
import { updateSettings } from "@/lib/services/settings.service";
import LoadingButton from "@/components/admin/common/LoadingButton";
import ImageUpload from "@/components/admin/common/ImageUpload";
import { uploadImage } from "@/lib/services/storage.service";

interface Props {
  settings: SiteSettings;
}

export default function SettingsForm({
  settings,
}: Props) {

  // =========================
  // STATE
  // =========================

  const [siteName, setSiteName] =
    useState(settings.site_name ?? "");

  const [description, setDescription] =
    useState(settings.description ?? "");

  const [email, setEmail] =
    useState(settings.email ?? "");

  const [phone, setPhone] =
    useState(settings.phone ?? "");

  const [address, setAddress] =
    useState(settings.address ?? "");

  const [facebookUrl, setFacebookUrl] =
    useState(settings.facebook_url ?? "");

  const [instagramUrl, setInstagramUrl] =
    useState(settings.instagram_url ?? "");

  const [tiktokUrl, setTiktokUrl] =
    useState(settings.tiktok_url ?? "");

  const [mapsUrl, setMapsUrl] = useState(
  settings?.maps_url ?? ""
);

  const [logoUrl, setLogoUrl] =
    useState(settings.logo_url ?? "");

  const [loading, setLoading] =
    useState(false);

  // =========================
  // SUBMIT
  // =========================

  async function handleSubmit(
    e: React.FormEvent
  ) {

    e.preventDefault();

    try {

      setLoading(true);

      await updateSettings(
        settings.id,
        {
          site_name: siteName,
          description,
          email,
          phone,
          address,
          facebook_url: facebookUrl,
          instagram_url: instagramUrl,
          tiktok_url: tiktokUrl,
          maps_url: mapsUrl,
          logo_url: logoUrl,
        }
      );

      alert("Tetapan berjaya dikemas kini.");

    } catch (error) {

      console.error(error);

      alert("Gagal mengemas kini tetapan.");

    } finally {

      setLoading(false);

    }

  }

  return (

    <form
      onSubmit={handleSubmit}
      className="space-y-8"
    >

      {/* =========================
          MAKLUMAT LAMAN
      ========================= */}

      <div
        className="
          rounded-3xl
          border
          border-slate-200
          bg-white
          p-6
          shadow-sm
        "
      >

        <h2 className="text-xl font-bold text-slate-800">
          Maklumat Laman
        </h2>

        <p className="mt-1 text-sm text-slate-500">
          Maklumat utama yang akan digunakan pada laman web.
        </p>

        <div className="mt-6 space-y-5">

          {/* Nama */}

          <div>

            <label className="mb-2 block font-medium text-slate-700">
              Nama Laman
            </label>

            <input
              value={siteName}
              onChange={(e) =>
                setSiteName(e.target.value)
              }
              className="
                w-full
                rounded-xl
                border
                border-slate-300
                bg-white
                p-3
                text-slate-800
              "
              placeholder="PERMATA IPG"
            />

          </div>

          {/* Penerangan */}

          <div>

            <label className="mb-2 block font-medium text-slate-700">
              Penerangan
            </label>

            <textarea
              rows={4}
              value={description}
              onChange={(e) =>
                setDescription(e.target.value)
              }
              className="
                w-full
                rounded-xl
                border
                border-slate-300
                bg-white
                p-3
                text-slate-800
              "
              placeholder="Penerangan ringkas tentang persatuan..."
            />

          </div>

          {/* E-mel & Telefon */}

          <div className="grid gap-5 md:grid-cols-2">

            <div>

              <label className="mb-2 block font-medium text-slate-700">
                E-mel
              </label>

              <input
                type="email"
                value={email}
                onChange={(e) =>
                  setEmail(e.target.value)
                }
                className="
                  w-full
                  rounded-xl
                  border
                  border-slate-300
                  bg-white
                  p-3
                  text-slate-800
                "
                placeholder="contoh@email.com"
              />

            </div>

            <div>

              <label className="mb-2 block font-medium text-slate-700">
                No. Telefon
              </label>

              <input
                type="tel"
                value={phone}
                onChange={(e) =>
                  setPhone(e.target.value)
                }
                className="
                  w-full
                  rounded-xl
                  border
                  border-slate-300
                  bg-white
                  p-3
                  text-slate-800
                "
                placeholder="012-3456789"
              />

            </div>

          </div>

          {/* Alamat */}

          <div>

            <label className="mb-2 block font-medium text-slate-700">
              Alamat
            </label>

            <textarea
              rows={3}
              value={address}
              onChange={(e) =>
                setAddress(e.target.value)
              }
              className="
                w-full
                rounded-xl
                border
                border-slate-300
                bg-white
                p-3
                text-slate-800
              "
              placeholder="Alamat rasmi..."
            />

          </div>

        </div>

      </div>

      {/* =========================
          MEDIA SOSIAL
      ========================= */}

      <div
        className="
          rounded-3xl
          border
          border-slate-200
          bg-white
          p-6
          shadow-sm
        "
      >

        <h2 className="text-xl font-bold text-slate-800">
          Media Sosial
        </h2>

        <p className="mt-1 text-sm text-slate-500">
          Masukkan pautan media sosial rasmi.
        </p>

        <div className="mt-6 space-y-5">

          {/* Facebook */}

          <div>

            <label className="mb-2 block font-medium text-slate-700">
              Facebook
            </label>

            <input
              type="url"
              value={facebookUrl}
              onChange={(e) =>
                setFacebookUrl(e.target.value)
              }
              className="
                w-full
                rounded-xl
                border
                border-slate-300
                bg-white
                p-3
                text-slate-800
              "
              placeholder="https://facebook.com/..."
            />

          </div>

          {/* Instagram */}

          <div>

            <label className="mb-2 block font-medium text-slate-700">
              Instagram
            </label>

            <input
              type="url"
              value={instagramUrl}
              onChange={(e) =>
                setInstagramUrl(e.target.value)
              }
              className="
                w-full
                rounded-xl
                border
                border-slate-300
                bg-white
                p-3
                text-slate-800
              "
              placeholder="https://instagram.com/..."
            />

          </div>

          {/* TikTok */}

          <div>

            <label className="mb-2 block font-medium text-slate-700">
              TikTok
            </label>

            <input
              type="url"
              value={tiktokUrl}
              onChange={(e) =>
                setTiktokUrl(e.target.value)
              }
              className="
                w-full
                rounded-xl
                border
                border-slate-300
                bg-white
                p-3
                text-slate-800
              "
              placeholder="https://tiktok.com/@..."
            />

          </div>

          {/* Google Maps */}

<div>
  <label className="mb-2 block font-medium text-slate-700">
    Google Maps
  </label>

  <input
    type="url"
    value={mapsUrl}
    onChange={(e) => setMapsUrl(e.target.value)}
    placeholder="https://www.google.com/maps/embed?..."
    className="w-full rounded-xl border border-slate-300 bg-white p-3 text-slate-800"
  />

  <p className="mt-2 text-sm text-slate-500">
    Masukkan pautan Google Maps jenis Embed.
  </p>
</div>

        </div>

      </div>

      {/* =========================
          LOGO
      ========================= */}

      <div
        className="
          rounded-3xl
          border
          border-slate-200
          bg-white
          p-6
          shadow-sm
        "
      >

        <h2 className="text-xl font-bold text-slate-800">
          Logo Laman
        </h2>

        <p className="mt-1 text-sm text-slate-500">
          Logo utama yang akan digunakan pada laman web.
        </p>

        <div className="mt-6 max-w-xl">

          <ImageUpload
            value={logoUrl}
            uploadFunction={(file) =>
              uploadImage("site", file)
            }
            onChange={setLogoUrl}
          />

        </div>

      </div>

      {/* =========================
          BUTTON
      ========================= */}

      <div className="flex justify-end">

        <LoadingButton loading={loading}>
          Simpan Tetapan
        </LoadingButton>

      </div>

    </form>

  );
}