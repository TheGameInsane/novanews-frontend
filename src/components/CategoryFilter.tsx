import { Flex, Button } from "@chakra-ui/react";
import {
  Globe,
  Cpu,
  FlaskConical,
  Briefcase,
  Heart,
  Trophy,
  Film,
} from "lucide-react";

const categories = [
  { key: "general", label: "General", icon: Globe },
  { key: "technology", label: "Technology", icon: Cpu },
  { key: "science", label: "Science", icon: FlaskConical },
  { key: "business", label: "Business", icon: Briefcase },
  { key: "health", label: "Health", icon: Heart },
  { key: "sports", label: "Sports", icon: Trophy },
  { key: "entertainment", label: "Entertainment", icon: Film },
];

interface CategoryFilterProps {
  active: string;
  onSelect: (category: string) => void;
}

export default function CategoryFilter({ active, onSelect }: CategoryFilterProps) {
  return (
    <Flex
      justify="center"
      gap="2"
      mb="8"
      flexWrap="wrap"
      px="4"
    >
      {categories.map(({ key, label, icon: Icon }) => {
        const isActive = active === key;
        return (
          <Button
            key={key}
            id={`category-${key}`}
            size="sm"
            variant="ghost"
            bg={isActive ? "rgba(102,126,234,0.15)" : "var(--bg-surface)"}
            color={isActive ? "#667eea" : "var(--text-secondary)"}
            border="1px solid"
            borderColor={isActive ? "rgba(102,126,234,0.3)" : "var(--border-subtle)"}
            borderRadius="var(--radius-pill)"
            px="4"
            py="2"
            fontWeight="500"
            fontSize="xs"
            letterSpacing="0.01em"
            transition="all var(--transition-normal)"
            _hover={{
              bg: isActive ? "rgba(102,126,234,0.2)" : "var(--bg-surface-hover)",
              color: isActive ? "#667eea" : "var(--text-primary)",
              transform: "translateY(-1px)",
            }}
            onClick={() => onSelect(key)}
          >
            <Icon size={14} />
            {label}
          </Button>
        );
      })}
    </Flex>
  );
}
