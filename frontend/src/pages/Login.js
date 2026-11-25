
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
                setErreur(donnees.message || 'Identifiants incorrects.');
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
                 <div className="carte-login">

                <h2>Bienvenue !</h2>

                <p className="description-login">
                    Connectez-vous à votre espace personnel.
                </p>

                <div className="onglets-login">

                    <button
                        type="button"
                        className={role === 'administrateur' ? 'actif' : ''}
                        onClick={function () {
                            setRole('administrateur');
                            setErreur('');
                        }}
                    >
                        Administrateur
                    </button>

                    <button
                        type="button"
                        className={role === 'enseignant' ? 'actif' : ''}
                        onClick={function () {
                            setRole('enseignant');
                            setErreur('');
                        }}
                    >
                        Enseignant
                    </button>

                    <button
                        type="button"
                        className={role === 'etudiant' ? 'actif' : ''}
                        onClick={function () {
                            setRole('etudiant');
                            setErreur('');
                        }}
                    >
                        Étudiant
                    </button>

                </div>

                <form onSubmit={seConnecter}>

                    <div className="champ-login">
                        <label htmlFor="email-login">Adresse e-mail</label>
                        <input
                            id="email-login"
                            type="email"
                            value={email}
                            onChange={function (event) {
                                setEmail(event.target.value);
                            }}
                            placeholder="exemple@email.com"
                            required
                        />
                    </div>
                    

                    <div className="champ-login">
                        <label htmlFor="password-login">Mot de passe</label>
                        <input
                            id="password-login"
                            type="password"
                            value={password}
                            onChange={function (event) {
                                setPassword(event.target.value);
                            }}
                            placeholder="Votre mot de passe"
                            required
                        />
                    </div>

                    {erreur !== '' && (
                        <div className="erreur-login">
                            ⚠ {erreur}
                        </div>
                    )}

                    <button type="submit" className="bouton-login">
                        Se connecter <span>→</span>
                    </button>

                </form>
                </div>


            </div>

            <div className="illustration-login">

                <div className="contenu-illustration">
                    <span className="petit-titre-illustration">
                        ESPACE ACADÉMIQUE
                    </span>

                    <h2>
                        Votre réussite,
                        <br />
                        notre priorité.
                    </h2>

                    <p>
                        Consultez vos résultats, suivez vos moyennes
                        et accédez facilement à vos bulletins.
                    </p>
                </div>

            </div>

        </div>
    );
}

export default Login;


