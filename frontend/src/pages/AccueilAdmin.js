import React, { useState } from 'react';
import './AccueilAdmin.css';
import GestionEtudiants from './GestionEtudiants';
import GestionModule from './GestionModule';
import GestionSemestres from './GestionSemestres';
import GestionUtilisateurs from './GestionUtilisateurs';
import RechercheFiltre from './RechercheFiltre'
import Statistiques from './Statistiques';
import Notifications from './Notifications';
function AccueilAdmin() {
    const [pageActive, setPageActive] = useState('Tableau de bord');
    function afficherContenu() {
        if (pageActive === 'Tableau de bord') {
            return (
                <div>
                    <h1>Espace Administrateur</h1>
                    <p>Bienvenue dans votre espace de gestion.</p>

                    <div className="cartes-statistiques">

                        <div className="carte-stat">
                            <h3>Étudiants</h3>
                            <p>0</p>
                        </div>

                        <div className="carte-stat">
                            <h3>Enseignants</h3>
                            <p>0</p>
                        </div>

                        <div className="carte-stat">
                            <h3>Modules</h3>
                            <p>0</p>
                        </div>

                        <div className="carte-stat">
                            <h3>Semestres</h3>
                            <p>0</p>
                        </div>

                        <div className="carte-stat">
                            <h3>Notes</h3>
                            <p>0</p>
                        </div>

                        <div className="carte-stat">
                            <h3>Bulletins</h3>
                            <p>0</p>
                        </div>

                    </div>
                </div>
            );
        }

        if (pageActive === 'Étudiants') {
            return <GestionEtudiants/>;

        }

        if (pageActive === 'Modules') {
            return <GestionModule/>;
        }

        if (pageActive === 'Semestres') {
            return <GestionSemestres/>;
        }

        if (pageActive === 'Utilisateurs') {
            return <GestionUtilisateurs/>;
        }

        if (pageActive === 'Recherche') {
            return <RechercheFiltre/>;
        }

        if (pageActive === 'Statistiques') {
            return <Statistiques/>;
        }

        if (pageActive === 'Notifications') {
            return <Notifications/>;
        }

        if (pageActive === 'Déconnexion') {
            return (
                <div>
                    <h1>Déconnexion</h1>
                    <p>La fermeture réelle de la session sera programmée avec Laravel.</p>
                </div>
            );
        }
    }

    return (
        <div className="admin">

            <div className="menu-admin">

                <h2>Gestion des notes et bulletins</h2>
                <p className="menu-sous-titre">ESPACE ADMINISTRATEUR</p>

                <button className="menu-bouton"
                    onClick={function () {
                        setPageActive('Tableau de bord');
                    }}>
                    Tableau de bord
                </button>

                <button className="menu-bouton"
                    onClick={function () {
                        setPageActive('Étudiants');
                    }}>
                    Étudiants
                </button>

                <button className="menu-bouton"
                    onClick={function () {
                        setPageActive('Modules');
                    }}>
                    Modules
                </button>

                <button className="menu-bouton"
                    onClick={function () {
                        setPageActive('Semestres');
                    }}>
                    Semestres
                </button>

                <button className="menu-bouton"
                    onClick={function () {
                        setPageActive('Utilisateurs');
                    }}>
                    Utilisateurs et rôles
                </button>

                <button className="menu-bouton"
                    onClick={function () {
                        setPageActive('Recherche');
                    }}>
                    Recherche et filtres
                </button>

                <button className="menu-bouton"
                    onClick={function () {
                        setPageActive('Statistiques');
                    }}>
                    Statistiques
                </button>

                <button className="menu-bouton"
                    onClick={function () {
                        setPageActive('Notifications');
                    }}>
                    Notifications
                </button>

                <hr className="menu-separation" />

                <button className="menu-bouton"
                    onClick={function () {
                        setPageActive('Déconnexion');
                    }}>
                    Déconnexion
                </button>
            </div>
            <div className="contenu-admin">
                {afficherContenu()}
            </div>
        </div>
    );
}

export default AccueilAdmin;