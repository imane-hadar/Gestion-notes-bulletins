import React,{useState} from 'react';
import './AccueilEnseignant.css';
import TableauDeBordEnseignant from './TableauDeBordEnseignant';
import GestionNotes from './GestionNotes';
import MesModules from './MesModules';
import Moyennes from './Moyennes';
import Delibrations from './Delibrations';
import BulletinsPDF from './BulletinsPDF';
import NotificationsEnseignant from './NotificationsEnseignant';
function AccueilEnseignant(){
const [pageActive,setPageActive]=useState('Tableau de bord');
function AfficherContenu(){
    if(pageActive === 'Tableau de bord'){
     return <TableauDeBordEnseignant/>;
    }
    if (pageActive === 'Mes modules') {
    return <MesModules/>;
   }
   if (pageActive === 'Gestion des notes') {
    return <GestionNotes/>;
   }

   if (pageActive === 'Moyennes') {
    return <Moyennes/>;
   }

   if (pageActive === 'Délibérations') {
    return <Delibrations/>;
   }
   if (pageActive === 'Bulletins PDF') {
    return <BulletinsPDF/>;
   }
   if (pageActive === 'Notifications') {
    return <NotificationsEnseignant/>;
   }
   if (pageActive === 'Déconnexion') {
    return <div><h1>Déconnexion</h1></div>;
   }
}

return(
 <div className="enseignant">
   <div className="menu-enseignant">
     <h2>Gestion des notes et bulletins</h2>
     <p className="menu-sous-titre">ESPACE ENSEIGNANT</p>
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
     setPageActive('Notifications');}}>
     Notifications
     </button>
     <hr className="menu-separation" />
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
export default  AccueilEnseignant;