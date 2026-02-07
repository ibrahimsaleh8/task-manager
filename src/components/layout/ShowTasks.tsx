import { HugeiconsIcon } from "@hugeicons/react";
import TaskCard from "../Task-Component/TaskCard";
import {
  FileEmpty02Icon,
  Task02Icon,
  TaskDone02Icon,
} from "@hugeicons/core-free-icons";
import type { TaskDataType } from "@/App";
import useTaskActions from "@/hooks/useTaskActions";

export default function ShowTasks({
  tasks,
  updateTasks,
}: {
  tasks: TaskDataType[];
  updateTasks: (tasks: TaskDataType[]) => void;
}) {
  const { CheckTaskChange, DeleteTask, EditTask } = useTaskActions({
    tasks,
    updateTasks,
  });

  return (
    <div>
      {tasks.length > 0 ? (
        <div className="flex flex-col gap-10">
          <div>
            <p className="text-2xl font-medium mb-3 flex items-center gap-2">
              <HugeiconsIcon icon={Task02Icon} />
              Current Tasks (
              {tasks.filter((task) => task.isChecked == false).length})
            </p>
            <div className="grid md:grid-cols-[repeat(auto-fill,minmax(30rem,1fr))] gap-5">
              {tasks
                .filter((task) => task.isChecked == false)
                .map((task) => (
                  <TaskCard
                    DeleteTaskFn={DeleteTask}
                    taskData={task}
                    EditTaskFn={EditTask}
                    CheckTaskChange={CheckTaskChange}
                    key={task.id}
                  />
                ))}
            </div>
          </div>
          {tasks.filter((task) => task.isChecked == true).length > 0 && (
            <div>
              <p className="text-2xl font-medium mb-3 flex items-center gap-2">
                <HugeiconsIcon icon={TaskDone02Icon} />
                Checked Tasks (
                {tasks.filter((task) => task.isChecked == true).length})
              </p>
              <div className="grid md:grid-cols-[repeat(auto-fill,minmax(30rem,1fr))] gap-5">
                {tasks
                  .filter((task) => task.isChecked == true)
                  .map((task) => (
                    <TaskCard
                      DeleteTaskFn={DeleteTask}
                      taskData={task}
                      EditTaskFn={EditTask}
                      CheckTaskChange={CheckTaskChange}
                      key={task.id}
                    />
                  ))}
              </div>
            </div>
          )}
        </div>
      ) : (
        <p className="text-2xl font-medium opacity-75 flex flex-col gap-1 items-center justify-center">
          <HugeiconsIcon icon={FileEmpty02Icon} className="w-16 h-16" />
          No Tasks added yet
        </p>
      )}
    </div>
  );
}
