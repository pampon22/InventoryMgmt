# InventoryMgmt

A training application for managing shoe inventory and warehouses. It contains an Angular browser app, a Java servlet API, and a MySQL development seed. It is intended for local development, not production use.

## Architecture

```mermaid
flowchart LR
  A["Angular 22 UI · localhost:4200"] -->|HTTP / JSON| B["Tomcat 11 · /warehouseManager"]
  B --> C["CORS filter"]
  C --> D["ShoeServlet / WarehouseServlet"]
  D --> E["JDBC DAOs"]
  E --> F[("MySQL · Handley")]
```

The browser calls the shoe and warehouse services, which target `http://localhost:8080/warehouseManager`. Tomcat routes the API calls to the corresponding servlet. The Java servlets handle HTTP and JSON; JDBC DAOs read and write the database. The Angular app is served separately, not bundled inside the WAR.

| Path | Purpose |
| --- | --- |
| [inventory-web-app/](inventory-web-app/) | Angular UI, routes, HTTP clients, and browser-side tests |
| [inventory_management/](inventory_management/) | Java 27 API, Jakarta Servlet 6.1, Maven WAR |
| [handley.sql](handley.sql) | MySQL schema and sample data for a disposable local instance |

## Run locally

1. **Database:** Start a disposable local MySQL instance. Read `handley.sql` before running `mysql -u <local-admin> -p < handley.sql`. It **drops and recreates** the `Handley` database, so never run it against an instance with data you need. Create a local application account with read and write permissions for that database.
2. **API:** Install JDK 27, Maven, and a Servlet 6.1 container such as Tomcat 11. Follow the [backend setup](inventory_management/README.md) to supply local database settings and deploy the WAR. Keep the local API on port 8080 and the context on `/warehouseManager` so the current UI can reach it.
3. **UI:** Follow the [frontend setup](inventory-web-app/README.md) to install with the lockfile and start Angular on port 4200. Open `http://localhost:4200` and confirm the shoe and warehouse views show seed data.

## Checks

From the frontend directory, run `npm run build` and `npm test -- --watch=false`. From the backend directory, run `mvn clean test package`. Packaging alone does not validate a live MySQL connection; exercise both list views after deployment to check the integrated flow.

## Limitations

- Both client services currently use hard-coded local API URLs. The Angular production build does not change them.
- `Servers/` holds old Eclipse/Tomcat 8.5 metadata. It is not part of the supported build or local deployment path; use Tomcat 11 instead.
- Do not treat the existing filters as production-grade authentication or authorization. Keep the application local until authentication, CORS, configuration, and end-to-end coverage have been reviewed.
