import React from 'react';
import './TableauDeBordEnseignant.css';

function TableauDeBordEnseignant(props) {

    return (
        <div className="tableau-bord-enseignant">


            <div className="entete-tableau-enseignant">

                <div>
                    <h1>Bienvenue dans votre espace enseignant</h1>

                    <p>
                        Gérez vos modules, les notes et les résultats des étudiants.
                    </p>
                </div>

                <span className="badge-role">
                    Enseignant
                </span>

            </div>

            <div className="section-cartes-enseignant">

                <h2 className="titre-section-enseignant">
                    Mon espace de travail
                </h2>

                <div className="cartes-enseignant">

                    <button
                        type="button"
                        className="carte-enseignant"
                        onClick={function () {
                            props.changerPage('Mes modules');
                        }}
                    >
                        <div className="icone-carte-enseignant">📚</div>

                        <h3>Mes modules</h3>

                        <p>Consulter les modules disponibles.</p>

                        <span>Accéder aux modules →</span>
                    </button>

                    <button
                        type="button"
                        className="carte-enseignant"
                        onClick={function () {
                            props.changerPage('Gestion des notes');
                        }}
                    >
                        <div className="icone-carte-enseignant">📝</div>

                        <h3>Gestion des notes</h3>

                        <p>Saisir et modifier les notes des étudiants.</p>

                        <span>Gérer les notes →</span>
                    </button>

                    <button
                        type="button"
                        className="carte-enseignant"
                        onClick={function () {
                            props.changerPage('Moyennes');
                        }}
                    >
                        <div className="icone-carte-enseignant">📊</div>

                        <h3>Moyennes</h3>

                        <p>Consulter les moyennes par étudiant et semestre.</p>

                        <span>Consulter les moyennes →</span>
                    </button>

                    

                </div>

            </div>

           

        </div>
    );
}

export default TableauDeBordEnseignant;
