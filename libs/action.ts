"use server";
import { APIResponse } from "@/types/api-response";
import { fetchTodoById } from "./data";
import prisma from "./prisma";
import { revalidatePath } from "next/cache";
import { z } from "zod";
import { redirect } from "next/navigation";
import { TodoInput } from "@/types/todo";
import { todoInputSchema } from "./schema";

export async function deleteTodo(id: string): Promise<APIResponse> {
  try {
    const todo = await fetchTodoById(id);
    if (!todo) {
      return {
        success: false,
        message: `Todo with this id: ${id} has not found`,
      };
    }
    await prisma.todo.delete({ where: { id } });
    revalidatePath("/todo");
    return { success: true, message: "Deleted todo successful" };
  } catch (error) {
    return { success: false, message: "Unexpected occurred" };
  }
}

export async function createTodo(input: TodoInput): Promise<APIResponse> {
  try {
    const { success, data, error } = todoInputSchema.safeParse(input);
    if (!success) {
      return {
        success: false,
        message: "Validation error",
        detail: z.flattenError(error),
      };
    }
    await prisma.todo.create({ data });
    // return { success: true, message: "Created new todo successful"}
  } catch (error) {
    return { success: false, message: "Unexpected error occurred" };
  }
  redirect("/todo");
}

export async function UpdateTodo(
  id: string,
  input: Partial<TodoInput>
): Promise<APIResponse> {
  try {
    const { success, data, error } = todoInputSchema.safeParse(input);
    if (!success) {
      return {
        success: false,
        message: "Validation error",
        detail: z.flattenError(error),
      };
    }
    const todo = await fetchTodoById(id);
    if (!todo) {
      return {
        success: false,
        message: `Todo with this id: ${id} has not found`,
      };
    }
    await prisma.todo.update({ where: { id }, data });
  } catch (error) {
    return { success: false, message: "Unexpected error occurred" };
  }
  redirect("/todo")
}
