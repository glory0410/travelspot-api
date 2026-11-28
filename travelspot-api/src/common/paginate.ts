export interface Paginated<T> {
  page: number;
  limit: number;
  totalItems: number;
  data: T[];
}

export function paginate<T>(data: T[], totalItems: number, page: number, limit: number): Paginated<T> {
  return { page, limit, totalItems, data };
}
