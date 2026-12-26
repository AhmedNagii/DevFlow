"use client";

import Image from "next/image";
import { useRouter, useSearchParams } from "next/navigation";

import { Select, SelectContent, SelectGroup, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { JOB_COUNTRIES } from "@/constants/countries";
import ROUTES from "@/constants/routes";
import { formUrlQuery } from "@/lib/url";

import LocalSearch from "../search/LocalSearch";

const JobFilter = () => {
  const router = useRouter();
  const searchParams = useSearchParams();
  const location = searchParams.get("location");

  const handleLocationChange = (value: string) => {
    const newUrl = formUrlQuery({ params: searchParams.toString(), key: "location", value });
    router.push(newUrl, { scroll: false });
  };

  return (
    <div className="relative mt-11 flex w-full justify-between gap-5 max-sm:flex-col sm:items-center">
      <LocalSearch
        route={ROUTES.JOBS}
        iconPosition="left"
        imgSrc="/icons/job-search.svg"
        placeholder="Job title, company, or keywords"
        otherClasses="flex-1 max-sm:w-full"
      />

      <Select onValueChange={handleLocationChange} defaultValue={location || undefined}>
        <SelectTrigger className="body-regular no-focus light-border background-light800_dark300 text-dark500_light700 flex min-h-14 items-center gap-3 border p-4 sm:max-w-52.5">
          <Image src="/icons/carbon-location.svg" alt="location" width={18} height={18} />
          <div className="line-clamp-1 flex-1 text-left">
            <SelectValue placeholder="Select Location" />
          </div>
        </SelectTrigger>

        <SelectContent position="popper" className="body-semibold max-h-87.5 max-w-62.5">
          <SelectGroup>
            {JOB_COUNTRIES.map((country) => (
              <SelectItem key={country} value={country} className="cursor-pointer px-4 py-3">
                {country}
              </SelectItem>
            ))}
          </SelectGroup>
        </SelectContent>
      </Select>
    </div>
  );
};

export default JobFilter;
