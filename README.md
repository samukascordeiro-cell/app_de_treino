# PULSO — Treino Diário

Aplicativo Expo/React Native de rotina de exercícios matinais, com identidade visual azul, preto e detalhes em turquesa.

## Telas
1. **Início** — rotina sugerida para 06:30, missão diária e acesso ao progresso.
2. **Missão de hoje** — circuito de 5 etapas com marcação de conclusão e barra de progresso.
3. **Seu desempenho** — total de treinos, minutos estimados e histórico.

## Funcionalidades
- Dados de treinos salvos localmente no dispositivo com AsyncStorage.
- Progresso da missão atualizado conforme as etapas são marcadas.
- Registro local do treino após concluir todas as etapas.
- Telas em `screens/`, etapas do circuito em `data/treino.js` e estilos compartilhados em `screens/theme.js`.

## Rodar no computador
Requer Node.js LTS. Na pasta do projeto:

```bash
npm install
npx expo start
```

Para abrir no navegador:

```bash
npx expo start --web
```

## Demonstração no celular
1. Instale **Expo Go** no Android ou iPhone.
2. Conecte o computador e o celular à mesma rede Wi-Fi.
3. Rode `npm start` (equivale a `npx expo start --lan`) para liberar o acesso pela rede local.
4. Leia o QR code exibido no terminal/navegador com o Expo Go (no iPhone, a câmera também pode reconhecer o QR).

Se o celular e o computador não estiverem na mesma rede (ou a rede bloquear a conexão), use o modo túnel:

```bash
npm run start:tunnel
```

## Publicar e obter link público
O projeto está configurado para deploy automático na Vercel a cada push na branch `main`. A Vercel roda `npx expo export --platform web` e publica a pasta `dist` (veja `vercel.json`). O link público é:
https://appdetreino-kappa.vercel.app

## Observação
O horário 06:30 é uma rotina sugerida dentro do app, não um alarme/notificação do sistema. O circuito é geral e deve ser adaptado ao condicionamento de cada pessoa.
