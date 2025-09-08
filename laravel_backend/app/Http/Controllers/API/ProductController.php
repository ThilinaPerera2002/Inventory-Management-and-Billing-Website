<?php

namespace App\Http\Controllers\API;

use App\Models\Product;

use App\Http\Controllers\Controller;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\Validator;
use Illuminate\Support\Facades\File;


class ProductController extends Controller
{

    public function index()
    {
        $products = Product::all();
        return response()->json([
            'status' => 200,
            'products' => $products,
        ]);
    }

    public function store(Request $request)
    {
        $validator = Validator::make($request->all(), [
            'category_id' => 'required|max:191',
            'name' => 'required|max:191',
            'brand' => 'required|max:191',
            'selling_price' => 'required|max:191',
            'original_price' => 'required|max:191',
            'qty' => 'required|max:191',
            //'image' => 'required|image|mimes:jpeg,png,jpg|max:2048',
        ]);

        if ($validator->fails()) {
            return response()->json([
                'status' => 422,
                'errors' => $validator->errors(), // ← fixed: access actual errors
            ]);
        }

        try {
            $product = new Product;

            $product->category_id = $request->category_id;
            $product->name = $request->name;
            $product->description = $request->description;

            $product->selling_price = $request->selling_price;
            $product->original_price = $request->original_price;
            $product->qty = $request->qty;
            $product->brand = $request->brand;

            // Image upload
            if ($request->hasFile('image')) {
                $file = $request->file('image');
                $ext = $file->getClientOriginalExtension();
                $filename = time() . '.' . $ext;
                $file->move(public_path('uploads/product/'), $filename);
                $product->image = 'uploads/product/' . $filename;
            }

            $product->save();

            return response()->json([
                'status' => 200,
                'message' => 'Product Added Successfully',
            ]);
        } catch (\Exception $e) {
            return response()->json([
                'status' => 500,
                'message' => 'Server Error: ' . $e->getMessage(),
            ]);
        }
    }

    public function edit($id)
    {
        $product = Product::find($id);
        if ($product) {
            return response()->json([
                'status' => 200,
                'product' => $product,
            ]);
        } else {
            return response()->json([
                'status' => 400,
                'message' => 'No product Found'
            ]);
        }
    }


    public function update(Request $request, $id)
    {
        $validator = Validator::make($request->all(), [
            'category_id' => 'required|max:191',
            'name' => 'required|max:191',
            'brand' => 'required|max:191',
            'selling_price' => 'required|max:191',
            'original_price' => 'required|max:191',
            'qty' => 'required|max:191',
        ]);

        if ($validator->fails()) {
            return response()->json([
                'status' => 422,
                'errors' => $validator->errors(),
            ]);
        } else {
            //try {
            $product = Product::find($id);
            if ($product) {
                $product->category_id = $request->input('category_id');
                $product->name = $request->input('name');
                $product->description = $request->input('description');

                $product->selling_price = $request->input('selling_price');
                $product->original_price = $request->input('original_price');
                $product->qty = $request->input('qty');
                $product->brand = $request->input('brand');

                //$product->featured = $request->boolean('featured');
                //$product->popular = $request->boolean('popular');
                //$product->status = $request->boolean('status');

                // Image upload
                if ($request->hasFile('image')) {
                    $path = $product->image;
                    if (File::exists($path)) {
                        File::delete($path);
                    }
                    $file = $request->file('image');
                    $ext = $file->getClientOriginalExtension();
                    $filename = time() . '.' . $ext;
                    $file->move(public_path('uploads/product/'), $filename);
                    $product->image = 'uploads/product/' . $filename;
                }
                $product->update();

                return response()->json([
                    'status' => 200,
                    'message' => 'Product Update Successfully',
                ]);
            } else {
                return response()->json([
                    'status' => 404,
                    'message' => 'Product Not Found',
                ]);
            }

            /*} catch (\Exception $e) {
                return response()->json([
                    'status' => 500,
                    'message' => 'Server Error: ' . $e->getMessage(),
                ]);*/
        }
    }


    public function destroy($id)
    {
        $product = Product::find($id);
        if ($product) {
            $product->delete();
            return response()->json([
                'status' => 200,
                'message' => 'Product Deleted Successfully',
            ]);
        } else {
            return response()->json([
                'status' => 404,
                'message' => 'No Product ID found',
            ]);
        }
    }

    public function lowStockItems()
    {
        $lowStock = Product::where('qty', '<', 10)->get();
        return response()->json($lowStock);
    }

    //search
    public function search(Request $request)
    {
        $query = $request->query('query');
        $min = $request->query('min_price');
        $max = $request->query('max_price');

        $products = Product::query();

        if ($query) {
            $products->where(function ($q) use ($query) {
                $q->where('name', 'like', "%$query%")
                    ->orWhere('brand', 'like', "%$query%");
            });
        }

        if ($min) $products->where('selling_price', '>=', $min);
        if ($max) $products->where('selling_price', '<=', $max);

        return response()->json($products->get());
    }

    //allProducts
    public function allProducts()
    {
        $totalProducts = Product::count('id');
        return response()->json(['total_products' => $totalProducts]);
    }

    //filter product
    public function filterProduct(Request $request)
    {
        $categoryId = $request->query('category_id');

        $products = Product::where('category_id', $categoryId)->with('category')->get();

        return response()->json($products);
    }

    //filter price
    public function filterPrice(Request $request)
    {
        $sort = $request->query('sort');

        $products = Product::with('category');

        if ($sort === 'minmax') {
            $products->orderBy('selling_price', 'asc');
        } elseif ($sort === 'maxmin') {
            $products->orderBy('selling_price', 'desc');
        }

        return response()->json($products->get());
    }
}
