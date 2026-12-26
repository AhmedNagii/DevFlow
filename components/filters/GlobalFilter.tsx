"use client";

import { useRouter, useSearchParams } from "next/navigation";
import { useState } from "react";

import { GlobalSearchFilters } from "@/constants/filters";
import { formUrlQuery, removeKeysFromUrlQuery } from "@/lib/url";
import { cn } from "@/lib/utils";

const GlobalFilter = () => {
  const router = useRouter();
  const searchParams = useSearchParams();
  const [active, setActive] = useState(searchParams.get("type") || "");

  const handleTypeClick = (value: string) => {
    let newUrl = "";

    if (active === value) {
      setActive("");
      newUrl = removeKeysFromUrlQuery({ params: searchParams.toString(), keysToRemove: ["type"] });
    } else {
      setActive(value);
      newUrl = formUrlQuery({ params: searchParams.toString(), key: "type", value });
    }

    router.push(newUrl, { scroll: false });
  };

  return (
    <div className="flex items-center gap-5 px-5">
      <p className="text-dark400_light900 body-medium">Type:</p>
      <div className="flex flex-wrap gap-3">
        {GlobalSearchFilters.map((item) => (
          <button
            type="button"
            key={item.value}
            onClick={() => handleTypeClick(item.value)}
            className={cn(
              "light-border-2 small-medium rounded-2xl px-5 py-2 capitalize",
              active === item.value
                ? "bg-primary-500 text-light-900"
                : "bg-light-700 text-dark-400 hover:text-primary-500 dark:bg-dark-500 dark:text-light-800 dark:hover:text-primary-500"
            )}
          >
            {item.name}
          </button>
        ))}
      </div>
    </div>
  );
};

export default GlobalFilter;
