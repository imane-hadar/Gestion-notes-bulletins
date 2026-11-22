<?php

namespace App\Http\Controllers;

use App\Services\BulletinService;
use Illuminate\Http\Request;
use Barryvdh\DomPDF\Facade\Pdf;
use App\Models\Etudiant;

class BulletinController extends Controller
{
    public function mesBulletins(Request $request)
    {
        $etudiant = $request->user()->etudiant;

        if (!$etudiant) {
            return response()->json([
                'message' => 'Aucun profil étudiant associé à ce compte.'
            ], 404);
        }

        $bulletins = $etudiant->notes()
            ->with('semestre')
            ->get()
            ->groupBy('semestre_id')
            ->map(function ($notes) {

                $semestre = $notes->first()->semestre;

                return [
                    'id' => $semestre->id,
                    'semestre' => $semestre->nom
                ];
            })
            ->values();

        return response()->json($bulletins);
    }

    
public function afficher(Request $request, BulletinService $bulletinService, $id)
{
    $utilisateur = $request->user();
    if ($utilisateur->role === 'etudiant') {

        $etudiant = $utilisateur->etudiant;

        if (!$etudiant || $etudiant->id != $id) {
            return response()->json([
                'message' => 'Vous ne pouvez pas accéder à ce bulletin.'
            ], 403);
        }

    }
    elseif (
        $utilisateur->role === 'enseignant' ||
        $utilisateur->role === 'administrateur'
    ) {

        $etudiant = Etudiant::find($id);

        if (!$etudiant) {
            return response()->json([
                'message' => 'Étudiant introuvable.'
            ], 404);
        }

    }
    else {
        return response()->json([
            'message' => 'Accès non autorisé.'
        ], 403);
    }

    $bulletin = $bulletinService->genererBulletin($etudiant->id);

    $pdf = Pdf::loadView('bulletins.pdf', [
        'bulletin' => $bulletin
    ]);

    return $pdf->download(
        'Bulletin_' . $bulletin['etudiant']['nom'] . '.pdf'
    );
}
public function monBulletin(Request $request, BulletinService $bulletinService, $semestreId)
{
    $etudiant = $request->user()->etudiant;

    if (!$etudiant) {
        return response()->json([
            'message' => 'Aucun profil étudiant associé à ce compte.'
        ], 404);
    }
    $existe = $etudiant->notes()
        ->where('semestre_id', $semestreId)
        ->exists();

    if (!$existe) {
        return response()->json([
            'message' => 'Aucun bulletin disponible pour ce semestre.'
        ], 404);
    }

    $bulletin = $bulletinService->genererBulletin(
        $etudiant->id,
        $semestreId
    );

    $pdf = Pdf::loadView('bulletins.pdf', [
        'bulletin' => $bulletin
    ]);

    $nomSemestre = $bulletin['moyennes_semestres'][0]['semestre'];

    return $pdf->download(
        'Bulletin_' . $nomSemestre . '.pdf'
    );
}

}
