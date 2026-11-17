import React,{useState} from 'react';
import './AccueilEtudiant.css';
import TableauDeBordEtudiant from './TableauDeBordEtudiant';
import MesNotes from './MesNotes';
import MesMoyennes from './MesMoyennes';
import MesBulletins from './MesBulletins';
import NotificationsEtudiant from './NotificationsEtudiant';

function AccueilEtudiant(){
 const [pageActive, setPageActive] = useState('Tableau de bord');

    function AfficherContenu() {

        if (pageActive === 'Tableau de bord') {
            return <TableauDeBordEtudiant/>;
        }

        if (pageActive === 'Mes notes') {
            return <MesNotes/>;
        }

        if (pageActive === 'Mes moyennes') {
            return <MesMoyennes/> ;
        }

        if (pageActive === 'Mes bulletins') {
            return <MesBulletins/>;
        }

        if (pageActive === 'Notifications') {
            return <NotificationsEtudiant/>;
        }

        if (pageActive === 'Déconnexion') {
            return <div><h1>Déconnexion</h1></div>;
        }
    }

    return (
        <div className="etudiant">

            <div className="menu-etudiant">

                <h2> Gestion des notes et bulletins</h2>
                <p className="menu-sous-titre">
                    Espace Étudiant
                </p>

                <button onClick={function() {
                    setPageActive('Tableau de bord');
                }}>
                    Tableau de bord
                </button>

                <button onClick={function() {
                    setPageActive('Mes notes');
                }}>
                    Mes notes
                </button>

                <button onClick={function() {
                    setPageActive('Mes moyennes');
                }}>
                    Mes moyennes
                </button>

                <button onClick={function() {
                    setPageActive('Mes bulletins');
                }}>
                    Mes bulletins
                </button>

                <button onClick={function() {
                    setPageActive('Notifications');
                }}>
                    Notifications
                </button>

                <hr className="menu-separation" />

                <button onClick={function() {
                    setPageActive('Déconnexion');
                }}>
                    Déconnexion
                </button>

            </div>

            <div className="contenu-etudiant">
                {AfficherContenu()}
            </div>

</div>
);
}
export default AccueilEtudiant;