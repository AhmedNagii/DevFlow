"use client";

import { ReloadIcon } from "@radix-ui/react-icons";
import Image from "next/image";
import Link from "next/link";
import { useSearchParams } from "next/navigation";
import { useEffect, useState } from "react";

import ROUTES from "@/constants/routes";
import { globalSearch } from "@/lib/actions/general.action";

import GlobalFilter from "./filters/GlobalFilter";

const getResultLink = ({ type, id }: GlobalSearchedItem) => {
  switch (type) {
    case "question":
    case "answer":
      return ROUTES.QUESTIONS(id);
    case "user":
      return ROUTES.PROFILE(id);
    case "tag":
      return ROUTES.TAG(id);
    default:
      return ROUTES.HOME;
  }
};

const GlobalResult = () => {
  const searchParams = useSearchParams();
  const global = searchParams.get("global");
  const type = searchParams.get("type");

  const [results, setResults] = useState<GlobalSearchedItem[]>([]);
  const [isLoading, setIsLoading] = useState(false);

  useEffect(() => {
    if (!global) return;

    let ignore = false;

    const fetchResults = async () => {
      setIsLoading(true);
      const { success, data } = await globalSearch({ query: global, type });

      if (!ignore) {
        setResults(success && data ? data : []);
        setIsLoading(false);
      }
    };

    fetchResults();

    return () => {
      ignore = true;
    };
  }, [global, type]);

  return (
    <div className="bg-light-800 dark:bg-dark-400 absolute top-full z-10 mt-3 w-full rounded-xl py-5 shadow-sm">
      <GlobalFilter />
      <div className="bg-light-700/50 dark:bg-dark-500/50 my-5 h-px" />

      <div className="space-y-5">
        <p className="text-dark400_light900 paragraph-semibold px-5">Top Match</p>

        {isLoading ? (
          <div className="flex-center flex-col px-5">
            <ReloadIcon className="text-primary-500 my-2 h-10 w-10 animate-spin" />
            <p className="text-dark200_light800 body-regular">Searching the whole database...</p>
          </div>
        ) : results.length > 0 ? (
          <div className="flex flex-col gap-2">
            {results.map((item, index) => (
              <Link
                key={`${item.type}-${item.id}-${index}`}
                href={getResultLink(item)}
                className="hover:bg-light-700/50 dark:hover:bg-dark-500/50 flex w-full cursor-pointer items-start gap-3 px-5 py-2.5"
              >
                <Image
                  src="/icons/tag.svg"
                  alt="result"
                  width={18}
                  height={18}
                  className="invert-colors mt-1 object-contain"
                />
                <div className="flex flex-col">
                  <p className="body-medium text-dark200_light800 line-clamp-1">{item.title}</p>
                  <p className="text-light400_light500 small-medium mt-1 font-bold capitalize">{item.type}</p>
                </div>
              </Link>
            ))}
          </div>
        ) : (
          <p className="text-dark200_light800 body-regular px-5 py-2.5 text-center">No results found</p>
        )}
      </div>
    </div>
  );
};

export default GlobalResult;
