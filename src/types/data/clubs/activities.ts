// Types for @/data/clubs/activities (moved out of the data folder; the data itself is plain JS/JSON).

export interface ClubActivity {
  id: string;
  clubId: string;
  title: string;
  date?: string;
  description?: string;
}
