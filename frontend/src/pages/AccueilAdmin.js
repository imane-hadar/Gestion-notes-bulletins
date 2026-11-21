
import React, { useState } from 'react';
import './AccueilAdmin.css';

import GestionEtudiants from './GestionEtudiants';
import GestionModule from './GestionModule';
import GestionSemestres from './GestionSemestres';
import GestionUtilisateurs from './GestionUtilisateurs';
import Statistiques from './Statistiques';
import Notifications from './Notifications';

function AccueilAdmin(props) {

    const [pageActive, setPageActive] = useState('Tableau de bord');

    function afficherContenu() {

        if (pageActive === 'Tableau de bord') {
            return (
                <div>
                    <h1>Espace Administrateur</h1>
                    <p>Bienvenue dans votre espace de gestion.</p>

                    <h2>Accès rapide</h2>

                    <div className="cartes-statistiques">

                        <div
                            className="carte-stat"
                            onClick={function () {
                                setPageActive('Étudiants');
                            }}
                        >
                            <h3>🎓 Étudiants</h3>
                            <p>Gérer les étudiants</p>
                            <span>Accéder →</span>
                        </div>

                        <div
                            className="carte-stat"
                            onClick={function () {
                                setPageActive('Utilisateurs');
                            }}
                        >
                            <h3>👨‍🏫 Enseignants</h3>
                            <p>Gérer les enseignants</p>
                            <span>Accéder →</span>
                        </div>

                        <div
                            className="carte-stat"
                            onClick={function () {
                                setPageActive('Modules');
                            }}
                        >
                            <h3>📚 Modules</h3>
                            <p>Gérer les modules</p>
                            <span>Accéder →</span>
                        </div>

                        <div
                            className="carte-stat"
                            onClick={function () {
                                setPageActive('Semestres');
                            }}
                        >
                            <h3>📅 Semestres</h3>
                            <p>Gérer les semestres</p>
                            <span>Accéder →</span>
                        </div>

                        <div
                            className="carte-stat"
                            onClick={function () {
                                setPageActive('Utilisateurs');
                            }}
                        >
                            <h3>👥 Utilisateurs</h3>
                            <p>Gérer les comptes et les rôles</p>
                            <span>Accéder →</span>
                        </div>

                        <div
                            className="carte-stat"
                            onClick={function () {
                                setPageActive('Statistiques');
                            }}
                        >
                            <h3>📊 Statistiques</h3>
                            <p>Consulter les statistiques</p>
                            <span>Accéder →</span>
                        </div>

                    </div>

                    <div className="notifications-tableau">
                        <h2>Notifications récentes</h2>
                        <Notifications token={props.token} />
                    </div>
                </div>
            );
        }

        if (pageActive === 'Étudiants') {
            return <GestionEtudiants token={props.token} />;
        }

        if (pageActive === 'Modules') {
            return <GestionModule token={props.token} />;
        }

        if (pageActive === 'Semestres') {
            return <GestionSemestres token={props.token} />;
        }

        if (pageActive === 'Utilisateurs') {
            return <GestionUtilisateurs token={props.token} />;
        }

        if (pageActive === 'Statistiques') {
            return <Statistiques token={props.token} />;
        }

        return null;
    }

    return (
        <div className="admin">

            <div className="menu-admin">

                <h2>Gestion des notes et bulletins</h2>
                <p className="menu-sous-titre">
                    ESPACE ADMINISTRATEUR
                </p>

                <button
                    className="menu-bouton"
                    onClick={function () {
                        setPageActive('Tableau de bord');
                    }}
                >
                    Tableau de bord
                </button>

                <button
                    className="menu-bouton"
                    onClick={function () {
                        setPageActive('Étudiants');
                    }}
                >
                    Étudiants
                </button>

                <button
                    className="menu-bouton"
                    onClick={function () {
                        setPageActive('Modules');
                    }}
                >
                    Modules
                </button>

                <button
                    className="menu-bouton"
                    onClick={function () {
                        setPageActive('Semestres');
                    }}
                >
                    Semestres
                </button>

                <button
                    className="menu-bouton"
                    onClick={function () {
                        setPageActive('Utilisateurs');
                    }}
                >
                    Utilisateurs et rôles
                </button>

                <button
                    className="menu-bouton"
                    onClick={function () {
                        setPageActive('Statistiques');
                    }}
                >
                    Statistiques
                </button>

                <hr className="menu-separation" />

                <button
                    className="menu-bouton"
                    onClick={props.onLogout}
                >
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

