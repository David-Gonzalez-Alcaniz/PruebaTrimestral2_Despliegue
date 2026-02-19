import { AsyncPipe } from '@angular/common';
import { Component } from '@angular/core';
import { ActivatedRoute, Router, RouterLink } from '@angular/router';
import { Observable, switchMap } from 'rxjs';
import { Post } from '../../models/post';
import { PostsService } from '../../services/posts';

@Component({
  selector: 'app-post-detail',
  imports: [RouterLink, AsyncPipe],
  templateUrl: './post-detail.html',
  styleUrl: './post-detail.css',
})
// Añadir el component a la clase
export class PostDetailComponent {

  // El ! sirve para decirle que puede no haber nada en la lista

  // 1) Escucho cambios en la URL
  // 2) saco el id
  // 3) hago getById(id)
  posts$!: Observable<Post>

  // Copiar y pegar
  constructor(
    private route: ActivatedRoute,
    private postService: PostsService,
    //Añadir para que funcione el delete
    private router: Router){
      this.posts$ = this.route.paramMap.pipe(
        switchMap (params =>{
          const id = Number(params.get('id'))
          return this.postService.getById(id)
        })
      )
    }

    deletePost(id: number){
      //Si es ok, se borra. Si es no, vuelve
      const ok = confirm('Seguro que quieres borrar el post?')
      if(!ok) return

      //En caso de ser si, pasa aquí. -> Esto sería la llamada a la API para que borre el contenido y una vez borrado nos devuelva a la pagina principal - /posts
      this.postService.delete(id).subscribe({
      next: () => this.router.navigate(['/posts']),
      error: (err) => console.error('Error borrando: ', err)
    })

    }
}
    
    