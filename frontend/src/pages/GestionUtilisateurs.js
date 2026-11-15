import React,{useState} from 'react';
import './GestionUtilisateurs.css';

function GestionUtilisateurs(){
const [afficherFormulaire, setAfficherFormulaire] = useState(false);

const [nom, setNom] = useState('');
const [prenom, setPrenom] = useState('');
const [email, setEmail] = useState('');
const [role, setRole] = useState('');
const [statut, setStatut] = useState('');
const [utilisateurs, setUtilisateurs] = useState([]);  
const [emailEnModification, setEmailEnModification] = useState('');
const [recherche, setRecherche] = useState('');  
function ajouterUtilisateur(e) {

    e.preventDefault();

    const nouvelUtilisateur = {
        nom: nom,
        prenom: prenom,
        email: email,
        role: role,
        statut: statut
    };

    if (emailEnModification !== '') {

        const nouvelleListe = utilisateurs.map(function (utilisateur) {

            if (utilisateur.email === emailEnModification) {
                return nouvelUtilisateur;
            }

            return utilisateur;
        });

        setUtilisateurs(nouvelleListe);

    } else {

        setUtilisateurs(utilisateurs.concat(nouvelUtilisateur));

    }

    setNom('');
    setPrenom('');
    setEmail('');
    setRole('');
    setStatut('');

    setEmailEnModification('');
    setAfficherFormulaire(false);
}
function supprimerUtilisateur(email) {
        const nouvelleListe = utilisateurs.filter(function (utilisateur) {
            return utilisateur.email !== email;
        });
        setUtilisateurs(nouvelleListe);
}
function preparerModification(utilisateur) {

    setNom(utilisateur.nom);
    setPrenom(utilisateur.prenom);
    setEmail(utilisateur.email);
    setRole(utilisateur.role);
    setStatut(utilisateur.statut);

    setEmailEnModification(utilisateur.email);

    setAfficherFormulaire(true);
}
const utilisateursFiltres = utilisateurs.filter(function (utilisateur) {

    const texte = recherche.toLowerCase();

    return (
        utilisateur.nom.toLowerCase().includes(texte) ||
        utilisateur.prenom.toLowerCase().includes(texte) ||
        utilisateur.email.toLowerCase().includes(texte) ||
        utilisateur.role.toLowerCase().includes(texte) ||
        utilisateur.statut.toLowerCase().includes(texte)
    );
});

return(
    <div className="page-utilisateurs">
       <div className="entete-utilisateurs">
        <div>
                    <h1>Gestion des utilisateurs</h1>
                    <p>Consulter et gérer les comptes utilisateurs.</p>
        </div>
        <button type="button" className="bouton-ajouter"
        onClick={function () {
        setAfficherFormulaire(true);}}>
        Ajouter un utilisateur
        </button>
       </div>
       {afficherFormulaire && (
<form className="form-utilisateur"  onSubmit={ajouterUtilisateur}>
        <h2>
    {emailEnModification === ''
        ? 'Ajouter un utilisateur'
        : 'Modifier un utilisateur'}
</h2>

        <label>Nom</label>
        <input
            type="text"
            placeholder="Nom"
            value={nom}
            onChange={function (e) {
                setNom(e.target.value);
            }}
        />

        <label>Prénom</label>
        <input
            type="text"
            placeholder="Prénom"
            value={prenom}
            onChange={function (e) {
                setPrenom(e.target.value);
            }}
        />

        <label>E-mail</label>
        <input
            type="email"
            placeholder="Adresse e-mail"
            value={email}
            onChange={function (e) {
                setEmail(e.target.value);
            }}
        />
        <label>Rôle</label>
        <select
            value={role}
            onChange={function (e) {
                setRole(e.target.value);
            }}
        >
            <option value="">Choisir un rôle</option>
            <option value="Administrateur">Administrateur</option>
            <option value="Enseignant">Enseignant</option>
            <option value="Etudiant">Étudiant</option>
        </select>

        <label>Statut</label>
        <select
            value={statut}
            onChange={function (e) {
                setStatut(e.target.value);
            }}
        >
            <option value="">Choisir un statut</option>
            <option value="Actif">Actif</option>
            <option value="Inactif">Inactif</option>
        </select>
<button type="submit" className="bouton-ajouter">
    Enregistrer
</button>

<button
    type="button"
    className="bouton-annuler"
    onClick={function () {
        setNom('');
        setPrenom('');
        setEmail('');
        setRole('');
        setStatut('');
        setEmailEnModification('');
        setAfficherFormulaire(false);
    }}
>
    Annuler
</button>        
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
                            <th>Prénom</th>
                            <th>E-mail</th>
                            <th>Rôle</th>
                            <th>Statut</th>
                            <th>Actions</th>
                        </tr>
                    </thead>

<tbody>
    {utilisateurs.length === 0 && (
        <tr>
            <td colSpan="6">
                Aucun utilisateur enregistré.
            </td>
        </tr>
    )}
    {utilisateurs.length > 0 && utilisateursFiltres.length === 0 && (
        <tr>
            <td colSpan="6">
                Aucun utilisateur ne correspond à votre recherche.
            </td>
        </tr>
    )}
    {utilisateursFiltres.map(function (utilisateur) {
        return (
            <tr key={utilisateur.email}>
                <td>{utilisateur.nom}</td>
                <td>{utilisateur.prenom}</td>
                <td>{utilisateur.email}</td>
                <td>{utilisateur.role}</td>
                <td>{utilisateur.statut}</td>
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
                            supprimerUtilisateur(utilisateur.email);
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