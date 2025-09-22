"use client";

import { categories } from "@/lib/categories";
import { Button } from "./ui/button";
import { X } from "lucide-react";

type CategoryFiltersProps = {
  selectedCategory: string | null;
  onSelectCategory: (slug: string | null) => void;
};

export function CategoryFilters({ selectedCategory, onSelectCategory }: CategoryFiltersProps) {
  return (
    <div className="flex flex-wrap items-center justify-center gap-2">
      {categories.map((category) => {
        const Icon = category.icon;
        return (
          <Button
            key={category.slug}
            variant={selectedCategory === category.slug ? 'default' : 'outline'}
            onClick={() => onSelectCategory(category.slug)}
            className="capitalize"
          >
            <Icon className="mr-2" />
            {category.name}
          </Button>
        );
      })}
      {selectedCategory && (
        <Button
            variant="ghost"
            size="sm"
            onClick={() => onSelectCategory(null)}
            className="flex items-center gap-1"
        >
            <X className="h-4 w-4" />
            Clear
        </Button>
      )}
    </div>
  );
}
