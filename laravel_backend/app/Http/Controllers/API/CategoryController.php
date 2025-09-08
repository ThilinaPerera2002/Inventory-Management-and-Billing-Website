<?php

namespace App\Http\Controllers\API;

use App\Http\Controllers\Controller;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\Validator;
use App\Models\Category;

class CategoryController extends Controller
{

    public function index()
    {
        $category = Category::all();
        return response()->json([
            'status' => 200,
            'category' => $category,
        ]);
    }


    public function allcategory()
    { {
            $category = Category::where('status', '0')->get();
            return response()->json([
                'status' => 200,
                'category' => $category,
            ]);
        }
    }



    public function edit($id)
    {
        $category = Category::find($id);
        if ($category) {
            return response()->json([
                'status' => 200,
                'category' => $category
            ]);
        } else {
            return response()->json([
                'status' => 400,
                'message' => 'No Category ID Found'
            ]);
        }
    }


    public function store(Request $request)
    {

        $validator = Validator::make($request->all(), [
            'name' => 'required|max:191',
        ]);
        if ($validator->fails()) {
            return response()->json([
                'status' => 400,
                'message' => 'Category Added Successfully',
            ]);
        } else {
            $category = new Category;
            $category->name = $request->input('name');
            $category->descrip = $request->input('descrip');
            $category->status = $request->input('status') == true ? '1' : '0';
            $category->save();
            return response()->json([
                'status' => 200,
                'message' => 'Category Added Successfully',
            ]);
        }
    }
    public function update(Request $request, $id)
    {
        $validator = Validator::make($request->all(), [
            'name' => 'required|max:191',
        ]);
        if ($validator->fails()) {
            return response()->json([
                'status' => 422,
                'errors' => $validator->messages(),
            ]);
        } else {
            $category = Category::find($id);
            if ($category) {
                $category->name = $request->input('name');
                $category->descrip = $request->input('descrip');
                $category->status = $request->input('status') == true ? '1' : '0';
                $category->save();
                return response()->json([
                    'status' => 200,
                    'message' => 'Category Update Successfully',
                ]);
            } else {
                return response()->json([
                    'status' => 404,
                    'message' => 'No category ID found',
                ]);
            }
        }
    }
    public function destroy($id)
    {
        $category = Category::find($id);
        if ($category) {
            $category->delete();
            return response()->json([
                'status' => 200,
                'message' => 'Category Deleted Successfully',
            ]);
        } else {
            return response()->json([
                'status' => 404,
                'message' => 'No category ID found',
            ]);
        }
    }

    //search
    public function search(Request $request)
    {
        $query = $request->query('query');

        $category = Category::query();

        if ($query) {
            $category->where(function ($q) use ($query) {
                $q->where('name', 'like', "%$query%")
                    ->orWhere('descrip', 'like', "%$query%");
            });
        }

        return response()->json($category->get());
    }
}
