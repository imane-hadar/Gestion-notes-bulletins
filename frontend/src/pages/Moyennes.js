
import React, { useState, useEffect } from 'react';
import './Moyennes.css';
import API_URL from '../api';

function Moyennes(props) {

    const [notes, setNotes] = useState([]);
    const [etudiants, setEtudiants] = useState([]);
    const [modules, setModules] = useState([]);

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

    return (

        <div className="page-moyennes">

            <div className="entete-moyennes">
                <div>
                    <h1>Consultation des notes</h1>
                    <p>
                        Consulter les notes des étudiants dans vos modules.
                    </p>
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

                </>

            )}

        </div>

    );

}

export default Moyennes;
