import { Injectable, signal } from '@angular/core';
import { Router } from '@angular/router';

export interface Usuario {
  name: string;
  email: string;
  password: string;
}

@Injectable({
  providedIn: 'root',
})
export class User {


  constructor(
    private router: Router
  ){}

  usuariosCadastrados: Usuario[] = [];

  usuarioLogado = signal<Usuario | null>(null);
       
  cadastrar(usuario: Usuario){
    this.usuariosCadastrados.push(usuario);
    
  }

  login(email: string, pass: string): boolean{
    const user = this.usuariosCadastrados.find(u=> u.email === email && u.password === pass);

    if(user){
      this.usuarioLogado.set(user);
      
      return true;
    }
    
    return false;
  }

  logout(){
    this.usuarioLogado.set(null);
    
  }
  
}
