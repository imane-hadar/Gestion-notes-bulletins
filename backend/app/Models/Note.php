<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Model;

class Note extends Model{
   protected $fillable = [
    'etudiant_id',
    'module_id',
    'semestre_id',
    'note'
];
 
public function etudiant()
{
    return $this->belongsTo(Etudiant::class);
}
public function module()
{
    return $this->belongsTo(Module::class);
}

public function semestre()
{
    return $this->belongsTo(Semestre::class);
}
}
