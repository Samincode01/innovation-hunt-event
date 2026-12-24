"use client";

import { useMemo, useState } from "react";
import { innovatorsData } from "@/data/communityData";
import { themesData, projectLevelsData } from "@/data/roundData";
import { innovatorsPageData } from "@/data/pagesData";
import InnovatorCard from "./InnovatorCard";
import EmptyState from "./EmptyState";

export default function InnovatorsDirectory() {
  const [query, setQuery] = useState("");
  const [category, setCategory] = useState("");
  const [level, setLevel] = useState("");

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    return innovatorsData.filter(
      (item) =>
        (!q ||
          [item.name, item.project, item.institution]
            .join(" ")
            .toLowerCase()
            .includes(q)) &&
        (!category || category === item.category) &&
        (!level || level === item.level)
    );
  }, [query, category, level]);

  return (
    <>
      <div className="filters">
        <input
          id="search"
          type="search"
          placeholder={innovatorsPageData.searchPlaceholder}
          aria-label={innovatorsPageData.searchAriaLabel}
          value={query}
          onChange={(e) => setQuery(e.target.value)}
        />
        <select
          id="category"
          aria-label={innovatorsPageData.categoryAriaLabel}
          value={category}
          onChange={(e) => setCategory(e.target.value)}
        >
          <option value="">{innovatorsPageData.allCategoriesLabel}</option>
          {themesData.map(([themeName]) => (
            <option key={themeName} value={themeName}>
              {themeName}
            </option>
          ))}
        </select>
        <select
          id="level"
          aria-label={innovatorsPageData.levelAriaLabel}
          value={level}
          onChange={(e) => setLevel(e.target.value)}
        >
          <option value="">{innovatorsPageData.allLevelsLabel}</option>
          {projectLevelsData.map(([levelName]) => (
            <option key={levelName} value={levelName}>
              {levelName}
            </option>
          ))}
        </select>
      </div>
      <div id="profiles">
        {filtered.length ? (
          <div className="grid">
            {filtered.map((innovator) => (
              <InnovatorCard key={innovator.id} innovator={innovator} />
            ))}
          </div>
        ) : (
          <EmptyState
            heading={
              innovatorsData.length
                ? innovatorsPageData.emptyNoMatchTitle
                : innovatorsPageData.emptyNoDataTitle
            }
            body={
              innovatorsData.length
                ? innovatorsPageData.emptyNoMatchBody
                : innovatorsPageData.emptyNoDataBody
            }
          />
        )}
      </div>
    </>
  );
}
