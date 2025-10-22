import React from "react";
import { useNavigate } from "react-router-dom";
import ClientForm from "../components/ClientForm";
import { createClient } from "../api/clients";
import { useMutation, useQueryClient } from "@tanstack/react-query";

export default function ClientCreatePage() {
  const qc = useQueryClient();
  const navigate = useNavigate();

  const mutation = useMutation({
    mutationFn: (fd: FormData) => createClient(fd),
    onSuccess: (data) => {
      // invalidate list to refetch
      qc.invalidateQueries({ queryKey: ["clients"] });
      // navigate to detail
      navigate(`/clients/${data.slug}`);
    },
  });

  return (
    <div>
      <h2 className="text-xl mb-4">Create Client</h2>
      <ClientForm
        onSubmit={(fd) => {
          mutation.mutateAsync(fd);
        }}
      />

      {mutation.isError && <div className="text-red-600 mt-2">Error creating client.</div>}
    </div>
  );
}
