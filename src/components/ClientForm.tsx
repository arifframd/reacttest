import React, { useEffect } from "react";
import { useForm } from "react-hook-form";
import slugify from "slugify";
import type { Client } from "../types/client";

type Props = {
  initial?: Partial<Client>;
  onSubmit: (fd: FormData) => void | Promise<void>;
};

export default function ClientForm({ initial = {}, onSubmit }: Props) {
  const { register, handleSubmit, setValue, watch } = useForm({
    defaultValues: {
      name: initial.name || "",
      slug: initial.slug || "",
      client_prefix: initial.client_prefix || "",
      is_project: initial.is_project || "0",
      self_capture: initial.self_capture || "1",
      address: initial.address || "",
      phone_number: initial.phone_number || "",
      city: initial.city || "",
    },
  });

  const name = watch("name");

  // auto-generate slug from name if slug empty
  useEffect(() => {
    if (!initial.slug) {
      const s = slugify(name || "", { lower: true, strict: true });
      setValue("slug", s);
    }
  }, [name, setValue, initial.slug]);

  const submit = async (data: any) => {
    const fd = new FormData();
    fd.append("name", data.name);
    fd.append("slug", data.slug);
    fd.append("client_prefix", data.client_prefix);
    fd.append("is_project", data.is_project);
    fd.append("self_capture", data.self_capture);
    fd.append("address", data.address || "");
    fd.append("phone_number", data.phone_number || "");
    fd.append("city", data.city || "");
    // file input: register as "client_logo"
    const fileInput = document.getElementById("client_logo") as HTMLInputElement;
    if (fileInput && fileInput.files && fileInput.files[0]) {
      fd.append("client_logo", fileInput.files[0]);
    }
    await onSubmit(fd);
  };

  return (
    <form onSubmit={handleSubmit(submit)} className="space-y-3">
      <div>
        <label className="block">Name</label>
        <input {...register("name", { required: true })} className="border p-1 w-full" />
      </div>
      <div>
        <label className="block">Slug</label>
        <input {...register("slug", { required: true })} className="border p-1 w-full" />
      </div>
      <div>
        <label className="block">Client Prefix</label>
        <input {...register("client_prefix", { required: true })} className="border p-1 w-full" />
      </div>
      <div>
        <label className="block">Logo (png/jpg)</label>
        <input id="client_logo" type="file" accept="image/*" />
        {initial.client_logo && <img src={initial.client_logo} alt="logo" className="h-20 mt-2" />}
      </div>
      <div>
        <label className="block">Address</label>
        <textarea {...register("address")} className="border p-1 w-full" />
      </div>
      <div className="flex space-x-2">
        <button type="submit" className="px-4 py-2 bg-blue-600 text-white rounded">
          Save
        </button>
      </div>
    </form>
  );
}
