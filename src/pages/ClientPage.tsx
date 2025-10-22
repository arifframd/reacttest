import { useQuery } from "@tanstack/react-query";
import { listClients } from "../api/clients";
import { Link } from "react-router-dom";

export default function ClientsPage() {
  const { data, isLoading, error } = useQuery({
    queryKey: ["clients"],
    queryFn: listClients,
    staleTime: 1000 * 60, // 1 menit
  });

  if (isLoading) return <div>Loading...</div>;
  if (error) return <div>Error loading clients</div>;

  return (
    <div>
      <h2 className="text-xl mb-4">Clients</h2>
      <table className="w-full">
        <thead>
          <tr>
            <th>Name</th>
            <th>Slug</th>
            <th>Logo</th>
            <th>Actions</th>
          </tr>
        </thead>
        <tbody>
          {data?.map((c) => (
            <tr key={c.id}>
              <td>{c.name}</td>
              <td>{c.slug}</td>
              <td>{c.client_logo ? <img src={c.client_logo} alt={c.name} className="h-12" /> : "—"}</td>
              <td>
                <Link to={`/clients/${c.slug}`} className="mr-2">
                  View
                </Link>
                <Link to={`/clients/${c.slug}/edit`} className="mr-2">
                  Edit
                </Link>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
