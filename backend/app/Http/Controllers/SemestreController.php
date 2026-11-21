<?php

namespace App\Http\Controllers;

use Illuminate\Http\Request;
use App\Models\Semestre;

class SemestreController extends Controller
{
    public function index()
    {
        return response()->json(Semestre::with('modules')->get());
    }

    public function store(Request $request)
    {
        $validated = $request->validate([
            'nom' => 'required|string|max:255',
            'code' => 'required|string|unique:semestres,code',
            'annee_universitaire' => 'required|string|max:20',
            'date_debut' => 'required|date',
            'date_fin' => 'required|date|after:date_debut',
            'statut' => 'required|in:Actif,Clôturé'
        ]);

        $semestre = Semestre::create($validated);

        return response()->json($semestre, 201);
    }

    public function show($id)
    {
        return response()->json(Semestre::findOrFail($id));
    }

    public function update(Request $request, $id)
    {
        $semestre = Semestre::findOrFail($id);

        $validated = $request->validate([
            'nom' => 'sometimes|required|string|max:255',
            'code' => 'sometimes|required|string|unique:semestres,code,' . $id,
            'annee_universitaire' => 'sometimes|required|string|max:20',
            'date_debut' => 'sometimes|required|date',
            'date_fin' => 'sometimes|required|date|after:date_debut',
            'statut' => 'sometimes|required|in:Actif,Clôturé'
        ]);

        $semestre->update($validated);

        return response()->json($semestre);
    }

    public function destroy($id)
    {
        $semestre = Semestre::findOrFail($id);

        $semestre->delete();

        return response()->json([
            'message' => 'Semestre supprimé avec succès'
        ]);
    }
}