# GymWork

- Depois de alterar algo do app: commitar e dar `git push` em `main`. É o push que publica a atualização para o celular; conferir com `gh run watch` se o workflow passou.
- `compartilhado/` é cópia de `dados.js`, `criador.js` e `ajuste.js` de `../treino-charlo`. Editar sempre o original; o hook de pre-commit atualiza a cópia.
- Mudança em `android/`, ícone, `capacitor.config.json` ou plugins não chega pela atualização automática: subir o `versionCode`, gerar o APK de novo e avisar o usuário. Não usar plugin novo em `app/` sem conferir se ele existe, porque celulares com o APK antigo recebem o mesmo pacote.
- O APK é assinado com a chave de debug deste PC (`~/.android/debug.keystore`). Com outra chave, o Android só instala depois de desinstalar o app, o que apaga os dados.
