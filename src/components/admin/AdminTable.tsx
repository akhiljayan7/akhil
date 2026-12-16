interface AdminTableProps {
  id: string;
  caption: string;
  headers: string[];
  children: React.ReactNode;
}

export function AdminTable({ id, caption, headers, children }: AdminTableProps) {
  return (
    <div tabIndex={0} role="region" aria-labelledby={id} className="admin-table-wrapper">
      <table className="admin-table">
        <caption id={id} className="visually-hidden">
          {caption}
        </caption>
        <thead>
          <tr>
            {headers.map((h) => (
              <th key={h} scope="col">
                {h}
              </th>
            ))}
          </tr>
        </thead>
        <tbody>{children}</tbody>
      </table>
    </div>
  );
}
