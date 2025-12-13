import { formatDate } from "../utils/formatDate";

export default function TaskItem({ task, deleteTask, editTask, toggleTask }) {
    return (
        <div className={"todo-item " + (task.is_completed && "todo-item--completed")}>

            <input
                type="checkbox"
                className="todo-item__checkbox"
                name="task-status"
                checked={task.is_completed}
                onChange={() => toggleTask(task.id, task.is_completed)}
            />
            <div className="todo-item__content">
                <p className="todo-item__title">{task.title}</p>
                <p className="todo-item__date">{formatDate(task.due_date)}</p>
            </div>

            <div className="todo-item__actions">
                <button className="todo-item__button todo-item__button--edit" onClick={() => editTask(task.id, task.title, task.due_date)}>Modifier</button>
                <button className="todo-item__button todo-item__button--delete" onClick={() => deleteTask(task.id)}>Supprimer</button>
            </div>
        </div>
    );
}