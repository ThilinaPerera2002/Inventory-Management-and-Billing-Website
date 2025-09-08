<!DOCTYPE html>
<html lang="en">
<head>
    <meta charset="UTF-8">
    <title>Customer Bill</title>
    <style>
        body {
            font-family: DejaVu Sans, sans-serif;
            font-size: 12px;
            margin: 0;
            padding: 10px;
        }
        .header, .footer {
            text-align: center;
        }
        .header h2 {
            margin-bottom: 0;
        }
        .info, .footer {
            margin-top: 10px;
        }
        table {
            width: 100%;
            border-collapse: collapse;
            margin-top: 12px;
        }
        th, td {
            border: 1px solid #333;
            padding: 6px 5px;
            text-align: left;
        }
        th {
            background-color: #f2f2f2;
        }
        .right {
            text-align: right;
        }
    </style>
</head>
<body>

    <!-- Shop Header -->
    <div class="header">
        <h2>Mobile Lanka</h2>
        <p>No. 25, Main Street, Panadura<br/>
           Tel: 011-2345678 | Email: info@mobileLanka.lk</p>
    </div>

    <!-- Customer Info -->
    <div class="info">
        <p><strong>Customer Name:</strong> {{ $bill->customer_name }}</p>
        <p><strong>Bil No:</strong> {{ $bill->id ?? '-' }}</p>
        <p><strong>Contact:</strong> {{ $bill->contact ?? '-' }}</p>
        <p><strong>Date:</strong> {{ \Carbon\Carbon::parse($bill->date)->format('Y-m-d h:i A') }}</p>
    </div>

    <!--Item Table -->
    <table>
        <thead>
            <tr>
                <th>#</th>
                <th>Item</th>
                <th class="right">Qty</th>
                <th class="right">Price</th>
                <th class="right">Total</th>
            </tr>
        </thead>
        <tbody>
            @php $grand = 0; @endphp
            @foreach ($bill->billItems as $index => $item)
                @php
                    $lineTotal = $item->quantity * $item->price;
                    $grand += $lineTotal;
                @endphp
                <tr>
                    <td>{{ $index + 1 }}</td>
                    <td>{{ $item->product->name }}</td>
                    <td class="right">{{ $item->quantity }}</td>
                    <td class="right">{{ number_format($item->price, 2) }}</td>
                    <td class="right">{{ number_format($lineTotal, 2) }}</td>
                </tr>
            @endforeach
            <tr>
                <td colspan="4" class="right"><strong>Grand Total</strong></td>
                <td class="right"><strong>{{ number_format($grand, 2) }}</strong></td>
            </tr>
        </tbody>
    </table>

    <!-- Footer -->
    <div class="footer">
        <p>Thank you for your purchase!</p>
    </div>

</body>
</html>
