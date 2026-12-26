import logger from "../logger";

const JSEARCH_URL = "https://jsearch.p.rapidapi.com/search";

// Jobs come from the JSearch API on RapidAPI. The key stays on the server (RAPID_API_KEY).
export async function fetchJobs({ query, page }: JobFilterParams): Promise<ActionResponse<Job[]>> {
  const apiKey = process.env.RAPID_API_KEY;

  if (!apiKey) {
    return {
      success: false,
      error: { message: "Job search isn't set up yet. Add RAPID_API_KEY to the environment." },
    } as ErrorResponse;
  }

  const url = `${JSEARCH_URL}?${new URLSearchParams({ query, page, num_pages: "1" }).toString()}`;

  try {
    const response = await fetch(url, {
      headers: {
        "X-RapidAPI-Key": apiKey,
        "X-RapidAPI-Host": "jsearch.p.rapidapi.com",
      },
      next: { revalidate: 3600 },
    });

    if (!response.ok) throw new Error(`JSearch request failed with status ${response.status}`);

    const result = await response.json();

    return { success: true, data: (result.data ?? []) as Job[] };
  } catch (error) {
    logger.error(error, "Failed to fetch jobs");
    return {
      success: false,
      error: { message: "Couldn't load jobs right now. Please try again later." },
    } as ErrorResponse;
  }
}
