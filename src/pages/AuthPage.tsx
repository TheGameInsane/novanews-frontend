import { useEffect } from "react";
import { useNavigate } from "react-router-dom";
import { Box, Flex } from "@chakra-ui/react";
import AuthModal from "@/components/AuthModal";
import { useAuth } from "@/context/AuthContext";

export default function AuthPage() {
  const { user } = useAuth();
  const navigate = useNavigate();

  useEffect(() => {
    if (user) navigate("/", { replace: true });
  }, [user, navigate]);

  return (
    <Box
      flex="1"
      position="relative"
      overflow="hidden"
    >
      {/* Background effects */}
      <Box
        position="absolute"
        top="10%"
        left="30%"
        w="500px"
        h="500px"
        borderRadius="50%"
        background="radial-gradient(circle, rgba(102,126,234,0.08) 0%, transparent 70%)"
        filter="blur(80px)"
        zIndex="0"
      />
      <Box
        position="absolute"
        bottom="10%"
        right="20%"
        w="400px"
        h="400px"
        borderRadius="50%"
        background="radial-gradient(circle, rgba(118,75,162,0.06) 0%, transparent 70%)"
        filter="blur(80px)"
        zIndex="0"
      />

      {/* Grid pattern */}
      <Box
        position="absolute"
        top="0"
        left="0"
        right="0"
        bottom="0"
        opacity="0.02"
        backgroundImage={`
          linear-gradient(rgba(102,126,234,0.3) 1px, transparent 1px),
          linear-gradient(90deg, rgba(102,126,234,0.3) 1px, transparent 1px)
        `}
        backgroundSize="60px 60px"
        zIndex="0"
      />

      <Flex
        position="relative"
        zIndex="1"
        justify="center"
        align="center"
        minH="calc(100vh - 68px)"
        px="4"
        py="8"
      >
        <AuthModal onSuccess={() => navigate("/")} />
      </Flex>
    </Box>
  );
}
