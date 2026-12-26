"use server";

import { Model } from "mongoose";

import { Answer, Question, Tag, User } from "@/database";

import action from "../handlers/action";
import handleError from "../handlers/error";
import { GlobalSearchSchema } from "../validations";

type SearchType = GlobalSearchedItem["type"];

interface SearchModel {
  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  model: Model<any>;
  searchField: string;
  type: SearchType;
}

const SEARCH_MODELS: SearchModel[] = [
  { model: Question, searchField: "title", type: "question" },
  { model: User, searchField: "name", type: "user" },
  { model: Answer, searchField: "content", type: "answer" },
  { model: Tag, searchField: "name", type: "tag" },
];

const escapeRegex = (value: string) => value.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");

export async function globalSearch(params: GlobalSearchParams): Promise<ActionResponse<GlobalSearchedItem[]>> {
  const validationResult = await action({
    params,
    schema: GlobalSearchSchema,
  });

  if (validationResult instanceof Error) {
    return handleError(validationResult) as ErrorResponse;
  }

  const { query, type } = params;
  const regexQuery = { $regex: escapeRegex(query), $options: "i" };
  const selectedType = type?.toLowerCase();
  const selectedModel = SEARCH_MODELS.find((item) => item.type === selectedType);

  // Search one model when a type filter is picked, otherwise a few results from each
  const modelsToSearch = selectedModel ? [selectedModel] : SEARCH_MODELS;
  const limit = selectedModel ? 8 : 2;

  try {
    const results = await Promise.all(
      modelsToSearch.map(async ({ model, searchField, type }) => {
        const docs = await model
          .find({ [searchField]: regexQuery })
          .limit(limit)
          .lean<Record<string, unknown>[]>();

        return docs.map((doc) => ({
          title: type === "answer" ? `Answers containing "${query}"` : String(doc[searchField]),
          type,
          id: String(type === "answer" ? doc.question : doc._id),
        }));
      })
    );

    return { success: true, data: results.flat() };
  } catch (error) {
    return handleError(error) as ErrorResponse;
  }
}
