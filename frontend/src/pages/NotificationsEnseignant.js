
import React, { useState } from 'react';
import './NotificationsEnseignant.css';

function NotificationsEnseignant() {

    const [notifications] = useState([
        {
            id: 1,
            titre: 'Nouveau module attribué',
            message: 'Le module Programmation Web vous a été attribué.',
            date: '17/11/2026'
        },
        {
            id: 2,
            titre: 'Rappel de saisie des notes',
            message: 'Veuillez compléter la saisie des notes du semestre S5.',
            date: '16/11/2026'
        },
        {
            id: 3,
            titre: 'Information administrative',
            message: 'Les délibérations du semestre S5 sont à préparer.',
            date: '15/11/2026'
        }
    ]);

    return (
        <div className="page-notifications-enseignant">

            <h1>Notifications</h1>
            <p>Consulter vos notifications et les informations importantes.</p>

            <div className="liste-notifications-enseignant">

                <h2>Mes notifications</h2>

                {notifications.map(function(notification) {
                    return (
                        <div
                            className="notification-enseignant"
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

export default NotificationsEnseignant;
