import { Component, signal } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { Observable } from 'rxjs';
import { Post } from './models/post';
import { PostsService } from './services/posts';
import { AsyncPipe } from '@angular/common';

// Importar AsyncPipe
@Component({
  selector: 'app-root',
  imports: [RouterOutlet],
  templateUrl: './app.html',
  styleUrl: './app.css'
})

// Añadir el Component a la clase.
export class AppComponent {
  protected readonly title = signal('posts-get');

  //Observable
  posts$: Observable<Post[]>

  //Constructor con el método getAll()
  constructor (private postsService: PostsService) {
    this.posts$ = this.postsService.getAll()
  }
}
