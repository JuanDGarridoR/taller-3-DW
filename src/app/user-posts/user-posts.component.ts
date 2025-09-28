import { Component, Input } from '@angular/core';
import { Post } from '../models/post/post';
import { Comment } from '../models/comment/comment';

@Component({
  selector: 'app-user-posts',
  template: `
    <div *ngFor="let post of posts" class="card mt-3">
      <div class="card-body">
        <h5>{{ post.title }}</h5>
        <p>{{ post.body }}</p>

        <!-- Reacciones -->
        <div class="d-flex align-items-center gap-3 mb-3">
          <span class="badge bg-success d-flex align-items-center gap-1">
            <i class="bi bi-hand-thumbs-up-fill"></i> {{ post.reactions.likes }}
          </span>
          <span class="badge bg-danger d-flex align-items-center gap-1">
            <i class="bi bi-hand-thumbs-down-fill"></i> {{ post.reactions.dislikes }}
          </span>
        </div>

        <h6>Comentarios:</h6>
        <ul class="list-group">
          <li *ngFor="let c of post.comments" class="list-group-item">
            <b>@{{ c.user.username }}:</b> {{ c.body }}
          </li>
        </ul>
      </div>
    </div>
  `
})
export class UserPostsComponent {
  @Input() posts: (Post & { comments: Comment[] })[] = [];
}
