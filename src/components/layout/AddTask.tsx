import {
  Drawer,
  DrawerClose,
  DrawerContent,
  DrawerDescription,
  DrawerFooter,
  DrawerHeader,
  DrawerTitle,
  DrawerTrigger,
} from "@/components/ui/drawer";

import { Button } from "../ui/button";
import { useAddTask } from "@/hooks/useAddTask";
import type { TaskDataType } from "@/App";
import { PlusSignIcon } from "@hugeicons/core-free-icons";
import { HugeiconsIcon } from "@hugeicons/react";
import { Textarea } from "../ui/textarea";

export default function AddTask({
  tasks,
  updateTasks,
}: {
  tasks: TaskDataType[];
  updateTasks: (tasks: TaskDataType[]) => void;
}) {
  const { HandleAddTask, setTaskTitle, taskTitle } = useAddTask({
    tasks,
    updateTasks,
  });

  return (
    <Drawer>
      <DrawerTrigger className="px-8 py-3 ml-auto font-medium cursor-pointer hover:opacity-75 duration-500 bg-main-color text-black w-fit flex items-center gap-3 rounded-md">
        <HugeiconsIcon icon={PlusSignIcon} className="w-5 h-5" /> Add Task
      </DrawerTrigger>
      <DrawerContent className="md:w-1/2 mx-auto">
        <DrawerHeader>
          <DrawerTitle>Add New Task</DrawerTitle>
          <DrawerDescription></DrawerDescription>
        </DrawerHeader>
        <div className="flex flex-col p-4 items-center gap-3 w-full">
          <div className="flex flex-col gap-1 w-full">
            <label className="font-medium" htmlFor="add-task">
              Task Title
            </label>
            <Textarea
              value={taskTitle}
              onChange={(e) => setTaskTitle(e.target.value)}
              className="min-h-40 text-base"
              id="add-task"
              placeholder="Task Title"
            />
          </div>
        </div>

        <DrawerFooter>
          <Button
            onClick={HandleAddTask}
            className="bg-green-600 hover:bg-green-700 text-white h-12 w-full mt-auto">
            Add
          </Button>
          <DrawerClose asChild>
            <Button className="h-12" variant="destructive">
              Cancel
            </Button>
          </DrawerClose>
        </DrawerFooter>
      </DrawerContent>
    </Drawer>
  );
}
