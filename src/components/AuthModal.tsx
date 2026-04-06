import { useState } from "react";
import { Box, Flex, Text, Input, Button } from "@chakra-ui/react";
import { Mail, Lock, UserIcon, Loader2 } from "lucide-react";
import { useAuth } from "@/context/AuthContext";
import { authApi } from "@/api/authApi";
import { SiGoogle, SiGithub } from 'react-icons/si'

interface AuthModalProps {
  onSuccess?: () => void;
}

export default function AuthModal({ onSuccess }: AuthModalProps) {
  const { login, register } = useAuth();
  const [mode, setMode] = useState<"login" | "register">("login");
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError("");
    setLoading(true);
    try {
      if (mode === "register") {
        await register(name, email, password);
      } else {
        await login(email, password);
      }
      onSuccess?.();
    } catch (err: any) {
      setError(err.response?.data?.message || "Something went wrong. Please try again.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <Box
      w="100%"
      maxW="420px"
      mx="auto"
      className="glass-strong"
      borderRadius="var(--radius-xl)"
      p={{ base: "6", md: "8" }}
      position="relative"
      overflow="hidden"
    >
      {/* Glow effect */}
      <Box
        position="absolute"
        top="-60px"
        left="50%"
        transform="translateX(-50%)"
        w="200px"
        h="200px"
        borderRadius="50%"
        background="radial-gradient(circle, rgba(102,126,234,0.15) 0%, transparent 70%)"
        filter="blur(40px)"
        zIndex="0"
      />

      <Box position="relative" zIndex="1">
        {/* Header */}
        <Text
          fontSize="2xl"
          fontWeight="800"
          textAlign="center"
          mb="1"
          letterSpacing="-0.02em"
        >
          {mode === "login" ? "Welcome Back" : "Create Account"}
        </Text>
        <Text fontSize="sm" color="var(--text-tertiary)" textAlign="center" mb="6">
          {mode === "login"
            ? "Sign in to access your library"
            : "Join NovaNews for personalized news"}
        </Text>

        {/* OAuth buttons */}
        <Flex gap="3" mb="6">
          <a href={authApi.getGoogleLoginUrl()} style={{ flex: 1 }}>
            <Button
              w="100%"
              size="sm"
              variant="outline"
              borderColor="var(--border-medium)"
              borderRadius="var(--radius-md)"
              color="var(--text-secondary)"
              bg="var(--bg-surface)"
              _hover={{ bg: "var(--bg-surface-hover)", color: "var(--text-primary)" }}
              fontWeight="500"
              fontSize="sm"
              py="5"
            >
              <SiGoogle />
              Google
            </Button>
          </a>

          <a href={authApi.getGithubLoginUrl()} style={{ flex: 1 }}>
            <Button
              w="100%"
              size="sm"
              variant="outline"
              borderColor="var(--border-medium)"
              borderRadius="var(--radius-md)"
              color="var(--text-secondary)"
              bg="var(--bg-surface)"
              _hover={{ bg: "var(--bg-surface-hover)", color: "var(--text-primary)" }}
              fontWeight="500"
              fontSize="sm"
              py="5"
            >
              <SiGithub />
              GitHub
            </Button>
          </a>
        </Flex>

        {/* Divider */}
        <Flex align="center" gap="3" mb="6">
          <Box flex="1" h="1px" bg="var(--border-subtle)" />
          <Text fontSize="xs" color="var(--text-tertiary)">
            or continue with email
          </Text>
          <Box flex="1" h="1px" bg="var(--border-subtle)" />
        </Flex>

        {/* Error */}
        {error && (
          <Box
            mb="4"
            p="3"
            borderRadius="var(--radius-md)"
            bg="rgba(252,129,129,0.08)"
            border="1px solid rgba(252,129,129,0.15)"
          >
            <Text fontSize="sm" color="var(--danger)">
              {error}
            </Text>
          </Box>
        )}

        {/* Form */}
        <form onSubmit={handleSubmit}>
          <Flex direction="column" gap="3">
            {mode === "register" && (
              <Flex
                align="center"
                className="glass"
                borderRadius="var(--radius-md)"
                px="3"
                _focusWithin={{
                  borderColor: "rgba(102,126,234,0.4)",
                  boxShadow: "var(--shadow-glow)",
                }}
                transition="all 0.2s"
              >
                <UserIcon size={16} color="rgba(255,255,255,0.3)" />
                <Input
                  id="register-name"
                  variant="flushed"
                  borderBottom="none"
                  placeholder="Full Name"
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  ml="2.5"
                  py="3"
                  fontSize="sm"
                  color="var(--text-primary)"
                  _placeholder={{ color: "var(--text-tertiary)" }}
                  required
                />
              </Flex>
            )}

            <Flex
              align="center"
              className="glass"
              borderRadius="var(--radius-md)"
              px="3"
              _focusWithin={{
                borderColor: "rgba(102,126,234,0.4)",
                boxShadow: "var(--shadow-glow)",
              }}
              transition="all 0.2s"
            >
              <Mail size={16} color="rgba(255,255,255,0.3)" />
              <Input
                id="auth-email"
                type="email"
                variant="flushed"
                borderBottom="none"
                placeholder="Email address"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                ml="2.5"
                py="3"
                fontSize="sm"
                color="var(--text-primary)"
                _placeholder={{ color: "var(--text-tertiary)" }}
                required
              />
            </Flex>

            <Flex
              align="center"
              className="glass"
              borderRadius="var(--radius-md)"
              px="3"
              _focusWithin={{
                borderColor: "rgba(102,126,234,0.4)",
                boxShadow: "var(--shadow-glow)",
              }}
              transition="all 0.2s"
            >
              <Lock size={16} color="rgba(255,255,255,0.3)" />
              <Input
                id="auth-password"
                type="password"
                variant="flushed"
                borderBottom="none"
                placeholder="Password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                ml="2.5"
                py="3"
                fontSize="sm"
                color="var(--text-primary)"
                _placeholder={{ color: "var(--text-tertiary)" }}
                required
                minLength={6}
              />
            </Flex>

            <Button
              id="auth-submit"
              type="submit"
              w="100%"
              mt="2"
              background="var(--accent-gradient)"
              color="white"
              borderRadius="var(--radius-md)"
              fontWeight="600"
              fontSize="sm"
              py="5"
              _hover={{
                background: "var(--accent-gradient-hover)",
                transform: "translateY(-1px)",
                boxShadow: "var(--shadow-glow)",
              }}
              transition="all 0.25s"
              disabled={loading}
            >
              {loading && (
                <Loader2
                  size={16}
                  style={{ animation: "spin 1s linear infinite", marginRight: "8px" }}
                />
              )}
              {mode === "login" ? "Sign In" : "Create Account"}
            </Button>
          </Flex>
        </form>

        {/* Toggle mode */}
        <Text fontSize="sm" color="var(--text-tertiary)" textAlign="center" mt="5">
          {mode === "login" ? "Don't have an account?" : "Already have an account?"}{" "}
          <Text
            as="span"
            color="var(--accent-primary)"
            fontWeight="600"
            cursor="pointer"
            _hover={{ color: "#7b8ff5" }}
            onClick={() => {
              setMode(mode === "login" ? "register" : "login");
              setError("");
            }}
          >
            {mode === "login" ? "Sign up" : "Sign in"}
          </Text>
        </Text>
      </Box>

      <style>{`
        @keyframes spin {
          from { transform: rotate(0deg); }
          to { transform: rotate(360deg); }
        }
      `}</style>
    </Box>
  );
}
