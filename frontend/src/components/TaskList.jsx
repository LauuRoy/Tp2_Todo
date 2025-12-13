import React from 'react';
import TaskItem from './TaskItem.jsx';

export default function TaskList({ tasks, deleteTask, editTask, toggleTask, addTask }) {
    const [newTitle, setNewTitle] = React.useState('');
    const [newDueDate, setNewDueDate] = React.useState('');

    const handleAddTask = () => {
        if (!newTitle || ! newDueDate) return;
            addTask(newTitle, newDueDate);
            setNewTitle('');
            setNewDueDate('');
    };

    return (
        <div className="todo-app">
             <div className="todo-form">
                <input
                    type="text"
                    id='newTitle'
                    placeholder="Titre de la tâche"
                    className='todo-form__input'
                    value={newTitle}
                    onChange={(evenement) => setNewTitle(evenement.target.value)}
                />
            <input
                type="date"
                id='newDueDate'
                placeholder="Date d'échéance"
                className="todo-form__date"
                value={newDueDate}
                onChange={(evenement) => setNewDueDate(evenement.target.value)}
            />
            <button className="todo-form__button" onClick={handleAddTask}>Ajouter Tâche</button>
            
        </div>
        <div className='todo-list'>
            {tasks.map(task => (
                <TaskItem key={task.id} task={task} deleteTask={deleteTask} editTask={editTask} toggleTask={toggleTask}></TaskItem>
            ))}
        </div>
        </div >
    );
}