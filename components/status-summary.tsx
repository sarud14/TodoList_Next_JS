import { countTodosByStatus } from "@/libs/data";
import SummaryCard from "./summary-card";

export default async function StatusSummary() {
  const { completed, pending } = await countTodosByStatus();
  return (
    <>
      <SummaryCard title="Total" amount={completed + pending} />
      <SummaryCard title="Completed" amount={completed} />
      <SummaryCard title="Pending" amount={pending} />
    </>
  );
}
