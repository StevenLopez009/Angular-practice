import { Injectable } from '@angular/core';
import { Router } from '@angular/router';
import { FirebaseService } from './firebase.service';
import { signInWithEmailAndPassword } from 'firebase/auth';

@Injectable({
  providedIn: 'root'
})
export class LoginService {
  token: string | null = null;
  constructor(private router: Router,
    private firebaseService: FirebaseService
  ) { }

  login(email: string, password: string) {
    const auth = this.firebaseService.auth;

    signInWithEmailAndPassword(auth, email, password).then(() => {
      // 1. Intenta autenticar con Firebase
      auth.currentUser?.getIdToken().then((token: string) => {
        // 2. Si éxito, obtiene el token
        this.token = token;  // Guarda el token
        this.router.navigate(['/']);  // Redirige a página principal
      })
        .catch((error) => {
          console.error('Error getting token:', error);
        });
    })
  }

  getIdToken() {
    return this.token;
  }

  // Metodo para verificar si el usuario esta autenticado
  isAuthenticated(): boolean {
    return this.token !== null;
  }

  // Metodo para cerrar sesion
  logout() {
    const auth = this.firebaseService.auth;
    auth.signOut().then(() => {
      this.token = null;
      this.router.navigate(['/login']);
    }).catch((error) => {
      console.error('Error signing out:', error);
    });
  }
}
