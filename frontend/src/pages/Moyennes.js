import React,{useState} from 'react';
import './Moyennes.css';

function Moyennes() {

    const [notes] = useState([
        {
            id: 1,
            etudiant: 'Alice',
            module: 'Programmation Web',
            valeur: 16
        },
        {
            id: 2,
            etudiant: 'Alice',
            module: 'Java',
            valeur: 14
        },
        {
            id: 3,
            etudiant: 'Bob',
            module: 'Programmation Web',
            valeur: 12
        },
        {
            id: 4,
            etudiant: 'Bob',
            module: 'Java',
            valeur: 15
        }
    ]);

    function calculerMoyenne(nomEtudiant) {

        const notesEtudiant = notes.filter(function(note) {
            return note.etudiant === nomEtudiant;
        });

        if (notesEtudiant.length === 0) {
            return 0;
        }

        const total = notesEtudiant.reduce(function(somme, note) {
            return somme + Number(note.valeur);
        }, 0);

        return (total / notesEtudiant.length).toFixed(2);
    }

    const etudiants = ['Alice', 'Bob'];

    return (
        <div className="page-moyennes">

            <h1>Calcul des moyennes</h1>
            <p>Consulter les notes et les moyennes des étudiants.</p>

            <div className="tableau-moyennes">

                <table>
                    <thead>
                        <tr>
                            <th>Étudiant</th>
                            <th>Module</th>
                            <th>Note</th>
                        </tr>
                    </thead>

                    <tbody>
                        {notes.map(function(note) {
                            return (
                                <tr key={note.id}>
                                    <td>{note.etudiant}</td>
                                    <td>{note.module}</td>
                                    <td>{note.valeur}/20</td>
                                </tr>
                            );
                        })}
                    </tbody>
                </table>

            </div>

            <div className="cartes-moyennes">

                <h2>Moyenne par étudiant</h2>

                {etudiants.map(function(etudiant) {
                    return (
                        <div className="carte-moyenne" key={etudiant}>
                            <h3>{etudiant}</h3>
                            <p>
                                Moyenne :
                                <strong> {calculerMoyenne(etudiant)}/20</strong>
                            </p>
                        </div>
                    );
                })}

            </div>

        </div>
    );
}

export default Moyennes;
