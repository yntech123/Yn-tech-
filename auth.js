import {getAuth,signInAnonymously} from 'https://www.gstatic.com/firebasejs/13.5.1/firebase-auth.js';
import {app,configured} from './firebase.js';
export async function login(){if(!configured)throw new Error('Firebase is not set up yet. Add your config in js/firebase.js.');return (await signInAnonymously(getAuth(app))).user.uid}
