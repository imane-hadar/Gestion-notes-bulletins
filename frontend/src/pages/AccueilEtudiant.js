
import React, { useState } from 'react';
import './AccueilEtudiant.css';

import TableauDeBordEtudiant from './TableauDeBordEtudiant';
import MesNotes from './MesNotes';
import MesMoyennes from './MesMoyennes';
import MesBulletins from './MesBulletins';
import NotificationsEtudiant from './NotificationsEtudiant';

function AccueilEtudiant(props) {

    const [pageActive, setPageActive] = useState('Tableau de bord');

    function AfficherContenu() {

        if (pageActive === 'Tableau de bord') {
           return (<TableauDeBordEtudiant token={props.token}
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

    return (
        <div className="etudiant">

            <div className="menu-etudiant">

                <h2>Gestion des notes et bulletins</h2>

                <p className="menu-sous-titre">
                    ESPACE ÉTUDIANT
                </p>

                <button
                    onClick={function () {
                        setPageActive('Tableau de bord');
                    }}
                >
                    Tableau de bord
                </button>

                <button
                    onClick={function () {
                        setPageActive('Mes notes');
                    }}
                >
                    Mes notes
                </button>

                <button
                    onClick={function () {
                        setPageActive('Mes moyennes');
                    }}
                >
                    Mes moyennes
                </button>

                <button
                    onClick={function () {
                        setPageActive('Mes bulletins');
                    }}
                >
                    Mes bulletins
                </button>

                <hr className="menu-separation" />

                <button
                    className="menu-bouton"
                    onClick={props.onLogout}
                >
                    Déconnexion
                </button>

            </div>

            <div className="contenu-etudiant">
                {AfficherContenu()}
            </div>

        </div>
    );
}

export default AccueilEtudiant;
