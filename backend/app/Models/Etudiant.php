<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Model;

class Etudiant extends Model
{

    protected $fillable = [
        'user_id',
        'nom',
        'prenom',
        'email',
        'code_apogee',
        'date_naissance',
        'telephone',
        'filiere'
    ];
    public function notes(){
        return $this->hasMany(Note::class);
    }
    public function user()
{
    return $this->belongsTo(User::class);
}
}
