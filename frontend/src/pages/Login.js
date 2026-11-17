import React, { useState } from 'react';
import './Login.css';

function Login(props) {

    const [role, setRole] = useState('Étudiant');
    const [email, setEmail] = useState('');
    const [password, setPassword] = useState('');

     function seConnecter(event) {
        event.preventDefault();

        props.onLogin({
            email: email,
            role: role
        });}

    return (
        <div className="page-login">

            <div className="formulaire-login">

                <h1>Gestion des notes et bulletins</h1>

                <p>Choisissez votre espace</p>

                <div className="onglets-login">

                    <button
                        type="button"
                        className={role === 'Étudiant' ? 'actif' : ''}
                        onClick={function() {
                            setRole('Étudiant');
                        }}
                    >
                        Étudiant
                    </button>

                    <button
                        type="button"
                        className={role === 'Enseignant' ? 'actif' : ''}
                        onClick={function() {
                            setRole('Enseignant');
                        }}
                    >
                        Enseignant
                    </button>

                    <button
                        type="button"
                        className={role === 'Administrateur' ? 'actif' : ''}
                        onClick={function() {
                            setRole('Administrateur');
                        }}
                    >
                        Administrateur
                    </button>

                </div>

                <h2>Connexion {role}</h2>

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

                </form>

            </div>

        </div>
    );
}

export default Login;

/*ma premiere version 
import React, { useState } from 'react';
import './Login.css';

function Login(){
    const [email,setEmail]=useState('');
    const [motDePasse,setMotDePasse]=useState('');
    function envoyerFormulair(e){
        e.preventDefault();//empecher le rechargement de la page
        alert("Connexion Envoyée");  
    }
    return(
        <div className="login">
            <div className="carte-login">
            <h1>Connexion</h1>
            <p>Gestion des notes et bulletins</p>

            <form onSubmit={envoyerFormulair}>
                <label>Adresse e-mail</label>
                <input type="email" placeholder="Entrer votre adresse e-mail" className="champ" value={email} onChange={function(e){ setEmail(e.target.value)}} required/>
                <label>Mot de passe</label>
                <input type="password" placeholder="Entrer votre password" className="champ" value={motDePasse} onChange={function(e){ setMotDePasse(e.target.value)}} required/>
                <button type="submit" className="bouton">Se connecter</button>
            </form>
            </div>
        </div>
    );
}
export default Login;*/

