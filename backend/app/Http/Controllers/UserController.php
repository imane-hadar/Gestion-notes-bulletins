<?php

namespace App\Http\Controllers;

use Illuminate\Http\Request;
use App\Models\User;
use Illuminate\Support\Facades\Hash;
use Illuminate\Validation\Rule;
use Illuminate\Support\Facades\DB;

class UserController extends Controller
{
    public function index()
    {
        $users = User::whereIn('role', ['enseignant', 'etudiant'])
            ->select('id', 'name', 'email', 'role', 'created_at')
            ->get();

        return response()->json($users);
    }
public function store(Request $request)
{
    $validated = $request->validate([
        'name' => 'required|string|max:255',
        'email' => 'required|email|unique:users,email',
        'password' => 'required|min:8',
        'role' => 'required|in:enseignant,etudiant',

        'etudiant.nom' => 'required_if:role,etudiant|string|max:255',
        'etudiant.prenom' => 'required_if:role,etudiant|string|max:255',
        'etudiant.code_apogee' => 'required_if:role,etudiant|unique:etudiants,code_apogee',
    ]);

    $user = DB::transaction(function () use ($validated) {

        $user = User::create([
            'name' => $validated['name'],
            'email' => $validated['email'],
            'password' => Hash::make($validated['password']),
            'role' => $validated['role']
        ]);

        if ($validated['role'] === 'etudiant') {

            $user->etudiant()->create([
                'nom' => $validated['etudiant']['nom'],
                'prenom' => $validated['etudiant']['prenom'],
                'email' => $validated['email'],
                'code_apogee' => $validated['etudiant']['code_apogee']
            ]);

        }

        return $user;
    });

    return response()->json([
        'message' => 'Utilisateur créé avec succès',
        'user' => [
            'id' => $user->id,
            'name' => $user->name,
            'email' => $user->email,
            'role' => $user->role
        ]
    ], 201);
}
    public function show($id)
    {
        $user = User::findOrFail($id);

        if ($user->role === 'administrateur') {
            return response()->json([
                'message' => 'Accès interdit à ce compte'
            ], 403);
        }

        return response()->json(
            $user->only(['id', 'name', 'email', 'role'])
        );
    }
    public function update(Request $request, $id)
    {
        $user = User::findOrFail($id);

        if ($user->role === 'administrateur') {
            return response()->json([
                'message' => 'Le compte administrateur est protégé'
            ], 403);
        }

        $validated = $request->validate([
            'name' => 'sometimes|required|string|max:255',
            'email' => [
                'sometimes',
                'required',
                'email',
                Rule::unique('users', 'email')->ignore($user->id)
            ],
            'role' => 'sometimes|required|in:enseignant,etudiant',
            'password' => 'sometimes|nullable|min:8'
        ]);

        if (!empty($validated['password'])) {
            $validated['password'] = Hash::make($validated['password']);
        } else {
            unset($validated['password']);
        }

        $user->update($validated);

        return response()->json([
            'message' => 'Utilisateur modifié avec succès',
            'user' => $user->only(['id', 'name', 'email', 'role'])
        ]);
    }
    public function destroy($id)
    {
        $user = User::findOrFail($id);

        if ($user->role === 'administrateur') {
            return response()->json([
                'message' => 'Le compte administrateur ne peut pas être supprimé'
            ], 403);
        }

        $user->delete();

        return response()->json([
            'message' => 'Utilisateur supprimé avec succès'
        ]);
    }
    public function affecterModules(Request $request, $id)
{
    $enseignant = User::findOrFail($id);

    if ($enseignant->role !== 'enseignant') {
        return response()->json([
            'message' => 'Cet utilisateur n’est pas un enseignant.'
        ], 403);
    }

    $validated = $request->validate([
        'modules' => 'present|array',
        'modules.*' => 'required|integer|distinct|exists:modules,id'
    ]);

    $enseignant->modules()->sync($validated['modules']);

    return response()->json([
        'message' => 'Modules affectés avec succès.',
        'modules' => $enseignant->modules()->get()
    ]);
}

public function mesModules(Request $request)
{
    $user = $request->user();

    if ($user->role !== 'enseignant') {
        return response()->json([
            'message' => 'Accès réservé aux enseignants.'
        ], 403);
    }

    $modules = $user->modules()->with('semestre')->get();

    return response()->json($modules);
}
}
