// Content for this area lives here — never inside components.
// The content shown by this area lives in src/data/content/ (file named below) and reaches here through src/data/data.js.
// Section in data.js: clubs.activities
// File: src/data/content/clubs/activities.js

import { clubs as clubsData } from "../data.js";
export interface ClubActivity {
  id: string;
  clubId: string;
  title: string;
  date?: string;
  description?: string;
}

export const clubActivities: ClubActivity[] = clubsData.activities as ClubActivity[];
