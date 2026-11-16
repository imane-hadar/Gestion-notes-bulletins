import React from 'react';
import './Statistiques.css';
function Statistiques(){
  const etudiants = '';
  const enseignants ='' ;
  const modules = '';
  const semestres = '';

  const admis = '';
  const nonAdmis = '';

  const total = admis + nonAdmis;

  const pourcentageAdmis = (admis / total) * 100;

  return (
    <div className="statistiques">

      <h1>Statistiques</h1>

      <div className="cercles-statistiques">

        <div className="cercle violet">
          <h2>{etudiants}</h2>
          <p>Étudiants</p>
        </div>

        <div className="cercle bleu">
          <h2>{enseignants}</h2>
          <p>Enseignants</p>
        </div>

        <div className="cercle vert">
          <h2>{modules}</h2>
          <p>Modules</p>
        </div>

        <div className="cercle orange">
          <h2>{semestres}</h2>
          <p>Semestres</p>
        </div>

      </div>

      <h2 className="titre-resultats">
        Résultats des étudiants
      </h2>

      <div className="graphique">

        <div
          className="cercle-resultats"
          style={{
            background: `conic-gradient(
              #55A786 0% ${pourcentageAdmis}%,
              #D96B6B ${pourcentageAdmis}% 100%
            )`
          }}
        >
          <div className="centre-cercle">
            {Math.round(pourcentageAdmis)}%
          </div>
        </div>

        <div className="legende">
          <p>Admis : {admis}</p>
          <p>Non admis : {nonAdmis}</p>
        </div>

      </div>

    </div>
  );
}

export default Statistiques;