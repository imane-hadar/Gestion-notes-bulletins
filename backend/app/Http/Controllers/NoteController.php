<?php

namespace App\Http\Controllers;

use Illuminate\Http\Request;
use App\Models\Note;

class NoteController extends Controller
{
   public function index(){
    $note=Note::all();

    return response()->json($note);
   }
   public function store(Request $request)
{
    $validated = $request->validate([
        'etudiant_id' => 'required|exists:etudiants,id',
        'module_id' => 'required|exists:modules,id',
        'semestre_id' => 'required|exists:semestres,id',
        'note' => 'required|numeric'
    ]);

    $note = Note::create($validated);

    return response()->json($note, 201);
}
public function show($id)
{
    $note = Note::findOrFail($id);

    return response()->json($note);
}
public function update(Request $request, $id)
{
    $note = Note::findOrFail($id);

    $validated = $request->validate([
        'etudiant_id' => 'sometimes|required|exists:etudiants,id',
        'module_id' => 'sometimes|required|exists:modules,id',
        'semestre_id' => 'sometimes|required|exists:semestres,id',
        'note' => 'sometimes|required|numeric|min:0|max:20'
    ]);

    $note->update($validated);

    return response()->json($note);
}
public function destroy($id)
{
    $note = Note::findOrFail($id);

    $note->delete();

    return response()->json([
        'message' => 'Note supprimée avec succès'
    ]);
}

}
