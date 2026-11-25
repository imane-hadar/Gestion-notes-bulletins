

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

            <div className="entete-moyennes-etudiant">
                <div>
                    <h1>Mes moyennes</h1>
                    <p>Consultez vos résultats et vos moyennes par semestre.</p>
                </div>

                <span className="badge-role">Étudiant</span>
            </div>

            <div className="resume-moyennes-etudiant">

                <div className="icone-resume-moyennes">
                    📊
                </div>

                <div>
                    <span>Semestres évalués</span>
                    <strong>{moyennes.length}</strong>
                </div>

            </div>

            <div className="tableau-moyennes-etudiant">

                <div className="entete-tableau-moyennes">
                    <h2>Mes résultats</h2>
                    <p>Vos moyennes générales pour chaque semestre.</p>
                </div>

                {chargement ? (

                    <p className="message-moyennes">
                        Chargement des moyennes...
                    </p>

                ) : erreur !== '' ? (

                    <p className="message-erreur-moyennes">
                        {erreur}
                    </p>

                ) : moyennes.length === 0 ? (

                    <p className="message-moyennes">
                        Aucune moyenne disponible pour le moment.
                    </p>

                ) : (

                    <div className="conteneur-tableau-moyennes">

                        <table>
                            <thead>
                                <tr>
                                    <th>Semestre</th>
                                    <th>Moyenne générale</th>
                                    <th>Résultat</th>
                                </tr>
                            </thead>

                            <tbody>
                                {moyennes.map(function(element) {

                                    const moyenne = Number(element.moyenne);

                                    return (
                                        <tr key={element.id}>

                                            <td className="nom-semestre-moyenne">
                                                {element.semestre}
                                            </td>

                                            <td>
                                                <span className="badge-moyenne">
                                                    {moyenne.toFixed(2)}/20
                                                </span>
                                            </td>

                                            <td>
                                                {moyenne >= 10 ? (
                                                    <span className="statut-moyenne valide">
                                                        Validé
                                                    </span>
                                                ) : (
                                                    <span className="statut-moyenne non-valide">
                                                        Non validé
                                                    </span>
                                                )}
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

export default MesMoyennes;
