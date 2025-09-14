"use client";

import { deleteTodo } from "@/libs/action";
import { Loader, Trash2 } from "lucide-react";
import { useTransition } from "react";

type DeleteTodoProps = {
  id: string;
};

export default function DeleteTodo({ id }: DeleteTodoProps) {
  const [isPending, startTransition] = useTransition();
  const hdlClick = () => {
    startTransition(async () => {
      const { success, message } = await deleteTodo(id);
      if (!success) {
        // show UI notification eg. toast for better exp
      } else {
        // show Success notification eg. toast for better exp
        // redirect to another path
      }
    });
  };

  return (
    <button
      onClick={hdlClick}
      disabled={isPending}
      className="px-3 py-2 rounded-md border border-gray-200 text-red-500"
    >

      {isPending? <Loader className="animate-spin"/> : <Trash2 />}
    </button>
  );
}
