import React,{useState} from 'react';
import './RechercheFiltre.css';

function RechercheFiltre(){
const [categorie, setCategorie] = useState('');
const [recherche, setRecherche] = useState('');
const [filiereFiltre, setFiliereFiltre] = useState('');
const [semestreFiltre, setSemestreFiltre] = useState('');
const [anneeFiltre, setAnneeFiltre] = useState('');
const [statutFiltre, setStatutFiltre] = useState('');
const [roleFiltre, setRoleFiltre] = useState('');
function reinitialiserFiltres() {

    setCategorie('');
    setRecherche('');

    setFiliereFiltre('');
    setSemestreFiltre('');
    setAnneeFiltre('');
    setStatutFiltre('');
    setRoleFiltre('');
}
return(
     <div className="page-recherche">
         <h1>Recherche et filtres</h1>
            <p>
                Rechercher et filtrer les informations de l'application.
            </p>
            <div className="form-recherche">

    <label>Choisir une catégorie</label>

    <select
        value={categorie}
        onChange={function (e) {
            setCategorie(e.target.value);
        }}
    >
        <option value="">Toutes les catégories</option>
        <option value="Etudiants">Étudiants</option>
        <option value="Modules">Modules</option>
        <option value="Semestres">Semestres</option>
        <option value="Utilisateurs">Utilisateurs</option>
    </select>

    <label>Rechercher</label>

    <input
        type="text"
        placeholder="Saisir votre recherche..."
        value={recherche}
        onChange={function (e) {
            setRecherche(e.target.value);
        }}
    />
    
{categorie === 'Etudiants' && (

    <div>
        <label>Filière</label>

        <input
            type="text"
            placeholder="Saisir une filière..."
            value={filiereFiltre}
            onChange={function (e) {
                setFiliereFiltre(e.target.value);
            }}
        />

        <label>Semestre</label>

        <select
            value={semestreFiltre}
            onChange={function (e) {
                setSemestreFiltre(e.target.value);
            }}
        >
            <option value="">Tous les semestres</option>
            <option value="S1">S1</option>
            <option value="S2">S2</option>
            <option value="S3">S3</option>
            <option value="S4">S4</option>
            <option value="S5">S5</option>
            <option value="S6">S6</option>
        </select>
    </div>
)}
{categorie === 'Modules' && (

    <div>
        <label>Semestre</label>

        <select
            value={semestreFiltre}
            onChange={function (e) {
                setSemestreFiltre(e.target.value);
            }}
        >
            <option value="">Tous les semestres</option>
            <option value="S1">S1</option>
            <option value="S2">S2</option>
            <option value="S3">S3</option>
            <option value="S4">S4</option>
            <option value="S5">S5</option>
            <option value="S6">S6</option>
        </select>
    </div>
)}
{categorie === 'Semestres' && (

    <div>
        <label>Année universitaire</label>

        <input
            type="text"
            placeholder="Exemple : 2026-2027"
            value={anneeFiltre}
            onChange={function (e) {
                setAnneeFiltre(e.target.value);
            }}
        />

        <label>Statut</label>

        <select
            value={statutFiltre}
            onChange={function (e) {
                setStatutFiltre(e.target.value);
            }}
        >
            <option value="">Tous les statuts</option>
            <option value="Actif">Actif</option>
            <option value="Clôturé">Clôturé</option>
        </select>
    </div>
)}
{categorie === 'Utilisateurs' && (

    <div>
        <label>Rôle</label>

        <select
            value={roleFiltre}
            onChange={function (e) {
                setRoleFiltre(e.target.value);
            }}
        >
            <option value="">Tous les rôles</option>
            <option value="Administrateur">Administrateur</option>
            <option value="Enseignant">Enseignant</option>
            <option value="Etudiant">Étudiant</option>
        </select>

        <label>Statut</label>

        <select
            value={statutFiltre}
            onChange={function (e) {
                setStatutFiltre(e.target.value);
            }}
        >
            <option value="">Tous les statuts</option>
            <option value="Actif">Actif</option>
            <option value="Inactif">Inactif</option>
        </select>
    </div>
)}
<button
    type="button"
    className="bouton-reinitialiser"
    onClick={reinitialiserFiltres}
>
    Réinitialiser
</button>
</div>
<div className="resultats-recherche">

    <h2>Résultats de la recherche</h2>

    {categorie === '' && (
        <p>Veuillez choisir une catégorie.</p>
    )}

    {categorie !== '' && (
        <p>
            Les résultats de la catégorie {categorie} apparaîtront ici.
        </p>
    )}

</div>
     </div>
);
}
export default RechercheFiltre;