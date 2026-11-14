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
export default Login;