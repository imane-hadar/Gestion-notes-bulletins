<?php

use Illuminate\Database\Migrations\Migration;
use Illuminate\Database\Schema\Blueprint;
use Illuminate\Support\Facades\Schema;

return new class extends Migration
{
    /**
     * Run the migrations.
     */
   public function up(): void
{
    Schema::create('notes', function (Blueprint $table) {
        $table->id();

        $table->foreignId('etudiant_id')
              ->constrained('etudiants')
              ->cascadeOnDelete();

        $table->foreignId('module_id')
              ->constrained('modules')
              ->cascadeOnDelete();

        $table->foreignId('semestre_id')
              ->constrained('semestres')
              ->cascadeOnDelete();

        $table->decimal('note', 4, 2);

        $table->unique([
            'etudiant_id',
            'module_id',
            'semestre_id'
        ]);

        $table->timestamps();
    });
}
    /**
     * Reverse the migrations.
     */
    public function down(): void
    {
        Schema::dropIfExists('note');
    }
};
