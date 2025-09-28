import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { User } from '../models/user/user';
import { Post } from '../models/post/post';
import { Comment } from '../models/comment/comment';

@Injectable({
  providedIn: 'root'
})
export class ApiService {
  private baseUrl = 'https://dummyjson.com';

  constructor(private http: HttpClient) {}

  getUserByUsername(username: string): Observable<{ users: User[] }> {
    return this.http.get<{ users: User[] }>(
      `${this.baseUrl}/users/filter?key=username&value=${username}`
    );
  }

  getUserById(id: number): Observable<User> {
    return this.http.get<User>(`${this.baseUrl}/users/${id}`);
  }

  getPostsByUser(userId: number): Observable<{ posts: Post[] }> {
    return this.http.get<{ posts: Post[] }>(`${this.baseUrl}/posts/user/${userId}`);
  }

  getCommentsByPost(postId: number): Observable<{ comments: Comment[] }> {
    return this.http.get<{ comments: Comment[] }>(`${this.baseUrl}/comments/post/${postId}`);
  }
}
