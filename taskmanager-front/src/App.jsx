import { useState, useEffect } from 'react';

function App() {
  const [tasks, setTasks] = useState([]);
  
  // Nouveau "tiroir" pour stocker le texte que tu tapes dans la barre de recherche
  const [newTaskTitle, setNewTaskTitle] = useState('');

  // 1. LIRE : Charger les tâches au démarrage de la page
  useEffect(() => {
    fetch('http://localhost:8000/api/tasks')
      .then(response => response.json())
      .then(data => setTasks(data))
      .catch(error => console.error("Erreur de chargement:", error));
  }, []);

  // 2. CRÉER : Fonction déclenchée quand on clique sur "Ajouter"
  const addTask = (e) => {
    e.preventDefault(); // Empêche la page de se recharger (comportement par défaut d'un formulaire)

    if (!newTaskTitle.trim()) return; // On arrête tout si le champ est vide

    // On envoie la requête POST à Laravel
    fetch('http://localhost:8000/api/tasks', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        'Accept': 'application/json' // Dit à Laravel qu'on s'attend à recevoir du JSON en retour
      },
      // On transforme notre donnée en texte JSON avant de l'envoyer
      body: JSON.stringify({
        title: newTaskTitle
      })
    })
    .then(response => response.json())
    .then(data => {
      // Magie de React : on prend l'ancienne liste (...tasks), on y ajoute la nouvelle (data), 
      // et l'écran se met à jour tout seul !
      setTasks([...tasks, data]);
      
      // On vide le champ de texte pour la prochaine tâche
      setNewTaskTitle('');
    })
    .catch(error => console.error("Erreur d'ajout:", error));
  };

  return (
    <div style={{ padding: '40px', fontFamily: 'sans-serif', maxWidth: '600px', margin: 'auto' }}>
      <h1>Mon Gestionnaire de Tâches 📝</h1>
      
      {/* Notre nouveau formulaire */}
      <form onSubmit={addTask} style={{ marginBottom: '20px', display: 'flex', gap: '10px' }}>
        <input 
          type="text" 
          value={newTaskTitle}
          onChange={(e) => setNewTaskTitle(e.target.value)}
          placeholder="Nouvelle tâche à accomplir..." 
          style={{ flex: 1, padding: '10px', fontSize: '16px', borderRadius: '5px', border: '1px solid #ccc' }}
        />
        <button type="submit" style={{ padding: '10px 20px', fontSize: '16px', cursor: 'pointer', background: '#3b82f6', color: 'white', border: 'none', borderRadius: '5px' }}>
          Ajouter
        </button>
      </form>

      <div style={{ background: '#f4f4f4', padding: '20px', borderRadius: '8px' }}>
        <h2>Liste des tâches</h2>
        
        {tasks.length === 0 ? (
          <p>Aucune tâche pour le moment ! Faisons une pause. ☕</p>
        ) : (
          <ul style={{ listStyleType: 'none', padding: 0 }}>
            {tasks.map(task => (
              <li key={task.id} style={{ background: '#fff', margin: '10px 0', padding: '15px', borderRadius: '5px', display: 'flex', justifyContent: 'space-between', boxShadow: '0 1px 3px rgba(0,0,0,0.1)' }}>
                <strong>{task.title}</strong> 
                <span style={{ color: '#888', fontSize: '0.9em', fontStyle: 'italic' }}>{task.status}</span>
              </li>
            ))}
          </ul>
        )}
      </div>
    </div>
  );
}

export default App;