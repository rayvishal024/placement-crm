"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { navLinks } from "@/lib/navigation";

export default function Sidebar() {
     const pathname = usePathname();

     return (
          <aside className="w-64 border-r bg-white">
               <div className="p-4">
                    <h2 className="text-lg font-bold">
                         Placement CRM
                    </h2>
               </div>

               <nav className="space-y-2 p-4">
                    {navLinks.map((item) => {
                         const Icon = item.icon;

                         return (
                              <Link
                                   key={item.href}
                                   href={item.href}
                                   className={`flex items-center gap-2 rounded-md px-3 py-2 transition ${pathname === item.href
                                             ? "bg-black text-white"
                                             : "hover:bg-gray-100"
                                        }`}
                              >
                                   <Icon size={18} />
                                   {item.title}
                              </Link>
                         );
                    })}
               </nav>
          </aside>
     );
}