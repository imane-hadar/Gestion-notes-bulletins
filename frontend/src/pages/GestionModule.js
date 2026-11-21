
import React, { useState, useEffect } from 'react';
import './GestionModule.css';

function GestionModule(props) {

    const [recherche, setRecherche] = useState('');
    const [afficherFormulaire, setAfficherFormulaire] = useState(false);

    const [code, setCode] = useState('');
    const [intitule, setIntitule] = useState('');
    const [coefficient, setCoefficient] = useState('');
    const [semestre, setSemestre] = useState('');

    const [semestres, setSemestres] = useState([]);
    const [modules, setModules] = useState([]);

    const [codeEnModification, setCodeEnModification] = useState('');

    // 1. Récupérer les semestres depuis Laravel
    useEffect(function () {

        fetch('http://127.0.0.1:8000/api/semestres', {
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
            if (Array.isArray(data)) {
                setSemestres(data);
            } else {
                setSemestres([]);
            }
        })
        .catch(function (error) {
            console.log('Erreur semestres :', error);
        });

    }, [props.token]);


    // 2. Récupérer les modules depuis Laravel
    useEffect(function () {

        fetch('http://127.0.0.1:8000/api/modules', {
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
                    semestre: module.semestre ? module.semestre.nom : ''
                };
            });

            setModules(liste);
        })
        .catch(function (erreur) {
            console.log('Erreur modules :', erreur);
        });

    }, [props.token]);


    // 3. Préparer la modification d'un module
    function preparerModification(module) {

        setCode(module.code);
        setIntitule(module.intitule);
        setCoefficient(module.coefficient);
        setSemestre(String(module.semestre_id || ''));

        setCodeEnModification(module.code);
        setAfficherFormulaire(true);
    }


    // 4. Ajouter ou modifier un module
    function ajouterModule(e) {

        e.preventDefault();

        const nouveauModule = {
            nom: intitule,
            code: code,
            coefficient: Number(coefficient),
            semestre_id: Number(semestre)
        };

        let url = 'http://127.0.0.1:8000/api/modules';
        let methode = 'POST';

        // Si on modifie un module
        if (codeEnModification !== '') {

            const moduleAModifier = modules.find(function (module) {
                return module.code === codeEnModification;
            });

            if (!moduleAModifier) {
                return;
            }

            url = 'http://127.0.0.1:8000/api/modules/' + moduleAModifier.id;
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

            const semestreChoisi = semestres.find(function (s) {
                return String(s.id) === String(donnees.semestre_id);
            });

            const moduleReact = {
                id: donnees.id,
                code: donnees.code,
                intitule: donnees.nom,
                coefficient: donnees.coefficient,
                semestre_id: donnees.semestre_id,
                semestre: semestreChoisi ? semestreChoisi.nom : ''
            };

            // Mise à jour de la liste après modification
            if (codeEnModification !== '') {

                const nouvelleListe = modules.map(function (module) {

                    if (module.id === moduleReact.id) {
                        return moduleReact;
                    }

                    return module;
                });

                setModules(nouvelleListe);

            } else {

                // Ajout du nouveau module
                setModules(modules.concat(moduleReact));
            }

            // Vider le formulaire
            setCode('');
            setIntitule('');
            setCoefficient('');
            setSemestre('');

            setCodeEnModification('');
            setAfficherFormulaire(false);

        })
        .catch(function (erreur) {
            console.log('Erreur enregistrement :', erreur);
        });
    }


    // 5. Supprimer un module
    function supprimerModule(code) {

        const moduleASupprimer = modules.find(function (module) {
            return module.code === code;
        });

        if (!moduleASupprimer) {
            return;
        }

        fetch('http://127.0.0.1:8000/api/modules/' + moduleASupprimer.id, {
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


    // 6. Rechercher un module
    const modulesFiltres = modules.filter(function (module) {

        const texte = recherche.toLowerCase();

        return (
            module.code.toLowerCase().includes(texte) ||
            module.intitule.toLowerCase().includes(texte) ||
            String(module.coefficient).toLowerCase().includes(texte) ||
            module.semestre.toLowerCase().includes(texte)
        );
    });


    // 7. Affichage de la page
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
                        setCodeEnModification('');
                        setAfficherFormulaire(true);
                    }}
                >
                    Ajouter un module
                </button>

            </div>


            {/* Formulaire d'ajout et de modification */}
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
        }}
    >
        Annuler
    </button>

</div>

                </form>

            )}


            {/* Barre de recherche */}
            <input
                type="text"
                className="champ-recherche"
                placeholder="Rechercher par code, intitulé ou semestre..."
                value={recherche}
                onChange={function (e) {
                    setRecherche(e.target.value);
                }}
            />


            {/* Tableau des modules */}
            <div className="table-modules">

                <table>

                    <thead>
                        <tr>
                            <th>Code</th>
                            <th>Intitulé</th>
                            <th>Coefficient</th>
                            <th>Semestre</th>
                            <th>Actions</th>
                        </tr>
                    </thead>


                    <tbody>

                        {modules.length === 0 && (

                            <tr>
                                <td colSpan="5">
                                    Aucun module enregistré.
                                </td>
                            </tr>

                        )}


                        {modules.length > 0 && modulesFiltres.length === 0 && (

                            <tr>
                                <td colSpan="5">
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

                                        <button
                                            type="button"
                                            className="bouton-supprimer"
                                            onClick={function () {
                                                supprimerModule(module.code);
                                            }}
                                        >
                                            Supprimer
                                        </button>


                                        <button
                                            type="button"
                                            onClick={function () {
                                                preparerModification(module);
                                            }}
                                        >
                                            Modifier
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

