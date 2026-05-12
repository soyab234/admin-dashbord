// Table.jsx
import "./table.scss";

export const Table = () => {
    const rows = [
        {
            id: 1,
            product: "MacBook Pro",
            customer: "John Doe",
            date: "12 May",
            amount: "$1200",
            status: "Approved",
        },
        {
            id: 2,
            product: "iPhone 15",
            customer: "Sarah Smith",
            date: "11 May",
            amount: "$900",
            status: "Pending",
        },
        {
            id: 3,
            product: "AirPods",
            customer: "Michael",
            date: "10 May",
            amount: "$250",
            status: "Approved",
        },
        {
            id: 4,
            product: "Apple Watch",
            customer: "Emma",
            date: "09 May",
            amount: "$450",
            status: "Declined",
        },
    ];

    return (
        <div className="tableContainer">
            <h3 className="title">Latest Transactions</h3>

            <table>
                <thead>
                    <tr>
                        <th>ID</th>
                        <th>Product</th>
                        <th>Customer</th>
                        <th>Date</th>
                        <th>Amount</th>
                        <th>Status</th>
                    </tr>
                </thead>

                <tbody>
                    {rows.map((row) => (
                        <tr key={row.id}>
                            <td>{row.id}</td>
                            <td>{row.product}</td>
                            <td>{row.customer}</td>
                            <td>{row.date}</td>
                            <td>{row.amount}</td>
                            <td>
                                <span className={`status ${row.status.toLowerCase()}`}>
                                    {row.status}
                                </span>
                            </td>
                        </tr>
                    ))}
                </tbody>
            </table>
        </div>
    );
};