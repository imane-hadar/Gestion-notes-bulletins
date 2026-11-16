import React,{useState} from 'react';
import './AccueilEnseignant.css';

function AccueilEneignant(){
const [pageActive,setPageActive]=useState('Tableau de bord');
function AfficherContenu(){
    if(pageActive === 'Tableau de bord'){
     return (
    <div>
        <h1>Espace Enseignant</h1>
        <p>Bienvenue dans votre espace enseignant.</p>
    </div>);
    }
    if (pageActive === 'Mes modules') {
    return (
        <div>
            <h1>Mes modules</h1>
        </div> );
   }
   if (pageActive === 'Gestion des notes') {
    return <div><h1>Gestion des notes</h1></div>;
   }

   if (pageActive === 'Moyennes') {
    return <div><h1>Moyennes</h1></div>;
   }

   if (pageActive === 'Délibérations') {
    return <div><h1>Délibérations</h1></div>;
   }
   if (pageActive === 'Bulletins PDF') {
    return <div><h1>Bulletins PDF</h1></div>;
   }
   if (pageActive === 'Notifications') {
    return <div><h1>Notifications</h1></div>;
   }
   if (pageActive === 'Déconnexion') {
    return <div><h1>Déconnexion</h1></div>;
   }
}

return(
 <div className="enseignant">
   <div className="menu-enseignant">
     <h2>Gestion des notes</h2>
     <p>ESPACE ENSEIGNANT</p>
     <button onClick={function(){return setPageActive('Tableau de bord')}}>
        Tableau de bord
     </button>
     <button onClick={function() {
    setPageActive('Mes modules');}}>
     Mes modules
     </button>
     <button onClick={function() {
      setPageActive('Gestion des notes');}}>
      Gestion des notes
      </button>
      <button onClick={function() {
      setPageActive('Moyennes');}}>
      Moyennes
     </button>
     <button onClick={function() {
     setPageActive('Délibérations');}}>
     Délibérations
     </button>

     <button onClick={function() {
     setPageActive('Bulletins PDF');}}>
     Bulletins PDF
     </button>
     <button onClick={function() {
     setPageActive('Déconnexion');}}>
     Déconnexion
     </button>
   </div>
   <div className="contenu-enseignant">
    {AfficherContenu()}
   </div>
 </div>
);
}
export default  AccueilEneignant;