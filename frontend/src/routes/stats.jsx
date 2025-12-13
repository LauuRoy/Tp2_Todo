import { createFileRoute } from '@tanstack/react-router'
import TaskList from '@/components/TaskList.jsx';
import TaskChart from '../components/TaskChart';
import { useTasks } from '../hooks/useTasks'; 

export const Route = createFileRoute('/stats')({
  component: Statistiques,
})

function Statistiques() {
  const { tasks } = useTasks();

  return <TaskChart tasks={tasks} />;
}
