<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Model;

class Notification extends Model
{
    protected $fillable = [
        'titre',
        'message',
        'type',
        'lu'
    ];

    protected $casts = [
        'lu' => 'boolean'
    ];
}


