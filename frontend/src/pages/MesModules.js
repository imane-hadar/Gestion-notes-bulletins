
import React, { useState, useEffect } from 'react';
import './MesModules.css';
import API_URL from '../api';

function MesModules(props) {

    const [modules, setModules] = useState([]);
    const [chargement, setChargement] = useState(true);
    const [erreur, setErreur] = useState('');

    useEffect(function () {

        fetch(API_URL + '/modules', {
            method: 'GET',
            headers: {
                'Accept': 'application/json',
                'Authorization': 'Bearer ' + props.token
            }
        })
        .then(function (response) {

            if (!response.ok) {
                throw new Error('Impossible de charger les modules.');
            }

            return response.json();
        })
        .then(function (donnees) {

            const liste = donnees.map(function (module) {

                return {
                    id: module.id,
                    nom: module.nom,
                    code: module.code,
                    coefficient: module.coefficient,
                    semestre: module.semestre
                        ? module.semestre.nom
                        : 'Non défini'
                };

            });

            setModules(liste);
            setChargement(false);

        })
        .catch(function (error) {

            setErreur(error.message);
            setChargement(false);

        });

    }, [props.token]);

    return (

        <div className="page-modules">

            <h1>Mes modules 📚</h1>

            <p>Consulter les modules disponibles dans le système.</p>

            <div className="liste-modules">

                <h2>Liste des modules</h2>

                <div className="resume-modules">
                    <div>
                        <h3>{modules.length}</h3>
                        <p>Modules disponibles</p>
                    </div>
                </div>

                {chargement && (
                    <p>Chargement des modules...</p>
                )}

                {erreur && (
                    <p className="erreur-modules">{erreur}</p>
                )}

                {!chargement && !erreur && modules.length === 0 && (
                    <p>Aucun module disponible.</p>
                )}

                {!chargement && !erreur && modules.length > 0 && (

                    <table>

                        <thead>
                            <tr>
                                <th>Code</th>
                                <th>Nom du module</th>
                                <th>Coefficient</th>
                                <th>Semestre</th>
                            </tr>
                        </thead>

                        <tbody>

                            {modules.map(function (module) {

                                return (

                                    <tr key={module.id}>

                                        <td>{module.code}</td>

                                        <td>{module.nom}</td>

                                        <td>{module.coefficient}</td>

                                        <td>{module.semestre}</td>

                                    </tr>

                                );

                            })}

                        </tbody>

                    </table>

                )}

            </div>

        </div>

    );

}

export default MesModules;

