
import React, { useState, useEffect } from 'react';
import './MesMoyennes.css';
import API_URL from '../api';

function MesMoyennes(props) {

    const [moyennes, setMoyennes] = useState([]);
    const [chargement, setChargement] = useState(true);
    const [erreur, setErreur] = useState('');

    useEffect(function () {

        async function chargerMoyennes() {

            try {
                const reponse = await fetch(
                    API_URL + '/mes-moyennes',
                    {
                        method: 'GET',
                        headers: {
                            'Accept': 'application/json',
                            'Authorization': 'Bearer ' + props.token
                        }
                    }
                );

                if (!reponse.ok) {
                    throw new Error('Impossible de récupérer les moyennes.');
                }

                const donnees = await reponse.json();
                setMoyennes(donnees);

            } catch (error) {
                setErreur(error.message);
            } finally {
                setChargement(false);
            }
        }

        chargerMoyennes();

    }, [props.token]);

    return (
        <div className="page-moyennes-etudiant">

            <h1>Mes moyennes</h1>

            <p>Consulter vos moyennes par semestre.</p>

            <div className="tableau-moyennes-etudiant">

                <h2>Mes résultats</h2>

                {chargement ? (
                    <p>Chargement des moyennes...</p>
                ) : erreur !== '' ? (
                    <p>{erreur}</p>
                ) : moyennes.length === 0 ? (
                    <p>Aucune moyenne disponible pour le moment.</p>
                ) : (

                    <table>
                        <thead>
                            <tr>
                                <th>Semestre</th>
                                <th>Moyenne générale</th>
                            </tr>
                        </thead>

                        <tbody>
                            {moyennes.map(function(element) {
                                return (
                                    <tr key={element.id}>
                                        <td>{element.semestre}</td>
                                        <td>{Number(element.moyenne).toFixed(2)}/20</td>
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

export default MesMoyennes;
