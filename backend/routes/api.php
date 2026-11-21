<?php

use Illuminate\Http\Request;
use Illuminate\Support\Facades\Route;
use App\Http\Controllers\EtudiantController;
use App\Http\Controllers\ModuleController;
use App\Http\Controllers\SemestreController;
use App\Http\Controllers\NoteController;
use App\Http\Controllers\BulletinController;
use App\Http\Controllers\AuthController;
use App\Http\Controllers\UserController;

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

Route::get('/modules', [ModuleController::class, 'index']);

Route::post('/modules', [ModuleController::class, 'store']);

Route::get('/modules/{id}', [ModuleController::class, 'show']);

Route::put('/modules/{id}', [ModuleController::class, 'update']);

Route::delete('/modules/{id}', [ModuleController::class, 'destroy']);

Route::get('/semestres',[SemestreController::class,'index']);

Route::post('/semestres', [SemestreController::class, 'store']);

Route::get('/semestres/{id}', [SemestreController::class, 'show']);

Route::put('/semestres/{id}', [SemestreController::class, 'update']);

Route::delete('/semestres/{id}', [SemestreController::class, 'destroy']);

Route::get('/notes',[NoteController::class,'index']);

Route::post('/notes',[NoteController::class,'store']);

Route::get('/notes/{id}',[NoteController::class,'show']);

Route::put('/notes/{id}',[NoteController::class,'update']);

Route::delete('/notes/{id}',[NoteController::class,'delete']);

Route::get('/bulletins/{id}', [BulletinController::class, 'afficher']);

Route::post('/login', [AuthController::class, 'login']);

Route::post('/logout', [AuthController::class, 'logout'])
    ->middleware('auth:sanctum');

Route::post('/users', [UserController::class, 'store'])
    ->middleware(['auth:sanctum', 'admin']);