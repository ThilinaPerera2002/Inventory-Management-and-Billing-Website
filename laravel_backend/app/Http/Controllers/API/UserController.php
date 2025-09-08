<?php

namespace App\Http\Controllers\API;

use App\Http\Controllers\Controller;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\Validator;
use Illuminate\Support\Facades\Hash; // For password hashing
use App\Models\User;
use Illuminate\Support\Facades\File;

class UserController extends Controller
{
    public function index()
    {
        $users = User::all();
        return response()->json([
            'status' => 200,
            'users' => $users,
        ]);
    }

    public function store(Request $request)
    {
        // Validation logic
        $validator = Validator::make($request->all(), [
            'name' => 'required|max:191',
            'email' => 'required|email|max:191|unique:users,email',
            'password' => 'required|min:8',
            'role_as' => 'required|in:0,1',
        ]);

        if ($validator->fails()) {
            return response()->json([
                'status' => 422,
                'validation_errors' => $validator->errors(),
            ]);
        }

        //Creating the user
        try {
        $user = new User;
        $user->name = $request->input('name');
        $user->email = $request->input('email');
        $user->password = Hash::make($request->input('password')); // Hash passwords
        $user->role_as = $request->input('role_as');

        // Image upload
        if ($request->hasFile('image')) {
                $file = $request->file('image');
                $ext = $file->getClientOriginalExtension();
                $filename = time() . '.' . $ext;
                $file->move(public_path('uploads/user/'), $filename);
                $user->image = 'uploads/user/' . $filename;
            }

        $user->save();

        return response()->json([
            'status' => 200,
            'message' => 'User Added Successfully',
        ]);
        } catch (\Exception $e) {
            return response()->json([
                'status' => 500,
                'message' => 'Server Error: ' . $e->getMessage(),
            ]);
        }
    }

    public function destroy($id)
    {
        $user = User::find($id);

        if ($user) {
            $user->delete();
            return response()->json([
                'status' => 200,
                'message' => 'User Deleted Successfully',
            ]);
        } else {
            return response()->json([
                'status' => 404,
                'message' => 'No User ID found',
            ]);
        }
    }



    public function edit($id)
    {
        $user = User::find($id);
        if ($user) {
            return response()->json([
                'status' => 200,
                'user' => $user, 
            ]);
        } else {
            return response()->json([
                'status' => 404, 
                'message' => 'No User ID Found',
            ]);
        }
    }





    public function update(Request $request, $id)
    {
        $validator = Validator::make($request->all(), [
            'name' => 'required|max:191',
            'email' => 'required|email|max:191|unique:users,email,' . $id, 
            'password' => 'min:8',
            'role_as' => 'required|in:0,1',
        ]);

        if ($validator->fails()) {
            return response()->json([
                'status' => 422,
                'validation_errors' => $validator->messages(), 
            ]);
        }
        else {
        $user = User::find($id);
        if ($user) 
        {
            $user->name = $request->input('name');
            $user->email = $request->input('email');
            $user->password = Hash::make($request->input('password')); 
            $user->role_as = $request->input('role_as');

            // Image upload
            if ($request->hasFile('image')) {
                    $path = $user->image;
                    if (File::exists($path)) {
                        File::delete($path);
                    }
                    $file = $request->file('image');
                    $ext = $file->getClientOriginalExtension();
                    $filename = time() . '.' . $ext;
                    $file->move(public_path('uploads/user/'), $filename);
                    $user->image = 'uploads/user/' . $filename;
                }

            $user->save();

            return response()->json([
                'status' => 200,
                'message' => 'User Updated Successfully',
            ]);
        } else {
            return response()->json([
                'status' => 404,
                'message' => 'No User ID found',
            ]);
        }
    }
    }

    //all users
    public function allUsers() 
    {
        $totalUsers = User::count('id');
        return response()->json(['total_users' => $totalUsers]);
    }

}
