# Mis permisos DIMAO

App del celular de los funcionarios de la Dirección de Medio Ambiente, Aseo y Ornato (DIMAO) de la Municipalidad de Pozo Almonte.

Cada funcionario entra con su RUT y la clave que le da la oficina. En la app ve cuántos días de vacaciones y administrativos le quedan, y pide vacaciones, permisos administrativos y cometidos. Si quiere, puede grabar con su voz el motivo del cometido.

Este repositorio solo tiene las pantallas: no guarda datos. La información vive en la planilla de Google de la DIMAO, y la oficina tramita las solicitudes en Gestión DIMAO.

Dirección: https://irclimited.github.io/mis-permisos-dimao/

## Agenda de Traslados (carpeta `traslados/`)

Página para que las unidades del municipio pidan un vehículo a la DIMAO, como la antigua "Agenda de Traslados":

- **Disponibilidad**: carta Gantt por día o semana con lo aprobado, lo pendiente y los vehículos fuera de servicio. Un clic en un espacio libre llena la solicitud.
- **Solicitar traslado**: fecha y hora de salida y regreso, origen, destino, pasajeros, motivo y datos de quien pide. Solo deja elegir vehículos libres en ese horario y con asientos suficientes.
- **Mis solicitudes**: estado, conductor asignado y mensaje de la DIMAO. Las enviadas desde el mismo equipo se pueden cancelar.

No pide clave. Las solicitudes quedan pendientes en la planilla hasta que la DIMAO las aprueba o no en Gestión DIMAO (Vehículos → Solicitudes); el solicitante recibe un correo en cada paso. Solo aparecen los vehículos marcados "Página de traslados" en su ficha de Flota.

Dirección: https://irclimited.github.io/mis-permisos-dimao/traslados/
