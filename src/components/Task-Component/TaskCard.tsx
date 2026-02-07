import {
  CheckmarkBadge03Icon,
  CheckUnread01Icon,
  Edit01Icon,
  Task02Icon,
  Tick01Icon,
} from "@hugeicons/core-free-icons";
import { HugeiconsIcon } from "@hugeicons/react";
import { Button } from "@/components/ui/button";
import { useRef, useState } from "react";
import { Input } from "../ui/input";
import DeleteTask from "./DeleteTask";
import type { TaskDataType } from "@/App";

type Props = {
  taskData: TaskDataType;
  EditTaskFn: (taskId: number, newTitle: string) => void;
  DeleteTaskFn: (taskId: number) => void;
  CheckTaskChange: (taskId: number, isChecked: boolean) => void;
};

export default function TaskCard({
  taskData,
  EditTaskFn,
  DeleteTaskFn,
  CheckTaskChange,
}: Props) {
  const { date, isChecked, title, id } = taskData;
  const [checked, setChecked] = useState(isChecked);
  const [edit, setEdit] = useState(false);
  const newTitle = useRef<HTMLInputElement>(null);

  return (
    <div className="flex flex-col gap-10 justify-between bg-task-bg w-full md:p-8 p-4 rounded-lg border">
      {/* Top */}
      <div className="flex items-center flex-wrap gap-2 justify-between">
        <span className="bg-main-color text-black w-10 h-10 flex items-center justify-center rounded-full">
          <HugeiconsIcon
            icon={checked ? CheckmarkBadge03Icon : Task02Icon}
            className="w-6 h-6"
          />
        </span>
        <p>
          {new Date(date).toLocaleString("en-US", {
            day: "2-digit",
            month: "2-digit",
            year: "numeric",
            hour: "2-digit",
            minute: "2-digit",
          })}
        </p>
      </div>

      <div className="w-full">
        {edit ? (
          <Input
            type="text"
            ref={newTitle}
            placeholder="Task Title"
            defaultValue={title}
            className="w-full h-12"
          />
        ) : (
          <p
            className={`text-3xl font-bold w-full wrap-break-word ${checked ? "line-through opacity-60" : ""}`}>
            {title}
          </p>
        )}
      </div>

      <div className="flex flex-col w-full items-center gap-3">
        <Button
          onClick={() => {
            setChecked((pre) => !pre);
            CheckTaskChange(id, !checked);
          }}
          className="bg-main-color text-black hover:bg-main-color/90 h-10 w-full">
          <HugeiconsIcon
            icon={checked ? CheckUnread01Icon : Tick01Icon}
            className="w-5! h-5!"
          />
          {checked ? "Uncheck" : "Mark as complete"}
        </Button>

        <Button
          onClick={() => {
            setEdit((pre) => !pre);
            if (edit) {
              EditTaskFn(id, newTitle.current?.value as string);
            }
          }}
          className="bg-green-600 text-white hover:bg-green-700 h-10 w-full">
          <HugeiconsIcon
            icon={edit ? Tick01Icon : Edit01Icon}
            className="w-5! h-5!"
          />
          {edit ? "Save" : "Edit"}
        </Button>

        <DeleteTask DeleteTaskFn={DeleteTaskFn} id={id} />
      </div>
    </div>
  );
}
