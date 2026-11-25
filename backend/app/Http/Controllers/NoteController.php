<?php

namespace App\Http\Controllers;

use Illuminate\Http\Request;
use App\Models\Note;
use App\Models\Module;
use App\Services\MoyenneService;
use App\Models\Notification;
use App\Models\Etudiant;

class NoteController extends Controller
{
    private function verifierAccesModule($user, $moduleId)
    {
        if ($user->role === 'administrateur') {
            return;
        }

        if ($user->role !== 'enseignant') {
            abort(403, 'Accès interdit.');
        }

        $autorise = $user->modules()
            ->where('modules.id', $moduleId)
            ->exists();

        if (!$autorise) {
            abort(403, 'Vous ne pouvez pas gérer les notes de ce module.');
        }
    }

    private function verifierAccesNote($user, $note)
    {
        $this->verifierAccesModule($user, $note->module_id);
    }

    public function index(Request $request)
    {
        $user = $request->user();

        if ($user->role === 'administrateur') {
            return response()->json(Note::all());
        }

        if ($user->role !== 'enseignant') {
            abort(403, 'Accès interdit.');
        }

        $moduleIds = $user->modules()->pluck('modules.id');

        $notes = Note::whereIn('module_id', $moduleIds)->get();

        return response()->json($notes);
    }

    public function store(Request $request)
    {
        $validated = $request->validate([
            'etudiant_id' => 'required|exists:etudiants,id',
            'module_id' => 'required|exists:modules,id',
            'semestre_id' => 'required|exists:semestres,id',
            'note' => 'required|numeric|min:0|max:20'
        ]);

        $this->verifierAccesModule(
            $request->user(),
            $validated['module_id']
        );

        $note = Note::create($validated);

        $this->notifierNoteEtMoyenne(
            $note->etudiant_id,
            'Nouvelle note publiée',
            'Une nouvelle note a été enregistrée dans votre espace étudiant.'
        );

        return response()->json($note, 201);
    }

    public function show(Request $request, $id)
    {
        $note = Note::findOrFail($id);

        $this->verifierAccesNote($request->user(), $note);

        return response()->json($note);
    }

    public function update(Request $request, $id)
    {
        $note = Note::findOrFail($id);

        $this->verifierAccesNote($request->user(), $note);

        $validated = $request->validate([
            'etudiant_id' => 'sometimes|required|exists:etudiants,id',
            'module_id' => 'sometimes|required|exists:modules,id',
            'semestre_id' => 'sometimes|required|exists:semestres,id',
            'note' => 'sometimes|required|numeric|min:0|max:20'
        ]);

        if (isset($validated['module_id'])) {
            $this->verifierAccesModule(
                $request->user(),
                $validated['module_id']
            );
        }

        $note->update($validated);

        $this->notifierNoteEtMoyenne(
            $note->etudiant_id,
            'Note modifiée',
            'Une note a été modifiée dans votre espace étudiant.'
        );

        return response()->json($note);
    }

    public function destroy(Request $request, $id)
    {
        $note = Note::findOrFail($id);

        $this->verifierAccesNote($request->user(), $note);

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

    public function statistiquesAdmissions(MoyenneService $moyenneService)
    {
        $etudiants = Etudiant::with('notes.module')->get();

        $admis = 0;
        $nonAdmis = 0;
        $nonEvalues = 0;

        foreach ($etudiants as $etudiant) {
            $notes = $etudiant->notes->filter(function ($note) {
                return $note->module !== null;
            });

            if ($notes->isEmpty()) {
                $nonEvalues++;
                continue;
            }

            $moyenne = $moyenneService->calculerMoyenne($notes);

            if ($moyenne >= 10) {
                $admis++;
            } else {
                $nonAdmis++;
            }
        }

        $totalEvalues = $admis + $nonAdmis;

        $pourcentageAdmis = $totalEvalues > 0
            ? round(($admis / $totalEvalues) * 100, 2)
            : 0;

        $pourcentageNonAdmis = $totalEvalues > 0
            ? round(($nonAdmis / $totalEvalues) * 100, 2)
            : 0;

        return response()->json([
            'admis' => $admis,
            'non_admis' => $nonAdmis,
            'non_evalues' => $nonEvalues,
            'total_evalues' => $totalEvalues,
            'pourcentage_admis' => $pourcentageAdmis,
            'pourcentage_non_admis' => $pourcentageNonAdmis
        ]);
    }
}
