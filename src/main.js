import './style.css';
import { Game } from './game.js';
new Game().mount();
if ('serviceWorker' in navigator) addEventListener('load',()=>navigator.serviceWorker.register('./sw.js').catch(()=>{}));
