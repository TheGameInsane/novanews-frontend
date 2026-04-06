import { useState, useEffect, useCallback } from "react";
import { Box, Flex, Text, Button, SimpleGrid } from "@chakra-ui/react";
import { Loader2, AlertCircle, RefreshCw } from "lucide-react";
import HeroSection from "@/components/HeroSection";
import SearchBar from "@/components/SearchBar";
import CategoryFilter from "@/components/CategoryFilter";
import NewsCard from "@/components/NewsCard";
import { newsApi } from "@/api/newsApi";
import type { Article } from "@/types";

export default function HomePage() {
  const [articles, setArticles] = useState<Article[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [category, setCategory] = useState("general");
  const [searchQuery, setSearchQuery] = useState("");
  const [page, setPage] = useState(1);
  const [totalResults, setTotalResults] = useState(0);
  const [loadingMore, setLoadingMore] = useState(false);

  const PAGE_SIZE = 12;

  const fetchNews = useCallback(async (resetPage = true) => {
    const currentPage = resetPage ? 1 : page;
    if (resetPage) {
      setLoading(true);
      setPage(1);
    } else {
      setLoadingMore(true);
    }
    setError("");

    try {
      let data;
      if (searchQuery) {
        data = await newsApi.searchNews({
          q: searchQuery,
          page: currentPage,
          pageSize: PAGE_SIZE,
        });
      } else {
        data = await newsApi.getTopHeadlines({
          category,
          page: currentPage,
          pageSize: PAGE_SIZE,
          country: "us"
        });
      }

      // Filter out articles with [Removed] title
      const filtered = data.articles.filter(
        (a) => a.title && a.title !== "[Removed]" && a.url
      );

      if (resetPage) {
        setArticles(filtered);
      } else {
        setArticles((prev) => [...prev, ...filtered]);
      }
      setTotalResults(data.totalResults);
    } catch (err: any) {
      setError(err.response?.data?.message || "Failed to fetch news. Please check your API key.");
    } finally {
      setLoading(false);
      setLoadingMore(false);
    }
  }, [category, searchQuery, page]);

  useEffect(() => {
    fetchNews(true);
  }, [category, searchQuery]);

  const handleSearch = useCallback((query: string) => {
    setSearchQuery(query);
  }, []);

  const handleLoadMore = () => {
    const nextPage = page + 1;
    setPage(nextPage);
    // Manually call with next page
    const fetchMore = async () => {
      setLoadingMore(true);
      try {
        let data;
        if (searchQuery) {
          data = await newsApi.searchNews({
            q: searchQuery,
            page: nextPage,
            pageSize: PAGE_SIZE,
          });
        } else {
          data = await newsApi.getTopHeadlines({
            category,
            page: nextPage,
            pageSize: PAGE_SIZE,
          });
        }
        const filtered = data.articles.filter(
          (a) => a.title && a.title !== "[Removed]" && a.url
        );
        setArticles((prev) => [...prev, ...filtered]);
      } catch {
        // Silently fail for load more
      } finally {
        setLoadingMore(false);
      }
    };
    fetchMore();
  };

  const hasMore = articles.length < totalResults;

  return (
    <Box flex="1">
      <HeroSection />

      <Box maxW="1400px" mx="auto" px={{ base: "4", md: "8" }} pb="16">
        <SearchBar onSearch={handleSearch} />
        <CategoryFilter active={category} onSelect={setCategory} />

        {/* Current context */}
        <Flex justify="space-between" align="center" mb="6">
          <Text fontSize="sm" color="var(--text-tertiary)">
            {searchQuery
              ? `Searching: "${searchQuery}"`
              : `Top Headlines — ${category.charAt(0).toUpperCase() + category.slice(1)}`}
            {totalResults > 0 && ` · ${totalResults} results`}
          </Text>
          <Button
            variant="ghost"
            size="xs"
            color="var(--text-tertiary)"
            _hover={{ color: "var(--text-primary)" }}
            onClick={() => fetchNews(true)}
          >
            <RefreshCw size={13} />
            <Text ml="1">Refresh</Text>
          </Button>
        </Flex>

        {/* Loading state */}
        {loading && (
          <Flex justify="center" align="center" minH="40vh" direction="column" gap="3">
            <Loader2
              size={32}
              color="#667eea"
              style={{ animation: "spin 1s linear infinite" }}
            />
            <Text fontSize="sm" color="var(--text-tertiary)">
              Fetching latest headlines...
            </Text>
            <style>{`
              @keyframes spin {
                from { transform: rotate(0deg); }
                to { transform: rotate(360deg); }
              }
            `}</style>
          </Flex>
        )}

        {/* Error state */}
        {error && !loading && (
          <Flex
            justify="center"
            align="center"
            minH="30vh"
            direction="column"
            gap="3"
          >
            <Box
              p="4"
              borderRadius="50%"
              bg="rgba(252,129,129,0.1)"
            >
              <AlertCircle size={28} color="var(--danger)" />
            </Box>
            <Text fontSize="md" fontWeight="600" color="var(--text-primary)">
              Oops! Something went wrong
            </Text>
            <Text fontSize="sm" color="var(--text-secondary)" textAlign="center" maxW="400px">
              {error}
            </Text>
            <Button
              mt="2"
              size="sm"
              background="var(--accent-gradient)"
              color="white"
              borderRadius="var(--radius-md)"
              _hover={{ transform: "translateY(-1px)" }}
              onClick={() => fetchNews(true)}
            >
              Try Again
            </Button>
          </Flex>
        )}

        {/* Articles grid */}
        {!loading && !error && articles.length > 0 && (
          <>
            <SimpleGrid columns={{ base: 1, md: 2, lg: 3 }} gap="6">
              {articles.map((article, i) => (
                <NewsCard key={`${article.url}-${i}`} article={article} index={i} />
              ))}
            </SimpleGrid>

            {/* Load More */}
            {hasMore && (
              <Flex justify="center" mt="10">
                <Button
                  id="load-more-btn"
                  size="sm"
                  variant="outline"
                  borderColor="var(--border-medium)"
                  borderRadius="var(--radius-md)"
                  color="var(--text-secondary)"
                  px="8"
                  _hover={{
                    bg: "var(--bg-surface-hover)",
                    color: "var(--text-primary)",
                  }}
                  onClick={handleLoadMore}
                  disabled={loadingMore}
                >
                  {loadingMore ? (
                    <>
                      <Loader2
                        size={14}
                        style={{ animation: "spin 1s linear infinite" }}
                      />
                      Loading...
                    </>
                  ) : (
                    "Load More"
                  )}
                </Button>
              </Flex>
            )}
          </>
        )}

        {/* Empty state */}
        {!loading && !error && articles.length === 0 && (
          <Flex justify="center" align="center" minH="30vh" direction="column" gap="3">
            <Text fontSize="lg" fontWeight="600" color="var(--text-primary)">
              No articles found
            </Text>
            <Text fontSize="sm" color="var(--text-secondary)">
              Try a different search term or category
            </Text>
          </Flex>
        )}
      </Box>
    </Box>
  );
}
