import React from "react";
import { useParams, useNavigate, Link } from "react-router-dom";
import { useQuery, useMutation, useQueryClient } from "@tanstack/react-query";
import { getClientBySlug, deleteClient } from "../api/clients";

export default function ClientDetailPage() {
  const { slug } = useParams<{ slug: string }>();
  const qc = useQueryClient();
  const navigate = useNavigate();

  const { data, isLoading } = useQuery({
    queryKey: ["client", slug],
    queryFn: () => getClientBySlug(slug!),
    enabled: !!slug,
  });

  const del = useMutation({
    mutationFn: () => deleteClient(slug!),
    onSuccess: () => {
      qc.invalidateQueries({ queryKey: ["clients"] });
      navigate("/");
    },
  });

  if (isLoading) return <div>Loading...</div>;
  if (!data) return <div>Not found</div>;

  return (
    <div>
      <h2 className="text-2xl">{data.name}</h2>
      <img src={data.client_logo} alt={data.name} className="h-32 my-3" />
      <p>
        <strong>Slug:</strong> {data.slug}
      </p>
      <p>
        <strong>Prefix:</strong> {data.client_prefix}
      </p>
      <p>
        <strong>Address:</strong> {data.address}
      </p>

      <div className="mt-4">
        <Link to={`/clients/${data.slug}/edit`} className="mr-2 px-3 py-1 bg-yellow-400">
          Edit
        </Link>
        <button
          onClick={() => {
            if (confirm("Hapus client? (soft delete)")) {
              del.mutate();
            }
          }}
          className="px-3 py-1 bg-red-600 text-white"
        >
          Delete
        </button>
      </div>
    </div>
  );
}
