# Inventory server

Java 27 servlet application packaged as `target/warehouseManager.war`. Use JDK 27, Maven, and a Jakarta Servlet 6.1 container such as Tomcat 11. A Tomcat 8.5 or other older `javax.servlet` container cannot run this WAR.

## Configure and run

1. Create a disposable MySQL `Handley` database with the [root setup instructions](../README.md#run-locally).
2. In your local checkout, set `db.url`, `db.username`, and `db.password` in `src/main/resources/application.properties`. The URL default points to local MySQL. Use only a local development account; **do not commit your changes or share the resulting WAR**, which contains the resource. The current implementation loads this classpath file rather than reading environment variables.
3. Run `mvn clean test package` in this directory.
4. Start Tomcat on port 8080 and deploy the WAR unchanged as `warehouseManager.war`. Open `http://localhost:8080/warehouseManager/` for the container smoke check. With MySQL configured, check the JSON list endpoints below.

| Route | Implementation |
| --- | --- |
| `/warehouseManager/shoes` | `ShoeServlet` |
| `/warehouseManager/warehouses/` | `WarehouseServlet` |

Both resources support list and mutation handlers. Consult the servlet and DAO source for path parsing, payloads, and persistence behavior. The static welcome page confirms deployment only; it does not prove the database is reachable. Never expose this training API to a public network without further review.
