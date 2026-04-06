import { useState, useEffect } from "react";
import { Box, Flex, Text, SimpleGrid, Input } from "@chakra-ui/react";
import { Library, Search, Loader2, BookOpen } from "lucide-react";
import SavedArticleCard from "@/components/SavedArticleCard";
import { libraryApi } from "@/api/libraryApi";
import type { SavedArticle } from "@/types";

export default function LibraryPage() {
  const [articles, setArticles] = useState<SavedArticle[]>([]);
  const [loading, setLoading] = useState(true);
  const [filter, setFilter] = useState("");

  useEffect(() => {
    const fetch = async () => {
      try {
        const saved = await libraryApi.getSavedArticles();
        setArticles(saved);
      } catch {
        // Handle silently
      } finally {
        setLoading(false);
      }
    };
    fetch();
  }, []);

  const handleRemove = (id: string) => {
    setArticles((prev) => prev.filter((a) => a._id !== id));
  };

  const filtered = articles.filter(
    (a) =>
      a.title.toLowerCase().includes(filter.toLowerCase()) ||
      a.source.toLowerCase().includes(filter.toLowerCase())
  );

  return (
    <Box flex="1" maxW="1400px" mx="auto" px={{ base: "4", md: "8" }} py="10">
      {/* Header */}
      <Flex
        align={{ base: "start", md: "center" }}
        justify="space-between"
        direction={{ base: "column", md: "row" }}
        gap="4"
        mb="8"
      >
        <Box>
          <Flex align="center" gap="3" mb="1">
            <Box
              p="2"
              borderRadius="var(--radius-md)"
              background="var(--accent-gradient)"
            >
              <Library size={20} color="white" />
            </Box>
            <Text fontSize="2xl" fontWeight="800" letterSpacing="-0.02em">
              My Library
            </Text>
          </Flex>
          <Text fontSize="sm" color="var(--text-tertiary)" ml="12">
            {articles.length} saved article{articles.length !== 1 ? "s" : ""}
          </Text>
        </Box>

        {/* Search */}
        {articles.length > 0 && (
          <Flex
            align="center"
            className="glass"
            borderRadius="var(--radius-md)"
            px="3"
            w={{ base: "100%", md: "280px" }}
            _focusWithin={{
              borderColor: "rgba(102,126,234,0.4)",
              boxShadow: "var(--shadow-glow)",
            }}
            transition="all 0.2s"
          >
            <Search size={15} color="rgba(255,255,255,0.3)" />
            <Input
              id="library-search"
              variant="flushed"
              borderBottom="none"
              placeholder="Search saved articles..."
              value={filter}
              onChange={(e) => setFilter(e.target.value)}
              ml="2"
              py="2.5"
              fontSize="sm"
              color="var(--text-primary)"
              _placeholder={{ color: "var(--text-tertiary)" }}
            />
          </Flex>
        )}
      </Flex>

      {/* Loading */}
      {loading && (
        <Flex justify="center" align="center" minH="40vh" direction="column" gap="3">
          <Loader2
            size={28}
            color="#667eea"
            style={{ animation: "spin 1s linear infinite" }}
          />
          <Text fontSize="sm" color="var(--text-tertiary)">
            Loading your library...
          </Text>
          <style>{`
            @keyframes spin {
              from { transform: rotate(0deg); }
              to { transform: rotate(360deg); }
            }
          `}</style>
        </Flex>
      )}

      {/* Empty state */}
      {!loading && articles.length === 0 && (
        <Flex
          justify="center"
          align="center"
          minH="50vh"
          direction="column"
          gap="4"
        >
          <Box
            p="6"
            borderRadius="50%"
            bg="rgba(102,126,234,0.06)"
            border="1px solid rgba(102,126,234,0.1)"
          >
            <BookOpen size={40} color="rgba(102,126,234,0.5)" />
          </Box>
          <Text fontSize="xl" fontWeight="700" color="var(--text-primary)">
            Your library is empty
          </Text>
          <Text
            fontSize="sm"
            color="var(--text-secondary)"
            textAlign="center"
            maxW="360px"
            lineHeight="1.7"
          >
            Start saving articles from the home page by clicking the bookmark button.
            AI summaries will be saved alongside your articles.
          </Text>
        </Flex>
      )}

      {/* Articles grid */}
      {!loading && filtered.length > 0 && (
        <SimpleGrid columns={{ base: 1, md: 2, lg: 3 }} gap="6">
          {filtered.map((article, i) => (
            <SavedArticleCard
              key={article._id}
              article={article}
              index={i}
              onRemove={handleRemove}
            />
          ))}
        </SimpleGrid>
      )}

      {/* No search results */}
      {!loading && articles.length > 0 && filtered.length === 0 && (
        <Flex justify="center" align="center" minH="30vh" direction="column" gap="2">
          <Text fontSize="md" fontWeight="600" color="var(--text-primary)">
            No matches found
          </Text>
          <Text fontSize="sm" color="var(--text-secondary)">
            Try a different search term
          </Text>
        </Flex>
      )}
    </Box>
  );
}
