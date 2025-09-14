"use client";
import { UpdateTodo } from "@/libs/action";
import { todoInputSchema } from "@/libs/schema";
import { Status } from "@/prisma/generated/prisma";
import { TodoInput } from "@/types/todo";
import { zodResolver } from "@hookform/resolvers/zod";
import { Loader } from "lucide-react";
import Link from "next/link";
import { useTransition } from "react";
import { SubmitHandler, useForm } from "react-hook-form";

type EditTodoFormProps = {
  id: string;
  title: string;
  status: Status;
};

export default function EditTodoForm({ title, status, id }: EditTodoFormProps) {
  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm<TodoInput>({
    resolver: zodResolver(todoInputSchema),
    defaultValues: { title, status },
  });

  const [isPending, startTransition] = useTransition();
  const onSubmit: SubmitHandler<TodoInput> = (data) => {
    startTransition(async () => {
      const result = await UpdateTodo(id,data);
      if (!result.success) {
        // show UI notification eg. toast for better exp
      } else {
        // show Success notification eg. toast for better exp
        // redirect to another path
      }
    });
  };
  return (
    <form onSubmit={handleSubmit(onSubmit)} className="grid gap-6">
      <div>
        <input
          type="text"
          className="border border-gray-300 rounded-lg px-3 py-1.5 outline-none w-full"
          placeholder="Enter todo title"
          {...register("title")}
        />
      </div>
      <div className="flex gap-4">
        <div>
          <input
            type="radio"
            id="pending"
            value="pending"
            className="mr-1"
            {...register("status")}
          />
          <label htmlFor="pending">Pending</label>
        </div>
        <div>
          <input
            type="radio"
            id="completed"
            value="completed"
            className="mr-1"
            {...register("status")}
          />
          <label htmlFor="completed">Completed</label>
        </div>
      </div>
      <div className="flex gap-4">
        <Link href="/todo" className="bg-gray-200 rounded-md px-3 py-1.5">
          Cancel
        </Link>
        <button
          disabled={isPending}
          className="bg-gray-200 rounded-md px-3 py-1.5"
        >
          {isPending ? <Loader className="animate-spin" /> : "Save"}
        </button>
      </div>
    </form>
  );
}
