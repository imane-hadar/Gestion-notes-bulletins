import React from 'react';
import './TableauDeBordEnseignant.css';

function TableauDeBordEnseignant(){
return(
<div className="tableau-bord-enseignant">
 <h1>Espace Enseignant</h1>
 <p>Bienvenue dans votre espace enseignant.</p>
 <div className="cartes-enseignant">

    <div className="carte-enseignant">
        <h3>Mes modules</h3>
        <p>—</p>
    </div>
    <div className="carte-enseignant">
    <h3>Mes étudiants</h3>
    <p>—</p>
    </div>

    <div className="carte-enseignant">
    <h3>Notes à saisir</h3>
    <p>—</p>
    </div>

    <div className="carte-enseignant">
    <h3>Notifications</h3>
    <p>—</p>
    </div>

  </div>
</div>
);
}
export default TableauDeBordEnseignant;