
import React, { useState } from 'react';
import './Delibrations.css';

function Delibrations() {

    const [etudiants] = useState([
        {
            id: 1,
            nom: 'Alice',
            semestre: 'S5',
            moyenne: 15.50
        },
        {
            id: 2,
            nom: 'Bob',
            semestre: 'S5',
            moyenne: 11.25
        },
        {
            id: 3,
            nom: 'Sara',
            semestre: 'S5',
            moyenne: 8.75
        }
    ]);

    function obtenirDecision(moyenne) {
        if (moyenne >= 10) {
            return 'Validé';
        } else {
            return 'Non validé';
        }
    }

    return (
        <div className="page-deliberations">

            <h1>Délibérations</h1>

            <p>Consulter les résultats et les décisions des étudiants.</p>

            <div className="tableau-deliberations">

                <h2>Résultats des étudiants</h2>

                <table>
                    <thead>
                        <tr>
                            <th>Étudiant</th>
                            <th>Semestre</th>
                            <th>Moyenne générale</th>
                            <th>Décision</th>
                        </tr>
                    </thead>

                    <tbody>
                        {etudiants.map(function(etudiant) {
                            return (
                                <tr key={etudiant.id}>
                                    <td>{etudiant.nom}</td>
                                    <td>{etudiant.semestre}</td>
                                    <td>{etudiant.moyenne}/20</td>
                                    <td>
                                        <span className={
                                            etudiant.moyenne >= 10
                                                ? 'decision-validee'
                                                : 'decision-non-validee'
                                        }>
                                            {obtenirDecision(etudiant.moyenne)}
                                        </span>
                                    </td>
                                </tr>
                            );
                        })}
                    </tbody>
                </table>

            </div>

        </div>
    );
}

export default Delibrations;
