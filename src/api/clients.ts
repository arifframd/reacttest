import type { Client } from "../types/client";
import api from "./api";

export async function createClient(formData: FormData): Promise<Client> {
  const { data } = await api.post<Client>("/clients", formData, {
    headers: { "Content-Type": "multipart/form-data" },
  });
  return data;
}

export async function getClientBySlug(slug: string): Promise<Client> {
  const { data } = await api.get<Client>(`/clients/${encodeURIComponent(slug)}`);
  return data;
}

export async function updateClient(slug: string, formData: FormData): Promise<Client> {
  const { data } = await api.put<Client>(`/clients/${encodeURIComponent(slug)}`, formData, {
    headers: { "Content-Type": "multipart/form-data" },
  });
  return data;
}

export async function deleteClient(slug: string): Promise<void> {
  await api.delete(`/clients/${encodeURIComponent(slug)}`);
}

export async function listClients(): Promise<Client[]> {
  const { data } = await api.get<Client[]>("/clients");
  return data;
}
