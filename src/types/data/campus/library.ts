// Types for @/data/campus/library (moved out of the data folder; the data itself is plain JS/JSON).

export interface LibraryResource {
  id: string;
  title: string;
  description?: string;
  href?: string;
}
