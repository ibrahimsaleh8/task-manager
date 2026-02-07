import type { TaskDataType } from "@/App";
import toast from "react-hot-toast";

export default function useTaskActions({
  tasks,
  updateTasks,
}: {
  tasks: TaskDataType[];
  updateTasks: (tasks: TaskDataType[]) => void;
}) {
  const EditTask = (taskId: number, newTitle: string) => {
    const updatedTasks = tasks.map((task) => {
      if (task.id == taskId) {
        task.title = newTitle;
      }
      return task;
    });
    updateTasks(updatedTasks);
    toast.success("Task has been updated successfully");
  };

  const DeleteTask = (taskId: number) => {
    const newTasks = tasks.filter((task) => task.id != taskId);
    updateTasks(newTasks);
    toast.success("Task deleted successfully");
  };

  const CheckTaskChange = (taskId: number, isChecked: boolean) => {
    console.log(taskId, isChecked);
    const updatedTasks = tasks.map((task) => {
      if (task.id == taskId) {
        task.isChecked = isChecked;
      }
      return task;
    });
    updateTasks(updatedTasks);
    toast.success("Task has been checked");
  };

  return { EditTask, DeleteTask, CheckTaskChange };
}
