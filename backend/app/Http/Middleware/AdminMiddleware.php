<?php

namespace App\Http\Middleware;

use Closure;
use Illuminate\Http\Request;
use Symfony\Component\HttpFoundation\Response;

class AdminMiddleware
{
    public function handle(Request $request, Closure $next): Response
    {
        if ($request->user()->role !== 'administrateur') {
            return response()->json([
                'message' => 'Accès interdit. Réservé à l’administrateur.'
            ], 403);
        }

        return $next($request);
    }
}