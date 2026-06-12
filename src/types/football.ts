export interface Team {
  id: number;
  name: string;
  code: string | null;
  country: string;
  founded: number | null;
  national: boolean;
  logo: string;
}

export interface Venue {
  id: number;
  name: string;
  address: string | null;
  city: string;
  capacity: number | null;
  surface: string | null;
  image: string;
}

export interface TeamResponseItem {
  team: Team;
  venue: Venue;
}
