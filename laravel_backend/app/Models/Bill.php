<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Factories\HasFactory;
use Illuminate\Database\Eloquent\Model;

class Bill extends Model
{
    use HasFactory;

    protected $fillable = [
        'customer_name',
        'email',
        'contact',
        'date',
    ];

    public function billItems()
    {
        return $this->hasMany(BillItem::class);
    }
}
