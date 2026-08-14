import PageHeader from "@/components/admin/common/PageHeader";
import HomepageForm from "@/components/admin/homepage/HomepageForm";
import HeroList from "@/components/admin/hero/HeroList";

export default function HomepagePage() {
  return (
    <div>
      <PageHeader
        title="Kandungan Laman Utama"
        description="Urus kandungan yang dipaparkan pada laman utama PERMATA IPG."
      />

      <div className="mt-8">
        <HomepageForm />
      </div>

<div className="mt-10">
  <h2 className="mb-5 text-2xl font-bold text-slate-900">
    Senarai Hero Slider
  </h2>

  <HeroList />
</div>
    </div>
  );
}