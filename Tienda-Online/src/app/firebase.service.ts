import { Injectable } from '@angular/core';
import { initializeApp } from 'firebase/app';
import { Auth, getAuth } from 'firebase/auth';
import { Firestore, getFirestore } from 'firebase/firestore';

@Injectable({
  providedIn: 'root'
})
export class FirebaseService {
  firebaseConfig = {
    apiKey: "AIzaSyBBjk3XzV-31wAUjbfyjwTnY-lX13MKPiI",
    authDomain: "tienda-d3586.firebaseapp.com",
    databaseURL: "https://tienda-d3586-default-rtdb.firebaseio.com",
    projectId: "tienda-d3586",
    storageBucket: "tienda-d3586.firebasestorage.app",
    messagingSenderId: "1035897781482",
    appId: "1:1035897781482:web:21fd31fb6432fd7696eb93",
    measurementId: "G-P0L0M68F27"
  };

  public auth: Auth;
  public firebase: Firestore;


  constructor() {
    const app = initializeApp(this.firebaseConfig);
    this.auth = getAuth(app);
    this.firebase = getFirestore(app);
  }
}
