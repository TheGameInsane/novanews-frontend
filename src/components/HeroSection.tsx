import { Box, Flex, Text } from "@chakra-ui/react";
import { Sparkles, TrendingUp, Globe } from "lucide-react";

export default function HeroSection() {
  return (
    <Box
      position="relative"
      overflow="hidden"
      py={{ base: "12", md: "20" }}
      px="4"
      textAlign="center"
    >
      {/* Animated background grid */}
      <Box
        position="absolute"
        top="0"
        left="0"
        right="0"
        bottom="0"
        opacity="0.03"
        backgroundImage={`
          linear-gradient(rgba(102,126,234,0.3) 1px, transparent 1px),
          linear-gradient(90deg, rgba(102,126,234,0.3) 1px, transparent 1px)
        `}
        backgroundSize="60px 60px"
        zIndex="0"
      />

      {/* Gradient orbs */}
      <Box
        position="absolute"
        top="-100px"
        left="20%"
        w="400px"
        h="400px"
        borderRadius="50%"
        background="radial-gradient(circle, rgba(102,126,234,0.12) 0%, transparent 70%)"
        filter="blur(60px)"
        zIndex="0"
      />
      <Box
        position="absolute"
        top="-50px"
        right="15%"
        w="350px"
        h="350px"
        borderRadius="50%"
        background="radial-gradient(circle, rgba(118,75,162,0.1) 0%, transparent 70%)"
        filter="blur(60px)"
        zIndex="0"
      />

      <Box position="relative" zIndex="1" maxW="800px" mx="auto">
        {/* Badge */}
        <Flex justify="center" mb="6">
          <Flex
            align="center"
            gap="2"
            px="4"
            py="1.5"
            borderRadius="var(--radius-pill)"
            className="glass"
            fontSize="xs"
            fontWeight="500"
            color="var(--accent-primary)"
          >
            <Sparkles size={13} />
            AI-Powered Intelligence
          </Flex>
        </Flex>

        {/* Main heading */}
        <Text
          as="h1"
          fontSize={{ base: "3xl", md: "5xl", lg: "6xl" }}
          fontWeight="900"
          lineHeight="1.1"
          letterSpacing="-0.03em"
          mb="5"
        >
          Your{" "}
          <Text as="span" className="gradient-text">
            AI-Powered
          </Text>
          <br />
          News Dashboard
        </Text>

        {/* Subtitle */}
        <Text
          fontSize={{ base: "md", md: "lg" }}
          color="var(--text-secondary)"
          maxW="520px"
          mx="auto"
          mb="8"
          lineHeight="1.7"
        >
          Stay informed with personalized headlines, instant AI summaries,
          and a curated library — all in one sleek dashboard.
        </Text>

        {/* Stats bar */}
        <Flex
          justify="center"
          gap={{ base: "6", md: "10" }}
          flexWrap="wrap"
        >
          {[
            { icon: Globe, label: "Global Sources", value: "150+" },
            { icon: Sparkles, label: "AI Summaries", value: "Instant" },
            { icon: TrendingUp, label: "Categories", value: "7" },
          ].map(({ icon: Icon, label, value }) => (
            <Flex key={label} align="center" gap="2.5">
              <Box
                p="2"
                borderRadius="var(--radius-md)"
                bg="rgba(102,126,234,0.1)"
              >
                <Icon size={16} color="#667eea" />
              </Box>
              <Box textAlign="left">
                <Text fontSize="sm" fontWeight="700" color="var(--text-primary)">
                  {value}
                </Text>
                <Text fontSize="xs" color="var(--text-tertiary)">
                  {label}
                </Text>
              </Box>
            </Flex>
          ))}
        </Flex>
      </Box>
    </Box>
  );
}
