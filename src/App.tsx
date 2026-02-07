import { Toaster } from "react-hot-toast";
import ShowTasks from "./components/layout/ShowTasks";
import AddTask from "./components/layout/AddTask";
import { useInitializeTasks } from "./hooks/useInitializeTasks";
export type TaskDataType = {
  id: number;
  title: string;
  isChecked: boolean;
  date: Date;
};
function App() {
  const { UpdateTasks, tasks } = useInitializeTasks();
  return (
    <div className="flex flex-col gap-10 py-8 px-3">
      <AddTask updateTasks={UpdateTasks} tasks={tasks} />
      <ShowTasks updateTasks={UpdateTasks} tasks={tasks} />
      <Toaster />
    </div>
  );
}

export default App;
