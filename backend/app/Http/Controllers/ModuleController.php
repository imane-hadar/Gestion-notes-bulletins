<?php

namespace App\Http\Controllers;

use Illuminate\Http\Request;
use App\Models\Module;

class ModuleController extends Controller
{
    // Afficher tous les modules avec leurs semestres
    public function index()
    {
        $modules = Module::with('semestre')->get();

        return response()->json($modules);
    }

    // Ajouter un module
    public function store(Request $request)
    {
        $validated = $request->validate([
            'nom' => 'required|string|max:255',
            'code' => 'required|string|unique:modules,code',
            'coefficient' => 'required|numeric',
            'semestre_id' => 'required|exists:semestres,id'
        ]);

        $module = Module::create($validated);

        return response()->json($module->load('semestre'), 201);
    }

    // Afficher un module
    public function show($id)
    {
        $module = Module::with('semestre')->findOrFail($id);

        return response()->json($module);
    }

    // Modifier un module
    public function update(Request $request, $id)
    {
        $module = Module::findOrFail($id);

        $validated = $request->validate([
            'nom' => 'sometimes|required|string|max:255',
            'code' => 'sometimes|required|unique:modules,code,' . $id,
            'coefficient' => 'sometimes|required|numeric',
            'semestre_id' => 'sometimes|required|exists:semestres,id'
        ]);

        $module->update($validated);

        return response()->json($module->load('semestre'));
    }

    // Supprimer un module
    public function destroy($id)
    {
        $module = Module::findOrFail($id);

        $module->delete();

        return response()->json([
            'message' => 'Module supprimé avec succès'
        ]);
    }
}
