<?php

namespace App\Http\Controllers;

use Illuminate\Http\Request;
use App\Models\Note;
use App\Services\MoyenneService;
use App\Models\Notification;
use App\Models\Etudiant;

class NoteController extends Controller
{
   public function index(){
    $note=Note::all();

    return response()->json($note);
   }
  public function store(Request $request)
{
    $validated = $request->validate([
        'etudiant_id' => 'required|exists:etudiants,id',
        'module_id' => 'required|exists:modules,id',
        'semestre_id' => 'required|exists:semestres,id',
        'note' => 'required|numeric|min:0|max:20'
    ]);

    $note = Note::create($validated);

    $this->notifierNoteEtMoyenne(
        $note->etudiant_id,
        'Nouvelle note publiée',
        'Une nouvelle note a été enregistrée dans votre espace étudiant.'
    );

    return response()->json($note, 201);
}
public function show($id)
{
    $note = Note::findOrFail($id);

    return response()->json($note);
}
public function update(Request $request, $id)
{
    $note = Note::findOrFail($id);

    $validated = $request->validate([
        'etudiant_id' => 'sometimes|required|exists:etudiants,id',
        'module_id' => 'sometimes|required|exists:modules,id',
        'semestre_id' => 'sometimes|required|exists:semestres,id',
        'note' => 'sometimes|required|numeric|min:0|max:20'
    ]);

    $note->update($validated);
    $this->notifierNoteEtMoyenne(
    $note->etudiant_id,
    'Note modifiée',
    'Une note a été modifiée dans votre espace étudiant.'
);

    return response()->json($note);
}
public function destroy($id)
{
    $note = Note::findOrFail($id);

    $note->delete();

    return response()->json([
        'message' => 'Note supprimée avec succès'
    ]);
}
public function mesNotes(Request $request)
{
    $etudiant = $request->user()->etudiant;

    if (!$etudiant) {
        return response()->json([
            'message' => 'Aucun profil étudiant associé à ce compte.'
        ], 404);
    }

    $notes = $etudiant->notes()
        ->with(['module', 'semestre'])
        ->orderBy('id', 'desc')
        ->get();

    return response()->json($notes);
}
public function mesMoyennes(Request $request, MoyenneService $moyenneService)
{
    $etudiant = $request->user()->etudiant;

    if (!$etudiant) {
        return response()->json([
            'message' => 'Aucun profil étudiant associé à ce compte.'
        ], 404);
    }

    $notes = $etudiant->notes()
        ->with(['module', 'semestre'])
        ->get();

    $groupes = $notes->groupBy('semestre_id');

    $resultats = [];

    foreach ($groupes as $semestreId => $notesSemestre) {

        $semestre = $notesSemestre->first()->semestre;

        $moyenne = $moyenneService->calculerMoyenne($notesSemestre);

        $resultats[] = [
            'id' => $semestreId,
            'semestre' => $semestre ? $semestre->nom : 'Non renseigné',
            'moyenne' => round($moyenne, 2)
        ];
    }

    return response()->json($resultats);
}
private function notifierNoteEtMoyenne($etudiantId, $titreNote, $messageNote)
{
    $etudiant = Etudiant::with('user')->find($etudiantId);

    if ($etudiant && $etudiant->user) {

        Notification::create([
            'user_id' => $etudiant->user->id,
            'titre' => $titreNote,
            'message' => $messageNote,
            'type' => 'note',
            'lu' => false
        ]);

        Notification::create([
            'user_id' => $etudiant->user->id,
            'titre' => 'Moyenne mise à jour',
            'message' => 'Votre moyenne du semestre a été actualisée.',
            'type' => 'moyenne',
            'lu' => false
        ]);
    }
}
}
