import { Routes } from '@angular/router';
import { PostListComponent } from './pages/post-list/post-list';
import { PostDetailComponent } from './pages/post-detail/post-detail';
import { PostFormComponent } from './pages/post-form/post-form';

//Añadir las rutas que queramos
export const routes: Routes = [
    //Ruta base - por defecto
    { path: '', redirectTo: 'posts', pathMatch: 'full'},
    //Ruta para ir al detalle de la lista
    { path: 'posts', component: PostListComponent},
    //IMPORTANTEEEEE
    //Ruta para crear un post. Esta ruta siempre debe ir despues de la principal
    {path: 'posts/new', component: PostFormComponent},

    //Ruta para buscar por id - findbyid
    {path: 'posts/:id', component: PostDetailComponent},
    
    //Otras rutas - redirigen a posts - SIEMPRE LA ÚLTIMA
    { path: '**', redirectTo: 'posts' }

];
