import { Navigate, Route, Routes } from 'react-router-dom';
import Header from './components/Header';
import Tabs from './components/Tabs';
import UsersPage from './pages/UsersPage';
import BooksPage from './pages/BooksPage';

// Rutas:  /usuarios   /libros   /libros/:genre   (cualquier otra redirige a /usuarios)
export default function App() {
  return (
    <div className="min-h-screen">
      <Header />
      <main className="mx-auto max-w-5xl space-y-6 px-4 py-6">
        <Tabs />
        <Routes>
          <Route path="/" element={<Navigate to="/usuarios" replace />} />
          <Route path="/usuarios" element={<UsersPage />} />
          <Route path="/libros" element={<BooksPage />} />
          <Route path="/libros/:genre" element={<BooksPage />} />
          <Route path="*" element={<Navigate to="/usuarios" replace />} />
        </Routes>
      </main>
    </div>
  );
}
