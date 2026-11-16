
import React from 'react';
import './Notifications.css';

function Notifications() {

  const notifications = [
    {
      id: 1,
      titre: "Nouvel étudiant ajouté",
      message: "Un nouvel étudiant a été enregistré.",
      date: "Aujourd'hui",
      type: "etudiant",
      lue: false
    },
    {
      id: 2,
      titre: "Nouvel enseignant ajouté",
      message: "Un nouvel enseignant a été enregistré.",
      date: "Aujourd'hui",
      type: "enseignant",
      lue: false
    },
    {
      id: 3,
      titre: "Modification d'un module",
      message: "Les informations d'un module ont été modifiées.",
      date: "Hier",
      type: "module",
      lue: true
    },
    {
      id: 4,
      titre: "Bulletins disponibles",
      message: "Les bulletins du semestre sont disponibles.",
      date: "Hier",
      type: "bulletin",
      lue: true
    }
  ];

  return (
    <div className="notifications">

      <h1>Notifications</h1>

      <p className="description">
        Consultez les dernières activités de l'application.
      </p>

      <div className="notifications-liste">

        {notifications.map(function(notification) {

          return (
            <div
              className={notification.lue
                ? "notification lue"
                : "notification non-lue"}
              key={notification.id}
            >

              <div className="notification-icon">
                {notification.type === "etudiant" && "🎓"}
                {notification.type === "enseignant" && "👨‍🏫"}
                {notification.type === "module" && "📚"}
                {notification.type === "bulletin" && "📄"}
              </div>

              <div className="notification-contenu">

                <h3>{notification.titre}</h3>

                <p>{notification.message}</p>

                <span>{notification.date}</span>

              </div>

              <div className="notification-statut">
                {notification.lue ? "Lue" : "Non lue"}
              </div>

            </div>
          );

        })}

      </div>

    </div>
  );
}

export default Notifications;
