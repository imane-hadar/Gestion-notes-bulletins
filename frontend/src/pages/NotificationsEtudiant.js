
import React, { useState } from 'react';
import './NotificationsEtudiant.css';

function NotificationsEtudiant() {

    const [notifications] = useState([
        {
            id: 1,
            titre: 'Publication des notes',
            message: 'Les notes du module Programmation Web sont disponibles.',
            date: '17/11/2026'
        },
        {
            id: 2,
            titre: 'Bulletin disponible',
            message: 'Votre bulletin du semestre S4 est disponible.',
            date: '15/11/2026'
        },
        {
            id: 3,
            titre: 'Délibérations',
            message: 'Les résultats des délibérations sont disponibles.',
            date: '12/11/2026'
        }
    ]);

    return (
        <div className="page-notifications-etudiant">

            <h1>Notifications</h1>

            <p>Consulter vos notifications et les informations importantes.</p>

            <div className="liste-notifications-etudiant">

                <h2>Mes notifications</h2>

                {notifications.map(function(notification) {
                    return (
                        <div
                            className="notification-etudiant"
                            key={notification.id}
                        >
                            <h3>{notification.titre}</h3>

                            <p>{notification.message}</p>

                            <span>{notification.date}</span>
                        </div>
                    );
                })}

            </div>

        </div>
    );
}

export default NotificationsEtudiant;
