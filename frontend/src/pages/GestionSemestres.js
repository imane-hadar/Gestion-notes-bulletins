
import React, { useState, useEffect } from 'react';
import './GestionSemestres.css';

function GestionSemestres(props) {
    const [afficherFormulaire, setAfficherFormulaire] = useState(false);
    const [code, setCode] = useState('');
    const [intitule, setIntitule] = useState('');
    const [anneeUniversitaire, setAnneeUniversitaire] = useState('');
    const [dateDebut, setDateDebut] = useState('');
    const [dateFin, setDateFin] = useState('');
    const [statut, setStatut] = useState('Actif');
    const [semestres, setSemestres] = useState([]);
    const [codeEnModification, setCodeEnModification] = useState('');
    const [recherche, setRecherche] = useState('');

    const token = props.token;

    function chargerSemestres() {
        fetch('http://127.0.0.1:8000/api/semestres', {
            headers: {
                'Authorization': 'Bearer ' + token,
                'Accept': 'application/json'
            }
        })
        .then(function (reponse) {
            if (!reponse.ok) {
                throw new Error('Erreur lors du chargement des semestres');
            }
            return reponse.json();
        })
        .then(function (data) {
            setSemestres(data);
        })
        .catch(function (erreur) {
            console.error(erreur);
        });
    }

    useEffect(function () {
        chargerSemestres();
    }, []);

    function viderFormulaire() {
        setCode('');
        setIntitule('');
        setAnneeUniversitaire('');
        setDateDebut('');
        setDateFin('');
        setStatut('Actif');
        setCodeEnModification('');
        setAfficherFormulaire(false);
    }

    function ajouterSemestre(e) {
        e.preventDefault();

        const donnees = {
            code: code,
            nom: intitule,
            annee_universitaire: anneeUniversitaire,
            date_debut: dateDebut,
            date_fin: dateFin,
            statut: statut
        };

        const url = codeEnModification !== ''
            ? 'http://127.0.0.1:8000/api/semestres/' + codeEnModification
            : 'http://127.0.0.1:8000/api/semestres';

        const methode = codeEnModification !== '' ? 'PUT' : 'POST';

        fetch(url, {
            method: methode,
            headers: {
                'Content-Type': 'application/json',
                'Accept': 'application/json',
                'Authorization': 'Bearer ' + token
            },
            body: JSON.stringify(donnees)
        })
        .then(function (reponse) {
            return reponse.json().then(function (data) {
                if (!reponse.ok) {
                    throw new Error(JSON.stringify(data));
                }
                return data;
            });
        })
        .then(function () {
            chargerSemestres();
            viderFormulaire();
        })
        .catch(function (erreur) {
            console.error(erreur);
            alert('Erreur lors de l’enregistrement. Vérifie les informations saisies.');
        });
    }

    function supprimerSemestre(id) {
    

        fetch('http://127.0.0.1:8000/api/semestres/' + id, {
            method: 'DELETE',
            headers: {
                'Authorization': 'Bearer ' + token,
                'Accept': 'application/json'
            }
        })
        .then(function (reponse) {
            if (!reponse.ok) {
                throw new Error('Impossible de supprimer ce semestre');
            }
            chargerSemestres();
        })
        .catch(function (erreur) {
            console.error(erreur);
            alert('Impossible de supprimer ce semestre. Il est peut-être utilisé par des notes.');
        });
    }

    function preparerModification(semestre) {
        setCode(semestre.code);
        setIntitule(semestre.nom);
        setAnneeUniversitaire(semestre.annee_universitaire || '');
        setDateDebut(semestre.date_debut || '');
        setDateFin(semestre.date_fin || '');
        setStatut(semestre.statut || 'Actif');
        setCodeEnModification(semestre.id);
        setAfficherFormulaire(true);
    }

    const semestresFiltres = semestres.filter(function (semestre) {
        const texte = recherche.toLowerCase();

        return (
            semestre.code.toLowerCase().includes(texte) ||
            semestre.nom.toLowerCase().includes(texte) ||
            (semestre.annee_universitaire || '').toLowerCase().includes(texte) ||
            (semestre.statut || '').toLowerCase().includes(texte)
        );
    });

    return (
        <div className="page-semestres">
            <div className="entete-semestres">
                <div>
                    <h1>Gestion des semestres</h1>
                    <p>Consulter et gérer les semestres universitaires</p>
                </div>

                <button
                    className="bouton-ajouter"
                    type="button"
                    onClick={function () {
                        viderFormulaire();
                        setAfficherFormulaire(true);
                    }}
                >
                    Ajouter Semestre
                </button>
            </div>

            {afficherFormulaire && (
                <form className="form-semestre" onSubmit={ajouterSemestre}>
                    <h2>
                        {codeEnModification === ''
                            ? 'Ajouter un Semestre'
                            : 'Modifier un Semestre'}
                    </h2>

                    <label>Code du semestre</label>
                    <input
                        type="text"
                        placeholder="Exemple : S1"
                        value={code}
                        required
                        onChange={function (e) {
                            setCode(e.target.value);
                        }}
                    />

                    <label>Intitulé</label>
                    <input
                        type="text"
                        placeholder="Exemple : Premier semestre"
                        value={intitule}
                        required
                        onChange={function (e) {
                            setIntitule(e.target.value);
                        }}
                    />

                    <label>Année universitaire</label>
                    <input
                        type="text"
                        placeholder="Exemple : 2026-2027"
                        value={anneeUniversitaire}
                        required
                        onChange={function (e) {
                            setAnneeUniversitaire(e.target.value);
                        }}
                    />

                    <label>Date de début</label>
                    <input
                        type="date"
                        value={dateDebut}
                        required
                        onChange={function (e) {
                            setDateDebut(e.target.value);
                        }}
                    />

                    <label>Date de fin</label>
                    <input
                        type="date"
                        value={dateFin}
                        required
                        onChange={function (e) {
                            setDateFin(e.target.value);
                        }}
                    />

                    <label>Statut</label>
                    <select
                        value={statut}
                        onChange={function (e) {
                            setStatut(e.target.value);
                        }}
                    >
                        <option value="Actif">Actif</option>
                        <option value="Clôturé">Clôturé</option>
                    </select>

                    <div className="actions-semestre">
                        <button type="submit" className="bouton-ajouter">
                            {codeEnModification === ''
                                ? 'Enregistrer'
                                : 'Enregistrer les modifications'}
                        </button>

                        <button
                            type="button"
                            className="bouton-annuler"
                            onClick={viderFormulaire}
                        >
                            Annuler
                        </button>
                    </div>
                </form>
            )}

            <div className="recherche-semestres">
                <input
                    type="text"
                    placeholder="Rechercher par code, intitulé ou année..."
                    value={recherche}
                    onChange={function (e) {
                        setRecherche(e.target.value);
                    }}
                />
            </div>

            <div className="table-semestres">
                <table>
                    <thead>
                        <tr>
                            <th>Code</th>
                            <th>Intitulé</th>
                            <th>Année universitaire</th>
                            <th>Date de début</th>
                            <th>Date de fin</th>
                            <th>Statut</th>
                            <th>Actions</th>
                        </tr>
                    </thead>

                    <tbody>
                        {semestres.length === 0 && (
                            <tr>
                                <td colSpan="7">Aucun semestre enregistré.</td>
                            </tr>
                        )}

                        {semestres.length > 0 && semestresFiltres.length === 0 && (
                            <tr>
                                <td colSpan="7">
                                    Aucun semestre ne correspond à votre recherche.
                                </td>
                            </tr>
                        )}

                        {semestresFiltres.map(function (semestre) {
                            return (
                                <tr key={semestre.id}>
                                    <td>{semestre.code}</td>
                                    <td>{semestre.nom}</td>
                                    <td>{semestre.annee_universitaire}</td>
                                    <td>{semestre.date_debut}</td>
                                    <td>{semestre.date_fin}</td>
                                    <td>{semestre.statut}</td>
                                    <td>
                                        <button
                                            type="button"
                                            className="bouton-modifier"
                                            onClick={function () {
                                                preparerModification(semestre);
                                            }}
                                        >
                                            Modifier
                                        </button>

                                        <button
                                            type="button"
                                            className="bouton-supprimer"
                                            onClick={function () {
                                                supprimerSemestre(semestre.id);
                                            }}
                                        >
                                            Supprimer
                                        </button>
                                    </td>
                                </tr>
                            );
                        })}
                    </tbody>
                </table>
            </div>
        </div>
    );
}

export default GestionSemestres;
