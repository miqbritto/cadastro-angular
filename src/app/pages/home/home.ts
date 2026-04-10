import { Component, inject, OnInit } from '@angular/core';
import { User } from '../../services/user';
import { RouterLink } from "@angular/router";
import { MatAnchor } from "@angular/material/button";



@Component({
  selector: 'app-home',
  imports: [RouterLink, MatAnchor],
  templateUrl: './home.html',
  styleUrl: './home.css',
})
export class Home {
  
  protected userService = inject(User);
  

  user = this.userService.usuarioLogado;

}
