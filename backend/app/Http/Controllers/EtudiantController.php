<?php

namespace App\Http\Controllers;

use Illuminate\Http\Request;
use App\Models\Etudiant;
use App\Models\Notification;

class EtudiantController extends Controller
{
    // Afficher tous les étudiants
    public function index()
    {
        $etudiants = Etudiant::all();

        return response()->json($etudiants);
    }

    // Ajouter un étudiant
    public function store(Request $request)
    {
        $validated = $request->validate([
            'nom' => 'required|string|max:255',
            'prenom' => 'required|string|max:255',
            'email' => 'required|email|unique:etudiants,email',
            'code_apogee' => 'required|unique:etudiants,code_apogee',
            'date_naissance' => 'nullable|date',
            'telephone' => 'nullable|string',
            'filiere' => 'nullable|string|max:255'
        ]);

        $etudiant = Etudiant::create($validated);

        // Créer une notification
        Notification::create([
            'titre' => 'Nouvel étudiant ajouté',
            'message' => 'L’étudiant ' . $etudiant->prenom . ' ' . $etudiant->nom . ' a été ajouté.',
            'type' => 'Étudiant'
        ]);

        return response()->json($etudiant, 201);
    }

    // Afficher un étudiant
    public function show($id)
    {
        $etudiant = Etudiant::findOrFail($id);

        return response()->json($etudiant);
    }

    // Modifier un étudiant
    public function update(Request $request, $id)
    {
        $etudiant = Etudiant::findOrFail($id);

        $validated = $request->validate([
            'nom' => 'sometimes|required|string|max:255',
            'prenom' => 'sometimes|required|string|max:255',
            'email' => 'sometimes|required|email|unique:etudiants,email,' . $id,
            'code_apogee' => 'sometimes|required|unique:etudiants,code_apogee,' . $id,
            'date_naissance' => 'sometimes|nullable|date',
            'telephone' => 'sometimes|nullable|string',
            'filiere' => 'sometimes|nullable|string|max:255'
        ]);

        $etudiant->update($validated);

        // Créer une notification
        Notification::create([
            'titre' => 'Étudiant modifié',
            'message' => 'Les informations de l’étudiant ' . $etudiant->prenom . ' ' . $etudiant->nom . ' ont été modifiées.',
            'type' => 'Étudiant'
        ]);

        return response()->json($etudiant);
    }

    // Supprimer un étudiant
    public function destroy($id)
    {
        $etudiant = Etudiant::findOrFail($id);

        $nomComplet = $etudiant->prenom . ' ' . $etudiant->nom;

        $etudiant->delete();

        // Créer une notification
        Notification::create([
            'titre' => 'Étudiant supprimé',
            'message' => 'L’étudiant ' . $nomComplet . ' a été supprimé.',
            'type' => 'Étudiant'
        ]);

        return response()->json([
            'message' => 'Étudiant supprimé avec succès'
        ]);
    }
}

