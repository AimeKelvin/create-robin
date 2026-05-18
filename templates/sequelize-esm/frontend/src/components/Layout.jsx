import Navbar from './Navbar';
import Sidebar from './Sidebar';

export default function Layout({ children }) {
  return (
    <div className="min-h-screen bg-slate-50">
      <Navbar />
      <div className="grid md:grid-cols-[256px_1fr]">
        <Sidebar />
        <main className="p-5 md:p-8">{children}</main>
      </div>
    </div>
  );
}
