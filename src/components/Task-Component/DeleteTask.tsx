import { NativeDelete } from "../uitripled/native-delete-shadcnui";

export default function DeleteTask({
  DeleteTaskFn,
  id,
}: {
  DeleteTaskFn: (taskId: number) => void;
  id: number;
}) {
  return (
    <div className="flex items-center justify-center w-full">
      <NativeDelete
        onConfirm={() => {}}
        onDelete={() => {
          DeleteTaskFn(id);
        }}
      />
    </div>
  );
}
