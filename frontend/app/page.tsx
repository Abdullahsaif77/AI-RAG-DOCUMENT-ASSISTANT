
import ProtectedRoute from "../src/components/auth/ProtectedRoute";
import WorkspaceLayout from "../src/components/layout/WorkspaceLayout";

export default function HomePage() {
  return (
    <ProtectedRoute>
      <WorkspaceLayout />
    </ProtectedRoute>
  );
}
