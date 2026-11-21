<?php

namespace App\Http\Controllers;

use Illuminate\Http\Request;
use App\Models\Semestre;

class SemestreController extends Controller
{
    public function index(){
        $semestre=Semestre::all();
        return response()->json($semestre);
    }
    public function store(Request $request){
        $validated=$request->validate([
          'nom'=>'required|string|max:255',
          'code'=>'required|unique:semestre,code'
        ]);
        $semestre=Semestre::create($validated);
        return response()->json($semestre,201);
    }
    public function show($id)
{
    $semestre = Semestre::findOrFail($id);

    return response()->json($semestre);
}

public function update(Request $request, $id)
{
    $semestre = Semestre::findOrFail($id);

    $validated = $request->validate([
        'nom' => 'sometimes|required|string|max:255',
        'code' => 'sometimes|required|unique:semestres,code,' . $id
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
