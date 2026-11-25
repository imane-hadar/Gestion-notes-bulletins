
import React, { useState, useEffect } from 'react';
import './GestionFilieres.css';
import API_URL from '../api';

function GestionFilieres(props) {

    const [filieres, setFilieres] = useState([]);
    const [modules, setModules] = useState([]);

    const [code, setCode] = useState('');
    const [nom, setNom] = useState('');
    const [modulesChoisis, setModulesChoisis] = useState([]);

    const [filiereEnModification, setFiliereEnModification] = useState(null);
    const [afficherFormulaire, setAfficherFormulaire] = useState(false);
    const [recherche, setRecherche] = useState('');

  
    function chargerFilieres() {

        fetch(API_URL + '/filieres', {
            method: 'GET',
            headers: {
                'Accept': 'application/json',
                'Authorization': 'Bearer ' + props.token
            }
        })
        .then(function (response) {
            if (!response.ok) {
                throw new Error('Erreur lors du chargement des filières');
            }
            return response.json();
        })
        .then(function (data) {
            setFilieres(Array.isArray(data) ? data : []);
        })
        .catch(function (erreur) {
            console.log('Erreur filières :', erreur);
        });
    }
    useEffect(function () {

        chargerFilieres();

        fetch(API_URL + '/modules', {
            method: 'GET',
            headers: {
                'Accept': 'application/json',
                'Authorization': 'Bearer ' + props.token
            }
        })
        .then(function (response) {
            if (!response.ok) {
                throw new Error('Erreur lors du chargement des modules');
            }
            return response.json();
        })
        .then(function (data) {
            setModules(Array.isArray(data) ? data : []);
        })
        .catch(function (erreur) {
            console.log('Erreur modules :', erreur);
        });

    }, [props.token]);
    function preparerAjout() {

        setCode('');
        setNom('');
        setModulesChoisis([]);
        setFiliereEnModification(null);
        setAfficherFormulaire(true);
    }
    function preparerModification(filiere) {

        setCode(filiere.code);
        setNom(filiere.nom);

        const idsModules = (filiere.modules || []).map(function (module) {
            return String(module.id);
        });

        setModulesChoisis(idsModules);
        setFiliereEnModification(filiere.id);
        setAfficherFormulaire(true);
    }
    function changerModule(id) {

        const idTexte = String(id);

        if (modulesChoisis.includes(idTexte)) {

            setModulesChoisis(modulesChoisis.filter(function (element) {
                return element !== idTexte;
            }));

        } else {

            setModulesChoisis(modulesChoisis.concat(idTexte));
        }
    }
    function enregistrerFiliere(e) {

        e.preventDefault();

        const nouvelleFiliere = {
            code: code,
            nom: nom
        };

        let url = API_URL + '/filieres';
        let methode = 'POST';

        if (filiereEnModification !== null) {
            url = API_URL + '/filieres/' + filiereEnModification;
            methode = 'PUT';
        }

        fetch(url, {
            method: methode,
            headers: {
                'Content-Type': 'application/json',
                'Accept': 'application/json',
                'Authorization': 'Bearer ' + props.token
            },
            body: JSON.stringify(nouvelleFiliere)
        })
        .then(function (response) {
            if (!response.ok) {
                return response.json().then(function (erreur) {
                    throw erreur;
                });
            }
            return response.json();
        })
        .then(function (data) {

            const idFiliere = data.id;

            return fetch(API_URL + '/filieres/' + idFiliere + '/modules', {
                method: 'PUT',
                headers: {
                    'Content-Type': 'application/json',
                    'Accept': 'application/json',
                    'Authorization': 'Bearer ' + props.token
                },
                body: JSON.stringify({
                    modules: modulesChoisis.map(function (id) {
                        return Number(id);
                    })
                })
            });
        })
        .then(function (response) {
            if (!response.ok) {
                return response.json().then(function (erreur) {
                    throw erreur;
                });
            }
            return response.json();
        })
        .then(function () {

            chargerFilieres();

            setCode('');
            setNom('');
            setModulesChoisis([]);
            setFiliereEnModification(null);
            setAfficherFormulaire(false);

            alert('Filière enregistrée avec succès.');
        })
        .catch(function (erreur) {
            console.log('Erreur enregistrement filière :', erreur);
            alert('Erreur lors de l’enregistrement. Vérifie la console.');
        });
    }
    function supprimerFiliere(id) {

        fetch(API_URL + '/filieres/' + id, {
            method: 'DELETE',
            headers: {
                'Accept': 'application/json',
                'Authorization': 'Bearer ' + props.token
            }
        })
        .then(function (response) {
            if (!response.ok) {
                throw new Error('Erreur lors de la suppression');
            }

            setFilieres(filieres.filter(function (filiere) {
                return filiere.id !== id;
            }));
        })
        .catch(function (erreur) {
            console.log('Erreur suppression filière :', erreur);
            alert('Impossible de supprimer cette filière.');
        });
    }
    const filieresFiltrees = filieres.filter(function (filiere) {

        const texte = recherche.toLowerCase();

        return (
            filiere.code.toLowerCase().includes(texte) ||
            filiere.nom.toLowerCase().includes(texte)
        );
    });

    return (

        <div className="page-filieres">

            <div className="entete-filieres">
                <div>
                    <h1>Gestion des filières</h1>
                    <p>Gérer les filières et choisir leurs modules.</p>
                </div>

                <button
                    type="button"
                    className="bouton-ajouter"
                    onClick={preparerAjout}
                >
                    Ajouter une filière
                </button>
            </div>

            {afficherFormulaire && (

                <form className="form-filiere" onSubmit={enregistrerFiliere}>

                    <h2>
                        {filiereEnModification !== null
                            ? 'Modifier une filière'
                            : 'Ajouter une filière'}
                    </h2>

                    <label>Code de la filière</label>

                    <input
                        type="text"
                        placeholder="Exemple : IL"
                        value={code}
                        onChange={function (e) {
                            setCode(e.target.value);
                        }}
                        required
                    />

                    <label>Nom de la filière</label>

                    <input
                        type="text"
                        placeholder="Exemple : Ingénierie Logicielle"
                        value={nom}
                        onChange={function (e) {
                            setNom(e.target.value);
                        }}
                        required
                    />

                    <h3>Choisir les modules de cette filière</h3>

                    <div className="liste-modules-filieres">

                        {modules.length === 0 && (
                            <p>Aucun module disponible.</p>
                        )}

                        {modules.map(function (module) {

                            return (
                                <label
                                    className="module-checkbox"
                                    key={module.id}
                                >
                                    <input
                                        type="checkbox"
                                        checked={modulesChoisis.includes(String(module.id))}
                                        onChange={function () {
                                            changerModule(module.id);
                                        }}
                                    />

                                    <span>
                                        {module.code} - {module.nom}
                                    </span>
                                </label>
                            );
                        })}

                    </div>

                    <div className="actions-filiere">

                        <button
                            type="submit"
                            className="bouton-ajouter"
                        >
                            Enregistrer
                        </button>

                        <button
                            type="button"
                            className="bouton-annuler"
                            onClick={function () {
                                setAfficherFormulaire(false);
                            }}
                        >
                            Annuler
                        </button>

                    </div>

                </form>
            )}

            <input
                type="text"
                className="champ-recherche"
                placeholder="Rechercher une filière par code ou nom..."
                value={recherche}
                onChange={function (e) {
                    setRecherche(e.target.value);
                }}
            />

            <div className="table-filieres">

                <table>

                    <thead>
                        <tr>
                            <th>Code</th>
                            <th>Nom de la filière</th>
                            <th>Nombre d'étudiants</th>
                            <th>Modules associés</th>
                            <th>Actions</th>
                        </tr>
                    </thead>

                    <tbody>

                        {filieresFiltrees.length === 0 && (
                            <tr>
                                <td colSpan="5">
                                    Aucune filière trouvée.
                                </td>
                            </tr>
                        )}

                        {filieresFiltrees.map(function (filiere) {

                            return (
                                <tr key={filiere.id}>

                                    <td>{filiere.code}</td>

                                    <td>{filiere.nom}</td>

                                    <td>
                                        {(filiere.etudiants || []).length}
                                    </td>

                                    <td>
                                        {(filiere.modules || []).length}
                                    </td>

                                    <td>
                                        <button
                                            type="button"
                                            className="bouton-modifier"
                                            onClick={function () {
                                                preparerModification(filiere);
                                            }}
                                        >
                                            Modifier
                                        </button>

                                        <button
                                            type="button"
                                            className="bouton-supprimer"
                                            onClick={function () {
                                                supprimerFiliere(filiere.id);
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

export default GestionFilieres;
