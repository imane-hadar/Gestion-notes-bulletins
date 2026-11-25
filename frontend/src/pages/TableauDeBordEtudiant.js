import React from 'react';
import './TableauDeBordEtudiant.css';
import NotificationsEtudiant from './NotificationsEtudiant';

function TableauDeBordEtudiant(props) {

    return (
        <div className="tableau-bord-etudiant">


            <div className="entete-tableau-etudiant">

                <div>
                    <h1>Bienvenue dans votre espace étudiant</h1>

                    <p>
                        Consultez vos résultats, vos moyennes et vos bulletins.
                    </p>
                </div>

                <span className="badge-role">
                    Étudiant
                </span>

            </div>

            <div className="section-cartes-etudiant">

                <h2 className="titre-section-etudiant">
                    Mon espace académique
                </h2>

                <div className="cartes-etudiant">

                    <button
                        type="button"
                        className="carte-etudiant"
                        onClick={function () {
                            props.changerPage('Mes notes');
                        }}
                    >
                        <div className="icone-carte-etudiant">
                            📝
                        </div>

                        <h3>Mes notes</h3>

                        <p>
                            Consulter les notes obtenues dans mes modules.
                        </p>

                        <span>Consulter mes notes →</span>
                    </button>

                    <button
                        type="button"
                        className="carte-etudiant"
                        onClick={function () {
                            props.changerPage('Mes moyennes');
                        }}
                    >
                        <div className="icone-carte-etudiant">
                            📊
                        </div>

                        <h3>Mes moyennes</h3>

                        <p>
                            Suivre mes moyennes et mes résultats par semestre.
                        </p>

                        <span>Consulter mes moyennes →</span>
                    </button>

                    <button
                        type="button"
                        className="carte-etudiant"
                        onClick={function () {
                            props.changerPage('Mes bulletins');
                        }}
                    >
                        <div className="icone-carte-etudiant">
                            📄
                        </div>

                        <h3>Mes bulletins</h3>

                        <p>
                            Consulter et télécharger mes bulletins PDF.
                        </p>

                        <span>Accéder aux bulletins →</span>
                    </button>

                </div>

            </div>

            <div className="notifications-tableau-etudiant">

                <div className="entete-notifications-etudiant">

                    <div>
                        <h2>Notifications récentes</h2>
                        <p>Les dernières informations concernant mes résultats.</p>
                    </div>

                    <button
                        type="button"
                        onClick={function () {
                            props.changerPage('Notifications');
                        }}
                    >
                        Voir tout →
                    </button>

                </div>

                <NotificationsEtudiant token={props.token} />

            </div>

        </div>
    );
}

export default TableauDeBordEtudiant;
