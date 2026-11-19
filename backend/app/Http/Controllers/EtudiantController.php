<?php

namespace App\Http\Controllers;

use Illuminate\Http\Request;
use App\Models\Etudiant;

class EtudiantController extends Controller
{public function index()
{
    $etudiants = Etudiant::all();

    return response()->json($etudiants);
}
public function store(Request $request)
{
    $validated = $request->validate([
        'nom' => 'required|string|max:255',
        'prenom' => 'required|string|max:255',
        'email' => 'required|email|unique:etudiants,email',
        'code_apogee' => 'required|unique:etudiants,code_apogee',
        'date_naissance' => 'nullable|date',
        'telephone' => 'nullable|string'
    ]);

    $etudiant = Etudiant::create($validated);

    return response()->json($etudiant, 201);
}
public function show($id)
{
    $etudiant = Etudiant::findOrFail($id);

    return response()->json($etudiant);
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
        'telephone' => 'sometimes|nullable|string'
    ]);

    $etudiant->update($validated);

    return response()->json($etudiant);
}
public function destroy($id)
{
    $etudiant = Etudiant::findOrFail($id);

    $etudiant->delete();

    return response()->json([
        'message' => 'Étudiant supprimé avec succès'
    ]);
}
}
