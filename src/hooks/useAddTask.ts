import type { TaskDataType } from "@/App";
import { useState } from "react";
import toast from "react-hot-toast";

export const useAddTask = ({
  tasks,
  updateTasks,
}: {
  tasks: TaskDataType[];
  updateTasks: (tasks: TaskDataType[]) => void;
}) => {
  const [taskTitle, setTaskTitle] = useState("");
  const HandleAddTask = () => {
    if (taskTitle.trim().length == 0) {
      toast.error("Please input task title");
      return;
    }
    const newTask: TaskDataType = {
      id: new Date().getTime(),
      title: taskTitle,
      date: new Date(),
      isChecked: false,
    };
    localStorage.setItem("tasks", JSON.stringify([...tasks, newTask]));
    updateTasks([...tasks, newTask]);
    setTaskTitle("");
    toast.success("Task has been added successfully");
  };
  return {
    HandleAddTask,
    setTaskTitle,
    taskTitle,
  };
};
