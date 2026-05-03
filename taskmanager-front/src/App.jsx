import { useState, useEffect } from 'react';

function App() {
  const [tasks, setTasks] = useState([]);
  const [status, setStatus] = useState('a faire');
  const [statusOptions, setStatusOptions] = useState([]);
  
  // Nouveau "tiroir" pour stocker le texte que tu tapes dans la barre de recherche
  const [newTaskTitle, setNewTaskTitle] = useState('');

  // 1. LIRE : Charger les tâches au démarrage de la page
  useEffect(() => {
    fetch('http://localhost:8000/api/tasks')
      .then(response => response.json())
      .then(data => setTasks(data))
      .catch(error => console.error("Erreur de chargement:", error));
  }, []);

  useEffect(() => {
    fetch('http://localhost:8000/api/tasks/statuses')
      .then(response => response.json())
      .then(data => setStatusOptions(data)) // ← corrigé
      .catch(error => console.error("Erreur de chargement:", error));
  }, []);

  const addTask = (e) => {
    e.preventDefault();
    if (!newTaskTitle.trim()) return;

    fetch('http://localhost:8000/api/tasks', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        'Accept': 'application/json'
      },
      body: JSON.stringify({
        title: newTaskTitle,
        status: status  // ← ajouté
      })
    })
    .then(response => response.json())
    .then(data => {
      setTasks(prevTasks => [...prevTasks, data]);
      setNewTaskTitle('');
    })
    .catch(error => console.error("Erreur d'ajout:", error));
  };
  

  const updateStatus = (taskId, newStatus) => {
  fetch(`http://localhost:8000/api/tasks/${taskId}`, {
    method: 'PUT',
    headers: {
      'Content-Type': 'application/json',
      'Accept': 'application/json'
    },
    body: JSON.stringify({ status: newStatus })
  })
  .then(res => res.json())
  .then(updatedTask => {
    setTasks(prevTasks =>
      prevTasks.map(task => task.id === taskId ? updatedTask : task)
    );
  });
};

  return (
    <div>
      <h1>Mon Gestionnaire de Tâches </h1>
      
      {/* Notre nouveau formulaire */}
      <form onSubmit={addTask} >
        <input 
          type="text" 
          value={newTaskTitle}
          onChange={(e) => setNewTaskTitle(e.target.value)}
          placeholder="Nouvelle tâche à accomplir..." 
          
        />
        <button type="submit" style={{ padding: '10px 20px', fontSize: '16px', cursor: 'pointer', background: '#3b82f6', color: 'white', border: 'none', borderRadius: '5px' }}>
          Ajouter
        </button>
      </form>

      <div >
        <h2>Liste des tâches</h2>
        
        {tasks.length === 0 ? (
          <p>Aucune tâche pour le moment ! Faisons une pause. </p>
        ) : (
        <table style={{ border: '1px solid black', borderCollapse: 'collapse', width: '100%' }}>
          <thead>
            <tr>
              <th style={{ border: '1px solid black', padding: '8px' }}>Titre</th>
              <th style={{ border: '1px solid black', padding: '8px' }}>Status</th>
            </tr>
          </thead>
          <tbody>
            {tasks.map(task => (
              <tr key={task.id}>
                <td>{task.title}</td>
                <td>
                  <select 
                    value={task.status} 
                    onChange={(e) => updateStatus(task.id, e.target.value)}
                  >
                    {statusOptions.map(s => (
                    <option key={s} value={s}>{s}</option>
                  ))}
                  </select>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
        )}
      </div>
    </div>
  );
}

export default App;