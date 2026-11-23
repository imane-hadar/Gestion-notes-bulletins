
import React, { useState, useEffect } from 'react';
import './NotificationsEnseignant.css';
import API_URL from '../api';

function NotificationsEnseignant(props) {

    const [notifications, setNotifications] = useState([]);
    const [chargement, setChargement] = useState(true);
    const [erreur, setErreur] = useState('');

    useEffect(function () {

        async function chargerNotifications() {

            try {
                const reponse = await fetch(
                    API_URL + '/notifications',
                    {
                        method: 'GET',
                        headers: {
                            'Accept': 'application/json',
                            'Authorization': 'Bearer ' + props.token
                        }
                    }
                );

                if (!reponse.ok) {
                    throw new Error('Erreur HTTP : ' + reponse.status);
                }

                const donnees = await reponse.json();
                setNotifications(donnees);

            } catch (error) {
                setErreur('Impossible de charger les notifications.');
            } finally {
                setChargement(false);
            }
        }

        if (props.token) {
            chargerNotifications();
        } else {
            setErreur('Token de connexion introuvable.');
            setChargement(false);
        }

    }, [props.token]);

    if (chargement) {
        return <p>Chargement des notifications...</p>;
    }

    if (erreur !== '') {
        return <p>{erreur}</p>;
    }
    const notificationsNonLues = notifications.filter(function (notification) {
    return notification.lu === false;
});
    if (notificationsNonLues.length === 0) {
        return <p>Aucune notification non lue.</p>;
    }

    return (
        <div className="page-notifications-enseignant">

            <p>Consulter vos notifications et les informations importantes.</p>

            <div className="liste-notifications-enseignant">

               {notificationsNonLues.map(function (notification){

                    return (
                        <div
                            className={notification.lu
                                ? 'notification-enseignant notification-lue'
                                : 'notification-enseignant'}
                            key={notification.id}
                        >
                            <h3>{notification.titre}</h3>

                            <p>{notification.message}</p>

                            <span>
                                {new Date(notification.created_at).toLocaleDateString('fr-FR')}
                            </span>

                            <p className="statut-notification">
                                {notification.lu ? 'Lue' : 'Non lue'}
                            </p>
                        </div>
                    );

                })}

            </div>

        </div>
    );
}

export default NotificationsEnseignant;

