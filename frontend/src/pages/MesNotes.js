import React,{useState} from 'react';
import './MesNotes.css';

function MesNotes() {

    const [notes] = useState([
        {
            id: 1,
            module: 'Programmation Web',
            semestre: 'S5',
            note: 16
        },
        {
            id: 2,
            module: 'Java',
            semestre: 'S5',
            note: 14
        },
        {
            id: 3,
            module: 'Base de données',
            semestre: 'S5',
            note: 12
        },
        {
            id: 4,
            module: 'Programmation C',
            semestre: 'S5',
            note: 15
        }
    ]);


return(
 <div className="page-mes-notes">

            <h1>Mes notes</h1>

            <p>Consulter vos notes par module.</p>

            <div className="tableau-notes-etudiant">

                <h2>Liste de mes notes</h2>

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
                                    <td>{note.module}</td>
                                    <td>{note.semestre}</td>
                                    <td>{note.note}/20</td>
                                </tr>
                            );
                        })}
                    </tbody>
                </table>

            </div>

</div>
);
}
export default MesNotes;