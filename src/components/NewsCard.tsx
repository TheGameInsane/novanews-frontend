import { useState } from "react";
import { Box, Flex, Text, Button, Image } from "@chakra-ui/react";
import {
  Sparkles,
  Bookmark,
  BookmarkCheck,
  ExternalLink,
  Clock,
  Loader2,
} from "lucide-react";
import { newsApi } from "@/api/newsApi";
import { libraryApi } from "@/api/libraryApi";
import { useAuth } from "@/context/AuthContext";
import type { Article } from "@/types";

interface NewsCardProps {
  article: Article;
  index: number;
}

export default function NewsCard({ article, index }: NewsCardProps) {
  const { user } = useAuth();
  const [summary, setSummary] = useState<string | null>(null);
  const [summaryLoading, setSummaryLoading] = useState(false);
  const [saved, setSaved] = useState(false);
  const [saveLoading, setSaveLoading] = useState(false);
  const [displayedSummary, setDisplayedSummary] = useState("");

  const handleSummarize = async () => {
    if (summary) {
      setSummary(null);
      setDisplayedSummary("");
      return;
    }
    setSummaryLoading(true);
    try {
      const s = await newsApi.summarizeArticle({
        title: article.title,
        description: article.description || "",
        content: article.content || "",
      });
      setSummary(s);
      // Typewriter effect
      let i = 0;
      setDisplayedSummary("");
      const interval = setInterval(() => {
        if (i < s.length) {
          setDisplayedSummary(s.substring(0, i + 1));
          i++;
        } else {
          clearInterval(interval);
        }
      }, 15);
    } catch {
      setSummary("Failed to generate summary. Please try again.");
      setDisplayedSummary("Failed to generate summary. Please try again.");
    } finally {
      setSummaryLoading(false);
    }
  };

  const handleSave = async () => {
    if (!user) return;
    setSaveLoading(true);
    try {
      await libraryApi.saveArticle({ ...article, aiSummary: summary || "" });
      setSaved(true);
    } catch {
      // Might already be saved
      setSaved(true);
    } finally {
      setSaveLoading(false);
    }
  };

  const formatDate = (dateStr: string) => {
    if (!dateStr) return "";
    const d = new Date(dateStr);
    return d.toLocaleDateString("en-US", { month: "short", day: "numeric", year: "numeric" });
  };

  const placeholderImg =
    "data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='400' height='200'%3E%3Crect fill='%230d0d1a' width='400' height='200'/%3E%3Ctext fill='%23333' x='50%25' y='50%25' dominant-baseline='middle' text-anchor='middle' font-family='Inter,sans-serif' font-size='14'%3ENo Image%3C/text%3E%3C/svg%3E";

  return (
    <Box
      className="fade-in glass"
      borderRadius="var(--radius-lg)"
      overflow="hidden"
      transition="all var(--transition-slow)"
      _hover={{
        transform: "translateY(-4px)",
        boxShadow: "var(--shadow-glow)",
        borderColor: "rgba(102,126,234,0.2)",
      }}
      style={{ animationDelay: `${index * 0.05}s` }}
      height={"fit-content"}
    >
      {/* Article Image */}
      <Box position="relative" h="180px" overflow="hidden">
        <Image
          src={article.urlToImage || placeholderImg}
          alt={article.title}
          w="100%"
          h="100%"
          objectFit="cover"
          transition="transform 0.5s ease"
          _groupHover={{ transform: "scale(1.05)" }}
          onError={(e) => {
            (e.target as HTMLImageElement).src = placeholderImg;
          }}
        />
        {/* Source badge */}
        <Box
          position="absolute"
          top="3"
          left="3"
          px="2.5"
          py="1"
          borderRadius="var(--radius-sm)"
          bg="rgba(0,0,0,0.6)"
          backdropFilter="blur(8px)"
          fontSize="xs"
          fontWeight="600"
          color="white"
        >
          {article.source}
        </Box>
      </Box>

      {/* Content */}
      <Box p="5">
        {/* Date */}
        <Flex align="center" gap="1.5" mb="2">
          <Clock size={12} color="rgba(255,255,255,0.35)" />
          <Text fontSize="xs" color="var(--text-tertiary)">
            {formatDate(article.publishedAt)}
          </Text>
        </Flex>

        {/* Title */}
        <Text
          fontSize="md"
          fontWeight="700"
          lineHeight="1.4"
          mb="2"
          color="var(--text-primary)"
          display="-webkit-box"
          overflow="hidden"
          css={{
            WebkitLineClamp: 2,
            WebkitBoxOrient: "vertical",
          }}
        >
          {article.title}
        </Text>

        {/* Description */}
        <Text
          fontSize="sm"
          color="var(--text-secondary)"
          lineHeight="1.6"
          mb="4"
          display="-webkit-box"
          overflow="hidden"
          css={{
            WebkitLineClamp: 2,
            WebkitBoxOrient: "vertical",
          }}
        >
          {article.description || "No description available."}
        </Text>

        {/* AI Summary Section */}
        {(summary || summaryLoading) && (
          <Box
            mb="4"
            p="3.5"
            borderRadius="var(--radius-md)"
            bg="rgba(102,126,234,0.06)"
            border="1px solid rgba(102,126,234,0.12)"
          >
            <Flex align="center" gap="1.5" mb="2">
              <Sparkles size={12} color="#667eea" />
              <Text fontSize="xs" fontWeight="600" color="#667eea">
                AI Summary
              </Text>
            </Flex>
            {summaryLoading ? (
              <Flex align="center" gap="2">
                <Loader2
                  size={14}
                  color="#667eea"
                  style={{ animation: "spin 1s linear infinite" }}
                />
                <Text fontSize="sm" color="var(--text-secondary)">
                  Generating summary...
                </Text>
              </Flex>
            ) : (
              <Text fontSize="sm" color="var(--text-secondary)" lineHeight="1.7">
                {displayedSummary}
                {displayedSummary.length < (summary?.length || 0) && (
                  <Box
                    as="span"
                    display="inline-block"
                    w="2px"
                    h="14px"
                    bg="#667eea"
                    ml="1"
                    verticalAlign="text-bottom"
                    animation="pulse-glow 1s infinite"
                  />
                )}
              </Text>
            )}
          </Box>
        )}

        {/* Action Buttons */}
        <Flex gap="2" flexWrap="wrap">
          <Button
            id={`summarize-btn-${index}`}
            size="xs"
            variant="ghost"
            bg={summary ? "rgba(102,126,234,0.12)" : "var(--bg-surface)"}
            color={summary ? "#667eea" : "var(--text-secondary)"}
            border="1px solid"
            borderColor={summary ? "rgba(102,126,234,0.2)" : "var(--border-subtle)"}
            borderRadius="var(--radius-sm)"
            px="3"
            fontWeight="500"
            fontSize="xs"
            _hover={{ bg: "rgba(102,126,234,0.15)", color: "#667eea" }}
            transition="all 0.2s"
            onClick={handleSummarize}
            disabled={summaryLoading}
          >
            <Sparkles size={12} />
            {summaryLoading ? "Summarizing..." : summary ? "Hide Summary" : "AI Summary"}
          </Button>

          {user && (
            <Button
              id={`save-btn-${index}`}
              size="xs"
              variant="ghost"
              bg={saved ? "rgba(72,187,120,0.12)" : "var(--bg-surface)"}
              color={saved ? "var(--success)" : "var(--text-secondary)"}
              border="1px solid"
              borderColor={saved ? "rgba(72,187,120,0.2)" : "var(--border-subtle)"}
              borderRadius="var(--radius-sm)"
              px="3"
              fontWeight="500"
              fontSize="xs"
              _hover={{
                bg: saved ? "rgba(72,187,120,0.15)" : "rgba(72,187,120,0.08)",
                color: "var(--success)",
              }}
              transition="all 0.2s"
              onClick={handleSave}
              disabled={saved || saveLoading}
            >
              {saved ? <BookmarkCheck size={12} /> : <Bookmark size={12} />}
              {saved ? "Saved" : "Save"}
            </Button>
          )}

          <a
            href={article.url}
            target="_blank"
            rel="noopener noreferrer"
            style={{ marginLeft: "auto" }}
          >
            <Button
              size="xs"
              variant="ghost"
              bg="var(--bg-surface)"
              color="var(--text-secondary)"
              border="1px solid"
              borderColor="var(--border-subtle)"
              borderRadius="var(--radius-sm)"
              px="3"
              fontWeight="500"
              fontSize="xs"
              _hover={{ bg: "var(--bg-surface-hover)", color: "var(--text-primary)" }}
              transition="all 0.2s"
            >
              <ExternalLink size={12} />
              Read
            </Button>
          </a>
        </Flex>
      </Box>

      {/* Spin animation for loader */}
      <style>{`
        @keyframes spin {
          from { transform: rotate(0deg); }
          to { transform: rotate(360deg); }
        }
      `}</style>
    </Box>
  );
}
