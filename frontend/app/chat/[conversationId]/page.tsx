import { Suspense } from "react";
import ChatClient from "./ChatClient"

export default function ChatPage({
  params,
}: {
  params: Promise<{ conversationId: string }>;
}) {
  return (
    <Suspense
      fallback={
        <div className="flex h-dvh items-center justify-center text-sm text-[#777d79]">
          Loading conversation...
        </div>
      }
    >
      <ChatClient params={params} />
    </Suspense>
  );
}