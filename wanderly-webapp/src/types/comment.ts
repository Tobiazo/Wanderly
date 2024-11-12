export type Comment = {
  id: number;
  rating: number;
  description: string;
  cityId: string;
  user: {
    userId: string;
    username: string;
  };
};
