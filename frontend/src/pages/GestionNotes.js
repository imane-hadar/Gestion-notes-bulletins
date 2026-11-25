

import React, { useState, useEffect } from 'react';
import './GestionNotes.css';
import API_URL from '../api';

function GestionNotes(props) {

    const [notes, setNotes] = useState([]);
    const [etudiants, setEtudiants] = useState([]);
    const [modules, setModules] = useState([]);

    const [etudiantSelectionne, setEtudiantSelectionne] = useState('');
    const [moduleSelectionne, setModuleSelectionne] = useState('');
    const [nouvelleNote, setNouvelleNote] = useState('');

    const [noteEnModification, setNoteEnModification] = useState(null);
    const [chargement, setChargement] = useState(true);
    const [erreur, setErreur] = useState('');

    const [message, setMessage] = useState('');
    const [typeMessage, setTypeMessage] = useState('');
    const [afficherFormulaire, setAfficherFormulaire] = useState(false);

    function afficherMessage(texte, type) {
        setMessage(texte);
        setTypeMessage(type);
    }

    useEffect(function () {

        if (message !== '') {

            const minuterie = setTimeout(function () {
                setMessage('');
                setTypeMessage('');
            }, 3000);

            return function () {
                clearTimeout(minuterie);
            };
        }

    }, [message]);

    function chargerDonnees() {

        const entetes = {
            'Accept': 'application/json',
            'Authorization': 'Bearer ' + props.token
        };

        Promise.all([
            fetch(API_URL + '/etudiants', { headers: entetes }),
            fetch(API_URL + '/modules', { headers: entetes }),
            fetch(API_URL + '/notes', { headers: entetes })
        ])
        .then(function (reponses) {

            if (reponses.some(function (r) {
                return !r.ok;
            })) {
                throw new Error('Erreur lors du chargement des données.');
            }

            return Promise.all(reponses.map(function (r) {
                return r.json();
            }));

        })
        .then(function (donnees) {

            setEtudiants(donnees[0]);
            setModules(donnees[1]);
            setNotes(donnees[2]);

            setChargement(false);
            setErreur('');

        })
        .catch(function (error) {

            setErreur(error.message);
            setChargement(false);

        });
    }

    useEffect(function () {
        chargerDonnees();
    }, [props.token]);

    function modifierNote(note) {

        setNoteEnModification(note);
        setNouvelleNote(note.note);
        setEtudiantSelectionne(String(note.etudiant_id));
        setModuleSelectionne(String(note.module_id));
        setAfficherFormulaire(true);
    }

    function annulerModification() {

        setNoteEnModification(null);
        setNouvelleNote('');
        setEtudiantSelectionne('');
        setModuleSelectionne('');
        setAfficherFormulaire(false);
    }

    function enregistrerNote(event) {

        event.preventDefault();

        if (
            etudiantSelectionne === '' ||
            moduleSelectionne === '' ||
            nouvelleNote === ''
        ) {
            afficherMessage('Veuillez remplir tous les champs.', 'erreur');
            return;
        }

        const moduleChoisi = modules.find(function (module) {
            return String(module.id) === moduleSelectionne;
        });

        if (!moduleChoisi || !moduleChoisi.semestre_id) {
            afficherMessage('Le semestre de ce module est introuvable.', 'erreur');
            return;
        }

        const valeur = Number(nouvelleNote);

        if (valeur < 0 || valeur > 20) {
            afficherMessage('La note doit être comprise entre 0 et 20.', 'erreur');
            return;
        }

        const donnees = {
            etudiant_id: Number(etudiantSelectionne),
            module_id: Number(moduleSelectionne),
            semestre_id: Number(moduleChoisi.semestre_id),
            note: valeur
        };

        const modification = noteEnModification !== null;

        const url = modification
            ? API_URL + '/notes/' + noteEnModification.id
            : API_URL + '/notes';

        fetch(url, {
            method: modification ? 'PUT' : 'POST',
            headers: {
                'Content-Type': 'application/json',
                'Accept': 'application/json',
                'Authorization': 'Bearer ' + props.token
            },
            body: JSON.stringify(donnees)
        })
        .then(function (response) {

            if (!response.ok) {
                return response.json().then(function (data) {
                    throw data;
                });
            }

            return response.json();

        })
        .then(function () {

            afficherMessage(
                modification
                    ? 'Note modifiée avec succès.'
                    : 'Note enregistrée avec succès.',
                'succes'
            );

            annulerModification();
            chargerDonnees();

        })
        .catch(function (error) {

            console.log('Erreur :', error);

            afficherMessage(
                'Erreur lors de l’enregistrement. Vérifiez les informations.',
                'erreur'
            );

        });
    }

    function supprimerNote(id) {

        if (!window.confirm('Voulez-vous vraiment supprimer cette note ?')) {
            return;
        }

        fetch(API_URL + '/notes/' + id, {
            method: 'DELETE',
            headers: {
                'Accept': 'application/json',
                'Authorization': 'Bearer ' + props.token
            }
        })
        .then(function (response) {

            if (!response.ok) {
                throw new Error('Erreur lors de la suppression.');
            }

            return response.text();

        })
        .then(function () {

            afficherMessage('Note supprimée avec succès.', 'succes');
            chargerDonnees();

        })
        .catch(function (error) {

            afficherMessage(error.message, 'erreur');

        });
    }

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

    function obtenirSemestre(id) {

        const module = modules.find(function (m) {
            return m.id === id;
        });

        if (!module) {
            return 'Non défini';
        }

        return module.semestre
            ? module.semestre.nom
            : 'Semestre ' + (module.semestre_id || 'non défini');
    }

    return (

        <div className="gestion-notes">

            <div className="entete-notes">
                <div>
                    <h1>Gestion des notes</h1>
                    <p>Ajouter, consulter et modifier les notes des étudiants.</p>
                </div>

                <span className="badge-role">Enseignant</span>
            </div>

            {message !== '' && (
                <div className={'message-notes ' + typeMessage}>
                    {message}
                </div>
            )}

            <div className="resume-notes">
                <div className="icone-resume-notes">📝</div>
                <div>
                    <h3>{notes.length}</h3>
                    <p>Notes enregistrées</p>
                </div>
            </div>

            {!afficherFormulaire && (
                <button
                    type="button"
                    className="bouton-afficher-formulaire"
                    onClick={function () {
                        setAfficherFormulaire(true);
                        setNoteEnModification(null);
                        setNouvelleNote('');
                        setEtudiantSelectionne('');
                        setModuleSelectionne('');
                    }}
                >
                    + Ajouter une note
                </button>
            )}

            {afficherFormulaire && (

                <div className="formulaire-notes">

                    <h2>
                        {noteEnModification === null
                            ? 'Saisir une note'
                            : 'Modifier une note'}
                    </h2>

                    <form onSubmit={enregistrerNote}>

                        <label>Étudiant :</label>

                        <select
                            value={etudiantSelectionne}
                            onChange={function (event) {
                                setEtudiantSelectionne(event.target.value);
                            }}
                            required
                        >
                            <option value="">Choisir un étudiant</option>

                            {etudiants.map(function (etudiant) {
                                return (
                                    <option key={etudiant.id} value={etudiant.id}>
                                        {etudiant.nom} {etudiant.prenom}
                                    </option>
                                );
                            })}

                        </select>

                        <label>Module :</label>

                        <select
                            value={moduleSelectionne}
                            onChange={function (event) {
                                setModuleSelectionne(event.target.value);
                            }}
                            required
                        >
                            <option value="">Choisir un module</option>

                            {modules.map(function (module) {
                                return (
                                    <option key={module.id} value={module.id}>
                                        {module.nom} ({module.code})
                                    </option>
                                );
                            })}

                        </select>

                        <label>Note sur 20 :</label>

                        <input
                            type="number"
                            min="0"
                            max="20"
                            step="0.01"
                            value={nouvelleNote}
                            onChange={function (event) {
                                setNouvelleNote(event.target.value);
                            }}
                            placeholder="Saisir une note"
                            required
                        />

                        <div className="actions-notes">

                            <button
                                type="submit"
                                className="bouton-enregistrer-note"
                            >
                                {noteEnModification === null
                                    ? 'Enregistrer'
                                    : 'Modifier'}
                            </button>

                            <button
                                type="button"
                                className="bouton-annuler-note"
                                onClick={annulerModification}
                            >
                                Annuler
                            </button>

                        </div>

                    </form>

                </div>
            )}

            <div className="liste-notes">

                <h2>Liste des notes</h2>

                {chargement && <p>Chargement des notes...</p>}

                {erreur && <p className="erreur-notes">{erreur}</p>}

                {!chargement && !erreur && (

                    <div className="table-notes">

                        <table>

                            <thead>
                                <tr>
                                    <th>Étudiant</th>
                                    <th>Module</th>
                                    <th>Semestre</th>
                                    <th>Note / 20</th>
                                    <th>Actions</th>
                                </tr>
                            </thead>

                            <tbody>

                                {notes.length === 0 && (
                                    <tr>
                                        <td colSpan="5" className="aucune-note">
                                            Aucune note enregistrée.
                                        </td>
                                    </tr>
                                )}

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
                                                {obtenirSemestre(note.module_id)}
                                            </td>

                                            <td>
                                                <span className="valeur-note">
                                                    {note.note} / 20
                                                </span>
                                            </td>

                                            <td className="actions-table-notes">

                                                <button
                                                    type="button"
                                                    className="bouton-modifier-note"
                                                    onClick={function () {
                                                        modifierNote(note);
                                                    }}
                                                >
                                                    Modifier
                                                </button>

                                                <button
                                                    type="button"
                                                    className="bouton-supprimer-note"
                                                    onClick={function () {
                                                        supprimerNote(note.id);
                                                    }}
                                                >
                                                    Supprimer
                                                </button>

                                            </td>

                                        </tr>

                                    );

                                })}

                            </tbody>

                        </table>

                    </div>

                )}

            </div>

        </div>

    );
}

export default GestionNotes;
