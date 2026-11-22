
import React, { useState, useEffect } from 'react';
import './Moyennes.css';

function Moyennes(props) {

    const [notes, setNotes] = useState([]);
    const [etudiants, setEtudiants] = useState([]);
    const [modules, setModules] = useState([]);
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
            })
        ])
        .then(function (reponses) {
            if (!reponses[0].ok || !reponses[1].ok || !reponses[2].ok) {
                throw new Error('Impossible de charger les données.');
            }

            return Promise.all([
                reponses[0].json(),
                reponses[1].json(),
                reponses[2].json()
            ]);
        })
        .then(function (donnees) {
            setNotes(donnees[0]);
            setEtudiants(donnees[1]);
            setModules(donnees[2]);
            setChargement(false);
        })
        .catch(function (error) {
            setErreur(error.message);
            setChargement(false);
        });
    }, [props.token]);

    function obtenirNomEtudiant(id) {
        const etudiant = etudiants.find(function (e) {
            return e.id === id;
        });

        if (etudiant) {
            return etudiant.nom + ' ' + etudiant.prenom;
        }

        return 'Étudiant inconnu';
    }

    function obtenirNomModule(id) {
        const module = modules.find(function (m) {
            return m.id === id;
        });

        return module ? module.nom : 'Module inconnu';
    }

    function obtenirCoefficient(id) {
        const module = modules.find(function (m) {
            return m.id === id;
        });

        return module ? Number(module.coefficient) : 1;
    }

    function calculerMoyenne(idEtudiant, idSemestre) {

        const notesEtudiant = notes.filter(function (note) {
            return note.etudiant_id === idEtudiant &&
                   note.semestre_id === idSemestre;
        });

        if (notesEtudiant.length === 0) {
            return '0.00';
        }

        let total = 0;
        let totalCoefficients = 0;

        notesEtudiant.forEach(function (note) {
            const coefficient = obtenirCoefficient(note.module_id);

            total += Number(note.note) * coefficient;
            totalCoefficients += coefficient;
        });

        if (totalCoefficients === 0) {
            return '0.00';
        }

        return (total / totalCoefficients).toFixed(2);
    }

    function obtenirSemestresEtudiant(idEtudiant) {
        const semestres = [];

        notes.forEach(function (note) {
            if (note.etudiant_id === idEtudiant &&
                !semestres.includes(note.semestre_id)) {
                semestres.push(note.semestre_id);
            }
        });

        return semestres;
    }

    return (
        <div className="page-moyennes">

            <h1>Calcul des moyennes</h1>
            <p>Consulter les notes et les moyennes des étudiants.</p>

            {chargement && <p>Chargement des données...</p>}

            {erreur && (
                <p className="erreur-moyennes">{erreur}</p>
            )}

            {!chargement && !erreur && (
                <>
                    <div className="tableau-moyennes">

                        <h2>Liste des notes</h2>

                        {notes.length === 0 ? (
                            <p>Aucune note enregistrée.</p>
                        ) : (
                            <table>
                                <thead>
                                    <tr>
                                        <th>Étudiant</th>
                                        <th>Module</th>
                                        <th>Coefficient</th>
                                        <th>Note</th>
                                    </tr>
                                </thead>

                                <tbody>
                                    {notes.map(function (note) {
                                        return (
                                            <tr key={note.id}>
                                                <td>
                                                    {obtenirNomEtudiant(note.etudiant_id)}
                                                </td>
                                                <td>
                                                    {obtenirNomModule(note.module_id)}
                                                </td>
                                                <td>
                                                    {obtenirCoefficient(note.module_id)}
                                                </td>
                                                <td>{note.note}/20</td>
                                            </tr>
                                        );
                                    })}
                                </tbody>
                            </table>
                        )}

                    </div>

                    <div className="cartes-moyennes">

                        <h2>Moyenne par étudiant et par semestre</h2>

                        {etudiants.map(function (etudiant) {
                            const semestres = obtenirSemestresEtudiant(etudiant.id);

                            if (semestres.length === 0) {
                                return null;
                            }

                            return semestres.map(function (idSemestre) {
                                return (
                                    <div
                                        className="carte-moyenne"
                                        key={etudiant.id + '-' + idSemestre}
                                    >
                                        <h3>
                                            {etudiant.nom} {etudiant.prenom}
                                        </h3>

                                        <p>Semestre : {idSemestre}</p>

                                        <p>
                                            Moyenne :
                                            <strong>
                                                {' '}
                                                {calculerMoyenne(
                                                    etudiant.id,
                                                    idSemestre
                                                )}/20
                                            </strong>
                                        </p>
                                    </div>
                                );
                            });
                        })}

                    </div>
                </>
            )}

        </div>
    );
}

export default Moyennes;


