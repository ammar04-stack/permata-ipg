interface Props {
  title: string;
  description: string;
  buttonLabel?: string;
  onAdd?: () => void;
}

export default function PageHeader({
  title,
  description,
  buttonLabel,
  onAdd,
}: Props) {
  return (
    <div className="flex items-center justify-between">

      <div>

        <h1 className="text-3xl font-bold text-slate-800">
          {title}
        </h1>

        <p className="mt-2 text-slate-500">
          {description}
        </p>

      </div>

      {buttonLabel && onAdd && (

        <button
          onClick={onAdd}
          className="rounded-xl bg-teal-500 px-5 py-3 font-medium text-white hover:bg-teal-600"
        >
          {buttonLabel}
        </button>

      )}

    </div>
  );
}