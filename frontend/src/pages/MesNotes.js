

import React, { useState, useEffect } from 'react';
import './MesNotes.css';
import API_URL from '../api';

function MesNotes(props) {

    const [notes, setNotes] = useState([]);
    const [chargement, setChargement] = useState(true);
    const [erreur, setErreur] = useState('');

    useEffect(function () {

        async function chargerNotes() {

            try {
                const reponse = await fetch(
                    API_URL + '/mes-notes',
                    {
                        method: 'GET',
                        headers: {
                            'Accept': 'application/json',
                            'Authorization': 'Bearer ' + props.token
                        }
                    }
                );

                if (!reponse.ok) {
                    throw new Error('Impossible de récupérer les notes.');
                }

                const donnees = await reponse.json();
                setNotes(donnees);

            } catch (error) {
                setErreur(error.message);
            } finally {
                setChargement(false);
            }
        }

        chargerNotes();

    }, [props.token]);

    return (
        <div className="page-mes-notes">

            <div className="entete-mes-notes">
                <div>
                    <h1>Mes notes</h1>
                    <p>Consultez vos résultats par module et par semestre.</p>
                </div>

                <span className="badge-role">Étudiant</span>
            </div>

            <div className="resume-notes-etudiant">
                <div className="icone-resume-notes">📝</div>

                <div>
                    <span className="libelle-resume-notes">
                        Nombre de notes
                    </span>

                    <strong>{notes.length}</strong>
                </div>
            </div>

            <div className="tableau-notes-etudiant">

                <div className="entete-tableau-notes">
                    <div>
                        <h2>Liste de mes notes</h2>
                        <p>Retrouvez ici les notes enregistrées par vos enseignants.</p>
                    </div>
                </div>

                {chargement ? (

                    <p className="message-notes">Chargement des notes...</p>

                ) : erreur !== '' ? (

                    <p className="message-erreur-notes">{erreur}</p>

                ) : notes.length === 0 ? (

                    <p className="message-notes">
                        Aucune note disponible pour le moment.
                    </p>

                ) : (

                    <div className="conteneur-tableau-notes">
                        <table>
                            <thead>
                                <tr>
                                    <th>Module</th>
                                    <th>Semestre</th>
                                    <th>Note</th>
                                </tr>
                            </thead>

                            <tbody>
                                {notes.map(function(note) {
                                    return (
                                        <tr key={note.id}>
                                            <td className="nom-module-note">
                                                {note.module
                                                    ? note.module.nom
                                                    : 'Non renseigné'}
                                            </td>

                                            <td>
                                                {note.semestre
                                                    ? note.semestre.nom
                                                    : 'Non renseigné'}
                                            </td>

                                            <td>
                                                <span className="badge-note">
                                                    {note.note}/20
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

        </div>
    );
}

export default MesNotes;
