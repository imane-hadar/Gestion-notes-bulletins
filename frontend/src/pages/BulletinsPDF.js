

import React, { useState, useEffect } from 'react';
import './BulletinsPDF.css';
import API_URL from '../api';

function BulletinsPDF(props) {

    const [etudiants, setEtudiants] = useState([]);
    const [chargement, setChargement] = useState(true);
    const [erreur, setErreur] = useState('');
    const [telechargement, setTelechargement] = useState(null);
    const [recherche, setRecherche] = useState('');
    const [message, setMessage] = useState('');
    const [typeMessage, setTypeMessage] = useState('');

    useEffect(function () {

        fetch(API_URL + '/etudiants', {
            method: 'GET',
            headers: {
                'Accept': 'application/json',
                'Authorization': 'Bearer ' + props.token
            }
        })
        .then(function (response) {

            if (!response.ok) {
                throw new Error('Impossible de charger les étudiants.');
            }

            return response.json();
        })
        .then(function (donnees) {
            setEtudiants(donnees);
            setChargement(false);
        })
        .catch(function (error) {
            setErreur(error.message);
            setChargement(false);
        });

    }, [props.token]);

    function genererBulletin(etudiant) {

        setTelechargement(etudiant.id);
        setMessage('');
        setTypeMessage('');

        fetch(API_URL + '/bulletins/' + etudiant.id, {
            method: 'GET',
            headers: {
                'Authorization': 'Bearer ' + props.token,
                'Accept': 'application/json'
            }
        })
        .then(async function (response) {

            if (!response.ok) {

                const contenu = await response.text();
                let messageErreur = contenu;

                try {
                    const donnees = JSON.parse(contenu);
                    messageErreur = donnees.message || contenu;
                } catch (error) {
                    // Le contenu reçu n'est pas du JSON.
                }

                throw new Error(
                    'Erreur HTTP ' + response.status + ' : ' + messageErreur
                );
            }

            const type = response.headers.get('content-type');

            if (!type || !type.includes('application/pdf')) {
                throw new Error('Laravel n’a pas retourné un fichier PDF.');
            }

            return response.blob();
        })
        .then(function (fichier) {

            const url = window.URL.createObjectURL(fichier);

            const lien = document.createElement('a');
            lien.href = url;
            lien.download = 'Bulletin_' + etudiant.nom + '_' + etudiant.prenom + '.pdf';

            document.body.appendChild(lien);
            lien.click();
            document.body.removeChild(lien);

            window.setTimeout(function () {
                window.URL.revokeObjectURL(url);
            }, 1000);

            setMessage('Le bulletin de ' + etudiant.prenom + ' ' + etudiant.nom + ' a été généré.');
            setTypeMessage('succes');

            setTelechargement(null);
        })
        .catch(function (error) {

            setMessage(error.message);
            setTypeMessage('erreur');

            setTelechargement(null);
        });
    }

    const etudiantsFiltres = etudiants.filter(function (etudiant) {

        const texte = (
            etudiant.nom + ' ' +
            etudiant.prenom + ' ' +
            etudiant.email
        ).toLowerCase();

        return texte.includes(recherche.toLowerCase());
    });

    return (
        <div className="page-bulletins">

            <div className="entete-bulletins">
                <div>
                    <h1>Bulletins PDF</h1>
                    <p>Consulter et générer les bulletins des étudiants.</p>
                </div>

                <span className="badge-role">Administrateur</span>
            </div>

            {message && (
                <div className={
                    typeMessage === 'succes'
                        ? 'message-bulletin succes'
                        : 'message-bulletin erreur'
                }>
                    {message}
                </div>
            )}

            {erreur && (
                <p className="erreur-bulletins">{erreur}</p>
            )}

            <div className="liste-bulletins">

                <div className="titre-liste-bulletins">
                    <div>
                        <h2>Liste des étudiants</h2>
                        <p>Sélectionner un étudiant pour générer son bulletin.</p>
                    </div>

                    <span className="nombre-bulletins">
                        {etudiants.length} étudiant(s)
                    </span>
                </div>

                <div className="recherche-bulletins">
                    <span className="icone-recherche">⌕</span>

                    <input
                        type="text"
                        placeholder="Rechercher par nom, prénom ou email..."
                        value={recherche}
                        onChange={function (e) {
                            setRecherche(e.target.value);
                        }}
                    />
                </div>

                {chargement && (
                    <p className="chargement-bulletins">
                        Chargement des étudiants...
                    </p>
                )}

                {!chargement && !erreur && etudiants.length === 0 && (
                    <p className="aucun-bulletin">
                        Aucun étudiant enregistré.
                    </p>
                )}

                {!chargement && !erreur && etudiants.length > 0 && (

                    etudiantsFiltres.length === 0 ? (

                        <p className="aucun-bulletin">
                            Aucun étudiant ne correspond à votre recherche.
                        </p>

                    ) : (

                        <div className="tableau-bulletins-scroll">

                            <table>
                                <thead>
                                    <tr>
                                        <th>Nom</th>
                                        <th>Prénom</th>
                                        <th>Email</th>
                                        <th>Action</th>
                                    </tr>
                                </thead>

                                <tbody>
                                    {etudiantsFiltres.map(function (etudiant) {

                                        return (
                                            <tr key={etudiant.id}>

                                                <td className="nom-bulletin">
                                                    {etudiant.nom}
                                                </td>

                                                <td>{etudiant.prenom}</td>

                                                <td>{etudiant.email}</td>

                                                <td>
                                                    <button
                                                        type="button"
                                                        className="bouton-generer-pdf"
                                                        disabled={telechargement !== null}
                                                        onClick={function () {
                                                            genererBulletin(etudiant);
                                                        }}
                                                    >
                                                        {telechargement === etudiant.id
                                                            ? 'Génération...'
                                                            : 'Générer PDF'}
                                                    </button>
                                                </td>

                                            </tr>
                                        );
                                    })}
                                </tbody>
                            </table>

                        </div>
                    )
                )}

            </div>

        </div>
    );
}

export default BulletinsPDF;
