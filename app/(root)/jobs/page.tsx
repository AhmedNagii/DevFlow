import JobCard from "@/components/cards/JobCard";
import JobFilter from "@/components/filters/JobFilter";
import Pagination from "@/components/Pagination";
import { fetchJobs } from "@/lib/actions/job.action";

const DEFAULT_QUERY = "Front-End Developer";

const FindJobs = async ({ searchParams }: RouteParams) => {
  const { query, location, page } = await searchParams;
  const currentPage = Number(page) || 1;

  const searchTerm = [query || DEFAULT_QUERY, location].filter(Boolean).join(" in ");

  const { success, data, error } = await fetchJobs({ query: searchTerm, page: String(currentPage) });

  const jobs = (data ?? []).filter((job) => job.job_title);

  return (
    <>
      <h1 className="h1-bold text-dark100_light900">Jobs</h1>

      <JobFilter />

      <section className="light-border mt-11 mb-9 flex flex-col gap-9 border-b pb-9">
        {jobs.length > 0 ? (
          jobs.map((job, index) => <JobCard key={job.job_id ?? index} job={job} />)
        ) : (
          <p className="paragraph-regular text-dark200_light800 w-full text-center">
            {success ? "No jobs found for this search. Try other keywords or another location." : error?.message}
          </p>
        )}
      </section>

      {jobs.length > 0 && <Pagination page={currentPage} isNext={jobs.length >= 10} />}
    </>
  );
};

export default FindJobs;
