import { Box, Flex, Text, Button, Avatar, Menu, Portal } from "@chakra-ui/react";
import { Link, useLocation, useNavigate } from "react-router-dom";
import { Newspaper, Library, LogOut, User, LogIn } from "lucide-react";
import { useAuth } from "@/context/AuthContext";

export default function Navbar() {
  const { user, logout } = useAuth();
  const location = useLocation();
  const navigate = useNavigate();

  const handleLogout = async () => {
    await logout();
    navigate("/");
  };

  const isActive = (path: string) => location.pathname === path;

  return (
    <Box
      as="nav"
      position="sticky"
      top="0"
      zIndex="1000"
      className="glass-strong"
      borderBottom="1px solid"
      borderColor="rgba(255,255,255,0.06)"
    >
      <Flex
        maxW="1400px"
        mx="auto"
        px={{ base: "4", md: "8" }}
        h="68px"
        align="center"
        justify="space-between"
      >
        {/* Logo */}
        <Link to="/">
          <Flex align="center" gap="2" cursor="pointer">
            <Box
              p="1.5"
              borderRadius="var(--radius-md)"
              background="var(--accent-gradient)"
              display="flex"
              alignItems="center"
              justifyContent="center"
            >
              <Newspaper size={20} color="white" />
            </Box>
            <Text
              fontSize="xl"
              fontWeight="800"
              letterSpacing="-0.02em"
              className="gradient-text"
            >
              NovaNews
            </Text>
          </Flex>
        </Link>

        {/* Nav Links */}
        <Flex align="center" gap="1">
          <Link to="/">
            <Button
              variant="ghost"
              size="sm"
              color={isActive("/") ? "white" : "rgba(255,255,255,0.55)"}
              bg={isActive("/") ? "rgba(255,255,255,0.06)" : "transparent"}
              borderRadius="var(--radius-md)"
              _hover={{ bg: "rgba(255,255,255,0.08)", color: "white" }}
              fontWeight="500"
              transition="all 0.2s"
              px={2}
            >
              <Newspaper size={16} />
              <Text ml="1.5" display={{ base: "none", sm: "inline" }}>
                Home
              </Text>
            </Button>
          </Link>

          {user && (
            <Link to="/library">
              <Button
                variant="ghost"
                size="sm"
                color={isActive("/library") ? "white" : "rgba(255,255,255,0.55)"}
                bg={isActive("/library") ? "rgba(255,255,255,0.06)" : "transparent"}
                borderRadius="var(--radius-md)"
                _hover={{ bg: "rgba(255,255,255,0.08)", color: "white" }}
                fontWeight="500"
                transition="all 0.2s"
                px={2}
              >
                <Library size={16} />
                <Text ml="1.5" display={{ base: "none", sm: "inline" }}>
                  Library
                </Text>
              </Button>
            </Link>
          )}

          {/* Auth Section */}
          {user ? (
            <Menu.Root>
              <Menu.Trigger asChild>
                <Button
                  variant="ghost"
                  size="sm"
                  borderRadius="var(--radius-pill)"
                  pr="2"
                  ml="2"
                  _hover={{ bg: "rgba(255,255,255,0.08)" }}
                >
                  <Avatar.Root size="sm">
                    {user.avatar ? (
                      <Avatar.Image src={user.avatar} alt={user.name} />
                    ) : (
                      <Avatar.Fallback>
                        {user.name?.charAt(0)?.toUpperCase() || "U"}
                      </Avatar.Fallback>
                    )}
                  </Avatar.Root>
                  <Text
                    ml="2"
                    fontSize="sm"
                    fontWeight="500"
                    color="var(--text-primary)"
                    display={{ base: "none", md: "inline" }}
                  >
                    {user.name}
                  </Text>
                </Button>
              </Menu.Trigger>
              <Portal>
                <Menu.Positioner>
                  <Menu.Content
                    bg="rgba(15,15,30,0.95)"
                    backdropFilter="blur(16px)"
                    border="1px solid rgba(255,255,255,0.08)"
                    borderRadius="var(--radius-md)"
                    p="1"
                    minW="180px"
                    boxShadow="0 8px 32px rgba(0,0,0,0.5)"
                  >
                    <Menu.Item
                      value="profile"
                      px="3"
                      py="2"
                      borderRadius="var(--radius-sm)"
                      fontSize="sm"
                      color="var(--text-secondary)"
                      _hover={{ bg: "rgba(255,255,255,0.06)", color: "white" }}
                      cursor="pointer"
                    >
                      <User size={14} />
                      <Text ml="2">{user.email}</Text>
                    </Menu.Item>
                    <Menu.Separator borderColor="rgba(255,255,255,0.06)" />
                    <Menu.Item
                      value="logout"
                      px="3"
                      py="2"
                      borderRadius="var(--radius-sm)"
                      fontSize="sm"
                      color="var(--danger)"
                      _hover={{ bg: "rgba(252,129,129,0.1)" }}
                      cursor="pointer"
                      onClick={handleLogout}
                    >
                      <LogOut size={14} />
                      <Text ml="2">Logout</Text>
                    </Menu.Item>
                  </Menu.Content>
                </Menu.Positioner>
              </Portal>
            </Menu.Root>
          ) : (
            <Link to="/auth">
              <Button
                size="sm"
                ml="2"
                background="var(--accent-gradient)"
                color="white"
                borderRadius="var(--radius-md)"
                fontWeight="600"
                _hover={{ background: "var(--accent-gradient-hover)", transform: "translateY(-1px)" }}
                transition="all 0.2s"
                px={2}
              >
                <LogIn size={15} />
                <Text ml="1.5">Sign In</Text>
              </Button>
            </Link>
          )}
        </Flex>
      </Flex>
    </Box>
  );
}
