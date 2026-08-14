import { Trash2, Plus } from "lucide-react";
import { useState } from "react";

interface Props {
  tasks: string[];
  setTasks: (tasks: string[]) => void;
}

export default function PortfolioTasks({
  tasks,
  setTasks,
}: Props) {

  const [task, setTask] = useState("");

  function addTask() {

    if (!task.trim()) return;

    setTasks([...tasks, task]);

    setTask("");

  }

  function removeTask(index: number) {

    setTasks(
      tasks.filter((_, i) => i !== index)
    );

  }

  return (

    <div className="space-y-4">

      <label className="font-medium text-slate-700">
        Portfolio Tugas
      </label>

      <div className="flex gap-3">

        <input
          value={task}
          onChange={(e) => setTask(e.target.value)}
          className="flex-1 rounded-xl border border-slate-300 p-3"
          placeholder="Tambah tugasan..."
        />

        <button
          type="button"
          onClick={addTask}
          className="rounded-xl bg-teal-500 px-4 text-white"
        >
          <Plus size={18}/>
        </button>

      </div>

      <div className="space-y-3">

        {tasks.map((item, index) => (

          <div
            key={index}
            className="flex items-center justify-between rounded-xl bg-slate-100 p-3"
          >

            <p>{item}</p>

            <button
              type="button"
              onClick={() => removeTask(index)}
            >
              <Trash2
                size={18}
                className="text-red-500"
              />
            </button>

          </div>

        ))}

      </div>

    </div>

  );
}