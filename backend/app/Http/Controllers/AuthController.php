<?php

namespace App\Http\Controllers;

use Illuminate\Http\Request;
use App\Models\User;
use Illuminate\Support\Facades\Hash;

class AuthController extends Controller
{
    public function login(Request $request){
        $validated=$request->validate([
            'email'=>'required|email',
            'password'=>'required',
            'role' => 'required|in:administrateur,enseignant,etudiant'
        ]);
        $user=User::where('email',$validated['email'])->first();
      
        if(!$user){
            return response()->json(['message'=>'Email ou mot de passe incorrect'],401);
        }
        if (!Hash::check($validated['password'], $user->password)) {
        return response()->json([
        'message' => 'Email ou mot de passe incorrect'], 401);
       }
       if ($user->role !== $validated['role']) {
        return response()->json([
            'message' => 'Ce compte ne correspond pas au rôle sélectionné.'
        ], 403);
    }

       $token = $user->createToken('auth_token')->plainTextToken;
       return response()->json([
    'message' => 'Connexion réussie',
    'user' => $user,
    'role' => $user->role,
    'token' => $token
]);

    }
    public function logout(Request $request)
{
    $request->user()->currentAccessToken()->delete();

    return response()->json([
        'message' => 'Déconnexion réussie'
    ]);
}
}
