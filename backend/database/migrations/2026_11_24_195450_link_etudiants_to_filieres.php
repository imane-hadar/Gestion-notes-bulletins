
<?php

use Illuminate\Database\Migrations\Migration;
use Illuminate\Support\Facades\DB;

return new class extends Migration
{
    public function up(): void
    {
        DB::table('etudiants')
            ->where('filiere', 'IDIA')
            ->update(['filiere' => 'ADIA']);

        DB::table('etudiants')
            ->join('filieres', function ($join) {
                $join->on('etudiants.filiere', '=', 'filieres.code');
            })
            ->update([
                'etudiants.filiere_id' => DB::raw('filieres.id')
            ]);
    }

    public function down(): void
    {
        DB::table('etudiants')
            ->where('filiere', 'ADIA')
            ->update(['filiere' => 'IDIA']);

        DB::table('etudiants')->update(['filiere_id' => null]);
    }
};

