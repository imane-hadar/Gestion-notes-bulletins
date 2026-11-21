
import React, { useState, useEffect } from 'react';
import './GestionUtilisateurs.css';

function GestionUtilisateurs(props) {
    const [utilisateurs, setUtilisateurs] = useState([]);
    const [recherche, setRecherche] = useState('');
    const [afficherFormulaire, setAfficherFormulaire] = useState(false);
    const [idEnModification, setIdEnModification] = useState(null);

    const [nom, setNom] = useState('');
    const [email, setEmail] = useState('');
    const [motDePasse, setMotDePasse] = useState('');
    const [role, setRole] = useState('etudiant');

    // Informations scolaires de l'étudiant
    const [nomEtudiant, setNomEtudiant] = useState('');
    const [prenomEtudiant, setPrenomEtudiant] = useState('');
    const [codeApogee, setCodeApogee] = useState('');

    const [erreur, setErreur] = useState('');

    const token = props.token;
    const url = 'http://127.0.0.1:8000/api/users';

    function chargerUtilisateurs() {
        fetch(url, {
            headers: {
                'Authorization': 'Bearer ' + token,
                'Accept': 'application/json'
            }
        })
        .then(function (reponse) {
            if (!reponse.ok) {
                throw new Error('Erreur de chargement des utilisateurs');
            }
            return reponse.json();
        })
        .then(function (data) {
            setUtilisateurs(data);
        })
        .catch(function (erreur) {
            console.error(erreur);
            setErreur('Impossible de charger les utilisateurs.');
        });
    }

    useEffect(function () {
        chargerUtilisateurs();
    }, []);

    function viderFormulaire() {
        setNom('');
        setEmail('');
        setMotDePasse('');
        setRole('etudiant');

        setNomEtudiant('');
        setPrenomEtudiant('');
        setCodeApogee('');

        setIdEnModification(null);
        setAfficherFormulaire(false);
        setErreur('');
    }

    function enregistrerUtilisateur(e) {
        e.preventDefault();
        setErreur('');

        const donnees = {
            name: nom,
            email: email,
            role: role
        };

        if (motDePasse !== '') {
            donnees.password = motDePasse;
        }

        // Ajouter les informations scolaires uniquement
        // lors de la création d'un étudiant.
        if (idEnModification === null && role === 'etudiant') {
            donnees.etudiant = {
                nom: nomEtudiant,
                prenom: prenomEtudiant,
                code_apogee: codeApogee
            };
        }

        const methode = idEnModification === null ? 'POST' : 'PUT';

        const adresse = idEnModification === null
            ? url
            : url + '/' + idEnModification;

        fetch(adresse, {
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
                    throw new Error(
                        Object.values(data.errors || {})
                            .flat()
                            .join(' ') || data.message || 'Erreur lors de l’enregistrement.'
                    );
                }
                return data;
            });
        })
        .then(function () {
            chargerUtilisateurs();
            viderFormulaire();
        })
        .catch(function (erreur) {
            setErreur(erreur.message);
        });
    }

    function preparerModification(utilisateur) {
        setIdEnModification(utilisateur.id);
        setNom(utilisateur.name);
        setEmail(utilisateur.email);
        setMotDePasse('');
        setRole(utilisateur.role);

        setNomEtudiant('');
        setPrenomEtudiant('');
        setCodeApogee('');

        setErreur('');
        setAfficherFormulaire(true);
    }

    function supprimerUtilisateur(id) {
        if (!window.confirm('Voulez-vous vraiment supprimer cet utilisateur ?')) {
            return;
        }

        fetch(url + '/' + id, {
            method: 'DELETE',
            headers: {
                'Authorization': 'Bearer ' + token,
                'Accept': 'application/json'
            }
        })
        .then(function (reponse) {
            if (!reponse.ok) {
                throw new Error('Impossible de supprimer cet utilisateur.');
            }
            chargerUtilisateurs();
        })
        .catch(function (erreur) {
            setErreur(erreur.message);
        });
    }

    const utilisateursFiltres = utilisateurs.filter(function (utilisateur) {
        const texte = recherche.toLowerCase();

        return (
            utilisateur.name.toLowerCase().includes(texte) ||
            utilisateur.email.toLowerCase().includes(texte) ||
            utilisateur.role.toLowerCase().includes(texte)
        );
    });

    return (
        <div className="page-utilisateurs">

            <div className="entete-utilisateurs">
                <div>
                    <h1>Gestion des utilisateurs</h1>
                    <p>Gérer les comptes et les rôles des utilisateurs</p>
                </div>

                <button
                    className="bouton-ajouter"
                    type="button"
                    onClick={function () {
                        viderFormulaire();
                        setAfficherFormulaire(true);
                    }}
                >
                    Ajouter un utilisateur
                </button>
            </div>

            {erreur !== '' && (
                <p className="message-erreur">{erreur}</p>
            )}

            {afficherFormulaire && (
                <form
                    className="form-utilisateur"
                    onSubmit={enregistrerUtilisateur}
                >
                    <h2>
                        {idEnModification === null
                            ? 'Ajouter un utilisateur'
                            : 'Modifier un utilisateur'}
                    </h2>

                    <label>Nom complet du compte</label>
                    <input
                        type="text"
                        value={nom}
                        required
                        onChange={function (e) {
                            setNom(e.target.value);
                        }}
                    />

                    <label>Adresse e-mail</label>
                    <input
                        type="email"
                        value={email}
                        required
                        onChange={function (e) {
                            setEmail(e.target.value);
                        }}
                    />

                    <label>
                        Mot de passe
                        {idEnModification !== null &&
                            ' (laisser vide pour ne pas le modifier)'}
                    </label>
                    <input
                        type="password"
                        value={motDePasse}
                        required={idEnModification === null}
                        minLength="8"
                        onChange={function (e) {
                            setMotDePasse(e.target.value);
                        }}
                    />

                    <label>Rôle</label>
                    <select
                        value={role}
                        disabled={idEnModification !== null}
                        onChange={function (e) {
                            setRole(e.target.value);
                        }}
                    >
                        <option value="etudiant">Étudiant</option>
                        <option value="enseignant">Enseignant</option>
                    </select>

                    {idEnModification === null && role === 'etudiant' && (
                        <div className="informations-etudiant">
                            <h3>Informations scolaires de l'étudiant</h3>

                            <label>Nom de famille</label>
                            <input
                                type="text"
                                value={nomEtudiant}
                                required
                                onChange={function (e) {
                                    setNomEtudiant(e.target.value);
                                }}
                            />

                            <label>Prénom</label>
                            <input
                                type="text"
                                value={prenomEtudiant}
                                required
                                onChange={function (e) {
                                    setPrenomEtudiant(e.target.value);
                                }}
                            />

                            <label>Code Apogée</label>
                            <input
                                type="text"
                                value={codeApogee}
                                required
                                onChange={function (e) {
                                    setCodeApogee(e.target.value);
                                }}
                            />
                        </div>
                    )}

                    <div className="actions-utilisateur">
                        <button type="submit" className="bouton-ajouter">
                            Enregistrer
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

            <div className="recherche-utilisateurs">
                <input
                    type="text"
                    placeholder="Rechercher par nom, e-mail ou rôle..."
                    value={recherche}
                    onChange={function (e) {
                        setRecherche(e.target.value);
                    }}
                />
            </div>

            <div className="table-utilisateurs">
                <table>
                    <thead>
                        <tr>
                            <th>Nom</th>
                            <th>E-mail</th>
                            <th>Rôle</th>
                            <th>Actions</th>
                        </tr>
                    </thead>

                    <tbody>
                        {utilisateurs.length === 0 && (
                            <tr>
                                <td colSpan="4">
                                    Aucun utilisateur enregistré.
                                </td>
                            </tr>
                        )}

                        {utilisateurs.length > 0 &&
                            utilisateursFiltres.length === 0 && (
                                <tr>
                                    <td colSpan="4">
                                        Aucun résultat trouvé.
                                    </td>
                                </tr>
                            )}

                        {utilisateursFiltres.map(function (utilisateur) {
                            return (
                                <tr key={utilisateur.id}>
                                    <td>{utilisateur.name}</td>
                                    <td>{utilisateur.email}</td>
                                    <td>
                                        {utilisateur.role === 'etudiant'
                                            ? 'Étudiant'
                                            : 'Enseignant'}
                                    </td>
                                    <td>
                                        <button
                                            type="button"
                                            className="bouton-modifier"
                                            onClick={function () {
                                                preparerModification(utilisateur);
                                            }}
                                        >
                                            Modifier
                                        </button>

                                        <button
                                            type="button"
                                            className="bouton-supprimer"
                                            onClick={function () {
                                                supprimerUtilisateur(utilisateur.id);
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

export default GestionUtilisateurs;

