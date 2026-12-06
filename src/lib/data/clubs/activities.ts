// Helpers and types only. The data itself is in src/data/ (one JS file per block, imported below).
import { activities as activitiesSource } from "../../../data/clubs/activities.js";

export interface ClubActivity {
  id: string;
  clubId: string;
  title: string;
  date?: string;
  description?: string;
}

export const clubActivities: ClubActivity[] = activitiesSource as ClubActivity[];
