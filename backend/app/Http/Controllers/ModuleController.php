<?php

namespace App\Http\Controllers;

use Illuminate\Http\Request;
use App\Models\Module;
use App\Models\Notification;
use App\Models\User;
use Illuminate\Validation\ValidationException;

class ModuleController extends Controller
{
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

    private function verifierEnseignants($enseignants)
    {
        if (empty($enseignants)) {
            return;
        }

        $nombreEnseignants = User::whereIn('id', $enseignants)
            ->where('role', 'enseignant')
            ->count();

        if ($nombreEnseignants !== count($enseignants)) {
            throw ValidationException::withMessages([
                'enseignants' => 'La liste contient un utilisateur qui n’est pas un enseignant.'
            ]);
        }
    }

    public function index()
    {
        $modules = Module::with([
            'semestre',
            'enseignants:id,name'
        ])->get();

        return response()->json($modules);
    }

    public function store(Request $request)
    {
        $validated = $request->validate([
            'nom' => 'required|string|max:255',
            'code' => 'required|string|unique:modules,code',
            'coefficient' => 'required|numeric',
            'semestre_id' => 'required|exists:semestres,id',
            'enseignants' => 'sometimes|array',
            'enseignants.*' => 'required|integer|distinct|exists:users,id'
        ]);

        $listeEnseignants = $validated['enseignants'] ?? [];

        $this->verifierEnseignants($listeEnseignants);

        $module = Module::create([
            'nom' => $validated['nom'],
            'code' => $validated['code'],
            'coefficient' => $validated['coefficient'],
            'semestre_id' => $validated['semestre_id']
        ]);

        $module->enseignants()->sync($listeEnseignants);

        $this->notifierAdministrateurs(
            'Nouveau module ajouté',
            'Le module ' . $module->nom . ' a été ajouté.'
        );

        return response()->json(
            $module->load(['semestre', 'enseignants:id,name']),
            201
        );
    }

    public function show($id)
    {
        $module = Module::with([
            'semestre',
            'enseignants:id,name'
        ])->findOrFail($id);

        return response()->json($module);
    }

    public function update(Request $request, $id)
    {
        $module = Module::findOrFail($id);

        $validated = $request->validate([
            'nom' => 'sometimes|required|string|max:255',
            'code' => 'sometimes|required|unique:modules,code,' . $id,
            'coefficient' => 'sometimes|required|numeric',
            'semestre_id' => 'sometimes|required|exists:semestres,id',
            'enseignants' => 'sometimes|array',
            'enseignants.*' => 'required|integer|distinct|exists:users,id'
        ]);

        if (array_key_exists('enseignants', $validated)) {
            $this->verifierEnseignants($validated['enseignants']);
        }

        $module->update([
            'nom' => $validated['nom'] ?? $module->nom,
            'code' => $validated['code'] ?? $module->code,
            'coefficient' => $validated['coefficient'] ?? $module->coefficient,
            'semestre_id' => $validated['semestre_id'] ?? $module->semestre_id
        ]);
        if (array_key_exists('enseignants', $validated)) {
            $module->enseignants()->sync($validated['enseignants']);
        }

        $this->notifierAdministrateurs(
            'Module modifié',
            'Les informations du module ' . $module->nom . ' ont été modifiées.'
        );

        return response()->json(
            $module->load(['semestre', 'enseignants:id,name'])
        );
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


