
import React, { useState, useEffect } from 'react';

function NotificationsEtudiant(props) {

    const [notifications, setNotifications] = useState([]);
    const [chargement, setChargement] = useState(true);
    const [erreur, setErreur] = useState('');

    useEffect(function () {

        fetch('http://127.0.0.1:8000/api/notifications', {
            method: 'GET',
            headers: {
                'Accept': 'application/json',
                'Authorization': 'Bearer ' + props.token
            }
        })
        .then(function (response) {
            if (!response.ok) {
                throw new Error('Impossible de récupérer les notifications.');
            }
            return response.json();
        })
        .then(function (data) {
            setNotifications(data);
            setChargement(false);
        })
        .catch(function (error) {
            setErreur(error.message);
            setChargement(false);
        });

    }, [props.token]);

    if (chargement) {
        return <p>Chargement des notifications...</p>;
    }

    if (erreur) {
        return <p>{erreur}</p>;
    }

    return (
        <div className="page-notifications-etudiant">

            <div className="liste-notifications-etudiant">

                {notifications.length === 0 ? (
                    <p>Aucune notification pour le moment.</p>
                ) : (

                    notifications.map(function (notification) {
                        return (
                            <div
                                className="notification-etudiant"
                                key={notification.id}
                            >
                                <h3>{notification.titre}</h3>

                                <p>{notification.message}</p>

                                <span>
                                    {new Date(notification.created_at).toLocaleDateString('fr-FR')}
                                </span>

                            </div>
                        );
                    })

                )}

            </div>

        </div>
    );
}

export default NotificationsEtudiant;

