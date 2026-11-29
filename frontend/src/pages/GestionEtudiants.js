import React, { useState,useEffect } from 'react';
import './GestionEtudiants.css';
import API_URL from '../api';

function GestionEtudiants(props) {

    const [afficherFormulaire, setAfficherFormulaire] = useState(false);
    const [etudiants, setEtudiants] = useState([]);
    const [matricule, setMatricule] = useState('');
    const [nom, setNom] = useState('');
    const [prenom, setPrenom] = useState('');
    const [email, setEmail] = useState('');
    const [filiere, setFiliere] = useState('');
    const [recherche, setRecherche] = useState('');
    const [matriculeEnModification, setMatriculeEnModification] = useState('');
    const [dateNaissance, setDateNaissance] = useState('');
    const [telephone, setTelephone] = useState('');
    const [motDePasse, setMotDePasse] = useState('');
    const [filieres, setFilieres] = useState([]);
    const [filiereId, setFiliereId] = useState(''); 
    useEffect(function () {

    fetch(API_URL + '/etudiants', {
        method: 'GET',
        headers: {
            'Accept': 'application/json',
            'Authorization': 'Bearer ' + props.token
        }
    })
    .then(function (reponse) {
        return reponse.json();
    })
   .then(function (donnees) {
    console.log(donnees);

    const liste = donnees.map(function (etudiant) {

       return {
         id: etudiant.id,
         matricule: etudiant.code_apogee || '',
         nom: etudiant.nom || '',
         prenom: etudiant.prenom || '',
         email: etudiant.email || '',
         dateNaissance: etudiant.date_naissance || '',
         telephone: etudiant.telephone || '',
         filiere: etudiant.filiere || '',
         filiere_id: etudiant.filiere_id || ''
};
    });

    setEtudiants(liste);
})
    .catch(function (erreur) {
        console.log('Erreur :', erreur);
    });

}, [props.token]);
useEffect(function () {
    fetch(API_URL + '/filieres', {
        headers: {
            'Accept': 'application/json',
            'Authorization': 'Bearer ' + props.token
        }
    })
    .then(function (reponse) {
        return reponse.json();
    })
    .then(function (donnees) {
        setFilieres(donnees);
    })
    .catch(function (erreur) {
        console.log('Erreur lors du chargement des filières :', erreur);
    });
}, [props.token]);
    

function ajouterEtudiant(e) {
    e.preventDefault();

    const nouvelEtudiant = {
    nom: nom,
    prenom: prenom,
    email: email,
    code_apogee: matricule,
    date_naissance: dateNaissance || null,
    telephone: telephone || null,
    filiere_id: filiereId || null,
    password: motDePasse
};
    let url = 'http://127.0.0.1:8000/api/etudiants';
    let methode = 'POST';

    if (matriculeEnModification !== '') {

        const etudiantAModifier = etudiants.find(function (etudiant) {
            return etudiant.matricule === matriculeEnModification;
        });

        if (!etudiantAModifier) {
            alert('Étudiante introuvable.');
            return;
        }

        url = API_URL + '/etudiants/' + etudiantAModifier.id;
        methode = 'PUT';
    }

    fetch(url, {
        method: methode,
        headers: {
            'Content-Type': 'application/json',
            'Accept': 'application/json',
            'Authorization': 'Bearer ' + props.token
        },
        body: JSON.stringify(nouvelEtudiant)
    })
    .then(function (reponse) {
        if (!reponse.ok) {
            return reponse.json().then(function (erreur) {
                throw erreur;
            });
        }

        return reponse.json();
    })
    .then(function (donnees) {

        const etudiantReact = {
            id: donnees.id,
            matricule: donnees.code_apogee,
            nom: donnees.nom,
            prenom: donnees.prenom,
            email: donnees.email,
            dateNaissance: donnees.date_naissance || '',
            telephone: donnees.telephone || '',
            filiere: donnees.filiere || '',
            filiere_id: donnees.filiere_id || ''
        };

        if (matriculeEnModification !== '') {

            const nouvelleListe = etudiants.map(function (etudiant) {
                if (etudiant.id === etudiantReact.id) {
                    return etudiantReact;
                }

                return etudiant;
            });

            setEtudiants(nouvelleListe);

        } else {

            setEtudiants(etudiants.concat(etudiantReact));

        }

        setMatricule('');
        setNom('');
        setPrenom('');
        setEmail('');
        setDateNaissance('');
        setTelephone('');
        setFiliere('');
        setMatriculeEnModification('');
        setMotDePasse('');
        setFiliereId('');
        setAfficherFormulaire(false);
    })
    .catch(function (erreur) {
    console.log('Erreur complète :', erreur);

    if (erreur.errors) {
        alert(JSON.stringify(erreur.errors, null, 2));
    } else {
        alert(erreur.message || 'Erreur inconnue');
    }
});
}


function supprimerEtudiant(matricule) {

    const etudiant = etudiants.find(function (etudiant) {
        return etudiant.matricule === matricule;
    });

    if (!etudiant) {
        alert('Étudiante introuvable.');
        return;
    }


    fetch(API_URL + '/etudiants/' + etudiant.id, {
        method: 'DELETE',
        headers: {
            'Accept': 'application/json',
            'Authorization': 'Bearer ' + props.token
        }
    })
    .then(function (reponse) {
    if (!reponse.ok) {
        throw new Error('Erreur lors de la suppression');
    }})
    .then(function () {
        const nouvelleListe = etudiants.filter(function (e) {
            return e.id !== etudiant.id;
        });

        setEtudiants(nouvelleListe);
    })
    .catch(function (erreur) {
        console.log(erreur);
        alert('Impossible de supprimer cette étudiante.');
    });
}

function preparerModification(etudiant) {

    setMatricule(etudiant.matricule);
    setNom(etudiant.nom);
    setPrenom(etudiant.prenom);
    setEmail(etudiant.email);
    setDateNaissance(etudiant.dateNaissance);
    setTelephone(etudiant.telephone);
    setFiliere(etudiant.filiere);
    setFiliereId(etudiant.filiere_id || '');
    setMatriculeEnModification(etudiant.matricule);
    setAfficherFormulaire(true);
}
function annuler() {

    setMatricule('');
    setNom('');
    setPrenom('');
    setEmail('');
    setMotDePasse('');
    setDateNaissance('');
    setTelephone('');
    setFiliere('');
    setFiliereId('');


    setMatriculeEnModification('');

    setAfficherFormulaire(false);
}
const etudiantsFiltres = etudiants.filter(function (etudiant) {

    const texte = recherche.toLowerCase();

    return (
        etudiant.matricule.toLowerCase().includes(texte) ||
        etudiant.nom.toLowerCase().includes(texte) ||
        etudiant.prenom.toLowerCase().includes(texte) ||
        etudiant.email.toLowerCase().includes(texte) ||
        etudiant.filiere.toLowerCase().includes(texte)
    );
});
    return (
        <div className="page-etudiants">

            <div className="entete-etudiants">
                <div>
                    <h1>Gestion des étudiants</h1>
                    <p>Consulter et gérer les étudiants inscrits.</p>
                </div>

                <button
                    className="bouton-ajouter"
                    onClick={function () {
                        setAfficherFormulaire(true);
                    }}
                >
                    Ajouter un étudiant
                </button>
            </div>

            {afficherFormulaire && (
                <form className="form-etudiant" onSubmit={ajouterEtudiant}>

                    <h2>
                    {matriculeEnModification === ''? 'Ajouter un étudiant': 'Modifier un étudiant'}
                   </h2>
                     <label>Matricule</label>
                    <input
                     type="text"
                     placeholder="Matricule"
                     value={matricule}
                     onChange={function (e) {
                     setMatricule(e.target.value);
                    }}
                    />

                    <label>Nom</label>
                    <input type="text" placeholder="Nom" value={nom} onChange={function(e){
                        setNom(e.target.value);
                    }}/>

                    <label>Prénom</label>
                    <input
                    type="text"
                    placeholder="Prenom"
                    value={prenom}
                    onChange={function (e) {
                    setPrenom(e.target.value);
                    }}
                    />

                    <label>E-mail</label>
                    <input
                    type="text"
                    placeholder="E-mail"
                    value={email}
                    onChange={function (e) {
                    setEmail(e.target.value);
                    }}
                    />
                    <label>Mot de passe temporaire</label>
                    <input
                    type="password"
                    placeholder="Mot de passe (minimum 8 caractères)"
                    value={motDePasse}
                    onChange={function (e) {
                    setMotDePasse(e.target.value);}}
                    required={matriculeEnModification === ''}
                    />
                    <label>Date de naissance</label>
                    <input
                    type="date"
                    value={dateNaissance}
                    onChange={function (e) {
                    setDateNaissance(e.target.value);
                    }}
                    />

                    <label>Téléphone</label>
                    <input
                    type="tel"
                    placeholder="Téléphone"
                    value={telephone}
                    onChange={function (e) {
                    setTelephone(e.target.value);
                    }}
                    />

                    <label>Filière</label>
<select
    value={filiereId}
    onChange={function (e) {
        setFiliereId(e.target.value);
    }}
    required
>
    <option value="">Choisir une filière</option>

    {filieres.map(function (f) {
        return (
            <option key={f.id} value={f.id}>
                {f.code} - {f.nom}
            </option>
        );
    })}
</select>
               <button type="submit" className="bouton-ajouter">
    {matriculeEnModification === ''
        ? 'Enregistrer'
        : 'Enregistrer les modifications'}
    </button>

    <button
    type="button"
    className="bouton-annuler"
    onClick={annuler}
    >
    Annuler
    </button>
    </form>
            )}

             <div className="recherche-etudiants">
       <input
        type="text"
        className="champ-recherche"
        placeholder="Rechercher par matricule, nom, prénom, e-mail ou filière..."
        value={recherche}
        onChange={function (e) {
            setRecherche(e.target.value);
        }}
       />
       </div>

            <div className="table-etudiants">
                <table>
                    <thead>
                        <tr>
                            <th>Matricule</th>
                            <th>Nom</th>
                            <th>Prénom</th>
                            <th>E-mail</th>
                            <th>Date de naissance</th>
                            <th>Téléphone</th>
                            <th>Filière</th>
                            <th>Actions</th>
                            
                        </tr>
                    </thead>

                    <tbody>

    {etudiants.length === 0 && (
        <tr>
            <td colSpan="8">
                Aucun étudiant enregistré.
            </td>
        </tr>
    )}

    {etudiants.length > 0 && etudiantsFiltres.length === 0 && (
        <tr>
            <td colSpan="8">
                Aucun étudiant ne correspond à votre recherche.
            </td>
        </tr>
    )}

    {etudiantsFiltres.map(function (etudiant) {
        return (
            <tr key={etudiant.matricule}>
                <td>{etudiant.matricule}</td>
                <td>{etudiant.nom}</td>
                <td>{etudiant.prenom}</td>
                <td>{etudiant.email}</td>
                <td>{etudiant.dateNaissance}</td>
                <td>{etudiant.telephone}</td>
                <td>{etudiant.filiere}</td>
               <td>
                 <button
                 type="button"
                 className="bouton-modifier"
                 onClick={function () {
                 preparerModification(etudiant);
                 }}
                >
                Modifier
                </button>
                    <button
                        className="bouton-supprimer"
                        onClick={function () {
                            supprimerEtudiant(etudiant.matricule);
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

export default GestionEtudiants;