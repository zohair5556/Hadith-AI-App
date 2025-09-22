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
    <div className="flex flex-wrap items-center justify-start gap-2">
      <Button
        variant={selectedCategory === null ? 'default' : 'outline'}
        onClick={() => onSelectCategory(null)}
      >
        All Categories
      </Button>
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
    </div>
  );
}
