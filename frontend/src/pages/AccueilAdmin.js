import React, { useState } from 'react';
import './AccueilAdmin.css';

import GestionEtudiants from './GestionEtudiants';
import GestionModule from './GestionModule';
import GestionSemestres from './GestionSemestres';
import GestionUtilisateurs from './GestionUtilisateurs';
import Statistiques from './Statistiques';
import Notifications from './Notifications';
import GestionFilieres from './GestionFilieres';
import Delibrations from './Delibrations';
import BulletinsPDF from './BulletinsPDF';

function AccueilAdmin(props) {

    const [pageActive, setPageActive] = useState('Tableau de bord');

    function afficherContenu() {

        if (pageActive === 'Tableau de bord') {
            return (
                <div className="tableau-bord">

                    <div className="entete-page">
                        <div>
                            <h1>Tableau de bord</h1>
                            <p>Bienvenue dans votre espace de gestion académique.</p>
                        </div>

                        <span className="badge-role">
                            Administrateur
                        </span>
                    </div>

                    <h2 className="titre-section">Accès rapide</h2>

                    <div className="cartes-statistiques">

                        <button
                            type="button"
                            className="carte-stat"
                            onClick={function () {
                                setPageActive('Étudiants');
                            }}
                        >
                            <span className="icone-carte">🎓</span>
                            <h3>Étudiants</h3>
                            <p>Gérer les étudiants</p>
                            <span className="lien-carte">Accéder →</span>
                        </button>


                        <button
                            type="button"
                            className="carte-stat"
                            onClick={function () {
                                setPageActive('Modules');
                            }}
                        >
                            <span className="icone-carte">📚</span>
                            <h3>Modules</h3>
                            <p>Gérer les modules</p>
                            <span className="lien-carte">Accéder →</span>
                        </button>
                        <button
                       type="button"
                       className="carte-stat"
                       onClick={function () {setPageActive('Filières');}}> 
                       <span className="icone-carte">🎓</span>
                       <h3>Filières</h3>
                       <p>Gérer les filières et leurs modules</p>
                        <span className="lien-carte">Accéder →</span>
                        </button>
                        <button
                            type="button"
                            className="carte-stat"
                            onClick={function () {
                                setPageActive('Semestres');
                            }}
                        >
                            <span className="icone-carte">📅</span>
                            <h3>Semestres</h3>
                            <p>Gérer les semestres</p>
                            <span className="lien-carte">Accéder →</span>
                        </button>

                        <button
                            type="button"
                            className="carte-stat"
                            onClick={function () {
                                setPageActive('Utilisateurs');
                            }}
                        >
                            <span className="icone-carte">👥</span>
                            <h3>Utilisateurs</h3>
                            <p>Gérer les comptes et les rôles</p>
                            <span className="lien-carte">Accéder →</span>
                        </button>

                        <button
                            type="button"
                            className="carte-stat"
                            onClick={function () {
                                setPageActive('Statistiques');
                            }}
                        >
                            <span className="icone-carte">📊</span>
                            <h3>Statistiques</h3>
                            <p>Consulter les statistiques</p>
                            <span className="lien-carte">Accéder →</span>
                        </button>
                        <button
    type="button"
    className="carte-stat"
    onClick={function () {
        setPageActive('Bulletins PDF');
    }}
>
    <span className="icone-carte">📄</span>
    <h3>Bulletins PDF</h3>
    <p>Générer les bulletins des étudiants</p>
    <span className="lien-carte">Accéder →</span>
</button>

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
        if (pageActive === 'Filières') {
        return <GestionFilieres token={props.token} />;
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
        if (pageActive === 'Délibérations') {
            return <Delibrations token={props.token} />;
        }
        if (pageActive === 'Bulletins PDF') {
        return <BulletinsPDF token={props.token} />;
        }      
        return null;
    }

    function changerPage(nomPage) {
        setPageActive(nomPage);
    }

    return (
        <div className="admin">

            <aside className="menu-admin">

                <div className="identite-application">
                    <h2>Gestion académique</h2>
                    <p className="menu-sous-titre">
                        ESPACE ADMINISTRATEUR
                    </p>
                </div>

                <nav className="navigation-admin">

                    <button
                        type="button"
                        className={pageActive === 'Tableau de bord' ? 'menu-bouton actif' : 'menu-bouton'}
                        onClick={function () {
                            changerPage('Tableau de bord');
                        }}
                    >
                        <span>▦</span> Tableau de bord
                    </button>

                    <button
                        type="button"
                        className={pageActive === 'Étudiants' ? 'menu-bouton actif' : 'menu-bouton'}
                        onClick={function () {
                            changerPage('Étudiants');
                        }}
                    >
                        <span>🎓</span> Étudiants
                    </button>

                    <button
                        type="button"
                        className={pageActive === 'Modules' ? 'menu-bouton actif' : 'menu-bouton'}
                        onClick={function () {
                            changerPage('Modules');
                        }}
                    >
                        <span>📚</span> Modules
                    </button>
                   <button
    type="button"
    className={pageActive === 'Filières' ? 'menu-bouton actif' : 'menu-bouton'}
    onClick={function () {
        changerPage('Filières');
    }}
>
    <span>🎓</span> Filières
</button>

                    <button
                        type="button"
                        className={pageActive === 'Semestres' ? 'menu-bouton actif' : 'menu-bouton'}
                        onClick={function () {
                            changerPage('Semestres');
                        }}
                    >
                        <span>📅</span> Semestres
                    </button>

                    <button
                        type="button"
                        className={pageActive === 'Utilisateurs' ? 'menu-bouton actif' : 'menu-bouton'}
                        onClick={function () {
                            changerPage('Utilisateurs');
                        }}
                    >
                        <span>👥</span> Utilisateurs et rôles
                    </button>

                    <button
                        type="button"
                        className={pageActive === 'Statistiques' ? 'menu-bouton actif' : 'menu-bouton'}
                        onClick={function () {
                            changerPage('Statistiques');
                        }}
                    >
                        <span>📊</span> Statistiques
                    </button>
                <button
                type="button"
                className={pageActive === 'Délibérations' ? 'menu-bouton actif' : 'menu-bouton'}
                onClick={function () {
                changerPage('Délibérations');
                }}>
                <span>📋</span> Délibérations 
                </button>
                <button
    type="button"
    className={pageActive === 'Bulletins PDF' ? 'menu-bouton actif' : 'menu-bouton'}
    onClick={function () {
        changerPage('Bulletins PDF');
    }}
>
    <span>📄</span> Bulletins PDF
</button>
                </nav>

                <div className="zone-deconnexion">
                    <button
                        type="button"
                        className="menu-bouton bouton-deconnexion"
                        onClick={props.onLogout}
                    >
                        <span>↪</span> Déconnexion
                    </button>
                </div>

            </aside>

            <main className="contenu-admin">
                {afficherContenu()}
            </main>

        </div>
    );
}

export default AccueilAdmin;

