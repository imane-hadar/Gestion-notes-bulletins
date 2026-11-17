
import React, { useState } from 'react';

import Login from './pages/Login';
import AccueilAdmin from './pages/AccueilAdmin';
import AccueilEnseignant from './pages/AccueilEnseignant';
import AccueilEtudiant from './pages/AccueilEtudiant';

function App() {

    const [utilisateur, setUtilisateur] = useState(null);

    if (utilisateur === null) {
        return <Login onLogin={setUtilisateur} />;
    }

    if (utilisateur.role === 'Administrateur') {
        return <AccueilAdmin />;
    }

    if (utilisateur.role === 'Enseignant') {
        return <AccueilEnseignant />;
    }

    if (utilisateur.role === 'Étudiant') {
        return <AccueilEtudiant />;
    }

    return <Login onLogin={setUtilisateur} />;
}

export default App;

