# api-mock-server

Generate a mock REST server from an OpenAPI/Swagger spec.

## Features

- Auto-generate routes from spec
- Dynamic responses (faker)
- Stateful CRUD
- CORS + latency simulation
- Hot reload on spec change

## Quick start

```bash
npm install
npx mockapi --spec openapi.yaml --port 4010
```

## License

MIT