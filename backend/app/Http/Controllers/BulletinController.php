<?php

namespace App\Http\Controllers;

use App\Services\BulletinService;
use Illuminate\Http\Request;

class BulletinController extends Controller
{
    public function afficher($id, BulletinService $bulletinService)
{
$bulletin = $bulletinService->genererBulletin($id);

return response()->json($bulletin);
}
}
