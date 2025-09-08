<?php

namespace App\Http\Controllers\API;

use App\Http\Controllers\Controller;
use Illuminate\Http\Request;
use App\Models\Product;
use App\Models\BillItem;
use Carbon\Carbon;
use Illuminate\Support\Facades\DB;
use Barryvdh\DomPDF\Facade\Pdf;
use Illuminate\Support\Facades\Log;


class ReportController extends Controller
{
    public function generateReport(Request $request)
    {
        $startDate = $request->start_date ? Carbon::parse($request->start_date)->startOfDay() : null;
        $endDate = $request->end_date ? Carbon::parse($request->end_date)->endOfDay() : null;
        $stockType = $request->stock_type;
        $categoryId = $request->category_id;
        $topSellingOnly = $request->top_selling_only;
        $includeZeroSales = filter_var($request->include_zero_sales, FILTER_VALIDATE_BOOLEAN);

        // Build base product query
        //$query = Product::query();
        $query = Product::with('category');

        // Filter stock type
        if ($stockType == 'low') {
            $query->where('qty', '<', 10); // adjust threshold if needed
        } elseif ($stockType == 'out') {
            $query->where('qty', '=', 0);
        }

        // Category filter
        if ($categoryId) {
            $query->where('category_id', $categoryId);
        }

        // Filter by sales date range (bill_items.created_at)
        //if ($startDate && $endDate) {
        //$query->whereHas('billItems', function ($q) use ($startDate, $endDate) {
        //$q->whereBetween('created_at', [$startDate, $endDate]);
        //});
        //}

        $products = $query->get();

        // Add total_sold to each product
        $products = $products->map(function ($product) use ($startDate, $endDate) {
            $soldQuery = BillItem::where('product_id', $product->id);

            if ($startDate && $endDate) {
                $soldQuery->whereBetween('created_at', [$startDate, $endDate]);
            }

            $product->total_sold = $soldQuery->sum('quantity');
            return $product;
        });

        // Filter top selling only
        if ($topSellingOnly) {
            $products = $products->sortByDesc('total_sold')->take(10)->values();
        }

        // Exclude zero sales if includeZeroSales is false
        if (!$includeZeroSales) {
            $products = $products->filter(function ($product) {
                return $product->total_sold > 0;
            })->values();
        }

        return response()->json([
            'status' => 200,
            'products' => $products
        ]);
    }

    //bar chart
    // app/Http/Controllers/API/ReportController.php

    public function categoryWiseSales()
    {
        $data = DB::table('bill_items')
            ->join('products', 'bill_items.product_id', '=', 'products.id')
            ->join('categories', 'products.category_id', '=', 'categories.id')
            ->select('categories.name as category', DB::raw('SUM(bill_items.quantity) as total_sales'))
            ->groupBy('categories.name')
            ->get();

        return response()->json([
            'status' => 200,
            'data' => $data
        ]);
    }

    //area chart
    public function salesOverTime()
    {
        $sales = DB::table('bill_items')
            ->select(DB::raw('DATE(created_at) as date'), DB::raw('SUM(total) as total_sales'))
            ->groupBy('date')
            ->orderBy('date')
            ->get();

        return response()->json($sales);
    }
}
