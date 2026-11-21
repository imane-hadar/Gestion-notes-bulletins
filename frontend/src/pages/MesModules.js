
import React, { useState,useEffect } from 'react';
import './MesModules.css';

function MesModules(props) {

    const [modules] = useState([
        {
            id: 1,
            nom: 'Programmation Web',
            code: 'PWD01',
            semestre: 'S5'
        },
        {
            id: 2,
            nom: 'Java',
            code: 'JAVA01',
            semestre: 'S5'
        },
        {
            id: 3,
            nom: 'Base de données',
            code: 'BD01',
            semestre: 'S5'
        }
    ]);
    

    return (
        <div className="page-modules">

            <h1>Mes modules</h1>

            <p>Consulter les modules qui me sont attribués.</p>

            <div className="liste-modules">

                <h2>Liste de mes modules</h2>

                <table>
                    <thead>
                        <tr>
                            <th>Nom du module</th>
                            <th>Code</th>
                            <th>Semestre</th>
                        </tr>
                    </thead>

                    <tbody>
                        {modules.map(function(module) {
                            return (
                                <tr key={module.id}>
                                    <td>{module.nom}</td>
                                    <td>{module.code}</td>
                                    <td>{module.semestre}</td>
                                </tr>
                            );
                        })}
                    </tbody>
                </table>

            </div>

        </div>
    );
}

export default MesModules;
