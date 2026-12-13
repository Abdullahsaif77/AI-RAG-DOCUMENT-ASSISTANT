
"use client";

import { useRouter } from "next/navigation";
import { LogOut } from "lucide-react";

export default function LogoutButton() {
  const router = useRouter();

  const handleLogout = () => {
    localStorage.removeItem("access_token");
    router.replace("/login");
  };

  return (
    <button
      onClick={handleLogout}
      className="flex items-center gap-2 rounded-lg px-3 py-2 text-sm text-[#777d79] transition hover:bg-[#f7f7f4] hover:text-[#202522]"
    >
      <LogOut size={17} />
      <span>Logout</span>
    </button>
  );
}
