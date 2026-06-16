import type { ApiFootballResponse, TeamResponseItem } from "../types/football";

const BASE_URL = "https://v3.football.api-sports.io";
const API_KEY = import.meta.env.VITE_API_FOOTBALL_KEY as string | undefined;

function getHeaders() {
  if (!API_KEY) {
    throw new Error(
      "Missing API key. Add VITE_API_FOOTBALL_KEY to your .env file.",
    );
  }

  return {
    "x-apisports-key": API_KEY,
  };
}

function hasApiErrors(errors: string[] | Record<string, string>) {
  if (Array.isArray(errors)) {
    return errors.length > 0;
  }

  return Object.keys(errors).length > 0;
}

async function fetchFromApi<T>(
  endpoint: string,
  signal?: AbortSignal,
): Promise<T> {
  const response = await fetch(`${BASE_URL}${endpoint}`, {
    headers: getHeaders(),
    signal,
  });

  if (!response.ok) {
    throw new Error(`API request failed with status ${response.status}`);
  }

  const data = (await response.json()) as ApiFootballResponse<T>;

  if (hasApiErrors(data.errors)) {
    throw new Error("API-Football returned an error.");
  }

  return data.response;
}

export function searchTeamsByName(
  searchTerm: string,
  signal?: AbortSignal,
): Promise<TeamResponseItem[]> {
  return fetchFromApi<TeamResponseItem[]>(
    `/teams?search=${encodeURIComponent(searchTerm)}`,
    signal,
  );
}

export function searchTeamsByCountry(
  country: string,
  signal?: AbortSignal,
): Promise<TeamResponseItem[]> {
  return fetchFromApi<TeamResponseItem[]>(
    `/teams?country=${encodeURIComponent(country)}`,
    signal,
  );
}

export async function fetchTeamById(
  id: string,
  signal?: AbortSignal,
): Promise<TeamResponseItem | null> {
  const teams = await fetchFromApi<TeamResponseItem[]>(
    `/teams?id=${id}`,
    signal,
  );

  return teams[0] ?? null;
}
