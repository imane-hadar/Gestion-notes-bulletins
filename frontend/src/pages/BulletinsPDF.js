
import React, { useState } from 'react';
import './BulletinsPDF.css';

function BulletinsPDF() {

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

    function genererBulletin(etudiant) {
        alert('Le bulletin de ' + etudiant.nom +
            ' sera généré avec Laravel.');
    }

    return (
        <div className="page-bulletins">

            <h1>Bulletins PDF</h1>

            <p>Consulter et générer les bulletins des étudiants.</p>

            <div className="liste-bulletins">

                <h2>Liste des étudiants</h2>

                <table>
                    <thead>
                        <tr>
                            <th>Étudiant</th>
                            <th>Semestre</th>
                            <th>Moyenne</th>
                            <th>Action</th>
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
                                        <button
                                            type="button"
                                            onClick={function() {
                                                genererBulletin(etudiant);
                                            }}
                                        >
                                            Générer PDF
                                        </button>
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

export default BulletinsPDF;
