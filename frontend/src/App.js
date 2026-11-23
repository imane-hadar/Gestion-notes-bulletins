
import React, { useState } from 'react';

import Login from './pages/Login';
import AccueilAdmin from './pages/AccueilAdmin';
import AccueilEnseignant from './pages/AccueilEnseignant';
import AccueilEtudiant from './pages/AccueilEtudiant';
import API_URL from './api';

function App() {

    const [utilisateur, setUtilisateur] = useState(function () {
    const session = localStorage.getItem('utilisateur');

    if (session !== null) {
        return JSON.parse(session);
    }

    return null;
});
function connecter(donnees) {
    localStorage.setItem('utilisateur', JSON.stringify(donnees));
    setUtilisateur(donnees);
}

    async function seDeconnecter() {

        try {
            const reponse = await fetch(API_URL + '/logout', {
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

            localStorage.removeItem('utilisateur');
            setUtilisateur(null);

        } catch (error) {
            alert('Impossible de contacter Laravel');
        }
    }

    if (utilisateur === null) {
        return <Login onLogin={connecter} />;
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
    return (
        <AccueilEnseignant
            onLogout={seDeconnecter}
            token={utilisateur.token}
        />
    );
}
    if (utilisateur.role === 'etudiant') {
    return (
        <AccueilEtudiant
            onLogout={seDeconnecter}
            token={utilisateur.token}
        />
    );
}

    return <Login onLogin={connecter} />;
}

export default App;



