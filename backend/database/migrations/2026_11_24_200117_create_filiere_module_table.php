
<?php

use Illuminate\Database\Migrations\Migration;
use Illuminate\Database\Schema\Blueprint;
use Illuminate\Support\Facades\Schema;

return new class extends Migration
{
    public function up(): void
    {
        Schema::create('filiere_module', function (Blueprint $table) {
            $table->id();

            $table->foreignId('filiere_id')
                  ->constrained('filieres')
                  ->cascadeOnDelete();

            $table->foreignId('module_id')
                  ->constrained('modules')
                  ->cascadeOnDelete();

            $table->unique(['filiere_id', 'module_id']);
        });
    }

    public function down(): void
    {
        Schema::dropIfExists('filiere_module');
    }
};

