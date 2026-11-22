<?php
namespace App\Http\Controllers;

use Illuminate\Http\Request;
use App\Models\Module;
use App\Models\Notification;
use App\Models\User;

class ModuleController extends Controller
{
    // Envoyer une notification à tous les administrateurs
    private function notifierAdministrateurs($titre, $message)
    {
        $administrateurs = User::where('role', 'administrateur')->get();

        foreach ($administrateurs as $administrateur) {
            Notification::create([
                'user_id' => $administrateur->id,
                'titre' => $titre,
                'message' => $message,
                'type' => 'Module',
                'lu' => false
            ]);
        }
    }

    public function index()
    {
        $modules = Module::with('semestre')->get();

        return response()->json($modules);
    }

    public function store(Request $request)
    {
        $validated = $request->validate([
            'nom' => 'required|string|max:255',
            'code' => 'required|string|unique:modules,code',
            'coefficient' => 'required|numeric',
            'semestre_id' => 'required|exists:semestres,id'
        ]);

        $module = Module::create($validated);

        $this->notifierAdministrateurs(
            'Nouveau module ajouté',
            'Le module ' . $module->nom . ' a été ajouté.'
        );

        return response()->json($module->load('semestre'), 201);
    }

    public function show($id)
    {
        $module = Module::with('semestre')->findOrFail($id);

        return response()->json($module);
    }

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

        $this->notifierAdministrateurs(
            'Module modifié',
            'Les informations du module ' . $module->nom . ' ont été modifiées.'
        );

        return response()->json($module->load('semestre'));
    }

    public function destroy($id)
    {
        $module = Module::findOrFail($id);

        $nomModule = $module->nom;

        $module->delete();

        $this->notifierAdministrateurs(
            'Module supprimé',
            'Le module ' . $nomModule . ' a été supprimé.'
        );

        return response()->json([
            'message' => 'Module supprimé avec succès'
        ]);
    }
}

