import { ChangeDetectionStrategy, Component, OnInit, signal } from '@angular/core';
import { CommonModule } from '@angular/common';
import { Router } from '@angular/router';
import { ReactiveFormsModule, FormGroup, Validators, FormsModule, FormBuilder } from '@angular/forms';
import { MatButtonModule } from '@angular/material/button';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatIconModule } from '@angular/material/icon';
import { MatInputModule } from '@angular/material/input';
import { User } from '../../services/user';

@Component({
  selector: 'app-auth',
  imports: [ReactiveFormsModule, CommonModule, FormsModule,
          MatButtonModule,MatFormFieldModule, MatIconModule, MatInputModule],
  templateUrl: './auth.html',
  styleUrl: './auth.css',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class Auth implements OnInit{
 
  isLoginMode=true;
  form!: FormGroup;

  constructor(
    private fb : FormBuilder,
    private router: Router,
    private userService: User
    
  ){}

  ngOnInit(): void {
    this.setupForm();
  }

  errorMessage = signal('');


  hide = signal(true);
    clickEvent(event: MouseEvent) {
    this.hide.set(!this.hide());
    event.stopPropagation();
  }

  setupForm(): void{
    this.form = this.fb.group({
      name:[''],
      email:['', [Validators.required, Validators.email]],
      password:['', [Validators.required, Validators.minLength(6)]]
    })
  }

  toggleButton(): void{
    this.isLoginMode = !this.isLoginMode;
  }


  onSubmit(): void{
    const {name, email, password} = this.form.value;
    
    console.log("Dados prontos para envio: ", {name, email, password});
    if(this.form.invalid){
      return console.log("Form inválido", this.form.errors)
    }

    if(this.isLoginMode){
      const sucesso = this.userService.login(email, password);
      if(sucesso){
        this.router.navigate(['/home']);
      }else{
        alert("Email ou senha inválidos");
      }
    }else{
      const usuarioJaExiste = this.userService.usuariosCadastrados.some(u => u.email === email);
      this.userService.cadastrar({name, email, password})
      if(usuarioJaExiste){
        alert("Este email já está cadastrado");
        return;
      }else{
         alert("Cadastro efetuado com sucesso!Agora faça o login");
        this.toggleButton();
       
      }
    }
  }


}
