// Monta www/ para o Capacitor: interface mobile (app/) + dados dos treinos do site.
// compartilhado/ guarda a cópia desses dados que vai para o GitHub; o original fica em ../treino-charlo.
const fs = require('fs');
const path = require('path');

const pasta = nome => path.join(__dirname, nome);
const site = pasta('../treino-charlo');
if (fs.existsSync(site)) {
  fs.mkdirSync(pasta('compartilhado'), { recursive: true });
  for (const f of ['dados.js', 'criador.js', 'ajuste.js']) fs.copyFileSync(path.join(site, f), path.join(pasta('compartilhado'), f));
}

fs.rmSync(pasta('www'), { recursive: true, force: true });
for (const de of ['app', 'compartilhado']) fs.cpSync(pasta(de), pasta('www'), { recursive: true });
console.log(`www/ montado: ${fs.readdirSync(pasta('www')).join(', ')}`);
