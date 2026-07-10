# Deploy

Este projeto possui um script local para publicar a versão estática gerada em `out`.

## Segurança

Nunca envie credenciais reais para o GitHub.

O arquivo real `deploy.config.json` deve permanecer apenas na máquina local. Ele pode conter dados sensíveis de publicação, como host, usuário, caminho remoto e chave SSH.

Use `deploy.config.example.json` como referência para criar sua configuração local:

```json
{
  "host": "example-host.com",
  "port": 22,
  "user": "example-user",
  "remotePath": "/path/to/public_html",
  "keyPath": "C:/path/to/private-key",
  "siteUrl": "https://example-host.com/"
}
```

## Build

```bash
pnpm run build
```

## Upload

```bash
pnpm run deploy:upload
```

O script deve enviar o conteúdo da pasta `out`, não a pasta `out` em si.
