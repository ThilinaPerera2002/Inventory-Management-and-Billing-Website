<?php

use Illuminate\Http\Request;
use Illuminate\Support\Facades\Route;
use App\Http\Controllers\API\AuthController;
use App\Http\Controllers\API\CategoryController;
use App\Http\Controllers\API\ProductController;
use App\Http\Controllers\API\UserController;
use App\Http\Controllers\API\BillController;
use App\Http\Controllers\API\ReportController;

Route::post('register',[AuthController::class, 'register']);
Route::post('login',[AuthController::class, 'login']);


//bills
Route::post('/store-bill', [BillController::class, 'store']);
Route::get('/bill-history', [BillController::class, 'index']);
Route::get('/bill/{id}', [BillController::class, 'show']);
Route::get('/bill-pdf/{id}', [BillController::class, 'downloadPDF']);
Route::get('/get-latest-bill-id', [BillController::class, 'latestBill']);
Route::get('/today-profit', [BillController::class, 'todayProfit']);


Route::get('/recent-bills', [BillController::class, 'recentBills']);

Route::get('view-category',[CategoryController::class, 'index']);
Route::get('view-product',[ProductController::class, 'index']);

//search
Route::get('/search',[ProductController::class, 'search']);
Route::get('/filter-product', [ProductController::class, 'filterProduct']);
Route::get('/filter-price', [ProductController::class, 'filterPrice']);

Route::get('/search-category',[CategoryController::class, 'search']);

//cards
Route::get('/low-stock',[ProductController::class, 'lowStockItems']);
Route::get('/all-products',[ProductController::class, 'allProducts']);
Route::get('/all-users',[UserController::class, 'allUsers']);
Route::get('/today-bills',[BillController::class, 'todayBillCount']);
Route::get('/no-bills',[BillController::class, 'noBills']);
Route::get('/total-sales',[BillController::class, 'totalSales']);

//chart
Route::get('/report/category-wise-sales', [ReportController::class, 'categoryWiseSales']);
Route::get('/sales-over-time', [ReportController::class, 'salesOverTime']);


Route::middleware('auth:sanctum','isApiAdmin')->group(function(){

    Route::get('/checkingAuthenticated',function(){
        return response()->json(['message'=>'You are in','status'=>200], 200);
    });

    //category

    Route::get('all-category',[CategoryController::class, 'allcategory']);
    
    Route::post('store-category',[CategoryController::class, 'store']);
    Route::get('edit-category/{id}',[CategoryController::class, 'edit']);
    Route::put('update-category/{id}',[CategoryController::class, 'update']);
    Route::delete('delete-category/{id}',[CategoryController::class, 'destroy']);

    //product
    Route::post('store-product',[ProductController::class, 'store']);
    
    Route::get('edit-product/{id}',[ProductController::class, 'edit']);
    Route::post('update-product/{id}',[ProductController::class, 'update']);
    Route::delete('delete-product/{id}',[ProductController::class, 'destroy']);

    //users
    Route::get('view-users',[UserController::class, 'index']);
    Route::post('store-users',[UserController::class, 'store']);
    Route::delete('delete-users/{id}',[UserController::class, 'destroy']);
    Route::get('edit-users/{id}',[UserController::class, 'edit']);
    Route::post('/update-users/{id}', [UserController::class, 'update']);

    //report
    Route::get('/report-generate', [ReportController::class, 'generateReport']);
    //Route::get('/report-export', [ReportController::class, 'exportReportPDF']);

});



Route::middleware('auth:sanctum')->group(function(){

    Route::post('logout',[AuthController::class, 'logout']);
});

Route::middleware('auth:sanctum')->get('/user', function (Request $request) {
    return response()->json($request->user());
});
//Route::middleware(['auth:sanctum', 'isApiAdmin'])->get('/admin/recent-bills', [BillController::class, 'recentBills']);
Route::middleware('auth:sanctum')->get('/checkingAuthenticated', [AuthController::class, 'checkingAuthenticated']);