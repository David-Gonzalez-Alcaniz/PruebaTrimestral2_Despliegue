import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { Post } from '../models/post';
import { Observable } from 'rxjs';

@Injectable({
  providedIn: 'root',
})
// Añadir la URL de nuestro JSON (API), el constructor y los métodos.
// Añadir Service a la clase.
export class PostsService {
  // URL
  private readonly url = 'https://jsonplaceholder.typicode.com/posts'
  
  // Constructor
  constructor(private http: HttpClient){}

  // Métodos
  getAll(): Observable<Post[]> {
    return this.http.get<Post[]>(this.url)
  }

  // Le indico que de la url recoja el id del número que venga y lo muestre.
  // En getAll lleva un Post[] porque quiero toda la lista, en este método solo quiero Post ya que es solo 1 el que quiero que muestre
  getById(id: number){
    return this.http.get<Post>(`${this.url}/${id}`)
  }

  // Simulamos la eliminación del producto, ya que al no haber API real, no puede eliminar nada.
  delete(id: number){
    return this.http.delete<void>(`${this.url}/${id}`)
  }

  // Crear un nuevo post/producto/lo que sea.
  create(post: Post){
    return this.http.post<Post>(this.url, post)
  }

  
}
