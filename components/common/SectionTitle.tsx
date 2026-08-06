interface SectionTitleProps {
  subtitle: string;
  title: string;
  description?: string;
  center?: boolean;
}

export default function SectionTitle({
  subtitle,
  title,
  description,
  center = true,
}: SectionTitleProps) {
  return (
    <div className={center ? "text-center" : ""}>

      <p className="uppercase tracking-[0.3em] text-teal-400 font-semibold">
        {subtitle}
      </p>

      <h2 className="mt-3 text-4xl md:text-5xl font-bold text-white">
        {title}
      </h2>

      {description && (
        <p className="mx-auto mt-6 max-w-3xl leading-8 text-gray-300">
          {description}
        </p>
      )}

    </div>
  );
}