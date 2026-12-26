"use client";

import Image from "next/image";
import { useRouter, useSearchParams } from "next/navigation";
import { useEffect, useRef, useState } from "react";

import { formUrlQuery, removeKeysFromUrlQuery } from "@/lib/url";

import GlobalResult from "../GlobalResult";
import { Input } from "../ui/input";

const GlobalSearch = () => {
  const router = useRouter();
  const searchParams = useSearchParams();
  const query = searchParams.get("global") || "";

  const [search, setSearch] = useState(query);
  const [isOpen, setIsOpen] = useState(Boolean(query));
  const containerRef = useRef<HTMLDivElement>(null);

  // Close the results when clicking outside the search box
  useEffect(() => {
    const handleOutsideClick = (event: MouseEvent) => {
      if (containerRef.current && !containerRef.current.contains(event.target as Node)) {
        setIsOpen(false);
        setSearch("");
      }
    };

    document.addEventListener("click", handleOutsideClick);
    return () => document.removeEventListener("click", handleOutsideClick);
  }, []);

  // Keep the URL in sync with the search input (debounced)
  useEffect(() => {
    const timer = setTimeout(() => {
      if (search && search !== query) {
        router.push(formUrlQuery({ params: searchParams.toString(), key: "global", value: search }), {
          scroll: false,
        });
      } else if (!search && query) {
        router.push(removeKeysFromUrlQuery({ params: searchParams.toString(), keysToRemove: ["global", "type"] }), {
          scroll: false,
        });
      }
    }, 300);

    return () => clearTimeout(timer);
  }, [search, query, router, searchParams]);

  return (
    <div className="relative w-full max-w-150 max-lg:hidden" ref={containerRef}>
      <div className="background-light800_darkgradient relative flex min-h-14 grow items-center gap-1 rounded-xl px-4">
        <Image src="/icons/search.svg" alt="search" width={24} height={24} className="cursor-pointer" />

        <Input
          type="text"
          placeholder="Search anything globally..."
          value={search}
          onChange={(e) => {
            setSearch(e.target.value);
            setIsOpen(e.target.value !== "");
          }}
          className="paragraph-regular no-focus placeholder text-dark400_light700 border-none shadow-none outline-none"
        />
      </div>

      {isOpen && <GlobalResult />}
    </div>
  );
};

export default GlobalSearch;
