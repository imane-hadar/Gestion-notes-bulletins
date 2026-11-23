
import React, { useState, useEffect } from 'react';
import API_URL from '../api';

function Notifications(props) {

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

        chargerNotifications();

    }, [props.token]);

    async function marquerCommeLue(id) {

        try {
            const reponse = await fetch(
                'http://127.0.0.1:8000/api/notifications/' + id + '/lue',
                {
                    method: 'PUT',
                    headers: {
                        'Accept': 'application/json',
                        'Authorization': 'Bearer ' + props.token
                    }
                }
            );

            if (!reponse.ok) {
                alert('Impossible de modifier la notification.');
                return;
            }

            setNotifications(function (ancienneListe) {
                return ancienneListe.map(function (notification) {
                    if (notification.id === id) {
                        return { ...notification, lu: true };
                    }
                    return notification;
                });
            });

        } catch (error) {
            alert('Erreur de connexion au serveur.');
        }
    }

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
        <div className="liste-notifications">

           {notificationsNonLues.map(function (notification){

                return (
                    <div
                        className={notification.lu
                            ? 'notification-item notification-lue'
                            : 'notification-item'}
                        key={notification.id}
                    >

                        <div className="notification-contenu">

                            <h3>{notification.titre}</h3>

                            <p>{notification.message}</p>

                            <span>{notification.type}</span>

                            <p className="notification-statut">
                                {notification.lu ? 'Lue' : 'Non lue'}
                            </p>

                        </div>

                        <div className="notification-actions">

                            <p className="notification-date">
                                {new Date(notification.created_at).toLocaleDateString('fr-FR')}
                            </p>

                            {!notification.lu && (
                                <button
                                    type="button"
                                    onClick={function () {
                                        marquerCommeLue(notification.id);
                                    }}
                                >
                                    Marquer comme lue
                                </button>
                            )}

                        </div>

                    </div>
                );
            })}

        </div>
    );
}

export default Notifications;

