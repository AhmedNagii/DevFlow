/* eslint-disable @next/next/no-img-element */
import Image from "next/image";
import Link from "next/link";

import { processJobTitle } from "@/lib/utils";

const JobLocation = ({ job_city, job_state, job_country }: Pick<Job, "job_city" | "job_state" | "job_country">) => {
  const location = [job_city, job_state, job_country].filter(Boolean).join(", ");

  if (!location) return null;

  return (
    <div className="background-light800_dark400 flex items-center justify-end gap-2 rounded-2xl px-3 py-1.5">
      {job_country && (
        <img
          src={`https://flagsapi.com/${job_country}/flat/64.png`}
          alt={`${job_country} flag`}
          width={16}
          height={16}
          className="rounded-full"
        />
      )}
      <p className="body-medium text-dark400_light700">{location}</p>
    </div>
  );
};

const JobCard = ({ job }: { job: Job }) => {
  const {
    employer_name,
    employer_logo,
    employer_website,
    job_employment_type,
    job_title,
    job_description,
    job_apply_link,
    job_city,
    job_state,
    job_country,
  } = job;

  return (
    <section className="background-light900_dark200 light-border shadow-light100_darknone flex flex-col items-start gap-6 rounded-lg border p-6 sm:flex-row sm:p-8">
      <div className="flex w-full justify-end sm:hidden">
        <JobLocation job_city={job_city} job_state={job_state} job_country={job_country} />
      </div>

      <div className="flex items-center gap-6">
        {employer_logo ? (
          <Link
            href={employer_website ?? job_apply_link ?? "/jobs"}
            target="_blank"
            className="background-light800_dark400 relative size-16 rounded-xl"
          >
            <img
              src={employer_logo}
              alt={`${employer_name ?? "Company"} logo`}
              className="size-full object-contain p-2"
            />
          </Link>
        ) : (
          <Image src="/images/site-logo.svg" alt="Company logo" width={64} height={64} className="rounded-[10px]" />
        )}
      </div>

      <div className="w-full">
        <div className="flex-between flex-wrap gap-2">
          <div>
            <p className="base-semibold text-dark200_light900">{processJobTitle(job_title)}</p>
            {employer_name && <p className="body-regular text-dark500_light700 mt-1">{employer_name}</p>}
          </div>

          <div className="hidden sm:flex">
            <JobLocation job_city={job_city} job_state={job_state} job_country={job_country} />
          </div>
        </div>

        <p className="body-regular text-dark500_light700 mt-2 line-clamp-2">{job_description?.slice(0, 200)}</p>

        <div className="flex-between mt-8 flex-wrap gap-6">
          <div className="flex flex-wrap items-center gap-6">
            {job_employment_type && (
              <div className="flex items-center gap-2">
                <Image src="/icons/clock-2.svg" alt="clock" width={20} height={20} />
                <p className="body-medium text-light-500 capitalize">{job_employment_type.toLowerCase()}</p>
              </div>
            )}

            <div className="flex items-center gap-2">
              <Image src="/icons/currency-dollar-circle.svg" alt="salary" width={20} height={20} />
              <p className="body-medium text-light-500">Not disclosed</p>
            </div>
          </div>

          {job_apply_link && (
            <Link href={job_apply_link} target="_blank" rel="noopener noreferrer" className="flex items-center gap-2">
              <p className="body-semibold primary-text-gradient">View job</p>
              <Image src="/icons/arrow-up-right.svg" alt="arrow up right" width={20} height={20} />
            </Link>
          )}
        </div>
      </div>
    </section>
  );
};

export default JobCard;
