import Navbar from './components/layout/Navbar';
import Footer from './components/layout/Footer';
import AppRoutes from './routes/AppRoutes';

export default function App() {
  return (
    <>
      <Navbar />
      <main style={{ minHeight: '80vh', padding: '24px' }}>
        <AppRoutes />
      </main>
      <Footer />
    </>
  );
}
