
import React, { useState } from 'react';

import Login from './pages/Login';
import AccueilAdmin from './pages/AccueilAdmin';
import AccueilEnseignant from './pages/AccueilEnseignant';
import AccueilEtudiant from './pages/AccueilEtudiant';

function App() {

    const [utilisateur, setUtilisateur] = useState(null);

    async function seDeconnecter() {

        try {
            const reponse = await fetch('http://127.0.0.1:8000/api/logout', {
                method: 'POST',
                headers: {
                    'Accept': 'application/json',
                    'Authorization': 'Bearer ' + utilisateur.token
                }
            });

            if (!reponse.ok) {
                alert('Erreur lors de la déconnexion');
                return;
            }

            setUtilisateur(null);

        } catch (error) {
            alert('Impossible de contacter Laravel');
        }
    }

    if (utilisateur === null) {
        return <Login onLogin={setUtilisateur} />;
    }

    if (utilisateur.role === 'administrateur') {
        return (
    <AccueilAdmin
        onLogout={seDeconnecter}
        token={utilisateur.token}
    />
);
    }

    if (utilisateur.role === 'enseignant') {
        return <AccueilEnseignant onLogout={seDeconnecter} />;
    }

    if (utilisateur.role === 'etudiant') {
        return <AccueilEtudiant onLogout={seDeconnecter} />;
    }

    return <Login onLogin={setUtilisateur} />;
}

export default App;



