import { Component } from '@angular/core';
import { RouterLink } from '@angular/router';
import { Observable } from 'rxjs';
import { Post } from '../../models/post';
import { PostsService } from '../../services/posts';
import { AsyncPipe } from '@angular/common';

@Component({
  selector: 'app-post-list',
  imports: [AsyncPipe, RouterLink],
  templateUrl: './post-list.html',
  styleUrl: './post-list.css',
})

//Añadir el component a la clase
export class PostListComponent {

  // El ! sirve para decirle que puede no haber nada en la lista
  posts$!: Observable<Post[]>

  // Del servicio recojo todos los posts
  constructor (private postsService: PostsService){
    this.posts$ = this.postsService.getAll()
  }
}
