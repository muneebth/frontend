export type Card = {
  id: string;
  title: string;
  details: string;
  dueDate?: string; // ISO date string YYYY-MM-DD
};

export type Column = {
  id: string;
  name: string;
  cards: Card[];
};

export type Board = {
  columns: Column[];
};
