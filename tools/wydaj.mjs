// Kopiuje zbudowana gre (dist) do gra/ - z tej kopii gra uzytkownik. Stare pliki zostaja, zeby otwarta gra sie nie zepsula.
import fs from 'fs'; fs.cpSync('dist', 'gra', { recursive: true, force: true }); console.log('wydano do gra/');
