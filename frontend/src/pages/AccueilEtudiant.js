import React, { useState } from 'react';
import './AccueilEtudiant.css';

import TableauDeBordEtudiant from './TableauDeBordEtudiant';
import MesNotes from './MesNotes';
import MesMoyennes from './MesMoyennes';
import MesBulletins from './MesBulletins';
import NotificationsEtudiant from './NotificationsEtudiant';

function AccueilEtudiant(props) {

    const [pageActive, setPageActive] = useState('Tableau de bord');

    function afficherContenu() {

        if (pageActive === 'Tableau de bord') {
            return (
                <TableauDeBordEtudiant
                    token={props.token}
                    changerPage={setPageActive}
                />
            );
        }

        if (pageActive === 'Mes notes') {
            return <MesNotes token={props.token} />;
        }

        if (pageActive === 'Mes moyennes') {
            return <MesMoyennes token={props.token} />;
        }

        if (pageActive === 'Mes bulletins') {
            return <MesBulletins token={props.token} />;
        }


        return null;
    }

    function changerPage(nomPage) {
        setPageActive(nomPage);
    }

    return (
        <div className="etudiant">

            <aside className="menu-etudiant">

                <div className="identite-application">
                    <h2>Gestion des notes et bulletins</h2>

                    <p className="menu-sous-titre">
                        ESPACE ÉTUDIANT
                    </p>
                </div>

                <nav className="navigation-etudiant">

                    <button
                        className={
                            pageActive === 'Tableau de bord'
                                ? 'menu-bouton actif'
                                : 'menu-bouton'
                        }
                        onClick={function () {
                            changerPage('Tableau de bord');
                        }}
                    >
                        <span>▦</span>
                        Tableau de bord
                    </button>

                    <button
                        className={
                            pageActive === 'Mes notes'
                                ? 'menu-bouton actif'
                                : 'menu-bouton'
                        }
                        onClick={function () {
                            changerPage('Mes notes');
                        }}
                    >
                        <span>▤</span>
                        Mes notes
                    </button>

                    <button
                        className={
                            pageActive === 'Mes moyennes'
                                ? 'menu-bouton actif'
                                : 'menu-bouton'
                        }
                        onClick={function () {
                            changerPage('Mes moyennes');
                        }}
                    >
                        <span>▥</span>
                        Mes moyennes
                    </button>

                    <button
                        className={
                            pageActive === 'Mes bulletins'
                                ? 'menu-bouton actif'
                                : 'menu-bouton'
                        }
                        onClick={function () {
                            changerPage('Mes bulletins');
                        }}
                    >
                        <span>▧</span>
                        Mes bulletins
                    </button>

                   
                </nav>

                <div className="zone-deconnexion">

                    <button
                        className="bouton-deconnexion"
                        onClick={props.onLogout}
                    >
                        <span>↪</span>
                        Déconnexion
                    </button>

                </div>

            </aside>

            <main className="contenu-etudiant">
                {afficherContenu()}
            </main>

        </div>
    );
}

export default AccueilEtudiant;
