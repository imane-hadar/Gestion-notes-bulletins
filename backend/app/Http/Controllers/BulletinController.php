<?php

namespace App\Http\Controllers;

use App\Services\BulletinService;
use Illuminate\Http\Request;
use Barryvdh\DomPDF\Facade\Pdf;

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

    public function afficher(Request $request, BulletinService $bulletinService)
    {
        $etudiant = $request->user()->etudiant;

        if (!$etudiant) {
            return response()->json([
                'message' => 'Aucun profil étudiant associé à ce compte.'
            ], 404);
        }

        $bulletin = $bulletinService->genererBulletin($etudiant->id);

        $pdf = Pdf::loadView('bulletins.pdf', [
            'bulletin' => $bulletin
        ]);

        return $pdf->download(
            'Bulletin_' . $bulletin['etudiant']['nom'] . '.pdf'
        );
    }
}
