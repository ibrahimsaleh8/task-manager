import type { TaskDataType } from "@/App";
import { useEffect, useEffectEvent, useState } from "react";

export const useInitializeTasks = () => {
  const [tasks, setTasks] = useState<TaskDataType[]>([]);
  const initilizeTasks = useEffectEvent((data: string) => {
    setTasks(JSON.parse(data));
  });

  useEffect(() => {
    const storedTasks = localStorage.getItem("tasks");
    if (storedTasks) {
      initilizeTasks(storedTasks);
    }
  }, []);

  const UpdateTasks = (tasks: TaskDataType[]) => {
    setTasks(tasks);
    localStorage.setItem("tasks", JSON.stringify(tasks));
  };

  return {
    tasks,
    UpdateTasks,
  };
};
