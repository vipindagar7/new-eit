// Types for @/data/placements/statistics (moved out of the data folder; the data itself is plain JS/JSON).

export interface PlacementStatistic {
  id: string;
  label: string;
  value: string;
  academicYear?: string;
  note?: string;
}
