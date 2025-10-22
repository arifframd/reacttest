import { Routes, Route, Link } from "react-router-dom";
import ClientCreatePage from "./pages/ClientCreatePage";
import ClientEditPage from "./pages/ClientEditPage";
import ClientDetailPage from "./pages/ClientDetailPage";
import ClientsPage from "./pages/ClientPage";

export default function App() {
  return (
    <div className="container mx-auto p-4">
      <header className="flex justify-between items-center mb-4">
        <h1 className="text-2xl font-bold">Clients Admin</h1>
        <nav>
          <Link to="/" className="mr-3">
            List
          </Link>
          <Link to="/clients/create">Create</Link>
        </nav>
      </header>

      <Routes>
        <Route path="/" element={<ClientsPage />} />
        <Route path="/clients/create" element={<ClientCreatePage />} />
        <Route path="/clients/:slug/edit" element={<ClientEditPage />} />
        <Route path="/clients/:slug" element={<ClientDetailPage />} />
      </Routes>
    </div>
  );
}
