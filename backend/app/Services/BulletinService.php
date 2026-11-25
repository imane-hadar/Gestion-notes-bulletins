<?php

namespace App\Services;
use App\Models\Etudiant;
use App\Services\MoyenneService;



class BulletinService{
protected $moyenneService;

public function __construct(MoyenneService $moyenneService)
{
    $this->moyenneService = $moyenneService;
}

public function genererBulletin($etudiantId, $semestreId = null)
{
    $etudiant = Etudiant::with('notes.module', 'notes.semestre')
        ->findOrFail($etudiantId);

    $notes = $etudiant->notes;

    if ($semestreId !== null) {
        $notes = $notes->where('semestre_id', (int) $semestreId)->values();
    }

    $notesParSemestre = $notes->groupBy('semestre_id');
    $moyennesSemestres = [];

    foreach ($notesParSemestre as $semestreNotes) {

        $detailsNotes = [];

        foreach ($semestreNotes as $note) {

            $detailsNotes[] = [
                'module' => $note->module->nom,
                'note' => $note->note,
                'coefficient' => $note->module->coefficient
            ];
        }

        $moyennesSemestres[] = [
            'semestre' => $semestreNotes->first()->semestre->nom,
            'moyenne' => $this->moyenneService->calculerMoyenne($semestreNotes),
            'details_notes' => $detailsNotes
        ];
    }

    $moyenne = $this->moyenneService->calculerMoyenne($notes);

    if ($notes->isEmpty()) {
    $decision = 'Non calculée';
} else {
    $decision = $moyenne >= 10 ? 'Admis' : 'Non Admis';
}

    return [
        'etudiant' => [
            'nom' => $etudiant->nom,
            'prenom' => $etudiant->prenom,
            'email' => $etudiant->email,
            'code_apogee' => $etudiant->code_apogee
        ],
        'moyenne_generale' => $moyenne,
        'moyennes_semestres' => $moyennesSemestres,
        'decision' => $decision
    ];
}

}