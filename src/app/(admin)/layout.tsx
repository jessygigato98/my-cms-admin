import Navbar from '@/components/layout/Navbar';
import { Sidebar } from '@/components/layout/Sidebar';

export default function AdminLayout({
    children,
}: {
  children: React.ReactNode;
}) {
    return(
        <div className="h-screen flex flex-col">
          <Navbar />
          <div className="flex flex-1 overflow-hidden">
            <Sidebar />
            <main className="flex-1 p-6 overflow-y-auto">
              {children}
            </main>
          </div>
        </div>
    );
}