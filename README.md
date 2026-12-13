# api-mock-server

Generate a mock REST server from an OpenAPI/Swagger spec.

## Features

- Auto-generate routes from spec
- Dynamic responses (faker-like)
- CORS support
- Hot reload on spec change (planned)

## Quick start

```bash
npm install
npx mockapi --spec openapi.json --port 4010
```

## License

MIT