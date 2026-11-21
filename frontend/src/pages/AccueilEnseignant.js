
import React, { useState } from 'react';
import './AccueilEnseignant.css';

import TableauDeBordEnseignant from './TableauDeBordEnseignant';
import GestionNotes from './GestionNotes';
import MesModules from './MesModules';
import Moyennes from './Moyennes';
import Delibrations from './Delibrations';
import BulletinsPDF from './BulletinsPDF';
import NotificationsEnseignant from './NotificationsEnseignant';

function AccueilEnseignant(props) {

    const [pageActive, setPageActive] = useState('Tableau de bord');

    function AfficherContenu() {

        if (pageActive === 'Tableau de bord') {
            return <TableauDeBordEnseignant token={props.token} />;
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

        if (pageActive === 'Notifications') {
            return <NotificationsEnseignant token={props.token} />;
        }

        return null;
    }

    return (
        <div className="enseignant">

            <div className="menu-enseignant">

                <h2>Gestion des notes et bulletins</h2>

                <p className="menu-sous-titre">
                    ESPACE ENSEIGNANT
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
                        setPageActive('Mes modules');
                    }}
                >
                    Mes modules
                </button>

                <button
                    className="menu-bouton"
                    onClick={function () {
                        setPageActive('Gestion des notes');
                    }}
                >
                    Gestion des notes
                </button>

                <button
                    className="menu-bouton"
                    onClick={function () {
                        setPageActive('Moyennes');
                    }}
                >
                    Moyennes
                </button>

                <button
                    className="menu-bouton"
                    onClick={function () {
                        setPageActive('Délibérations');
                    }}
                >
                    Délibérations
                </button>

                <button
                    className="menu-bouton"
                    onClick={function () {
                        setPageActive('Bulletins PDF');
                    }}
                >
                    Bulletins PDF
                </button>

                <button
                    className="menu-bouton"
                    onClick={function () {
                        setPageActive('Notifications');
                    }}
                >
                    Notifications
                </button>

                <hr className="menu-separation" />

                <button
                    className="menu-bouton"
                    onClick={props.onLogout}
                >
                    Déconnexion
                </button>

            </div>

            <div className="contenu-enseignant">
                {AfficherContenu()}
            </div>

        </div>
    );
}

export default AccueilEnseignant;
