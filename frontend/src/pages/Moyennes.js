

import React, { useState, useEffect } from 'react';
import './Moyennes.css';
import API_URL from '../api';

function Moyennes(props) {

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

            if (reponses.some(function (response) {
                return !response.ok;
            })) {
                throw new Error('Impossible de charger les données.');
            }

            return Promise.all(reponses.map(function (response) {
                return response.json();
            }));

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

    function obtenirNomEtudiant(id) {

        const etudiant = etudiants.find(function (e) {
            return e.id === id;
        });

        return etudiant
            ? etudiant.nom + ' ' + etudiant.prenom
            : 'Étudiant inconnu';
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

    function obtenirNomSemestre(id) {

        const semestre = semestres.find(function (s) {
            return s.id === id;
        });

        return semestre ? semestre.nom : 'Semestre ' + id;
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

        const listeSemestres = [];

        notes.forEach(function (note) {

            if (
                note.etudiant_id === idEtudiant &&
                !listeSemestres.includes(note.semestre_id)
            ) {
                listeSemestres.push(note.semestre_id);
            }

        });

        return listeSemestres;
    }

    return (

        <div className="page-moyennes">

            <div className="entete-moyennes">
                <div>
                    <h1>Calcul des moyennes</h1>
                    <p>Consulter les notes et les moyennes des étudiants.</p>
                </div>

                <span className="badge-role">Enseignant</span>
            </div>

            {chargement && (
                <p className="chargement-moyennes">
                    Chargement des données...
                </p>
            )}

            {erreur && (
                <p className="erreur-moyennes">{erreur}</p>
            )}

            {!chargement && !erreur && (

                <>

                    <div className="resume-moyennes">

                        <div className="icone-resume-moyennes">📊</div>

                        <div>
                            <h3>{notes.length}</h3>
                            <p>Notes enregistrées</p>
                        </div>

                    </div>

                    <div className="tableau-moyennes">

                        <h2>Liste des notes</h2>

                        {notes.length === 0 ? (

                            <p className="aucune-moyenne">
                                Aucune note enregistrée.
                            </p>

                        ) : (

                            <div className="table-moyennes">

                                <table>

                                    <thead>
                                        <tr>
                                            <th>Étudiant</th>
                                            <th>Module</th>
                                            <th>Coefficient</th>
                                            <th>Note / 20</th>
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

                                                    <td>
                                                        <span className="note-moyenne">
                                                            {note.note} / 20
                                                        </span>
                                                    </td>

                                                </tr>

                                            );

                                        })}

                                    </tbody>

                                </table>

                            </div>

                        )}

                    </div>

                    <div className="cartes-moyennes">

                        <h2>Moyenne par étudiant et par semestre</h2>

                        <div className="conteneur-cartes-moyennes">

                            {etudiants.map(function (etudiant) {

                                const listeSemestres =
                                    obtenirSemestresEtudiant(etudiant.id);

                                if (listeSemestres.length === 0) {
                                    return null;
                                }

                                return listeSemestres.map(function (idSemestre) {

                                    const moyenne = Number(
                                        calculerMoyenne(etudiant.id, idSemestre)
                                    );

                                    return (

                                        <div
                                            className="carte-moyenne"
                                            key={etudiant.id + '-' + idSemestre}
                                        >

                                            <div className="entete-carte-moyenne">
                                                <div className="icone-etudiant-moyenne">
                                                    👤
                                                </div>

                                                <div>
                                                    <h3>
                                                        {etudiant.nom} {etudiant.prenom}
                                                    </h3>

                                                    <p>
                                                        {obtenirNomSemestre(idSemestre)}
                                                    </p>
                                                </div>
                                            </div>

                                            <div className="resultat-moyenne">
                                                <span>Moyenne générale</span>

                                                <strong className={
                                                    moyenne >= 10
                                                        ? 'moyenne-admise'
                                                        : 'moyenne-faible'
                                                }>
                                                    {moyenne.toFixed(2)} / 20
                                                </strong>
                                            </div>

                                            <div className="barre-moyenne">
                                                <div
                                                    className="progression-moyenne"
                                                    style={{
                                                        width: Math.min(
                                                            Math.max(moyenne, 0),
                                                            20
                                                        ) / 20 * 100 + '%'
                                                    }}
                                                ></div>
                                            </div>

                                        </div>

                                    );

                                });

                            })}

                        </div>

                    </div>

                </>

            )}

        </div>

    );

}

export default Moyennes;
