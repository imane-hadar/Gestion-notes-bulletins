
import React, { useState } from 'react';
import './Login.css';
import API_URL from '../api';
function Login(props) {

    const [email, setEmail] = useState('');
    const [password, setPassword] = useState('');
    const [erreur, setErreur] = useState('');
    const [role, setRole] = useState('etudiant');

    async function seConnecter(event) {
        event.preventDefault();

        setErreur('');

        try {
            const reponse = await fetch(API_URL + '/login', {
                method: 'POST',
                headers: {
                    'Content-Type': 'application/json',
                    'Accept': 'application/json'
                },
                body: JSON.stringify({
                email: email,
                password: password,
                role: role 
                })
            });

            const donnees = await reponse.json();

            if (!reponse.ok) {
                setErreur(donnees.message || 'Identifiants incorrects');
                return;
            }

            props.onLogin(donnees);

        } catch (error) {
            setErreur('Impossible de contacter le serveur Laravel.');
        }
    }

    return (
        <div className="page-login">
            <div className="formulaire-login">

                <h1>Gestion des notes et bulletins</h1>

                <h2>Connexion</h2>
                <div className="onglets-login">

    <button
        type="button"
        className={role === 'administrateur' ? 'actif' : ''}
        onClick={function () {
            setRole('administrateur');
        }}
    >
        Administrateur
    </button>

    <button
        type="button"
        className={role === 'enseignant' ? 'actif' : ''}
        onClick={function () {
            setRole('enseignant');
        }}
    >
        Enseignant
    </button>

    <button
        type="button"
        className={role === 'etudiant' ? 'actif' : ''}
        onClick={function () {
            setRole('etudiant');
        }}
    >
        Étudiant
    </button>

</div>

                <form onSubmit={seConnecter}>

                    <label>Adresse Gmail</label>

                    <input
                        type="email"
                        value={email}
                        onChange={function(event) {
                            setEmail(event.target.value);
                        }}
                        placeholder="Votre adresse Gmail"
                        required
                    />

                    <label>Mot de passe</label>

                    <input
                        type="password"
                        value={password}
                        onChange={function(event) {
                            setPassword(event.target.value);
                        }}
                        placeholder="Votre mot de passe"
                        required
                    />

                    <button type="submit">
                        Se connecter
                    </button>

                    {erreur !== '' && <p>{erreur}</p>}

                </form>

            </div>
        </div>
    );
}

export default Login;

