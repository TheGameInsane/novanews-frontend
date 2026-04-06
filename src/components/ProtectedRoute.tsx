import { Navigate } from "react-router-dom";
import { Box, Flex, Text } from "@chakra-ui/react";
import { Loader2 } from "lucide-react";
import { useAuth } from "@/context/AuthContext";

interface ProtectedRouteProps {
  children: React.ReactNode;
}

export default function ProtectedRoute({ children }: ProtectedRouteProps) {
  const { user, loading } = useAuth();

  if (loading) {
    return (
      <Flex
        justify="center"
        align="center"
        minH="60vh"
        direction="column"
        gap="3"
      >
        <Loader2
          size={28}
          color="#667eea"
          style={{ animation: "spin 1s linear infinite" }}
        />
        <Text fontSize="sm" color="var(--text-tertiary)">
          Loading...
        </Text>
        <style>{`
          @keyframes spin {
            from { transform: rotate(0deg); }
            to { transform: rotate(360deg); }
          }
        `}</style>
      </Flex>
    );
  }

  if (!user) {
    return <Navigate to="/auth" replace />;
  }

  return <Box>{children}</Box>;
}
