<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Model;

class Module extends Model
{
    protected $fillable = [
        'nom',
        'code',
        'coefficient'
    ];
    public function notes(){
        return $this->hasMany(Note::class);
    }
}
