type CommitteeGroup = "AMT" | "EXCO";

interface Props {
  groupName: CommitteeGroup;

  setGroupName: React.Dispatch<
    React.SetStateAction<CommitteeGroup>
  >;

  name: string;

  setName: React.Dispatch<
    React.SetStateAction<string>
  >;

  position: string;

  setPosition: React.Dispatch<
    React.SetStateAction<string>
  >;

  portfolio: string;

  setPortfolio: React.Dispatch<
    React.SetStateAction<string>
  >;

  quote: string;

  setQuote: React.Dispatch<
    React.SetStateAction<string>
  >;
}

export default function BasicInfo({
  groupName,
  setGroupName,
  name,
  setName,
  position,
  setPosition,
  portfolio,
  setPortfolio,
  quote,
  setQuote,
}: Props) {
  return (
    <div className="space-y-5">

      {/* Kumpulan */}

      <div>

        <label className="mb-2 block font-medium text-slate-700">
          Kumpulan
        </label>

        <select
          value={groupName}
          onChange={(e) =>
  setGroupName(
    e.target.value as CommitteeGroup
  )
}
          className="
w-full
rounded-xl
border
border-slate-300
bg-white
p-3
text-slate-800
placeholder:text-slate-400
focus:border-teal-500
focus:outline-none
"
        >
          <option value="AMT">AMT</option>
          <option value="EXCO">EXCO</option>
        </select>

      </div>

      {/* Nama */}

      <div>

        <label className="mb-2 block font-medium text-slate-700">
          Nama
        </label>

        <input
          value={name}
          onChange={(e) => setName(e.target.value)}
          className="
w-full
rounded-xl
border
border-slate-300
bg-white
p-3
text-slate-800
placeholder:text-slate-400
focus:border-teal-500
focus:outline-none
"
        />

      </div>

      {/* Jawatan */}

      <div>

        <label className="mb-2 block font-medium text-slate-700">
          Jawatan
        </label>

        <input
          value={position}
          onChange={(e) => setPosition(e.target.value)}
          className="
w-full
rounded-xl
border
border-slate-300
bg-white
p-3
text-slate-800
placeholder:text-slate-400
focus:border-teal-500
focus:outline-none
"
        />

      </div>

      {/* Portfolio */}

      <div>

        <label className="mb-2 block font-medium text-slate-700">
          Portfolio
        </label>

        <input
          value={portfolio}
          onChange={(e) => setPortfolio(e.target.value)}
          className="
w-full
rounded-xl
border
border-slate-300
bg-white
p-3
text-slate-800
placeholder:text-slate-400
focus:border-teal-500
focus:outline-none
"
          placeholder="Contoh: Pentadbiran"
        />

      </div>

      {/* Quote */}

      <div>

        <label className="mb-2 block font-medium text-slate-700">
          Kata-kata
        </label>

        <textarea
          rows={4}
          value={quote}
          onChange={(e) => setQuote(e.target.value)}
          className="
w-full
rounded-xl
border
border-slate-300
bg-white
p-3
text-slate-800
placeholder:text-slate-400
focus:border-teal-500
focus:outline-none
"
        />

      </div>

    </div>
  );
}