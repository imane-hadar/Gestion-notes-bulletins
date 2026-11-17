
import React, { useState } from 'react';
import './MesBulletins.css';

function MesBulletins() {

    const [bulletins] = useState([
        {
            id: 1,
            semestre: 'S3',
            date: '15/06/2026'
        },
        {
            id: 2,
            semestre: 'S4',
            date: '20/07/2026'
        },
        {
            id: 3,
            semestre: 'S5',
            date: '17/11/2026'
        }
    ]);

    function telechargerBulletin(bulletin) {
        alert('Le bulletin du semestre ' +
            bulletin.semestre +
            ' sera disponible après la connexion avec Laravel.');
    }

    return (
        <div className="page-bulletins-etudiant">

            <h1>Mes bulletins</h1>

            <p>Consulter et télécharger vos bulletins.</p>

            <div className="tableau-bulletins-etudiant">

                <h2>Liste de mes bulletins</h2>

                <table>
                    <thead>
                        <tr>
                            <th>Semestre</th>
                            <th>Date de publication</th>
                            <th>Action</th>
                        </tr>
                    </thead>

                    <tbody>
                        {bulletins.map(function(bulletin) {
                            return (
                                <tr key={bulletin.id}>
                                    <td>{bulletin.semestre}</td>
                                    <td>{bulletin.date}</td>
                                    <td>
                                        <button
                                            type="button"
                                            onClick={function() {
                                                telechargerBulletin(bulletin);
                                            }}
                                        >
                                            Télécharger PDF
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

export default MesBulletins;
