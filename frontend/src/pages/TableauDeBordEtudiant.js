
import React, { useState } from 'react';
import './TableauDeBordEtudiant.css';

function TableauDeBordEtudiant() {

    const [statistiques] = useState({
        nombreModules: 6,
        nombreNotes: 8,
        moyenne: 14.50,
        semestre: 'S5'
    });

    return (
        <div className="dashboard-etudiant">

            <h1>Tableau de bord</h1>

            <p>Bienvenue dans votre espace étudiant.</p>

            <div className="cartes-etudiant">

                <div className="carte-etudiant">
                    <h3>Mes modules</h3>
                    <p>{statistiques.nombreModules}</p>
                </div>

                <div className="carte-etudiant">
                    <h3>Notes disponibles</h3>
                    <p>{statistiques.nombreNotes}</p>
                </div>

                <div className="carte-etudiant">
                    <h3>Moyenne générale</h3>
                    <p>{statistiques.moyenne}/20</p>
                </div>

                <div className="carte-etudiant">
                    <h3>Semestre actuel</h3>
                    <p>{statistiques.semestre}</p>
                </div>

            </div>

        </div>
    );
}

export default TableauDeBordEtudiant;
