
import React, { useState } from 'react';
import './AccueilEnseignant.css';

import TableauDeBordEnseignant from './TableauDeBordEnseignant';
import GestionNotes from './GestionNotes';
import MesModules from './MesModules';
import Moyennes from './Moyennes';
import Delibrations from './Delibrations';
import BulletinsPDF from './BulletinsPDF';

function AccueilEnseignant(props) {

    const [pageActive, setPageActive] = useState('Tableau de bord');

    function afficherContenu() {

        if (pageActive === 'Tableau de bord') {
            return (
                <TableauDeBordEnseignant
                    token={props.token}
                    changerPage={setPageActive}
                />
            );
        }

        if (pageActive === 'Mes modules') {
            return <MesModules token={props.token} />;
        }

        if (pageActive === 'Gestion des notes') {
            return <GestionNotes token={props.token} />;
        }

        if (pageActive === 'Moyennes') {
            return <Moyennes token={props.token} />;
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
        <div className="enseignant">

            <aside className="menu-enseignant">

                <div className="identite-application">
                    <h2>Gestion académique</h2>
                    <p className="menu-sous-titre">
                        ESPACE ENSEIGNANT
                    </p>
                </div>

                <nav className="navigation-enseignant">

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
                        className={pageActive === 'Mes modules' ? 'menu-bouton actif' : 'menu-bouton'}
                        onClick={function () {
                            changerPage('Mes modules');
                        }}
                    >
                        <span>📚</span> Mes modules
                    </button>

                    <button
                        type="button"
                        className={pageActive === 'Gestion des notes' ? 'menu-bouton actif' : 'menu-bouton'}
                        onClick={function () {
                            changerPage('Gestion des notes');
                        }}
                    >
                        <span>📝</span> Gestion des notes
                    </button>

                    <button
                        type="button"
                        className={pageActive === 'Moyennes' ? 'menu-bouton actif' : 'menu-bouton'}
                        onClick={function () {
                            changerPage('Moyennes');
                        }}
                    >
                        <span>📊</span> Moyennes
                    </button>

                    <button
                        type="button"
                        className={pageActive === 'Délibérations' ? 'menu-bouton actif' : 'menu-bouton'}
                        onClick={function () {
                            changerPage('Délibérations');
                        }}
                    >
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

            <main className="contenu-enseignant">
                {afficherContenu()}
            </main>

        </div>
    );
}

export default AccueilEnseignant;


