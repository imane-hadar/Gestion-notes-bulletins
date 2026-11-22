<?php

namespace App\Http\Controllers;

use Illuminate\Http\Request;
use App\Models\Notification;

class NotificationController extends Controller
{
   public function index(Request $request)
{
    if ($request->user()->role === 'administrateur') {

        $notifications = Notification::with('user')
            ->orderBy('created_at', 'desc')
            ->get();

    } else {

        $notifications = Notification::where('user_id', $request->user()->id)
            ->orderBy('created_at', 'desc')
            ->get();
    }

    return response()->json($notifications);
}
    public function store(Request $request)
    {
        $validated = $request->validate([
            'user_id' => 'required|exists:users,id',
            'titre' => 'required|string|max:255',
            'message' => 'required|string',
            'type' => 'required|string|max:100'
        ]);

        $notification = Notification::create([
            'user_id' => $validated['user_id'],
            'titre' => $validated['titre'],
            'message' => $validated['message'],
            'type' => $validated['type'],
            'lu' => false
        ]);

        return response()->json([
            'message' => 'Notification ajoutée avec succès',
            'notification' => $notification
        ], 201);
    }

public function marquerCommeLue(Request $request, $id)
{
    if ($request->user()->role === 'administrateur') {

        $notification = Notification::findOrFail($id);

    } else {

        $notification = Notification::where(
            'user_id',
            $request->user()->id
        )->findOrFail($id);

    }

    $notification->update([
        'lu' => true
    ]);

    return response()->json([
        'message' => 'Notification marquée comme lue'
    ]);
}

    public function destroy(Request $request, $id)
    {
        $notification = Notification::where('user_id', $request->user()->id)
            ->findOrFail($id);

        $notification->delete();

        return response()->json([
            'message' => 'Notification supprimée avec succès'
        ]);
    }
}

