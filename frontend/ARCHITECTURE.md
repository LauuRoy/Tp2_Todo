# Architecture des composants

## Composants identifiés

### 1. Composant TaskList
- **Responsabilité** : Afficher la liste des tâches
- **Props** : task, addTask, deletetask, editTask, toggleTask
- **État local** : newTitle, newDueDate

### 2. Composant TaskItem
- **Responsabilité** : Afficher une tâche individuelle et son statut
- **Props** : task, toggleTask, editTask, deleteTask
- **État local** : none

### 3. Composant TaskChart
- **Responsabilité** : Afficher un graphique représentent la liste des tâches complétées et non complétées.
- **Props** : tasks
- **État local** : none

## Flux de données
- Le hook (useTask) va chercher les tâches dans l'api et possède les fonctions addTask, deletetask, editTask, toggleTask dans sa page
- App.jsx recoit les fonctions et les données de useTask et les envoies aux autres pages
- La page d'accueil affiche la liste des tâches avec TaskList
- TaskList envoie les tâches à TaskItem pour pouvoir les afficher individuellement 
- ChartStats recoit les tasks (venant de App) et affiche le diagramme avec chart.js
