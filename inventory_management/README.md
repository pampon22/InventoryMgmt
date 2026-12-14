# Inventory server

Build with JDK 27 and Maven:

```sh
mvn clean test package
```

Deploy `target/warehouseManager.war` to a Jakarta Servlet 6.1 container
running Java 27, such as Tomcat 11. The WAR is not compatible with the
older `javax.servlet` containers. Database configuration is unchanged.
