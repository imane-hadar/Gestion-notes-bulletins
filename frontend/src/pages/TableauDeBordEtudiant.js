
import React from 'react';
import './TableauDeBordEtudiant.css';
import NotificationsEtudiant from './NotificationsEtudiant';

function TableauDeBordEtudiant(props) {

    return (
        <div className="tableau-bord-etudiant">

            <h1>Espace Étudiant</h1>

            <p className="bienvenue-etudiant">
                Bienvenue dans votre espace étudiant.
            </p>

            <div className="cartes-etudiant">

                <div
                    className="carte-etudiant"
                    onClick={function () {
                        props.changerPage('Mes notes');
                    }}
                >
                    <h3>📝 Mes notes</h3>
                    <p>Consulter mes notes</p>
                    <span>Accéder →</span>
                </div>

                <div
                    className="carte-etudiant"
                    onClick={function () {
                        props.changerPage('Mes moyennes');
                    }}
                >
                    <h3>📊 Mes moyennes</h3>
                    <p>Consulter mes moyennes</p>
                    <span>Accéder →</span>
                </div>

                <div
                    className="carte-etudiant"
                    onClick={function () {
                        props.changerPage('Mes bulletins');
                    }}
                >
                    <h3>📄 Mes bulletins</h3>
                    <p>Consulter et télécharger mes bulletins</p>
                    <span>Accéder →</span>
                </div>

            </div>

            <div className="notifications-tableau-etudiant">
                <h2>🔔 Notifications récentes</h2>
                <NotificationsEtudiant token={props.token} />
            </div>

        </div>
    );
}

export default TableauDeBordEtudiant;

