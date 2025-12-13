// frontend/src/hooks/useTasks.js
import React from 'react';
export function useTasks() {
    const [tasks, setTasks] = React.useState([]);
    const [loading, setLoading] = React.useState(true);
    const [error, setError] = React.useState(null);


    // Charger toutes les tâches
    const loadTasks = React.useCallback(async () => {
        try {
            setLoading(true);

            // TODO: Appeler l'API pour récupérer les tâches
            const response = await fetch('http://localhost:8888/api/tasks.php');
            const data = await response.json();

            // TODO: Mettre à jour le state tasks
            setTasks(data);

        } catch (err) {
            // TODO: Gérer l'erreur
            console.error('Erreur:', err);
            setError(err.message);

        } finally {
            setLoading(false);
        }
    }, []);


    // Ajouter une tâche
    const addTask = React.useCallback(async (title, dueDate) => {

        // TODO: Valider les données
        if (!title) {
            setError('Veuillez entrer un contenu pour la tâche')
            return;
        }

        // TODO: Appeler l'API POST
        try {
            const response = await fetch('http://localhost:8888/api/tasks.php', {
                method: "POST",
                headers: {
                    'Content-Type': 'application/json'
                },
                body: JSON.stringify({
                    title: title,
                    due_date: dueDate
                })
            });

            if (!response.ok) {
                throw new Error('Erreur lors de l\'ajout de la tâche');
            }

            // TODO: Rafraîchir la liste
            loadTasks();

        } catch (err) {
            // TODO: Gérer l'erreur
            console.error('Erreur:', err);
            setError(err.message);
        }
    }, []);



    // Modifier le statut d'une tâche
    const toggleTask = React.useCallback(async (taskId, currentStatus) => {
        try {
            // 1. Envoyer la requête PUT
            const response = await fetch(`http://localhost:8888/api/tasks.php?id=${taskId}`, {
                method: 'PUT',
                headers: {
                    'Content-Type': 'application/json'
                },
                body: JSON.stringify({
                    is_completed: !currentStatus
                })
            });

            if (!response.ok) {
                throw new Error('Erreur lors de la modification');
            }

            // 2. Recharger les tâches (appeler la fonction loadTasks)
            loadTasks();

        } catch (err) {
            // TODO: Gérer l'erreur
            console.error('Erreur:', err);
            setError(err.message);
        }
    }, [loadTasks]);


    // Modifier une tâche
    const editTask = React.useCallback(async (taskId, title, dueDate) => {
        const newTitle = prompt('Nouveau titre:', title);

        if (newTitle === null || newTitle.trim() === '') {
            return; // L'utilisateur a annulé
        }

        const newDate = prompt('Nouvelle date (YYYY-MM-DD):', dueDate || '');

        try {
            const response = await fetch(`http://localhost:8888/api/tasks.php?id=${taskId}`, {
                method: 'PUT',
                headers: {
                    'Content-Type': 'application/json'
                },
                body: JSON.stringify({
                    title: newTitle.trim(),
                    due_date: newDate || null
                })
            });


            if (!response.ok) {
                throw new Error('Erreur lors de la modification');
            }

            loadTasks();
        } catch (err) {
            // TODO: Gérer l'erreur
            console.error('Erreur:', err);
            setError(err.message);
        }
    }, []);



    // Supprimer une tâche
    const deleteTask = React.useCallback(async (taskId) => {

        try {
            // 2. TODO: Envoyer la requête DELETE
            const response = await fetch(`http://localhost:8888/api/tasks.php?id=${taskId}`, {
                method: 'DELETE'
            });

            if (!response.ok) {
                throw new Error('Erreur lors de la suppression');
            }

            if (window.confirm('Êtes-vous sûr de vouloir supprimer cette tâche ?')) {
                await deleteTask(taskId);
            }

            // 3. Recharger les tâches (appeler la fonction loadTasks)
            console.log('suppression réussie');
            loadTasks();

        } catch (err) {
            // TODO: Gérer l'erreur
            console.error('Erreur:', err);
            setError(err.message);
        }
    }, []);



    React.useEffect(() => {
        loadTasks();
    }, [loadTasks]);
    return { tasks, loading, error, loadTasks, addTask, toggleTask, editTask, deleteTask };
}
