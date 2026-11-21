<?php

use Illuminate\Database\Migrations\Migration;
use Illuminate\Database\Schema\Blueprint;
use Illuminate\Support\Facades\Schema;

return new class extends Migration
{
    public function up(): void
    {
        Schema::table('semestres', function (Blueprint $table) {
            $table->string('annee_universitaire')->nullable();
            $table->date('date_debut')->nullable();
            $table->date('date_fin')->nullable();
            $table->string('statut')->default('Actif');
        });
    }

    public function down(): void
    {
        Schema::table('semestres', function (Blueprint $table) {
            $table->dropColumn([
                'annee_universitaire',
                'date_debut',
                'date_fin',
                'statut'
            ]);
        });
    }
};