
import React, { useState, useEffect } from 'react';
import './GestionModule.css';
import API_URL from '../api';

function GestionModule(props) {

    const [recherche, setRecherche] = useState('');
    const [afficherFormulaire, setAfficherFormulaire] = useState(false);

    const [code, setCode] = useState('');
    const [intitule, setIntitule] = useState('');
    const [coefficient, setCoefficient] = useState('');
    const [semestre, setSemestre] = useState('');

    const [semestres, setSemestres] = useState([]);
    const [modules, setModules] = useState([]);
    const [enseignants, setEnseignants] = useState([]);
    const [enseignantsSelectionnes, setEnseignantsSelectionnes] = useState([]);

    const [codeEnModification, setCodeEnModification] = useState('');

    useEffect(function () {

        fetch(API_URL + '/semestres', {
            method: 'GET',
            headers: {
                'Accept': 'application/json',
                'Authorization': 'Bearer ' + props.token
            }
        })
        .then(function (response) {
            if (!response.ok) {
                throw new Error('Erreur lors du chargement des semestres');
            }
            return response.json();
        })
        .then(function (data) {
            setSemestres(Array.isArray(data) ? data : []);
        })
        .catch(function (error) {
            console.log('Erreur semestres :', error);
        });

    }, [props.token]);

    useEffect(function () {

        fetch(API_URL + '/users', {
            method: 'GET',
            headers: {
                'Accept': 'application/json',
                'Authorization': 'Bearer ' + props.token
            }
        })
        .then(function (response) {
            if (!response.ok) {
                throw new Error('Erreur lors du chargement des enseignants');
            }
            return response.json();
        })
        .then(function (donnees) {

            const liste = donnees.filter(function (user) {
                return user.role === 'enseignant';
            });

            setEnseignants(liste);
        })
        .catch(function (error) {
            console.log('Erreur enseignants :', error);
        });

    }, [props.token]);

    useEffect(function () {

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
        .then(function (donnees) {

            const liste = donnees.map(function (module) {

                return {
                    id: module.id,
                    code: module.code,
                    intitule: module.nom,
                    coefficient: module.coefficient,
                    semestre_id: module.semestre_id,
                    semestre: module.semestre ? module.semestre.nom : '',
                    enseignants: module.enseignants || []
                };

            });

            setModules(liste);
        })
        .catch(function (erreur) {
            console.log('Erreur modules :', erreur);
        });

    }, [props.token]);

    function preparerModification(module) {

        setCode(module.code);
        setIntitule(module.intitule);
        setCoefficient(module.coefficient);
        setSemestre(String(module.semestre_id || ''));

        const idsEnseignants = module.enseignants.map(function (enseignant) {
            return String(enseignant.id);
        });

        setEnseignantsSelectionnes(idsEnseignants);

        setCodeEnModification(module.code);
        setAfficherFormulaire(true);
    }

    function changerEnseignant(id) {

        const idTexte = String(id);

        if (enseignantsSelectionnes.includes(idTexte)) {

            setEnseignantsSelectionnes(
                enseignantsSelectionnes.filter(function (ancienId) {
                    return ancienId !== idTexte;
                })
            );

        } else {

            setEnseignantsSelectionnes(
                enseignantsSelectionnes.concat(idTexte)
            );

        }
    }

    function ajouterModule(e) {

        e.preventDefault();

        const nouveauModule = {
            nom: intitule,
            code: code,
            coefficient: Number(coefficient),
            semestre_id: Number(semestre),
            enseignants: enseignantsSelectionnes.map(function (id) {
                return Number(id);
            })
        };

        let url = API_URL + '/modules';
        let methode = 'POST';

        if (codeEnModification !== '') {

            const moduleAModifier = modules.find(function (module) {
                return module.code === codeEnModification;
            });

            if (!moduleAModifier) {
                return;
            }

            url = API_URL + '/modules/' + moduleAModifier.id;
            methode = 'PUT';
        }

        fetch(url, {
            method: methode,
            headers: {
                'Content-Type': 'application/json',
                'Accept': 'application/json',
                'Authorization': 'Bearer ' + props.token
            },
            body: JSON.stringify(nouveauModule)
        })
        .then(function (response) {

            if (!response.ok) {
                return response.json().then(function (erreur) {
                    throw erreur;
                });
            }

            return response.json();
        })
        .then(function (donnees) {

            const moduleReact = {
                id: donnees.id,
                code: donnees.code,
                intitule: donnees.nom,
                coefficient: donnees.coefficient,
                semestre_id: donnees.semestre_id,
                semestre: donnees.semestre ? donnees.semestre.nom : '',
                enseignants: donnees.enseignants || []
            };

            if (codeEnModification !== '') {

                const nouvelleListe = modules.map(function (module) {

                    if (module.id === moduleReact.id) {
                        return moduleReact;
                    }

                    return module;
                });

                setModules(nouvelleListe);

            } else {

                setModules(modules.concat(moduleReact));

            }

            setCode('');
            setIntitule('');
            setCoefficient('');
            setSemestre('');
            setEnseignantsSelectionnes([]);

            setCodeEnModification('');
            setAfficherFormulaire(false);

        })
        .catch(function (erreur) {

            console.log('Erreur enregistrement :', erreur);

            alert('Erreur lors de l’ajout ou de la modification du module. Vérifie la console.');

        });
    }

    function supprimerModule(code) {

        const moduleASupprimer = modules.find(function (module) {
            return module.code === code;
        });

        if (!moduleASupprimer) {
            return;
        }

        fetch(API_URL + '/modules/' + moduleASupprimer.id, {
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

            return response.json();
        })
        .then(function () {

            const nouvelleListe = modules.filter(function (module) {
                return module.id !== moduleASupprimer.id;
            });

            setModules(nouvelleListe);
        })
        .catch(function (erreur) {
            console.log('Erreur suppression :', erreur);
        });
    }

    const modulesFiltres = modules.filter(function (module) {

        const texte = recherche.toLowerCase();

        return (
            module.code.toLowerCase().includes(texte) ||
            module.intitule.toLowerCase().includes(texte) ||
            String(module.coefficient).toLowerCase().includes(texte) ||
            module.semestre.toLowerCase().includes(texte)
        );
    });

    return (

        <div className="page-modules">

            <div className="entete-modules">

                <div>
                    <h1>Gestion des modules</h1>
                    <p>Consulter et gérer les modules.</p>
                </div>

                <button
                    type="button"
                    className="bouton-ajouter"
                    onClick={function () {
                        setCode('');
                        setIntitule('');
                        setCoefficient('');
                        setSemestre('');
                        setEnseignantsSelectionnes([]);
                        setCodeEnModification('');
                        setAfficherFormulaire(true);
                    }}
                >
                    Ajouter un module
                </button>

            </div>

            {afficherFormulaire && (

                <form className="form-module" onSubmit={ajouterModule}>

                    <h2>
                        {codeEnModification !== ''
                            ? 'Modifier un module'
                            : 'Ajouter un module'}
                    </h2>

                    <label>Code du module</label>

                    <input
                        type="text"
                        placeholder="Code du module"
                        value={code}
                        onChange={function (e) {
                            setCode(e.target.value);
                        }}
                        required
                    />

                    <label>Intitulé</label>

                    <input
                        type="text"
                        placeholder="Intitulé du module"
                        value={intitule}
                        onChange={function (e) {
                            setIntitule(e.target.value);
                        }}
                        required
                    />

                    <label>Coefficient</label>

                    <input
                        type="number"
                        placeholder="Coefficient"
                        value={coefficient}
                        onChange={function (e) {
                            setCoefficient(e.target.value);
                        }}
                        required
                    />

                    <label>Semestre</label>

                    <select
                        value={semestre}
                        onChange={function (e) {
                            setSemestre(e.target.value);
                        }}
                        required
                    >

                        <option value="">
                            Choisir un semestre
                        </option>

                        {semestres.map(function (s) {

                            return (
                                <option key={s.id} value={s.id}>
                                    {s.nom} ({s.code})
                                </option>
                            );

                        })}

                    </select>

                    <label>Enseignants responsables</label>

                    <div className="liste-enseignants">

                        {enseignants.length === 0 && (
                            <p>Aucun enseignant enregistré.</p>
                        )}

                        {enseignants.map(function (enseignant) {

                            return (

                                <label
                                    key={enseignant.id}
                                    className="case-enseignant"
                                >

                                    <input
                                        type="checkbox"
                                        className="input-enseignant"
                                        checked={enseignantsSelectionnes.includes(
                                            String(enseignant.id)
                                        )}
                                        onChange={function () {
                                            changerEnseignant(enseignant.id);
                                        }}
                                    />

                                    <span>{enseignant.name}</span>

                                </label>

                            );

                        })}

                    </div>

                    <div className="actions-module">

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
                                setCodeEnModification('');
                                setEnseignantsSelectionnes([]);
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
                placeholder="Rechercher par code, intitulé ou semestre..."
                value={recherche}
                onChange={function (e) {
                    setRecherche(e.target.value);
                }}
            />

            <div className="table-modules">

                <table>

                    <thead>
                        <tr>
                            <th>Code</th>
                            <th>Intitulé</th>
                            <th>Coefficient</th>
                            <th>Semestre</th>
                            <th>Enseignants</th>
                            <th>Actions</th>
                        </tr>
                    </thead>

                    <tbody>

                        {modules.length === 0 && (

                            <tr>
                                <td colSpan="6">
                                    Aucun module enregistré.
                                </td>
                            </tr>

                        )}

                        {modules.length > 0 && modulesFiltres.length === 0 && (

                            <tr>
                                <td colSpan="6">
                                    Aucun module ne correspond à votre recherche.
                                </td>
                            </tr>

                        )}

                        {modulesFiltres.map(function (module) {

                            return (

                                <tr key={module.id}>

                                    <td>{module.code}</td>
                                    <td>{module.intitule}</td>
                                    <td>{module.coefficient}</td>
                                    <td>{module.semestre || 'Non défini'}</td>

                                    <td>
                                        {module.enseignants.length > 0
                                            ? module.enseignants.map(function (enseignant) {
                                                return enseignant.name;
                                            }).join(', ')
                                            : 'Aucun enseignant'}
                                    </td>

                                    <td>

                                        <button
                                            type="button"
                                            className="bouton-modifier"
                                            onClick={function () {
                                                preparerModification(module);
                                            }}
                                        >
                                            Modifier
                                        </button>

                                        <button
                                            type="button"
                                            className="bouton-supprimer"
                                            onClick={function () {
                                                supprimerModule(module.code);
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

export default GestionModule;


