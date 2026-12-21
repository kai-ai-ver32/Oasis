import { SignInAgain } from "@/components/oasis/access-gate";
import { listOpenTasks, listRecentlyCompletedTasks } from "@/lib/data/garden";
import { getMember } from "@/lib/data/session";
import { TasksView } from "./tasks-view";

export const dynamic = "force-dynamic";

export default async function TasksPage() {
  const member = await getMember();
  if (!member) return <SignInAgain />;
  const [openTasks, doneTasks] = await Promise.all([listOpenTasks(), listRecentlyCompletedTasks()]);
  return <TasksView openTasks={openTasks} doneTasks={doneTasks} role={member.role} />;
}
