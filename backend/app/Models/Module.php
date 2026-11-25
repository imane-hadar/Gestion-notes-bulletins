<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Model;

class Module extends Model
{
    protected $fillable = [
        'nom',
        'code',
        'coefficient',
        'semestre_id'
    ];

    public function notes()
    {
        return $this->hasMany(Note::class);
    }

    public function semestre()
    {
        return $this->belongsTo(Semestre::class);
    }
     public function filieres()
    {
        return $this->belongsToMany(Filiere::class);
    }
    public function enseignants()
   {
    return $this->belongsToMany(User::class, 'enseignant_module');
   }
}

