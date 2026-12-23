# GymWork

App Android de treino para iniciantes: treino do dia, vídeos dos exercícios, timer de descanso, frequência e criador de planos. Feito com HTML, CSS e JavaScript puros, empacotado com Capacitor.

## Atualização automática

Cada push em `main` que mexe em `app/` ou `compartilhado/` publica um pacote em Releases. O app instalado procura esse pacote ao abrir, baixa e troca de versão sozinho. Os dados do usuário ficam no celular e não são afetados. Se a versão nova não abrir, o app volta para a anterior.

Mudanças em `android/`, no ícone, no `capacitor.config.json` ou nos plugins do `package.json` exigem gerar e instalar um APK novo.

## Gerar o APK (Windows)

```powershell
npm install
git config core.hooksPath .githooks
$env:JAVA_HOME="C:\Program Files\Android\Android Studio\jbr"; npm run apk
```

O APK sai em `android/app/build/outputs/apk/debug/app-debug.apk`.
