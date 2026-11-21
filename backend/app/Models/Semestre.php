<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Model;

class Semestre extends Model
{
    protected $fillable = [
        'nom',
        'code',
        'annee_universitaire',
        'date_debut',
        'date_fin',
        'statut'
    ];

    public function notes()
    {
        return $this->hasMany(Note::class);
    }

    public function modules()
    {
        return $this->hasMany(Module::class);
    }
}
