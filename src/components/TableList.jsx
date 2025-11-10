// src/components/TableList.jsx
export default function TableList({ columns, data }) {
    return (
        <div className="table-responsive shadow-soft rounded-4">
        <table className="table table-hover align-middle mb-0">
            <thead className="table-success text-success">
            <tr>
                {columns.map((col, i) => (
                <th key={i} className="fw-semibold">
                    {col}
                </th>
                ))}
            </tr>
            </thead>
            <tbody>
            {data?.length ? (
                data.map((row, i) => (
                <tr key={row.id || i}>
                    {columns.map((col, j) => (
                    <td key={j}>{row[col]}</td>
                    ))}
                </tr>
                ))
            ) : (
                <tr>
                <td colSpan={columns.length} className="text-center py-4 text-muted">
                    No hay datos disponibles
                </td>
                </tr>
            )}
            </tbody>
        </table>
        </div>
    );
}
