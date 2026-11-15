import React,{useState} from 'react';
import './GestionSemestres.css';

function GestionSemestres(){
    const [afficherFormulaire,setAfficherFormulaire]=useState(false);
    const [code, setCode] = useState('');
    const [intitule, setIntitule] = useState('');
    const [anneeUniversitaire, setAnneeUniversitaire] = useState('');
    const [dateDebut, setDateDebut] = useState('');
    const [dateFin, setDateFin] = useState('');
    const [statut, setStatut] = useState('');
    const [semestres, setSemestres] = useState([]);
    const [codeEnModification,setCodeEnModification]=useState('');
    const [recherche, setRecherche] = useState('');
    function ajouterSemestre(e) {

    e.preventDefault();

    const nouveauSemestre = {
        code: code,
        intitule: intitule,
        anneeUniversitaire: anneeUniversitaire,
        dateDebut: dateDebut,
        dateFin: dateFin,
        statut: statut
    };

    if (codeEnModification !== '') {

        const nouvelleListe = semestres.map(function (semestre) {

            if (semestre.code === codeEnModification) {
                return nouveauSemestre;
            }

            return semestre;
        });

        setSemestres(nouvelleListe);

    } else {

        setSemestres(semestres.concat(nouveauSemestre));

    }

    setCode('');
    setIntitule('');
    setAnneeUniversitaire('');
    setDateDebut('');
    setDateFin('');
    setStatut('');

    setCodeEnModification('');
    setAfficherFormulaire(false);
}
function supprimerSemestre(code) {
        const nouvelleListe = semestres.filter(function (semestre) {
            return semestre.code !== code;
        });

        setSemestres(nouvelleListe);
}
function preparerModification(semestre){
    setCode(semestre.code);
     setIntitule(semestre.intitule);
    setAnneeUniversitaire(semestre.anneeUniversitaire);
    setDateDebut(semestre.dateDebut);
    setDateFin(semestre.dateFin);
    setStatut(semestre.statut);

    setCodeEnModification(semestre.code);

    setAfficherFormulaire(true);

}
const semestresFiltres = semestres.filter(function (semestre) {

    const texte = recherche.toLowerCase();

    return (
        semestre.code.toLowerCase().includes(texte) ||
        semestre.intitule.toLowerCase().includes(texte) ||
        semestre.anneeUniversitaire.toLowerCase().includes(texte) ||
        semestre.statut.toLowerCase().includes(texte)
    );
});
       return(
        <div className="page-semestres">
            <div className="entete-semestres">
                <div>
                  <h1>Gestion des semestres</h1>
                  <p>Consulter et gérer les semestres universitaires</p>  
                </div>
              <button className="bouton-ajouter" type="button" onClick={function(){setAfficherFormulaire(true);}}>
                Ajouter Semestre
              </button>
            </div>
            {afficherFormulaire && (
    <form className="form-semestre" onSubmit={ajouterSemestre}>

        <h2>{codeEnModification === ''?'Ajouter un Semestre':'Modifier un Semestre'}</h2>

        <label>Code du semestre</label>
        <input
            type="text"
            placeholder="Exemple : S1"
            value={code}
            onChange={function (e) {
                setCode(e.target.value);
            }}
        />

        <label>Intitulé</label>
        <input
            type="text"
            placeholder="Exemple : Premier semestre"
            value={intitule}
            onChange={function (e) {
                setIntitule(e.target.value);
            }}
        />

        <label>Année universitaire</label>
        <input
            type="text"
            placeholder="Exemple : 2026-2027"
            value={anneeUniversitaire}
            onChange={function (e) {
                setAnneeUniversitaire(e.target.value);
            }}
        />

        <label>Date de début</label>
        <input
            type="date"
            value={dateDebut}
            onChange={function (e) {
                setDateDebut(e.target.value);
            }}
        />

        <label>Date de fin</label>
        <input
            type="date"
            value={dateFin}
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
            <option value="">Choisir un statut</option>
            <option value="Actif">Actif</option>
            <option value="Clôturé">Clôturé</option>
        </select>
    <button type="submit" className="bouton-ajouter">
    {codeEnModification === '' ?'Enregistrer' : 'Enregistrer les modifications'}
    </button>
    <button type="button" className="bouton-annuler"
    onClick={function () {
        setCode('');
        setIntitule('');
        setAnneeUniversitaire('');
        setDateDebut('');
        setDateFin('');
        setCodeEnModification('');
        setAfficherFormulaire(false);}}>
        Annuler
    </button>
    </form>
)}
            <div className="recherche-semestres">
             <input
             type="text"
             placeholder="Rechercher par code, intitulé ou année..."
             value={recherche}
             onChange={function (e) {
             setRecherche(e.target.value);}}/>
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
            <td colSpan="7">
                Aucun semestre enregistré.
            </td>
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
            <tr key={semestre.code}>
                <td>{semestre.code}</td>
                <td>{semestre.intitule}</td>
                <td>{semestre.anneeUniversitaire}</td>
                <td>{semestre.dateDebut}</td>
                <td>{semestre.dateFin}</td>
                <td>{semestre.statut}</td>
                <td>
                     <button
                     type="button" className="bouton-modifier"
                     onClick={function () {
                    preparerModification(semestre);}}>
                    Modifier
                    </button>
                <button type="button" className="bouton-supprimer" onClick={function () {
                supprimerSemestre(semestre.code);}}>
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
