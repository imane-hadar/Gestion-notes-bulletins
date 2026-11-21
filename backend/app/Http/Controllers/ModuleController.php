<?php

namespace App\Http\Controllers;


use Illuminate\Http\Request;
use App\Models\Module;

class ModuleController extends Controller
{public function index(){
    $modules = Module::all();

    return response()->json($modules);
}
public function store(Request $request){
     $validated = $request->validate([
        'nom' => 'required|string|max:255',
        'code' => 'required|unique:modules,code',
        'coefficient' => 'required|numeric'
    ]);

    $module = Module::create($validated);

    return response()->json($module, 201);

}
public function show($id)
{
    $module = Module::findOrFail($id);

    return response()->json($module);
}
public function update(Request $request, $id)
{
    $module = Module::findOrFail($id);

    $validated = $request->validate([
        'nom' => 'sometimes|required|string|max:255',
        'code' => 'sometimes|required|unique:modules,code,' . $id,
        'coefficient' => 'sometimes|required|numeric'
    ]);

    $module->update($validated);

    return response()->json($module);
}
public function destroy($id)
{
    $module = Module::findOrFail($id);

    $module->delete();

    return response()->json([
        'message' => 'Module supprimé avec succès'
    ]);
}
}
