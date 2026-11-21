
import React, { useState, useEffect } from 'react';
import './Statistiques.css';

function Statistiques(props) {
    const [statistiques, setStatistiques] = useState({
        etudiants: 0,
        enseignants: 0,
        modules: 0,
        semestres: 0
    });

    const [erreur, setErreur] = useState('');

    useEffect(function () {
        const headers = {
            'Authorization': 'Bearer ' + props.token,
            'Accept': 'application/json'
        };

        Promise.all([
            fetch('http://127.0.0.1:8000/api/etudiants', { headers: headers }),
            fetch('http://127.0.0.1:8000/api/users', { headers: headers }),
            fetch('http://127.0.0.1:8000/api/modules', { headers: headers }),
            fetch('http://127.0.0.1:8000/api/semestres', { headers: headers })
        ])
        .then(function (reponses) {
            const noms = ['Étudiants', 'Utilisateurs', 'Modules', 'Semestres'];

for (let i = 0; i < reponses.length; i++) {
    if (!reponses[i].ok) {
        throw new Error(
            noms[i] + ' : erreur HTTP ' + reponses[i].status
        );
    }
}

            return Promise.all(reponses.map(function (r) {
                return r.json();
            }));
        })
        .then(function (donnees) {
            const etudiants = Array.isArray(donnees[0])
                ? donnees[0]
                : donnees[0].data || [];

            const utilisateurs = Array.isArray(donnees[1])
                ? donnees[1]
                : donnees[1].data || [];

            const modules = Array.isArray(donnees[2])
                ? donnees[2]
                : donnees[2].data || [];

            const semestres = Array.isArray(donnees[3])
                ? donnees[3]
                : donnees[3].data || [];

            const enseignants = utilisateurs.filter(function (u) {
                return u.role === 'enseignant';
            });

            setStatistiques({
                etudiants: etudiants.length,
                enseignants: enseignants.length,
                modules: modules.length,
                semestres: semestres.length
            });
        })
        .catch(function (erreur) {
            console.error(erreur);
            setErreur(erreur.message);
        });
    }, [props.token]);

    return (
        <div className="statistiques">

            <h1>Statistiques</h1>

            {erreur !== '' && (
                <p className="message-erreur">{erreur}</p>
            )}

            <div className="cercles-statistiques">

                <div className="cercle violet">
                    <h2>{statistiques.etudiants}</h2>
                    <p>Étudiants</p>
                </div>

                <div className="cercle bleu">
                    <h2>{statistiques.enseignants}</h2>
                    <p>Enseignants</p>
                </div>

                <div className="cercle vert">
                    <h2>{statistiques.modules}</h2>
                    <p>Modules</p>
                </div>

                <div className="cercle orange">
                    <h2>{statistiques.semestres}</h2>
                    <p>Semestres</p>
                </div>

            </div>

            <h2 className="titre-resultats">
                Résultats des étudiants
            </h2>

            <p>
                Les statistiques d'admission seront disponibles
                après la mise en place du calcul des moyennes
                et des délibérations.
            </p>

        </div>
    );
}

export default Statistiques;
