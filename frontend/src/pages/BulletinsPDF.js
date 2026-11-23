
import React, { useState, useEffect } from 'react';
import './BulletinsPDF.css';
import API_URL from '../api';

function BulletinsPDF(props) {

    const [etudiants, setEtudiants] = useState([]);
    const [chargement, setChargement] = useState(true);
    const [erreur, setErreur] = useState('');
    const [telechargement, setTelechargement] = useState(null);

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

            let message = contenu;

            try {
                const donnees = JSON.parse(contenu);
                message = donnees.message || contenu;
            } catch (error) {
              
            }

            throw new Error(
                'Erreur HTTP ' + response.status + ' : ' + message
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
        lien.download = 'Bulletin_' + etudiant.nom + '.pdf';

        document.body.appendChild(lien);
        lien.click();

        document.body.removeChild(lien);
        window.URL.revokeObjectURL(url);

        setTelechargement(null);
    })
    .catch(function (error) {
        alert(error.message);
        setTelechargement(null);
    });
}

    return (
        <div className="page-bulletins">

            <h1>Bulletins PDF</h1>

            <p>Consulter et générer les bulletins des étudiants.</p>

            <div className="liste-bulletins">

                <h2>Liste des étudiants</h2>

                {chargement && (
                    <p>Chargement des étudiants...</p>
                )}

                {erreur && (
                    <p className="erreur-bulletins">{erreur}</p>
                )}

                {!chargement && !erreur && etudiants.length === 0 && (
                    <p>Aucun étudiant enregistré.</p>
                )}

                {!chargement && !erreur && etudiants.length > 0 && (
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
                            {etudiants.map(function (etudiant) {
                                return (
                                    <tr key={etudiant.id}>
                                        <td>{etudiant.nom}</td>
                                        <td>{etudiant.prenom}</td>
                                        <td>{etudiant.email}</td>
                                        <td>
                                            <button
                                                type="button"
                                                disabled={telechargement === etudiant.id}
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
                )}

            </div>

        </div>
    );
}

export default BulletinsPDF;

