
import React from 'react';
import './TableauDeBordEnseignant.css';
import NotificationsEnseignant from './NotificationsEnseignant';

function TableauDeBordEnseignant(props) {

    return (
        <div className="tableau-bord-enseignant">

            <h1>Espace Enseignant</h1>

            <p className="bienvenue-enseignant">
                Bienvenue dans votre espace enseignant.
            </p>

            <div className="cartes-enseignant">

                <div
                    className="carte-enseignant"
                    onClick={function () {
                        props.changerPage('Mes modules');
                    }}
                >
                    <h3>📚 Mes modules</h3>
                    <p>Consulter mes modules</p>
                    <span>Accéder →</span>
                </div>

                <div
                    className="carte-enseignant"
                    onClick={function () {
                        props.changerPage('Gestion des notes');
                    }}
                >
                    <h3>📝 Gestion des notes</h3>
                    <p>Saisir et modifier les notes</p>
                    <span>Accéder →</span>
                </div>

                <div
                    className="carte-enseignant"
                    onClick={function () {
                        props.changerPage('Moyennes');
                    }}
                >
                    <h3>📊 Moyennes</h3>
                    <p>Consulter les moyennes</p>
                    <span>Accéder →</span>
                </div>

                <div
                    className="carte-enseignant"
                    onClick={function () {
                        props.changerPage('Délibérations');
                    }}
                >
                    <h3>⚖️ Délibérations</h3>
                    <p>Consulter les résultats</p>
                    <span>Accéder →</span>
                </div>

                <div
                    className="carte-enseignant"
                    onClick={function () {
                        props.changerPage('Bulletins PDF');
                    }}
                >
                    <h3>📄 Bulletins PDF</h3>
                    <p>Générer les bulletins</p>
                    <span>Accéder →</span>
                </div>

            </div>

            <div className="notifications-tableau">
                <h2>🔔 Notifications récentes</h2>
                <NotificationsEnseignant token={props.token} />
            </div>

        </div>
    );
}

export default TableauDeBordEnseignant;

