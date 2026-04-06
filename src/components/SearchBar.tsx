import { Box, Flex, Text, Input } from "@chakra-ui/react";
import { Search } from "lucide-react";
import { useState, useEffect, useRef } from "react";

interface SearchBarProps {
  onSearch: (query: string) => void;
  placeholder?: string;
}

export default function SearchBar({ onSearch, placeholder = "Search news..." }: SearchBarProps) {
  const [query, setQuery] = useState("");
  const debounceRef = useRef<ReturnType<typeof setTimeout>>(undefined);

  useEffect(() => {
    if (debounceRef.current) clearTimeout(debounceRef.current);
    debounceRef.current = setTimeout(() => {
      onSearch(query.trim());
    }, 500);
    return () => {
      if (debounceRef.current) clearTimeout(debounceRef.current);
    };
  }, [query, onSearch]);

  return (
    <Box w="100%" maxW="560px" mx="auto" mb="6">
      <Flex
        align="center"
        className="glass"
        borderRadius="var(--radius-lg)"
        px="4"
        py="1"
        transition="all var(--transition-normal)"
        _focusWithin={{
          borderColor: "rgba(102,126,234,0.4)",
          boxShadow: "var(--shadow-glow)",
        }}
      >
        <Search size={18} color="rgba(255,255,255,0.35)" style={{ flexShrink: 0 }} />
        <Input
          id="search-input"
          variant="flushed"
          borderBottom="none"
          placeholder={placeholder}
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          ml="3"
          py="3"
          fontSize="sm"
          color="var(--text-primary)"
          _placeholder={{ color: "var(--text-tertiary)" }}
        />
        {query && (
          <Text
            fontSize="xs"
            color="var(--text-tertiary)"
            cursor="pointer"
            flexShrink={0}
            _hover={{ color: "var(--text-secondary)" }}
            onClick={() => setQuery("")}
          >
            Clear
          </Text>
        )}
      </Flex>
    </Box>
  );
}
