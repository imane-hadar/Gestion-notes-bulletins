
import React, { useState, useEffect } from 'react';
import {
    PieChart,
    Pie,
    Cell,
    Tooltip,
    ResponsiveContainer,
    Legend
} from 'recharts';

import './Statistiques.css';
import API_URL from '../api';

function Statistiques(props) {

    const [statistiques, setStatistiques] = useState({
        etudiants: 0,
        enseignants: 0,
        modules: 0,
        semestres: 0
    });

    const [erreur, setErreur] = useState('');

    const [resultats, setResultats] = useState({
        admis: 0,
        non_admis: 0,
        non_evalues: 0,
        total_evalues: 0,
        pourcentage_admis: 0,
        pourcentage_non_admis: 0
    });

    const [chargementResultats, setChargementResultats] = useState(true);

    useEffect(function () {

        const headers = {
            'Authorization': 'Bearer ' + props.token,
            'Accept': 'application/json'
        };
        Promise.all([
            fetch(API_URL + '/etudiants', { headers: headers }),
            fetch(API_URL + '/users', { headers: headers }),
            fetch(API_URL + '/modules', { headers: headers }),
            fetch(API_URL + '/semestres', { headers: headers })
        ])
        .then(function (reponses) {

            const noms = [
                'Étudiants',
                'Utilisateurs',
                'Modules',
                'Semestres'
            ];

            for (let i = 0; i < reponses.length; i++) {
                if (!reponses[i].ok) {
                    throw new Error(
                        noms[i] + ' : erreur HTTP ' + reponses[i].status
                    );
                }
            }

            return Promise.all(
                reponses.map(function (r) {
                    return r.json();
                })
            );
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
        fetch(API_URL + '/statistiques/admissions', {
            headers: headers
        })
        .then(function (reponse) {

            if (!reponse.ok) {
                throw new Error(
                    'Erreur lors du chargement des résultats'
                );
            }

            return reponse.json();
        })
        .then(function (donnees) {
            setResultats(donnees);
        })
        .catch(function (erreur) {
            console.error(erreur);
            setErreur(erreur.message);
        })
        .finally(function () {
            setChargementResultats(false);
        });

    }, [props.token]);

    const donneesGraphique = [
        {
            nom: 'Admis',
            valeur: resultats.admis
        },
        {
            nom: 'Non admis',
            valeur: resultats.non_admis
        }
    ];

    const couleurs = ['#735B85', '#D8C9E5'];

    return (
        <div className="statistiques">

            <div className="entete-statistiques">
                <h1>Statistiques</h1>
                <p>
                    Vue générale des données de votre établissement.
                </p>
            </div>

            {erreur !== '' && (
                <p className="message-erreur">{erreur}</p>
            )}

            <div className="cartes-statistiques">

                <div className="carte-statistique">
                    <div className="icone-statistique">🎓</div>
                    <div>
                        <h3>Étudiants</h3>
                        <p>{statistiques.etudiants}</p>
                    </div>
                </div>

                <div className="carte-statistique">
                    <div className="icone-statistique">👨‍🏫</div>
                    <div>
                        <h3>Enseignants</h3>
                        <p>{statistiques.enseignants}</p>
                    </div>
                </div>

                <div className="carte-statistique">
                    <div className="icone-statistique">📚</div>
                    <div>
                        <h3>Modules</h3>
                        <p>{statistiques.modules}</p>
                    </div>
                </div>

                <div className="carte-statistique">
                    <div className="icone-statistique">📅</div>
                    <div>
                        <h3>Semestres</h3>
                        <p>{statistiques.semestres}</p>
                    </div>
                </div>

            </div>

            <div className="section-resultats">

                <h2 className="titre-resultats">
                    Résultats des étudiants
                </h2>

                <p className="description-resultats">
                    Bilan global des admissions pour tous les semestres.
                </p>

                {chargementResultats ? (

                    <p>Chargement des résultats...</p>

                ) : resultats.total_evalues === 0 ? (

                    <p>
                        Aucun étudiant évalué pour le moment.
                    </p>

                ) : (

                    <div className="contenu-resultats">

                        <div className="graphique-resultats">

                            <ResponsiveContainer width="100%" height={300}>
                                <PieChart>

                                    <Pie
                                        data={donneesGraphique}
                                        dataKey="valeur"
                                        nameKey="nom"
                                        cx="50%"
                                        cy="50%"
                                        innerRadius={75}
                                        outerRadius={110}
                                        paddingAngle={4}
                                        label={function (entry) {
                                            return entry.valeur;
                                        }}
                                    >
                                        {donneesGraphique.map(function (entree, index) {
                                            return (
                                                <Cell
                                                    key={entree.nom}
                                                    fill={couleurs[index]}
                                                />
                                            );
                                        })}
                                    </Pie>

                                    <Tooltip />
                                    <Legend />

                                </PieChart>
                            </ResponsiveContainer>

                        </div>

                        <div className="details-resultats">

                            <div className="detail-resultat">
                                <span className="point-admis"></span>
                                <div>
                                    <h3>Admis</h3>
                                    <p>
                                        {resultats.admis} étudiants
                                    </p>
                                    <strong>
                                        {resultats.pourcentage_admis} %
                                    </strong>
                                </div>
                            </div>

                            <div className="detail-resultat">
                                <span className="point-non-admis"></span>
                                <div>
                                    <h3>Non admis</h3>
                                    <p>
                                        {resultats.non_admis} étudiants
                                    </p>
                                    <strong>
                                        {resultats.pourcentage_non_admis} %
                                    </strong>
                                </div>
                            </div>

                            <div className="detail-non-evalues">
                                Étudiants non évalués :
                                <strong> {resultats.non_evalues}</strong>
                            </div>

                        </div>

                    </div>

                )}

            </div>

        </div>
    );
}

export default Statistiques;

