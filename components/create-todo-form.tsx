"use client";
import { SubmitHandler, useForm } from "react-hook-form";
import { todoInputSchema } from "@/libs/schema";
import { TodoInput } from "@/types/todo";
import { zodResolver } from "@hookform/resolvers/zod";
import Link from "next/link";
import { useTransition } from "react";
import { createTodo } from "@/libs/action";
import { Loader } from "lucide-react";

export default function CreateTodoForm() {
  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm<TodoInput>({
    resolver: zodResolver(todoInputSchema),
    defaultValues: { title: "", status: "pending" },
  });

  const [isPending, startTransition] = useTransition();
  const onSubmit: SubmitHandler<TodoInput> = (data) => {
    startTransition(async () => {
      const result = await createTodo(data);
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
        {/* Insert error message if there're title field error */}
        {/* <p className="text-red-500"></p> */}
        {errors.title && (
          <p className="text-red-500 text-sm">{errors.title.message}</p>
        )}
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
        {/* Cancel button (redirect to todo page if click) */}
        <Link href="/todo" className="bg-gray-200 rounded-md px-3 py-1.5">
          Cancel
        </Link>
        {/* Create button  */}
        <button
          disabled={isPending}
          className="bg-gray-200 rounded-md px-3 py-1.5"
        >
          {/* change this text to Loader icon with animate spin why creating... */}
          {isPending ? <Loader className="animate-spin" /> : "Create"}
        </button>
      </div>
    </form>
  );
}
