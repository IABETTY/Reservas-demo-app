# Reservas-demo-app
Proyecto ficticio de capacitación, API backend para gestionar cohetes, lanzamientos, clientes y reservas de asientos.

#Alcance actual
Los cohetes tienen una capacidad limitada y permiten filtrado y paginación.
Los lanzamientos se programan para cohetes específicos e incluyen precio, cantidad mínima de pasajeros y estado.
Los clientes se identifican mediante un correo electrónico único y se almacenan sus datos de nombre y teléfono.
Las reservaciones permiten apartar asientos en lanzamientos activos y actualizan la disponibilidad calculada.
Las reservaciones incluyen un campo de estado de pago como marcador de posición, pero la ejecución de pagos aún no está implementada.

#Funcionalidades implementadas

#Gestión de cohetes
Crear, consultar, actualizar y eliminar cohetes.
Filtrar cohetes por rango y capacidad mínima.
Mostrar listados de cohetes paginados.

#Gestión de lanzamientos
Crear, consultar, actualizar y eliminar lanzamientos.
Validar fechas futuras, precios positivos y restricciones de capacidad.
Aplicar las transiciones de estado del ciclo de vida:
    programado → activo / cancelado
    activo → completado / cancelado
Las respuestas de los lanzamientos incluyen:
    rocketName: nombre del cohete.
    totalSeats: número total de asientos.
    bookedSeats: número de asientos reservados.
    availableSeats: número de asientos disponibles.

#Gestión de clientes
Crear, consultar, actualizar, eliminar y listar clientes.
Garantizar que el correo electrónico sea único.
Rechazar cambios en el correo electrónico después de crear el cliente.

#Gestión de reservaciones
Crear reservaciones para clientes existentes en lanzamientos activos.
Consultar reservaciones mediante:
ID de la reservación.
Lanzamiento.
Correo electrónico del cliente.
Calcular el costo total de la reservación a partir de la cantidad de asientos y el precio del lanzamiento.
Rechazar reservaciones que excedan la disponibilidad de asientos calculada.

#Funcionalidades pendientes
Cancelación de reservaciones y liberación de asientos.
Procesamiento simulado de pagos para las reservaciones.
La autenticación y el almacenamiento persistente están fuera del alcance de la fase actual de demostración.

## Desarrollo

Requisitos: Node.js 22 o posterior.

```bash
npm install
npm run dev
```

La API queda disponible en `http://localhost:3000`. Puedes comprobar su estado en `GET /health`.

Para compilar y ejecutar la versión generada:

```bash
npm run build
npm start
```
