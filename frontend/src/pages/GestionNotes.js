
import React, { useState } from 'react';
import './GestionNotes.css';

function GestionNotes() {

    const [notes, setNotes] = useState([]);
    const [nouvelleNote, setNouvelleNote] = useState('');
    const [etudiantSelectionne, setEtudiantSelectionne] = useState('');
    const [moduleSelectionne, setModuleSelectionne] = useState('');
    const [noteEnModification, setNoteEnModification] = useState(null);

    // Fonction pour préparer la modification
    function modifierNote(note) {
        setNoteEnModification(note);
        setNouvelleNote(note.valeur);
        setEtudiantSelectionne(note.etudiant_id);
        setModuleSelectionne(note.module_id);
    }

    // Fonction pour enregistrer une note
    function enregistrerNote() {

        if (
            etudiantSelectionne === '' ||
            moduleSelectionne === '' ||
            nouvelleNote === ''
        ) {
            alert('Veuillez remplir tous les champs.');
            return;
        }

        // Récupérer les noms sélectionnés
        const etudiantNom = document.querySelector(
            '.etudiant-select'
        ).selectedOptions[0].text;

        const moduleNom = document.querySelector(
            '.module-select'
        ).selectedOptions[0].text;

        // Créer la nouvelle note
        const nouvelleLigne = {
            id: noteEnModification === null
                ? Date.now()
                : noteEnModification.id,

            etudiant_id: etudiantSelectionne,
            module_id: moduleSelectionne,
            etudiant: etudiantNom,
            module: moduleNom,
            valeur: nouvelleNote
        };

        // Ajouter ou modifier la note
        if (noteEnModification === null) {

            setNotes(function(anciennesNotes) {
                return [...anciennesNotes, nouvelleLigne];
            });

        } else {

            setNotes(function(anciennesNotes) {
                return anciennesNotes.map(function(note) {
                    if (note.id === noteEnModification.id) {
                        return nouvelleLigne;
                    }
                    return note;
                });
            });

        }

        // Vider le formulaire
        setNouvelleNote('');
        setEtudiantSelectionne('');
        setModuleSelectionne('');
        setNoteEnModification(null);
    }

    return (
        <div>
            <h1>Gestion des notes</h1>
            <p>Consulter et gérer les notes des étudiants.</p>

            <div className="formulaire-notes">

                <h2>
                    {noteEnModification === null
                        ? 'Saisir une note'
                        : 'Modifier une note'}
                </h2>

                <label>Étudiant :</label>

                <select
                    className="etudiant-select"
                    value={etudiantSelectionne}
                    onChange={function(event) {
                        setEtudiantSelectionne(event.target.value);
                    }}
                >
                    <option value="">Choisir un étudiant</option>
                    <option value="1">Alice</option>
                    <option value="2">Bob</option>
                    <option value="3">Sara</option>
                </select>

                <label>Module :</label>

                <select
                    className="module-select"
                    value={moduleSelectionne}
                    onChange={function(event) {
                        setModuleSelectionne(event.target.value);
                    }}
                >
                    <option value="">Choisir un module</option>
                    <option value="1">Programmation Web</option>
                    <option value="2">Java</option>
                    <option value="3">Base de données</option>
                </select>

                <label>Note :</label>

                <input
                    type="number"
                    min="0"
                    max="20"
                    value={nouvelleNote}
                    onChange={function(event) {
                        setNouvelleNote(event.target.value);
                    }}
                    placeholder="Saisir une note"
                />

                <button
                    type="button"
                    onClick={enregistrerNote}
                >
                    {noteEnModification === null
                        ? 'Enregistrer'
                        : 'Modifier'}
                </button>

            </div>

            <div className="liste-notes">

                <h2>Liste des notes</h2>

                <table>
                    <thead>
                        <tr>
                            <th>Étudiant</th>
                            <th>Module</th>
                            <th>Note</th>
                            <th>Action</th>
                        </tr>
                    </thead>

                    <tbody>
                        {notes.map(function(note) {
                            return (
                                <tr key={note.id}>
                                    <td>{note.etudiant}</td>
                                    <td>{note.module}</td>
                                    <td>{note.valeur}</td>
                                    <td>
                                        <button
                                            type="button"
                                            onClick={function() {
                                                modifierNote(note);
                                            }}
                                        >
                                            Modifier
                                        </button>
                                    </td>
                                </tr>
                            );
                        })}
                    </tbody>
                </table>

            </div>
        </div>
    );
}

export default GestionNotes;
