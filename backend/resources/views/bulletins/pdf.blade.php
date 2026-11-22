
<!DOCTYPE html>
<html lang="fr">
<head>
    <meta charset="UTF-8">

    <title>Bulletin de notes</title>

    <style>
        body {
            font-family: DejaVu Sans, sans-serif;
            color: #493047;
            font-size: 12px;
        }

        .entete {
            text-align: center;
            border-bottom: 3px solid #493047;
            padding-bottom: 15px;
            margin-bottom: 25px;
        }

        .entete h1 {
            color: #493047;
            font-size: 23px;
        }

        .informations {
            margin-bottom: 25px;
            line-height: 2;
        }

        h2 {
            color: #493047;
            font-size: 16px;
            margin-top: 25px;
        }

        table {
            width: 100%;
            border-collapse: collapse;
            margin-top: 12px;
        }

        th {
            background-color: #493047;
            color: white;
            padding: 10px;
        }

        td {
            border: 1px solid #ddd;
            padding: 9px;
            text-align: center;
        }

        .resultat {
            margin-top: 25px;
            padding: 15px;
            border: 1px solid #493047;
            text-align: center;
            font-size: 15px;
        }

        .decision {
            font-weight: bold;
            color: #493047;
        }

        .pied {
            text-align: center;
            margin-top: 45px;
            color: #777;
            font-size: 10px;
        }
    </style>
</head>

<body>

    <div class="entete">
        <h1>GESTION DES NOTES ET BULLETINS</h1>
        <p>Bulletin de résultats académiques</p>
    </div>

    <div class="informations">
        <strong>Nom :</strong> {{ $bulletin['etudiant']['nom'] }}<br>

        <strong>Prénom :</strong> {{ $bulletin['etudiant']['prenom'] }}<br>

        <strong>Email :</strong> {{ $bulletin['etudiant']['email'] }}<br>

        <strong>Code Apogée :</strong> {{ $bulletin['etudiant']['code_apogee'] }}
    </div>

    @foreach ($bulletin['moyennes_semestres'] as $semestre)

        <h2>{{ $semestre['semestre'] }}</h2>

        <table>
            <thead>
                <tr>
                    <th>Module</th>
                    <th>Note /20</th>
                    <th>Coefficient</th>
                </tr>
            </thead>

            <tbody>
                @foreach ($semestre['details_notes'] as $detail)
                    <tr>
                        <td>{{ $detail['module'] }}</td>
                        <td>{{ $detail['note'] }}</td>
                        <td>{{ $detail['coefficient'] }}</td>
                    </tr>
                @endforeach
            </tbody>
        </table>

        <p>
            <strong>Moyenne du semestre :</strong>
            {{ number_format($semestre['moyenne'], 2) }}/20
        </p>

    @endforeach

    <div class="resultat">
        <p>
            <strong>Moyenne générale :</strong>
            {{ number_format($bulletin['moyenne_generale'], 2) }}/20
        </p>

        <p class="decision">
            Décision : {{ $bulletin['decision'] }}
        </p>
    </div>

    <div class="pied">
        Gestion des notes et bulletins — Année universitaire 2026-2027
    </div>

</body>
</html>
