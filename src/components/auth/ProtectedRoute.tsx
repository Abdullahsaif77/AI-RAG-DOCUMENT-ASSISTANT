"use client";

import { useEffect } from "react";
import { useRouter } from "next/navigation";
import { Loader2 } from "lucide-react";

import { useGetCurrentUserQuery } from "../../store/api/authApi"

export default function ProtectedRoute({
  children,
}: {
  children: React.ReactNode;
}) {
  const router = useRouter();

  const token =
    typeof window !== "undefined"
      ? localStorage.getItem("access_token")
      : null;

  const {
    data: user,
    isLoading,
    isError,
  } = useGetCurrentUserQuery(undefined, {
    skip: !token,
  });

  useEffect(() => {
    if (!token || isError) {
      localStorage.removeItem("access_token");
      router.replace("/login");
    }
  }, [token, isError, router]);

  if (!token || isLoading || isError || !user) {
    return (
      <div className="flex min-h-screen items-center justify-center bg-[#f7f7f4]">
        <div className="flex items-center gap-3 text-sm text-[#777d79]">
          <Loader2 size={19} className="animate-spin" />
          Verifying your session...
        </div>
      </div>
    );
  }

  return <>{children}</>;
}
