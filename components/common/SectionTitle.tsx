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
    <div
      className={
        center
          ? "mx-auto w-full max-w-5xl text-center"
          : "w-full"
      }
    >
      <p className="font-semibold uppercase tracking-[0.3em] text-teal-400">
        {subtitle}
      </p>

      <h2
        className={`mt-4 text-4xl font-bold leading-tight text-white md:text-5xl ${
          center
            ? "mx-auto max-w-5xl"
            : ""
        }`}
      >
        {title}
      </h2>

      {description && (
        <p
          className={`mt-6 max-w-3xl leading-8 text-gray-300 ${
            center
              ? "mx-auto text-center"
              : ""
          }`}
        >
          {description}
        </p>
      )}
    </div>
  );
}