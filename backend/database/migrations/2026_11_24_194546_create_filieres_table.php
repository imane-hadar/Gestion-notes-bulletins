
<?php

use Illuminate\Database\Migrations\Migration;
use Illuminate\Database\Schema\Blueprint;
use Illuminate\Support\Facades\Schema;
use Illuminate\Support\Facades\DB;

return new class extends Migration
{
    public function up(): void
    {
        Schema::create('filieres', function (Blueprint $table) {
            $table->id();
            $table->string('code')->unique();
            $table->string('nom');
            $table->timestamps();
        });

        DB::table('filieres')->insert([
            [
                'code' => 'IL',
                'nom' => 'Ingénierie Logicielle',
                'created_at' => now(),
                'updated_at' => now()
            ],
            [
                'code' => 'ILTI',
                'nom' => 'Ingénierie Logicielle et Technologies Informatiques',
                'created_at' => now(),
                'updated_at' => now()
            ],
            [
                'code' => 'IA',
                'nom' => 'Informatique Appliquée',
                'created_at' => now(),
                'updated_at' => now()
            ],
            [
                'code' => 'ADIA',
                'nom' => 'Analytique des Données et Intelligence Artificielle',
                'created_at' => now(),
                'updated_at' => now()
            ]
        ]);
    }

    public function down(): void
    {
        Schema::dropIfExists('filieres');
    }
};

