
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

            <h1>Mes notes</h1>

            <p>Consulter vos notes par module.</p>

            <div className="tableau-notes-etudiant">

                <h2>Liste de mes notes</h2>

                {chargement ? (
                    <p>Chargement des notes...</p>
                ) : erreur !== '' ? (
                    <p>{erreur}</p>
                ) : notes.length === 0 ? (
                    <p>Aucune note disponible pour le moment.</p>
                ) : (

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
                                        <td>
                                            {note.module
                                                ? note.module.nom
                                                : 'Non renseigné'}
                                        </td>

                                        <td>
                                            {note.semestre
                                                ? note.semestre.nom
                                                : 'Non renseigné'}
                                        </td>

                                        <td>{note.note}/20</td>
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

export default MesNotes;
