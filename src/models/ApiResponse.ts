/** Generic envelope used to type BaseAPI responses consistently across services. */
export interface ApiResponse<T> {
  data: T;
  status: number;
  message?: string;
}
