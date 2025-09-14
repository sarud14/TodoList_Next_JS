"use server";
import { APIResponse } from "@/types/api-response";
import { fetchTodoById } from "./data";
import prisma from "./prisma";
import { revalidatePath } from "next/cache";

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
    revalidatePath("/todo")
    return { success: true, message: "Deleted todo successful" };
  } catch (error) {
    return { success: false, message: "Unexpected occurred"}
  }
}
