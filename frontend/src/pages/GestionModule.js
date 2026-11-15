import React, { useState } from 'react';
import './GestionModule.css';

function GestionModule() {

    const [recherche, setRecherche] = useState('');
    const [afficherFormulaire, setAfficherFormulaire] = useState(false);

    const [code, setCode] = useState('');
    const [intitule, setIntitule] = useState('');
    const [coefficient, setCoefficient] = useState('');
    const [semestre, setSemestre] = useState('');
    const [modules, setModules] = useState([]);

    function ajouterModule(e) {

    e.preventDefault();

    const nouveauModule = {
        code: code,
        intitule: intitule,
        coefficient: coefficient,
        semestre: semestre
    };

    setModules(modules.concat(nouveauModule));

    setCode('');
    setIntitule('');
    setCoefficient('');
    setSemestre('');

    setAfficherFormulaire(false);
}
function supprimerModule(code) {
        const nouvelleListe = modules.filter(function (module) {
            return module.code !== code;
        });

        setModules(nouvelleListe);
}
const modulesFiltres = modules.filter(function (module) {

    const texte = recherche.toLowerCase();

    return (
        module.code.toLowerCase().includes(texte) ||
        module.intitule.toLowerCase().includes(texte) ||
        module.coefficient.toString().toLowerCase().includes(texte) ||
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
                        setAfficherFormulaire(true);
                    }}
                >
                    Ajouter un module
                </button>
            </div>

            {afficherFormulaire && (
                <form className="form-module" onSubmit={ajouterModule}>

                    <h2>Ajouter un module</h2>

                    <label>Code du module</label>
                    <input
                        type="text"
                        placeholder="Code du module"
                        value={code}
                        onChange={function (e) {
                            setCode(e.target.value);
                        }}
                    />

                    <label>Intitulé</label>
                    <input
                        type="text"
                        placeholder="Intitulé du module"
                        value={intitule}
                        onChange={function (e) {
                            setIntitule(e.target.value);
                        }}
                    />

                    <label>Coefficient</label>
                    <input
                        type="number"
                        placeholder="Coefficient"
                        value={coefficient}
                        onChange={function (e) {
                            setCoefficient(e.target.value);
                        }}
                    />

                    <label>Semestre</label>
                    <input
                        type="text"
                        placeholder="Exemple : S1"
                        value={semestre}
                        onChange={function (e) {
                            setSemestre(e.target.value);
                        }}
                    />

                
<button type="submit" className="bouton-ajouter">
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
            <tr key={module.code}>
                <td>{module.code}</td>
                <td>{module.intitule}</td>
                <td>{module.coefficient}</td>
                <td>{module.semestre}</td>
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