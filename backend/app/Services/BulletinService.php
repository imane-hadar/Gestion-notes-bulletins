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

public function genererBulletin($etudiantId){
     $etudiant = Etudiant::with('notes.module', 'notes.semestre')->findOrFail($etudiantId);
    
     $notesParSemestre = $etudiant->notes->groupBy('semestre_id');
     $moyennesSemestres = [];

foreach ($notesParSemestre as $semestreId => $notes) {

    $detailsNotes = [];

    foreach ($notes as $note) {

        $detailsNotes[] = [
            'module' => $note->module->nom,
            'note' => $note->note,
            'coefficient' => $note->module->coefficient
        ];

    }

    $moyennesSemestres[] = [
        'semestre' => $notes->first()->semestre->nom,
        'moyenne' => $this->moyenneService->calculerMoyenne($notes),
        'details_notes' => $detailsNotes
    ];

}

     $moyenne = $this->moyenneService->calculerMoyenne($etudiant->notes);
     $decision= $moyenne >= 10 ? 'Admis ':'Non Admis';
    
     return [
    'etudiant' => [
    'nom' => $etudiant->nom,
    'prenom' => $etudiant->prenom,
    'email' => $etudiant->email,
    'code_apogee' => $etudiant->code_apogee
     ],
    'moyenne_generale' => $moyenne,
    'moyennes_semestres' => $moyennesSemestres,
    'decision'=>$decision
];
}


}