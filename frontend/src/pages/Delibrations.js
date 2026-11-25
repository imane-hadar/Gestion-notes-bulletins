

import React, { useState, useEffect } from 'react';
import './Delibrations.css';
import API_URL from '../api';

function Delibrations(props) {

    const [notes, setNotes] = useState([]);
    const [etudiants, setEtudiants] = useState([]);
    const [modules, setModules] = useState([]);
    const [semestres, setSemestres] = useState([]);
    const [chargement, setChargement] = useState(true);
    const [erreur, setErreur] = useState('');

    useEffect(function () {

        Promise.all([
            fetch(API_URL + '/notes', {
                headers: {
                    'Accept': 'application/json',
                    'Authorization': 'Bearer ' + props.token
                }
            }),
            fetch(API_URL + '/etudiants', {
                headers: {
                    'Accept': 'application/json',
                    'Authorization': 'Bearer ' + props.token
                }
            }),
            fetch(API_URL + '/modules', {
                headers: {
                    'Accept': 'application/json',
                    'Authorization': 'Bearer ' + props.token
                }
            }),
            fetch(API_URL + '/semestres', {
                headers: {
                    'Accept': 'application/json',
                    'Authorization': 'Bearer ' + props.token
                }
            })
        ])
        .then(function (reponses) {

            for (let i = 0; i < reponses.length; i++) {
                if (!reponses[i].ok) {
                    throw new Error('Impossible de charger les données.');
                }
            }

            return Promise.all([
                reponses[0].json(),
                reponses[1].json(),
                reponses[2].json(),
                reponses[3].json()
            ]);
        })
        .then(function (donnees) {
            setNotes(donnees[0]);
            setEtudiants(donnees[1]);
            setModules(donnees[2]);
            setSemestres(donnees[3]);
            setChargement(false);
        })
        .catch(function (error) {
            setErreur(error.message);
            setChargement(false);
        });

    }, [props.token]);

    function obtenirCoefficient(idModule) {

        const module = modules.find(function (m) {
            return String(m.id) === String(idModule);
        });

        return module ? Number(module.coefficient) : 1;
    }

    function calculerMoyenne(idEtudiant, idSemestre) {

        const notesEtudiant = notes.filter(function (note) {
            return String(note.etudiant_id) === String(idEtudiant) &&
                   String(note.semestre_id) === String(idSemestre);
        });

        if (notesEtudiant.length === 0) {
            return null;
        }

        let total = 0;
        let totalCoefficients = 0;

        notesEtudiant.forEach(function (note) {

            const coefficient = obtenirCoefficient(note.module_id);

            total += Number(note.note) * coefficient;
            totalCoefficients += coefficient;
        });

        if (totalCoefficients === 0) {
            return null;
        }

        return total / totalCoefficients;
    }

    function obtenirDecision(moyenne) {

        if (moyenne === null) {
            return 'Non calculée';
        }

        if (moyenne >= 10) {
            return 'Validé(e)';
        }

        return 'Non validé(e)';
    }

    function obtenirNomSemestre(idSemestre) {

        const semestre = semestres.find(function (s) {
            return String(s.id) === String(idSemestre);
        });

        return semestre ? semestre.nom : 'Semestre ' + idSemestre;
    }

    return (
        <div className="page-deliberations">

            <div className="entete-deliberations">
                <div>
                    <h1>Délibérations</h1>
                    <p>Consulter les résultats et les décisions des étudiants.</p>
                </div>

                <span className="badge-role">Enseignant</span>
            </div>

            {chargement && (
                <p className="chargement-deliberations">
                    Chargement des résultats...
                </p>
            )}

            {erreur && (
                <p className="erreur-deliberations">{erreur}</p>
            )}

            {!chargement && !erreur && (

                <div className="tableau-deliberations">

                    <div className="titre-tableau-deliberations">
                        <div>
                            <h2>Résultats des étudiants</h2>
                            <p>Résultats calculés à partir des notes enregistrées.</p>
                        </div>

                        <span className="nombre-resultats">
                            {notes.length} note(s)
                        </span>
                    </div>

                    {notes.length === 0 ? (

                        <p className="aucun-resultat">
                            Aucune note enregistrée pour le moment.
                        </p>

                    ) : (

                        <div className="tableau-deliberations-scroll">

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
                                    {etudiants.map(function (etudiant) {

                                        const sesSemestres = [];

                                        notes.forEach(function (note) {

                                            if (
                                                String(note.etudiant_id) === String(etudiant.id) &&
                                                !sesSemestres.some(function (id) {
                                                    return String(id) === String(note.semestre_id);
                                                })
                                            ) {
                                                sesSemestres.push(note.semestre_id);
                                            }
                                        });

                                        return sesSemestres.map(function (idSemestre) {

                                            const moyenne = calculerMoyenne(
                                                etudiant.id,
                                                idSemestre
                                            );

                                            const decision = obtenirDecision(moyenne);

                                            return (
                                                <tr key={etudiant.id + '-' + idSemestre}>

                                                    <td className="nom-etudiant-deliberation">
                                                        {etudiant.nom} {etudiant.prenom}
                                                    </td>

                                                    <td>
                                                        {obtenirNomSemestre(idSemestre)}
                                                    </td>

                                                    <td>
                                                        {moyenne === null
                                                            ? '—'
                                                            : moyenne.toFixed(2) + '/20'}
                                                    </td>

                                                    <td>
                                                        <span className={
                                                            moyenne === null
                                                                ? 'decision-non-calculee'
                                                                : moyenne >= 10
                                                                    ? 'decision-validee'
                                                                    : 'decision-non-validee'
                                                        }>
                                                            {decision}
                                                        </span>
                                                    </td>

                                                </tr>
                                            );
                                        });
                                    })}
                                </tbody>
                            </table>

                        </div>
                    )}
                </div>
            )}

        </div>
    );
}

export default Delibrations;
