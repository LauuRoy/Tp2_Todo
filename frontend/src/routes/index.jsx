import { createFileRoute } from '@tanstack/react-router';
import TaskList from '@/components/TaskList.jsx';
import TaskChart from '../components/TaskChart';
import { useTasks } from '../hooks/useTasks'; 


export const Route = createFileRoute('/')({
  component: Accueil, 
})

function Accueil() {
  const { tasks, deleteTask, editTask, toggleTask, addTask } = useTasks();


  return <TaskList tasks={tasks} deleteTask={deleteTask} editTask={editTask} toggleTask={toggleTask} addTask={addTask} />;

}
