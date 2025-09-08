<?php

namespace App\Http\Controllers\API;

use App\Http\Controllers\Controller;
use Illuminate\Http\Request;
use App\Models\Bill;
use App\Models\Product;
use App\Models\BillItem;
use Barryvdh\DomPDF\Facade\Pdf;
use Carbon\Carbon;
use Illuminate\Support\Facades\DB;
//use Barryvdh\DomPDF\Facade\Pdf as DomPDF;



class BillController extends Controller
{
    public function store(Request $request)
    {
        $validated = $request->validate([
            'customer_name' => 'required|string|max:191',
            'date' => 'required|date',
            'items' => 'required|array|min:1',
        ]);

        try {
            $bill = new Bill();
            $bill->customer_name = $request->customer_name;
            $bill->email = $request->email;
            $bill->contact = $request->contact;
            $bill->date = $request->date;
            $bill->save();

            foreach ($request->items as $item) {
                $bill->billItems()->create([
                    'product_id' => $item['product_id'],
                    'quantity' => $item['quantity'],
                    'price' => $item['price'],
                    'total' => $item['total'],
                ]);

                // reduce quantity from product table
                $product = Product::find($item['product_id']);
                if ($product) {
                    $product->qty -= $item['quantity'];
                    if ($product->qty < 0) 
                    {
                        $product->qty = 0; // Avoid negative qty
                    }
                    $product->save();
                }
            }

            return response()->json([
                'status' => 200,
                'message' => 'Bill stored successfully.',
                'bill_id' => $bill->id
            ]);
        } catch (\Exception $e) {
            return response()->json([
                'status' => 500,
                'message' => 'Server error: ' . $e->getMessage()
            ]);
        }
    }

    public function recentBills()
    {
        $bills = Bill::with('billItems.product')  // eager load products
        ->latest()
        ->take(5)
        ->get()
        ->map(function ($bill) {
            $items = $bill->billItems->map(function ($item) {
                return [
                    'id' => $item->id,
                    'quantity' => $item->quantity,
                    'total' => $item->total,
                    'product' => [
                        'name' => optional($item->product)->name,
                    ],
                ];
            });

            return [
                'id' => $bill->id,
                'customer_name' => $bill->customer_name,
                'created_at' => $bill->created_at,
                'total' => $items->sum('total'),
                'items' => $items,
            ];
        });

    return response()->json([
        'status' => 200,
        'bills' => $bills,
    ]);
    }

    public function todayBillCount()
    {
        $today = Carbon::today();

        $count = Bill::whereDate('created_at', $today)->count();

        return response()->json([
            'status' => 200,
            'today_bill_count' => $count,
        ]);
    }

    //downlord bill
    public function downloadPDF($id)
    {
        $bill = Bill::with('billItems.product')->findOrFail($id);

        $pdf = Pdf::loadView('pdf.bill', compact('bill'));
        return $pdf->download('bill_'.$bill->id.'.pdf');
    }
    public function latestBill()
    {
        $last = \App\Models\Bill::latest()->first();
        return response()->json([
            'status' => 200,
            'bill_id' => $last ? $last->id : null,
        ]);
    }

    public function todayProfit()
    {
        $today = Carbon::today();

        $profit = DB::table('bill_items')
            ->join('products', 'bill_items.product_id', '=', 'products.id')
            ->whereDate('bill_items.created_at', $today)
            ->select(DB::raw('SUM((bill_items.price - products.original_price) * bill_items.quantity) as total_profit'))
            ->first();

        return response()->json([
            'status' => 200,
            'today_profit' => $profit->total_profit ?? 0,
        ]);
    }

    public function noBills()
    {
        $noBills = Bill::count('id');
        return response()->json(['no_Bills' => $noBills]);
        //$totalProducts = Product::count('id');
        //return response()->json(['total_products' => $totalProducts]);
    }


    public function totalSales()
    {
        $totalSales = BillItem::sum('total');
        return response()->json(['total_sales' => $totalSales]);
    }
}
