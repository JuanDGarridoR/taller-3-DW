export interface Comment {
  id: number;
  body: string;
  user: {
    id: number;
    username: string;
  };
  postId: number;
}
