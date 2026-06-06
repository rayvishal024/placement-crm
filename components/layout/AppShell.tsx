import Sidebar from "./Sidebar";
import Navbar from "./Navbar";

interface AppShellProps {
     children: React.ReactNode;
}

export default function AppShell({
     children,
}: AppShellProps) {
     return (
          <div className="flex min-h-screen">
               <Sidebar />

               <div className="flex-1">
                    <Navbar />

                    <main className="p-6">
                         {children}
                    </main>
               </div>
          </div>
     );
}