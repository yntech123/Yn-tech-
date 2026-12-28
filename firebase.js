import {initializeApp} from 'https://www.gstatic.com/firebasejs/13.5.1/firebase-app.js';
export * from 'https://www.gstatic.com/firebasejs/13.5.1/firebase-database.js';
import {getDatabase} from 'https://www.gstatic.com/firebasejs/13.5.1/firebase-database.js';
// databaseURL: check it against Firebase console > Realtime Database
const config={
  apiKey:"AIzaSyC75_ifIrFM5erMB9IOINv1151v-Y8hoL4",
  authDomain:"yn-tech-portfolio.firebaseapp.com",
  databaseURL:"https://yn-tech-portfolio-default-rtdb.asia-southeast1.firebasedatabase.app",
  projectId:"yn-tech-portfolio",
  storageBucket:"yn-tech-portfolio.firebasestorage.app",
  messagingSenderId:"858932790269",
  appId:"1:858932790269:web:ed7ba989ceb28f6b468f94"
};
export const configured=!config.apiKey.startsWith('YOUR');
export const app=configured?initializeApp(config):null;
export const db=configured?getDatabase(app):null;
