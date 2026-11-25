
import React, { useState, useEffect } from 'react';
import './MesBulletins.css';
import API_URL from '../api';

function MesBulletins(props) {

    const [bulletins, setBulletins] = useState([]);
    const [chargement, setChargement] = useState(true);
    const [erreur, setErreur] = useState('');
    const [message, setMessage] = useState('');
    const [telechargementId, setTelechargementId] = useState(null);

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

        setMessage('');
        setTelechargementId(bulletin.id);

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

            if (fichier.type !== 'application/pdf') {
                throw new Error('Le fichier reçu n’est pas un PDF valide.');
            }

            const url = window.URL.createObjectURL(fichier);

            const lien = document.createElement('a');
            lien.href = url;
            lien.download = 'Bulletin_' + bulletin.semestre + '.pdf';

            document.body.appendChild(lien);
            lien.click();
            document.body.removeChild(lien);

            window.setTimeout(function () {
                window.URL.revokeObjectURL(url);
            }, 1000);

            setMessage('Le téléchargement du bulletin a été lancé.');

        } catch (error) {
            setMessage(error.message);
        } finally {
            setTelechargementId(null);
        }
    }

    return (
        <div className="page-bulletins-etudiant">

            <div className="entete-bulletins-etudiant">
                <div>
                    <h1>Mes bulletins</h1>
                    <p>Consultez et téléchargez vos bulletins scolaires.</p>
                </div>

                <span className="badge-role">Étudiant</span>
            </div>

            <div className="resume-bulletins-etudiant">

                <div className="icone-resume-bulletins">
                    📄
                </div>

                <div>
                    <span>Bulletins disponibles</span>
                    <strong>{bulletins.length}</strong>
                </div>

            </div>

            <div className="tableau-bulletins-etudiant">

                <div className="entete-tableau-bulletins">
                    <h2>Liste de mes bulletins</h2>
                    <p>Retrouvez les bulletins disponibles pour chaque semestre.</p>
                </div>

                {message !== '' && (
                    <p className="message-bulletins">
                        {message}
                    </p>
                )}

                {chargement ? (

                    <p className="message-bulletins">
                        Chargement des bulletins...
                    </p>

                ) : erreur !== '' ? (

                    <p className="message-erreur-bulletins">
                        {erreur}
                    </p>

                ) : bulletins.length === 0 ? (

                    <p className="message-bulletins">
                        Aucun bulletin disponible pour le moment.
                    </p>

                ) : (

                    <div className="conteneur-tableau-bulletins">

                        <table>
                            <thead>
                                <tr>
                                    <th>Semestre</th>
                                    <th>Document</th>
                                    <th>Action</th>
                                </tr>
                            </thead>

                            <tbody>
                                {bulletins.map(function (bulletin) {
                                    return (
                                        <tr key={bulletin.id}>

                                            <td className="nom-semestre-bulletin">
                                                {bulletin.semestre}
                                            </td>

                                            <td>
                                                <span className="type-document">
                                                    PDF
                                                </span>
                                            </td>

                                            <td>
                                                <button
                                                    type="button"
                                                    className="bouton-telecharger"
                                                    disabled={telechargementId !== null}
                                                    onClick={function () {
                                                        telechargerBulletin(bulletin);
                                                    }}
                                                >
                                                    {telechargementId === bulletin.id
                                                        ? 'Téléchargement...'
                                                        : '↓ Télécharger'}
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

export default MesBulletins;
