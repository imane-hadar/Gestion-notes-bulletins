<?php

use Illuminate\Http\Request;
use Illuminate\Support\Facades\Route;
use App\Http\Controllers\EtudiantController;

Route::get('/user', function (Request $request) {
    return $request->user();
})->middleware('auth:sanctum');
Route::get('/test', function () {
    return response()->json([
        'message' => 'Bienvenue dans notre application Gestion des notes et bulletins'
    ]);
});
Route::get('/etudiants', [EtudiantController::class, 'index']);

Route::post('/etudiants', [EtudiantController::class, 'store']);

Route::get('/etudiants/{id}', [EtudiantController::class, 'show']);

Route::put('/etudiants/{id}', [EtudiantController::class, 'update']);

Route::delete('/etudiants/{id}', [EtudiantController::class, 'destroy']);