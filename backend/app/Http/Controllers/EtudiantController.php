<?php

namespace App\Http\Controllers;

use Illuminate\Http\Request;
use App\Models\Etudiant;
use App\Models\User;
use App\Models\Notification;
use Illuminate\Support\Facades\Hash;
use Illuminate\Support\Facades\DB;

class EtudiantController extends Controller
{
    public function index()
    {
        return response()->json(Etudiant::all());
    }

    public function store(Request $request)
    {
        $validated = $request->validate([
            'nom' => 'required|string|max:255',
            'prenom' => 'required|string|max:255',
            'email' => 'required|email|unique:etudiants,email|unique:users,email',
            'password' => 'required|string|min:8',
            'code_apogee' => 'required|unique:etudiants,code_apogee',
            'date_naissance' => 'nullable|date',
            'telephone' => 'nullable|string',
            'filiere_id' => 'required|exists:filieres,id'
        ]);

        $etudiant = DB::transaction(function () use ($validated) {

            $user = User::create([
                'name' => $validated['prenom'] . ' ' . $validated['nom'],
                'email' => $validated['email'],
                'password' => Hash::make($validated['password']),
                'role' => 'etudiant'
            ]);

            $donneesEtudiant = $validated;
            unset($donneesEtudiant['password']);

            $donneesEtudiant['user_id'] = $user->id;
            $donneesEtudiant['filiere_id'] = $validated['filiere_id'];
            $donneesEtudiant['filiere'] = \App\Models\Filiere::find($validated['filiere_id'])->code;

            return Etudiant::create($donneesEtudiant);
        });

        Notification::create([
            'titre' => 'Nouvel étudiant ajouté',
            'message' => 'L’étudiant ' . $etudiant->prenom . ' ' . $etudiant->nom . ' a été ajouté.',
            'type' => 'Étudiant'
        ]);

        return response()->json($etudiant, 201);
    }

    public function show($id)
    {
        return response()->json(Etudiant::findOrFail($id));
    }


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
        'filiere_id' => 'sometimes|required|exists:filieres,id',
        'password' => 'sometimes|nullable|string|min:8'
    ]);

    DB::transaction(function () use ($etudiant, $validated) {

        $motDePasse = $validated['password'] ?? null;

        unset($validated['password']);


if (isset($validated['filiere_id'])) {
    $validated['filiere'] = \App\Models\Filiere::findOrFail($validated['filiere_id'])->code;
}
        $etudiant->update($validated);

        if ($etudiant->user) {

            $donneesUser = [
                'name' => $etudiant->prenom . ' ' . $etudiant->nom,
                'email' => $etudiant->email
            ];

            if ($motDePasse !== null && $motDePasse !== '') {
                $donneesUser['password'] = Hash::make($motDePasse);
            }

            $etudiant->user->update($donneesUser);

        } elseif ($motDePasse !== null && $motDePasse !== '') {

            $user = User::create([
                'name' => $etudiant->prenom . ' ' . $etudiant->nom,
                'email' => $etudiant->email,
                'password' => Hash::make($motDePasse),
                'role' => 'etudiant'
            ]);

            $etudiant->user_id = $user->id;
            $etudiant->save();
        }
    });

    $etudiant->refresh();

    Notification::create([
        'titre' => 'Étudiant modifié',
        'message' => 'Les informations de l’étudiant ' . $etudiant->prenom . ' ' . $etudiant->nom . ' ont été modifiées.',
        'type' => 'Étudiant'
    ]);

    return response()->json($etudiant);
}


    public function destroy($id)
    {
        $etudiant = Etudiant::findOrFail($id);

        $nomComplet = $etudiant->prenom . ' ' . $etudiant->nom;

        DB::transaction(function () use ($etudiant) {
            $user = $etudiant->user;

            $etudiant->delete();

            if ($user && $user->role === 'etudiant') {
                $user->delete();
            }
        });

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
