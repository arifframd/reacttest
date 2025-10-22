export interface Client {
  id: number;
  name: string;
  slug: string;
  is_project: string;
  self_capture: string;
  client_prefix: string;
  client_logo: string; // URL
  address?: string | null;
  phone_number?: string | null;
  city?: string | null;
  created_at?: string;
  updated_at?: string;
  deleted_at?: string | null;
}
