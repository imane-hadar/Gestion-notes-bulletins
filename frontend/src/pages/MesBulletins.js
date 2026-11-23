import React, { useState, useEffect } from 'react';
import './MesBulletins.css';
import API_URL from '../api';

function MesBulletins(props) {

    const [bulletins, setBulletins] = useState([]);
    const [chargement, setChargement] = useState(true);
    const [erreur, setErreur] = useState('');

    useEffect(function () {

        async function chargerBulletins() {
            try {
                const reponse = await fetch(
                    API_URL + '/mes-bulletins',
                    {
                        headers: {
                            'Accept': 'application/json',
                            'Authorization': 'Bearer ' + props.token
                        }
                    }
                );

                if (!reponse.ok) {
                    throw new Error('Impossible de récupérer les bulletins.');
                }

                const donnees = await reponse.json();
                setBulletins(donnees);

            } catch (error) {
                setErreur(error.message);
            } finally {
                setChargement(false);
            }
        }

        chargerBulletins();

    }, [props.token]);

    async function telechargerBulletin(bulletin) {
        try {
            const reponse = await fetch(
                API_URL + '/mes-bulletins/' + bulletin.id + '/pdf',
                {
                    headers: {
                        'Accept': 'application/pdf',
                        'Authorization': 'Bearer ' + props.token
                    }
                }
            );

            if (!reponse.ok) {
                throw new Error('Erreur lors du téléchargement du bulletin.');
            }

            const fichier = await reponse.blob();
            const url = window.URL.createObjectURL(fichier);

            const lien = document.createElement('a');
            lien.href = url;
            lien.download = 'Bulletin_' + bulletin.semestre + '.pdf';
            lien.click();

            window.URL.revokeObjectURL(url);

        } catch (error) {
            alert(error.message);
        }
    }

    return (
        <div className="page-bulletins-etudiant">

            <h1>Mes bulletins</h1>

            <p>Consulter et télécharger vos bulletins.</p>

            <div className="tableau-bulletins-etudiant">

                <h2>Liste de mes bulletins</h2>

                {chargement && <p>Chargement des bulletins...</p>}

                {erreur && <p>{erreur}</p>}

                {!chargement && !erreur && bulletins.length === 0 && (
                    <p>Aucun bulletin disponible pour le moment.</p>
                )}

                {!chargement && !erreur && bulletins.length > 0 && (
                    <table>
                        <thead>
                            <tr>
                                <th>Semestre</th>
                                <th>Action</th>
                            </tr>
                        </thead>

                        <tbody>
                            {bulletins.map(function (bulletin) {
                                return (
                                    <tr key={bulletin.id}>
                                        <td>{bulletin.semestre}</td>
                                        <td>
                                            <button
                                                type="button"
                                                onClick={function () {
                                                    telechargerBulletin(bulletin);
                                                }}
                                            >
                                                Télécharger PDF
                                            </button>
                                        </td>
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

export default MesBulletins;
