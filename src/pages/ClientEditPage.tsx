import React from "react";
import { useParams, useNavigate } from "react-router-dom";
import { useQuery, useMutation, useQueryClient } from "@tanstack/react-query";
import { getClientBySlug, updateClient } from "../api/clients";
import ClientForm from "../components/ClientForm";

export default function ClientEditPage() {
  const { slug } = useParams<{ slug: string }>();
  const qc = useQueryClient();
  const navigate = useNavigate();

  const { data, isLoading } = useQuery({
    queryKey: ["client", slug],
    queryFn: () => getClientBySlug(slug!),
    enabled: !!slug,
  });

  const mutation = useMutation({
    mutationFn: (fd: FormData) => updateClient(slug!, fd),
    onSuccess: (updated) => {
      // invalidate cache setelah update
      qc.invalidateQueries({ queryKey: ["clients"] });
      qc.invalidateQueries({ queryKey: ["client", updated.slug] });
      // redirect ke halaman detail
      navigate(`/clients/${updated.slug}`);
    },
  });

  if (isLoading) return <div>Loading...</div>;
  if (!data) return <div>Client not found</div>;

  return (
    <div>
      <h2 className="text-xl mb-4">Edit Client</h2>
      <ClientForm
        initial={data}
        onSubmit={async (fd) => {
          await mutation.mutateAsync(fd);
        }}
      />
    </div>
  );
}
