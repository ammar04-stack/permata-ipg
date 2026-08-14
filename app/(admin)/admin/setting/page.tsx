import PageHeader from "@/components/admin/common/PageHeader";

import SettingsForm from "@/components/admin/settings/SettingsForm";

import { getSettings } from "@/lib/services/settings.service";

export default async function SettingsPage() {

  const settings = await getSettings();

  if (!settings) {
    return (
      <div className="space-y-8">

        <PageHeader
          title="Tetapan"
          description="Urus maklumat dan tetapan laman web PERMATA IPG."
        />

        <div
          className="
            rounded-3xl
            border
            border-red-200
            bg-red-50
            p-6
            text-red-700
          "
        >
          <p className="font-semibold">
            Tetapan laman tidak dijumpai.
          </p>

          <p className="mt-1 text-sm">
            Sila pastikan rekod dalam jadual
            <code className="mx-1 rounded bg-red-100 px-1">
              site_settings
            </code>
            telah diwujudkan.
          </p>
        </div>

      </div>
    );
  }

  return (
    <div className="space-y-8">

      {/* =========================
          HEADER
      ========================= */}

      <PageHeader
        title="Tetapan"
        description="Urus maklumat dan tetapan laman web PERMATA IPG."
      />

      {/* =========================
          FORM
      ========================= */}

      <SettingsForm
        settings={settings}
      />

    </div>
  );
}