
import React, { useState, useEffect } from 'react';
import './Delibrations.css';

function Delibrations(props) {

    const [notes, setNotes] = useState([]);
    const [etudiants, setEtudiants] = useState([]);
    const [modules, setModules] = useState([]);
    const [semestres, setSemestres] = useState([]);
    const [chargement, setChargement] = useState(true);
    const [erreur, setErreur] = useState('');

    useEffect(function () {

        Promise.all([
            fetch('http://127.0.0.1:8000/api/notes', {
                headers: {
                    'Accept': 'application/json',
                    'Authorization': 'Bearer ' + props.token
                }
            }),
            fetch('http://127.0.0.1:8000/api/etudiants', {
                headers: {
                    'Accept': 'application/json',
                    'Authorization': 'Bearer ' + props.token
                }
            }),
            fetch('http://127.0.0.1:8000/api/modules', {
                headers: {
                    'Accept': 'application/json',
                    'Authorization': 'Bearer ' + props.token
                }
            }),
            fetch('http://127.0.0.1:8000/api/semestres', {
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
            return m.id === idModule;
        });

        return module ? Number(module.coefficient) : 1;
    }

    function calculerMoyenne(idEtudiant, idSemestre) {

        const notesEtudiant = notes.filter(function (note) {
            return note.etudiant_id === idEtudiant &&
                   note.semestre_id === idSemestre;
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
        if (moyenne >= 10) {
            return 'Validé(e)';
        }

        return 'Non validé(e)';
    }

    function obtenirNomSemestre(idSemestre) {
        const semestre = semestres.find(function (s) {
            return s.id === idSemestre;
        });

        return semestre ? semestre.nom : 'Semestre ' + idSemestre;
    }

    return (
        <div className="page-deliberations">

            <h1>Délibérations</h1>

            <p>Consulter les résultats et les décisions des étudiants.</p>

            {chargement && <p>Chargement des résultats...</p>}

            {erreur && (
                <p className="erreur-deliberations">{erreur}</p>
            )}

            {!chargement && !erreur && (
                <div className="tableau-deliberations">

                    <h2>Résultats des étudiants</h2>

                    {notes.length === 0 ? (
                        <p>Aucune note enregistrée pour le moment.</p>
                    ) : (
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
                                            note.etudiant_id === etudiant.id &&
                                            !sesSemestres.includes(note.semestre_id)
                                        ) {
                                            sesSemestres.push(note.semestre_id);
                                        }
                                    });

                                    return sesSemestres.map(function (idSemestre) {

                                        const moyenne = calculerMoyenne(
                                            etudiant.id,
                                            idSemestre
                                        );

                                        return (
                                            <tr key={etudiant.id + '-' + idSemestre}>
                                                <td>
                                                    {etudiant.nom} {etudiant.prenom}
                                                </td>

                                                <td>
                                                    {obtenirNomSemestre(idSemestre)}
                                                </td>

                                                <td>
                                                    {moyenne.toFixed(2)}/20
                                                </td>

                                                <td>
                                                    <span className={
                                                        moyenne >= 10
                                                            ? 'decision-validee'
                                                            : 'decision-non-validee'
                                                    }>
                                                        {obtenirDecision(moyenne)}
                                                    </span>
                                                </td>
                                            </tr>
                                        );
                                    });
                                })}
                            </tbody>
                        </table>
                    )}

                </div>
            )}

        </div>
    );
}

export default Delibrations;
