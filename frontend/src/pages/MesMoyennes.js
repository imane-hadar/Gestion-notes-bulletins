
import React, { useState } from 'react';
import './MesMoyennes.css';

function MesMoyennes() {

    const [moyennes] = useState([
        {
            id: 1,
            semestre: 'S3',
            moyenne: 13.50
        },
        {
            id: 2,
            semestre: 'S4',
            moyenne: 14.25
        },
        {
            id: 3,
            semestre: 'S5',
            moyenne: 15.00
        }
    ]);

    return (
        <div className="page-moyennes-etudiant">

            <h1>Mes moyennes</h1>

            <p>Consulter vos moyennes par semestre.</p>

            <div className="tableau-moyennes-etudiant">

                <h2>Mes résultats</h2>

                <table>
                    <thead>
                        <tr>
                            <th>Semestre</th>
                            <th>Moyenne générale</th>
                        </tr>
                    </thead>

                    <tbody>
                        {moyennes.map(function(element) {
                            return (
                                <tr key={element.id}>
                                    <td>{element.semestre}</td>
                                    <td>{element.moyenne}/20</td>
                                </tr>
                            );
                        })}
                    </tbody>
                </table>

            </div>

        </div>
    );
}

export default MesMoyennes;