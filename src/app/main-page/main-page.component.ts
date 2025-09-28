import { Component, OnInit } from '@angular/core';
import { ApiService } from '../services/api.service';
import { User } from '../models/user/user';
import { Post } from '../models/post/post';
import { Comment } from '../models/comment/comment';
import { forkJoin } from 'rxjs';

@Component({
  selector: 'app-main-page',
  templateUrl: './main-page.component.html'
})
export class MainPageComponent implements OnInit {
  user: User | null = null;
  posts: (Post & { comments: Comment[] })[] = [];
  errorMessage = '';

  constructor(private api: ApiService) {}

  ngOnInit(): void {
    
    this.loadDefaultUser();
  }

  private loadDefaultUser() {
    this.api.getUserById(1).subscribe({
      next: (res) => {
        this.user = res;
        this.loadPosts(this.user.id);
      },
      error: () => this.errorMessage = 'Error cargando usuario por defecto'
    });
  }

  searchUser(username: string) {
    this.errorMessage = '';
    this.user = null;
    this.posts = [];

    this.api.getUserByUsername(username).subscribe({
      next: (res) => {
        if (res.users.length > 0) {
          this.user = res.users[0];
          this.loadPosts(this.user.id);
        } else {
          this.errorMessage = 'Usuario no encontrado';
        }
      },
      error: () => this.errorMessage = 'Error en la búsqueda'
    });
  }

  private loadPosts(userId: number) {
    this.api.getPostsByUser(userId).subscribe(res => {
      const postRequests = res.posts.map(post =>
        this.api.getCommentsByPost(post.id)
      );

      forkJoin(postRequests).subscribe(commentsArray => {
        this.posts = res.posts.map((post, i) => ({
          ...post,
          comments: commentsArray[i].comments
        }));
      });
    });
  }
}
