"use client";

import { use, useEffect } from "react";
import { useRouter } from "next/navigation";

import ProtectedRoute from "../../../src/components/auth/ProtectedRoute";
import WorkspaceLayout from "../../../src/components/layout/WorkspaceLayout";

export default function ChatClient({
  params,
}: {
  params: Promise<{ conversationId: string }>;
}) {
  const { conversationId: rawConversationId } = use(params);
  const router = useRouter();

  const conversationId = Number(rawConversationId);

  useEffect(() => {
    if (!Number.isInteger(conversationId) || conversationId <= 0) {
      router.replace("/documents");
    }
  }, [conversationId, router]);

  if (!Number.isInteger(conversationId) || conversationId <= 0) {
    return null;
  }

  return (
    <ProtectedRoute>
      <WorkspaceLayout conversationId={conversationId} />
    </ProtectedRoute>
  );
}