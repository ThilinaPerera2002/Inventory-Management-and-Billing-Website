<!DOCTYPE html>
<html>
<head>
    <title>Report</title>
    <style>
        body { font-family: sans-serif; }
        table { width: 100%; border-collapse: collapse; margin-top: 20px; }
        th, td { border: 1px solid #000; padding: 8px; text-align: left; }
    </style>
</head>
<body>
    <h2>Product Report ({{ $from }} to {{ $to }})</h2>

    <table>
        <thead>
            <tr>
                <th>Name</th>
                <th>Category</th>
                <th>Qty</th>
                <th>Total Sold</th>
            </tr>
        </thead>
        <tbody>
            @foreach($products as $product)
                <tr>
                    <td>{{ $product->name }}</td>
                    <td>{{ $product->category->name ?? 'N/A' }}</td>
                    <td>{{ $product->qty }}</td>
                    <td>{{ $product->total_sold ?? 0 }}</td>
                </tr>
            @endforeach
        </tbody>
    </table>
</body>
</html>




