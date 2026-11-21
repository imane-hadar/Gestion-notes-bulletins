<?php

namespace App\Http\Controllers;

use Illuminate\Http\Request;
use App\Models\Notification;

class NotificationController extends Controller
{
    public function index()
    {
        return response()->json(
            Notification::orderBy('created_at', 'desc')->get()
        );
    }
    public function store(Request $request)
    {
        $validated = $request->validate([
            'titre' => 'required|string|max:255',
            'message' => 'required|string',
            'type' => 'required|string|max:100'
        ]);

        $notification = Notification::create($validated);

        return response()->json([
            'message' => 'Notification ajoutée avec succès',
            'notification' => $notification
        ], 201);
    }
    public function marquerCommeLue($id)
    {
        $notification = Notification::findOrFail($id);

        $notification->update([
            'lu' => true
        ]);

        return response()->json([
            'message' => 'Notification marquée comme lue'
        ]);
    }
    public function destroy($id)
    {
        $notification = Notification::findOrFail($id);
        $notification->delete();

        return response()->json([
            'message' => 'Notification supprimée avec succès'
        ]);
    }
}

