
import React, { useState, useEffect } from 'react';
import './Delibrations.css';
import API_URL from '../api';

function Delibrations(props) {

    const [notes, setNotes] = useState([]);
    const [etudiants, setEtudiants] = useState([]);
    const [modules, setModules] = useState([]);
    const [semestres, setSemestres] = useState([]);

    const [semestreSelectionne, setSemestreSelectionne] = useState('');
    const [deliberationsLancees, setDeliberationsLancees] = useState(false);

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

    function lancerDeliberations() {
        setDeliberationsLancees(true);
    }

    function obtenirEtudiantsDuSemestre() {

        return etudiants.filter(function (etudiant) {

            return notes.some(function (note) {
                return String(note.etudiant_id) === String(etudiant.id) &&
                       String(note.semestre_id) === String(semestreSelectionne);
            });

        });
    }

    function changerSemestre(valeur) {
        setSemestreSelectionne(valeur);
        setDeliberationsLancees(false);
    }

    const listeEtudiants = obtenirEtudiantsDuSemestre();

    const nombreValides = listeEtudiants.filter(function (etudiant) {
        return calculerMoyenne(etudiant.id, semestreSelectionne) >= 10;
    }).length;

    const nombreNonValides = listeEtudiants.length - nombreValides;

    return (
        <div className="page-deliberations">

            <div className="entete-deliberations">
                <div>
                    <h1>Délibérations</h1>
                    <p>Consulter les résultats et les décisions des étudiants.</p>
                </div>

                <span className="badge-role">Administrateur</span>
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

                <>
                    <div className="tableau-deliberations">

                        <div className="titre-tableau-deliberations">
                            <div>
                                <h2>Préparation des délibérations</h2>
                                <p>Choisissez un semestre pour consulter les résultats.</p>
                            </div>
                        </div>

                        <div className="selection-semestre">
                            <label htmlFor="semestre-deliberation">
                                Choisir un semestre :
                            </label>

                            <select
                                id="semestre-deliberation"
                                value={semestreSelectionne}
                                onChange={function (event) {
                                    changerSemestre(event.target.value);
                                }}
                            >
                                <option value="">-- Sélectionner un semestre --</option>

                                {semestres.map(function (semestre) {
                                    return (
                                        <option key={semestre.id} value={semestre.id}>
                                            {semestre.nom}
                                        </option>
                                    );
                                })}
                            </select>
                        </div>

                        <button
                            type="button"
                            className="bouton-lancer-deliberations"
                            disabled={!semestreSelectionne}
                            onClick={lancerDeliberations}
                        >
                            Lancer les délibérations
                        </button>

                    </div>

                    {deliberationsLancees && (

                        <div className="tableau-deliberations">

                            <div className="titre-tableau-deliberations">
                                <div>
                                    <h2>Résultats des étudiants</h2>
                                    <p>
                                        {obtenirNomSemestre(semestreSelectionne)}
                                    </p>
                                </div>

                                <span className="nombre-resultats">
                                    {listeEtudiants.length} étudiant(s)
                                </span>
                            </div>

                            <div className="resume-deliberations">
                                <div>
                                    <h3>{nombreValides}</h3>
                                    <p>Étudiants validés</p>
                                </div>

                                <div>
                                    <h3>{nombreNonValides}</h3>
                                    <p>Étudiants non validés</p>
                                </div>
                            </div>

                            {listeEtudiants.length === 0 ? (

                                <p className="aucun-resultat">
                                    Aucun résultat disponible pour ce semestre.
                                </p>

                            ) : (

                                <div className="tableau-deliberations-scroll">

                                    <table>
                                        <thead>
                                            <tr>
                                                <th>Étudiant</th>
                                                <th>Moyenne générale</th>
                                                <th>Décision</th>
                                            </tr>
                                        </thead>

                                        <tbody>
                                            {listeEtudiants.map(function (etudiant) {

                                                const moyenne = calculerMoyenne(
                                                    etudiant.id,
                                                    semestreSelectionne
                                                );

                                                const decision = obtenirDecision(moyenne);

                                                return (
                                                    <tr key={etudiant.id}>

                                                        <td className="nom-etudiant-deliberation">
                                                            {etudiant.nom} {etudiant.prenom}
                                                        </td>

                                                        <td>
                                                            {moyenne === null
                                                                ? '—'
                                                                : moyenne.toFixed(2) + ' / 20'}
                                                        </td>

                                                        <td>
                                                            <span className={
                                                                moyenne >= 10
                                                                    ? 'decision-validee'
                                                                    : 'decision-non-validee'
                                                            }>
                                                                {decision}
                                                            </span>
                                                        </td>

                                                    </tr>
                                                );
                                            })}
                                        </tbody>
                                    </table>

                                </div>
                            )}

                            <p className="note-deliberations">
                                Règle appliquée : une moyenne supérieure ou égale à 10/20
                                permet de valider le semestre.
                            </p>

                        </div>
                    )}

                </>
            )}

        </div>
    );
}

export default Delibrations;

