<?php

namespace App\Http\Controllers;

use App\Models\Filiere;
use Illuminate\Http\Request;

class FiliereController extends Controller
{
    public function index()
    {
        return response()->json(
            Filiere::with('etudiants', 'modules')->get()
        );
    }
    public function store(Request $request)
    {
        $donnees = $request->validate([
            'code' => 'required|string|unique:filieres,code',
            'nom' => 'required|string'
        ]);

        $filiere = Filiere::create($donnees);

        return response()->json($filiere, 201);
    }
    public function update(Request $request, $id)
    {
        $filiere = Filiere::findOrFail($id);

        $donnees = $request->validate([
            'code' => 'required|string|unique:filieres,code,' . $id,
            'nom' => 'required|string'
        ]);

        $filiere->update($donnees);

        return response()->json($filiere);
    }
    public function destroy($id)
    {
        $filiere = Filiere::findOrFail($id);
        $filiere->delete();

        return response()->json([
            'message' => 'Filière supprimée avec succès'
        ]);
    }
    public function associerModules(Request $request, $id)
    {
        $donnees = $request->validate([
            'modules' => 'present|array',
            'modules.*' => 'exists:modules,id'
        ]);

        $filiere = Filiere::findOrFail($id);

        $filiere->modules()->sync($donnees['modules']);

        return response()->json([
            'message' => 'Modules associés avec succès',
            'filiere' => $filiere->load('modules')
        ]);
    }

}
