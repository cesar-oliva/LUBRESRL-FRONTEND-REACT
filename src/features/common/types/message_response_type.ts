export interface MessageResponse<T> {
  success: boolean;
  message: string;
  data: T;
}