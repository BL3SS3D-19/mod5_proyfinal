Flujo de trabajo del proyecto
Se utilizó Node.js con Express para desarrollar la API. El desarrollo se realizó apoyándose en pruebas automatizadas, aplicando TDD en algunos endpoints. Se implementaron tests unitarios, de integración y funcionales usando Jest y Supertest. Para las pruebas con base de datos se utilizó MongoDB en memoria, evitando el uso de datos reales.

Arquitectura del backend
Se adoptó una arquitectura en capas separando rutas, controladores y modelos. Los modelos se implementaron con Mongoose y la lógica de negocio se mantuvo separada de las rutas. Esta estructura facilita el mantenimiento, el testing y la escalabilidad del proyecto.

Testing: enfoque y herramientas
El proyecto utiliza Jest como framework de testing y Supertest para probar los endpoints HTTP. MongoMemoryServer permite ejecutar pruebas con una base de datos temporal, asegurando independencia entre tests y resultados confiables.

Tests unitarios
Se implementaron tests unitarios para validar el correcto funcionamiento de endpoints simples como GET /api/hello y POST /api/echo. Estos tests verifican las respuestas del servidor sin depender de la base de datos, lo que los hace rápidos y fáciles de ejecutar.

Tests de integración con MongoDB
Se realizaron pruebas de integración para los endpoints relacionados con usuarios, como POST /api/users y GET /api/users. Estas pruebas validan la interacción real entre la API y la base de datos utilizando MongoDB en memoria.

Tests funcionales
Los tests funcionales verifican el flujo completo del sistema, como la creación de un usuario y su posterior listado. Este tipo de pruebas asegura que todas las partes del sistema trabajen correctamente en conjunto.

Aplicación de TDD
Se aplicó TDD en el desarrollo del endpoint GET /api/greeting. Primero se escribió el test que define el comportamiento esperado, luego se implementó el código hasta que el test pasó. Este enfoque ayuda a reducir errores y a diseñar mejor los endpoints.

Patrones de diseño aplicados
Se utilizó el patrón MVC, donde los modelos representan los datos, los controladores contienen la lógica de negocio y las rutas gestionan las peticiones.