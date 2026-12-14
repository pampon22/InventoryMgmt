# Inventory web app

Angular 22 client for the InventoryMgmt API. Use the Node version pinned in [`.nvmrc`](.nvmrc) and install from the lockfile:

```sh
nvm use
npm ci
npm start
```

Open `http://localhost:4200`. Start the [local servlet API](../inventory_management/README.md) first if you want to browse or change seed data. The shoe and warehouse HTTP services currently target `http://localhost:8080/warehouseManager` directly in both build configurations.

```sh
npm run build
npm test -- --watch=false
```

The frontend build output is under `dist/`. Frontend tests do not require a live MySQL instance. See the [root README](../README.md) for the request path and full local setup.
