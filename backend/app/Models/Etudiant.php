<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Model;

class Etudiant extends Model
{
    protected $fillable = [
        'nom',
        'prenom',
        'email',
        'code_apogee',
        'date_naissance',
        'telephone'
    ];
    public function notes(){
        return $this->hasMany(Note::class);
    }
}
