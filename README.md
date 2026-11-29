# 🏋️‍♂️ Gimnasio MVP - Sistema de Gestión Administrativa

Sistema de gestión web privado diseñado para la administración eficiente de un gimnasio de sede única. Esta aplicación permite a los tres administradores/dueños (Padre, Esposa e Hija) gestionar clientes, controlar la asistencia diaria, realizar seguimiento a vencimientos con tarifa fija ($65.000 COP), consultar ingresos con gráficos interactivos y enviar recordatorios directa y rápidamente a través de WhatsApp.

---

## 📌 Contexto del Proyecto

El gimnasio opera con un modelo de **tarifa plana mensual de $65.000 COP** sin cobros automáticos; los usuarios renuevan su membresía presencialmente en recepción.

La aplicación resuelve las necesidades clave de operación diaria:
1. **Control de Afiliación:** Cálculo automático de estado de membresía (`ACTIVO`, `POR_VENCER`, `VENCIDO`) según la fecha del último pago.
2. **Control de Asistencia:** Marcado rápido de ingresos diarios para registrar constancia y calcular frecuencia de visitas.
3. **Estrategia de Retención:** Detección de usuarios activos que pagaron pero llevan más de 14 días sin asistir, habilitando un botón para motivarlos vía WhatsApp.
4. **Mensajería Semiautomática:** Generación de mensajes pre-armados para recordatorios de vencimiento y bienvenida enviados con un clic a WhatsApp.
5. **Transparencia Financiera:** Registro de quién cobró cada mensualidad y reporte visual de ingresos históricos (últimos 6 meses).

---

## ✨ Características Principales

- 🔐 **Autenticación Privada:** Acceso exclusivo mediante credenciales para los 3 dueños.
- 👥 **Gestión de Clientes (CRUD):** Registro completo con nombre, edad, dirección, teléfono y método de pago habitual (Efectivo, Nequi, Daviplata, PSE). Eliminación lógica de clientes.
- 📅 **Control de Asistencia Diaria:** Vista rápida para marcar las entradas del día con conteo en tiempo real.
- ⚠️ **Módulo de Vencimientos:** Listado ordenado por urgencia con recordatorios inmediatos por WhatsApp.
- 💬 **Integración con WhatsApp (`wa.me`):** Plantillas de mensaje inteligentes (bienvenida, aviso de vencimiento, reactivación) precargadas directamente en la app oficial.
- 📊 **Reportes e Ingresos:** Gráficos estadísticos con Recharts y métricas comparativas entre meses.
- 📱 **Diseño Responsive & UI/UX Optimizado:** Interfaz limpia con Tailwind CSS, animaciones suaves y navegación adaptada a dispositivos móviles.

---

## 🛠️ Stack Tecnológico

- **Framework:** [Next.js 15](https://nextjs.org/) (App Router, Server Actions)
- **Lenguaje:** TypeScript
- **Estilos & UI:** Tailwind CSS, Lucide React (íconos)
- **Gráficos:** Recharts
- **Base de Datos & Backend:** [Supabase](https://supabase.com/) (PostgreSQL)
- **Autenticación & Seguridad:** Supabase Auth + `@supabase/ssr` (sesión en cookies + middleware)

---

## 📁 Estructura del Proyecto

```text
gym-app/
├── sql/
│   ├── schema.sql            # Instalación limpia: tablas, índices y RLS deny-all
│   └── migrations/
│       ├── 001_endurecimiento.sql  # Endurecimiento para bases ya existentes
│       ├── 002_normalizar_telefonos.sql  # Normaliza teléfonos a 10 dígitos
│       ├── 003_asistencia_unica_por_dia.sql  # Índice único asistencia por día
│       ├── 004_anulaciones_y_auditoria.sql  # Anulaciones y tabla auditoría
│       ├── 005_vista_resumen_clientes.sql  # Vista client_overview
│       ├── 006_metodo_pago_y_cierres.sql  # Método de pago y cierres de caja
│       └── 007_auditoria_exportaciones.sql  # Auditoría exportaciones
├── .github/
│   └── workflows/
│       └── ci.yml            # CI: typecheck, lint, tests y build
├── src/
│   ├── app/
│   │   ├── auth/login/       # Pantalla de inicio de sesión (Server Action)
│   │   ├── clients/          # Fichas de cliente (alta, edición, historial)
│   │   ├── dashboard/        # Dashboard principal con métricas e indicadores
│   │   ├── expirations/      # Vista de alertas de vencimientos
│   │   ├── reports/          # Reportes financieros y gráficos de ingresos
│   │   ├── caja/             # Resumen y cierres de caja diarios
│   │   ├── attendance/       # Control de asistencia diaria
│   │   ├── globals.css       # Configuración global de estilos
│   │   └── layout.tsx        # Layout principal de la aplicación
│   ├── components/
│   │   ├── ClientList.tsx    # Componente interactivo de búsqueda y filtrado
│   │   ├── Navigation.tsx    # Barra de navegación responsive (Desktop/Mobile)
│   │   ├── RevenueChart.tsx  # Gráfico de barras de ingresos
│   │   ├── ThemeToggle.tsx   # Toggle de tema claro/oscuro
│   │   ├── Skeletons.tsx     # Skeletons de carga por página
│   │   └── UIComponents.tsx  # Componentes reutilizables (Card, Button, StatusBadge)
│   ├── lib/
│   │   ├── auth.ts           # Helpers de verificación de dueños y sesión
│   │   ├── db.ts             # Consultas de métricas, ingresos e historial
│   │   ├── supabase/         # Clientes Supabase de servidor, admin y middleware
│   │   ├── utils.ts          # Formateo COP, fechas y generador de mensajes WhatsApp
│   │   ├── dates.ts          # Utilidades de zona horaria Bogotá
│   │   ├── audit.ts          # Registro de auditoría
│   │   └── excel-report.ts   # Generación de reporte Excel
│   └── types/
│       └── index.ts          # Interfaces y tipos del dominio
├── .env.example              # Plantilla de variables de entorno
├── next.config.js            # Configuración de Next.js
├── tailwind.config.js        # Configuración de Tailwind CSS
├── package.json              # Dependencias y scripts de NPM
└── eslint.config.mjs         # Configuración ESLint flat config
```

---

## ⚙️ Requisitos Previos

- [Node.js](https://nodejs.org/) v22 o superior.
- Cuenta en [Supabase](https://supabase.com/) (Plan Gratuito).
- Gestor de paquetes `npm` (incluido en Node.js).

---

## 🚀 Guía de Instalación y Configuración

### 1. Clonar el repositorio
```bash
git clone https://github.com/TU_USUARIO/gym-mvp.git
cd gym-mvp
```

### 2. Instalar dependencias
```bash
npm install
```

### 3. Configurar variables de entorno
Crea un archivo `.env.local` en la raíz del proyecto basándote en `.env.example`:

```env
NEXT_PUBLIC_SUPABASE_URL=https://tu-proyecto.supabase.co
NEXT_PUBLIC_SUPABASE_ANON_KEY=tu-clave-publica
SUPABASE_SERVICE_ROLE_KEY=tu-clave-secreta
```

> **Nota:** Puedes obtener las llaves en Supabase desde **Settings > API Keys**.
> La clave pública (anon/publishable) se usa únicamente para Supabase Auth; la secreta
> (service_role/secret) solo en el servidor y es la única con acceso a los datos. Si
> rotas las llaves, actualiza **ambas**.

---

### 4. Configurar la Base de Datos en Supabase

La aplicación usa un diseño **service-role-only** para los datos:

- La **service role** se usa solo en el servidor para leer y escribir las tablas.
- La **anon key** se usa únicamente para Supabase Auth (login y sesión).
- RLS está habilitado en las cuatro tablas **sin políticas** para `anon` ni
  `authenticated` (deny-all). No se crean políticas permisivas.

#### Opción A: Instalación limpia

1. Ve al panel de Supabase → **SQL Editor**.
2. Copia y ejecuta completo `sql/schema.sql`. Crea las tablas `owners`, `clients`,
   `membership_payments` y `attendance`, sus índices, y habilita RLS deny-all.
3. En **Authentication > Providers > Email**, desactiva **Allow new users to sign up**.
   Es obligatorio: el registro público debe quedar cerrado y solo los dueños
   existentes deben poder iniciar sesión.
4. En **Authentication > Users**, crea cada dueño con su email y contraseña.
5. Registra el mismo email en la tabla `owners`:

```sql
insert into owners (name, email)
values ('Nombre del dueño', 'email@dominio.com');
```

> La contraseña la gestiona Supabase Auth; la tabla `owners` no guarda contraseñas.
> La app relaciona al usuario autenticado con su registro de `owners` por email
> (sin distinguir mayúsculas), por lo que `owners.id` no necesita coincidir con
> el id de `auth.users`.

#### Opción B: Base de datos ya existente

Si ya tienes las tablas creadas con el esquema anterior, ejecuta una sola vez
`sql/migrations/001_endurecimiento.sql`. La migración es idempotente: habilita RLS
deny-all, elimina las políticas antiguas, revoca permisos de `anon` y `authenticated`,
elimina los objetos obsoletos de la autenticación anterior y crea el índice único de
email sin distinguir mayúsculas.

Después ejecuta `sql/migrations/002_normalizar_telefonos.sql` para convertir los
teléfonos existentes a la forma canónica de 10 dígitos (`^3[0-9]{9}$`). Es idempotente,
corre en una sola transacción y no borra ni fusiona clientes: si la normalización
generaría teléfonos duplicados, aborta y muestra una consulta para resolverlos a mano.
Las filas con teléfonos que no cumplen el patrón se dejan intactas y se reportan por
consola (`RAISE NOTICE`).

Luego ejecuta `sql/migrations/003_asistencia_unica_por_dia.sql`, que crea un índice
único de una asistencia por cliente y día de Bogotá y valida que no existan
duplicados antes de aplicarlo.

---

## 📋 Reglas de membresía

- **Vigencia:** cada mensualidad cubre 30 días a partir del pago (`period_start` → `period_end`).
- **Renovación anticipada:** si el cliente aún tiene vigencia, el nuevo periodo empieza cuando termina el actual (no se pierden días restantes). Si está vencido o sin pagos, cuenta desde hoy.
- **Zona horaria:** todos los vencimientos, asistencias y agrupaciones por mes usan `America/Bogota` (UTC-5 fijo, Colombia no tiene horario de verano).
- **Estados de membresía:**
  - `ACTIVO`: tiene vigencia futura (más de 5 días).
  - `POR_VENCER`: quedan 5 días o menos (incluido hoy, 0 días).
  - `VENCIDO`: la vigencia ya expiró (días negativos).
  - `SIN_PAGO`: el cliente no tiene ningún pago registrado.
- **Migraciones de datos:**
  - `sql/migrations/002_normalizar_telefonos.sql`: normaliza teléfonos a 10 dígitos colombianos.
  - `sql/migrations/003_asistencia_unica_por_dia.sql`: evita asistencias duplicadas por cliente y día de Bogotá.
  - `sql/migrations/004_anulaciones_y_auditoria.sql`: agrega soporte para anular pagos y auditoría de acciones críticas.
  - `sql/migrations/005_vista_resumen_clientes.sql`: crea la vista `public.client_overview` para la consulta optimizada de vencimientos y asistencias sin descargar todo el historial.
  - `sql/migrations/006_metodo_pago_y_cierres.sql`: añade método de pago a cada pago, tabla `cash_closings` para cierres de caja diarios y acción `CASH_CLOSED` en auditoría.
- `sql/migrations/007_auditoria_exportaciones.sql`: añade acción `DATA_EXPORTED` a la constraint de `audit_log.action` para registrar exportaciones de datos.

---

## Búsqueda y Paginación

La búsqueda y paginación de clientes se realiza en el servidor mediante parámetros de URL (`q`, `status`, `page`):

- **Parámetros de URL:**
  - `q`: Término de búsqueda por nombre (insensible a tildes y mayúsculas) o por teléfono (comparación por dígitos parciales con mínimo 3 dígitos).
  - `status`: Filtro por estado (`TODOS`, `ACTIVO`, `POR_VENCER`, `VENCIDO`, `SIN_PAGO`).
  - `page`: Número de página actual (entero `>= 1`).
- **Tamaño de página:** Definido por la constante exportada `CLIENTS_PAGE_SIZE = 20`.
- **Vista SQL `client_overview`:** Optimiza las consultas agregando `expiration`, `last_payment_at`, `last_attendance` y `attendance_this_month` por cliente en la base de datos, evitando la descarga completa de historiales de pagos y asistencias en la aplicación.

---

## Anulaciones y Auditoría

### Qué se puede anular / eliminar

- **Pagos**: se puede anular un pago individual marcándolo como "anulado". Al anular:
  - El pago queda registrado con el estado `voided_at`, `voided_by` y `void_reason`.
  - El importe del pago se excluye de los cálculos de ingresos del mes actual y anterior.
  - El vencimiento del cliente se recalcula usando solo los pagos no anulados (el pago anterior pasa a ser el último).

- **Asistencias**: se puede eliminar una asistencia registrada por error. Al eliminar:
  - La fila se borra completamente de la tabla.
  - Se registra en `audit_log` con el motivo y la hora.

- **Clientes**: al eliminar un cliente (soft delete):
  - El cliente queda con `active = false`.
  - Se registra en `audit_log` con el nombre del cliente.

### Tabla de auditoría (`audit_log`)

| Campo | Descripción |
|-------|-------------|
| `id` | UUID único |
| `created_at` | Hora de la acción |
| `owner_id` | UUID del dueño que realizó la acción |
| `owner_name` | Nombre del dueño |
| `action` | Tipo de acción (`PAYMENT_VOIDED`, `ATTENDANCE_DELETED`, `CLIENT_DELETED`) |
| `entity` | Tabla afectada (`membership_payments`, `attendance`, `clients`) |
| `entity_id` | UUID del registro afectado |
| `details` | JSONB con información adicional (monto, motivo, nombre cliente, etc.) |

### Consideraciones al anular pagos

- **No recalcula períodos posteriores**: al anular un pago del pasado, los períodos futuros ya pagados NO se reajustan. Solo el cliente queda con el vencimiento recalculado al pago anterior.
- **Ingresos históricos**: el importe anulado se mantiene en la tabla pero se excluye de los totales de ingresos.
- **Historial visible**: en el detalle del cliente, TODOS los pagos aparecen (incluidos los anulados) con el estado visual de "Anulado" y el motivo.

### Instalación

Para instalar las columnas y tabla de auditoría, ejecuta la migración:

```bash
# En el SQL Editor de Supabase:
\i sql/migrations/004_anulaciones_y_auditoria.sql
```

O, para instalaciones nuevas, el `sql/schema.sql` ya incluye todas las estructuras necesarias.

---

## 💰 Caja y Cierres

La página **Caja** (`/caja`) permite ver el resumen diario de pagos agrupados por método y registrar cierres de efectivo.

### Método de pago por pago
- Cada renovación y pago inicial guarda el `payment_method` seleccionado (`EFECTIVO`, `NEQUI`, `DAVPLATA`, `PSE`, `OTRO`).
- Los pagos históricos (anteriores a la migración 006) quedan con `payment_method = NULL` y se muestran como "Sin método".
- En la lista de clientes y en el detalle, al renovar se muestra un selector inline con el método habitual del cliente preseleccionado.

### Resumen diario (`/caja`)
- Seleccionando una fecha (por defecto hoy en Bogotá), se muestran:
  - Total del día y cantidad de pagos.
  - **Efectivo esperado**: calculado **en el servidor** sumando `amount_cop` de pagos no anulados con `payment_method = 'EFECTIVO'` y `paid_at` en el día de Bogotá. **Nunca se confía en un valor enviado por el navegador.**
  - Desglose por método (incluye "Sin método" para pagos con `payment_method = NULL`).
  - Lista de pagos con hora, cliente, método y quién lo registró.

### Cierre de efectivo
- Formulario con:
  - **Efectivo esperado** (solo lectura, calculado en servidor).
  - **Efectivo contado** (input numérico, acepta `150000`, `150.000`, `150,000`).
  - Nota opcional (máx 200 caracteres).
- Al guardar, se inserta en `cash_closings` con `difference_cop = counted - expected`.
- Se registra auditoría `CASH_CLOSED` con todos los detalles.
- Se muestra la diferencia con código de color: verde (0), ámbar (sobrante), rojo (faltante).

### Historial de cierres
- Muestra los últimos 10 cierres del día seleccionado (o los 10 más recientes globales).
- Marca el **vigente** (el último por `created_at`).
- Si el cierre vigente tiene `expected_cash_cop` distinto del esperado actual (por una anulación posterior), muestra un aviso: **"El esperado cambió desde el cierre"**.

### Migración 006
Ejecuta `sql/migrations/006_metodo_pago_y_cierres.sql` para:
1. Añadir `payment_method` a `membership_payments` (nullable, sin backfill).
2. Crear tabla `cash_closings` (repetible por `business_date`, sin unique).
3. Añadir `CASH_CLOSED` a la constraint de `audit_log.action`.

---

## 📊 Reporte Excel

La aplicación genera un único reporte Excel (`.xlsx`) con formato y estadísticas:

### Endpoint
- `GET /api/export/report?from=YYYY-MM-DD&to=YYYY-MM-DD`

### Hojas del libro

**1. Resumen** (pestaña activa, cuadrícula oculta)
- Título, periodo (`dd/mm/yyyy a dd/mm/yyyy`) y línea de generación con fecha/hora de Bogotá y el nombre del dueño.
- **Ingresos del periodo:** total, número de pagos, ticket promedio y pagos anulados (cantidad y monto).
- **Ingresos por método:** tabla `Método | Pagos | Total | %` con barras de datos y fila de total.
- **Asistencia del periodo:** total, clientes distintos, promedio por día y día con más asistencia; tabla `Fecha | Asistentes` con todos los días del rango (incluidos los de 0) y barras de datos.
- **Situación actual de clientes** (aclara que es *a la fecha de descarga*, no del periodo): total, activos, por vencer, vencidos, sin pago, tasa de asistencia del mes e ingresos del mes actual y anterior.
- **Ingresos de los últimos 6 meses:** tabla `Mes | Pagos | Ingresos` con barras de datos.

**2. Pagos** (tabla `TablaPagos`, con filtros y encabezado fijo)
- Columnas: Fecha, Hora, Cliente, Monto, Método, Registrado por, Inicio periodo, Fin periodo, Estado, Anulado por, Motivo de anulación.
- Fechas reales (`dd/mm/yyyy`), horas (`hh:mm`) y montos numéricos (`$ #,##0`).
- Las filas **ANULADAS** se muestran con fuente roja y tachado.
- Fila de totales con `SUMIFS` que suma **solo los pagos VIGENTES**.

**3. Asistencias** (tabla `TablaAsistencias`, con filtros y encabezado fijo)
- Columnas: Fecha, Hora, Cliente, Registrado por.

### Fechas y horas
Todas las fechas/horas del reporte son la **hora de pared de Bogotá** (UTC-5). Excel no maneja zonas horarias: cada celda se construye con `Date.UTC(año, mes, día, hora, minuto)` a partir de los componentes en Bogotá, de modo que lo que se ve en el archivo es la hora local del gimnasio sin importar el TZ del servidor.

### Límites
- **Rango máximo:** 366 días (validado con `exportRangeSchema`).
- **Filas máximas:** 50.000 entre pagos y asistencias. Si se supera, responde `413` pidiendo acortar el rango. **Nunca trunca en silencio.**
- **Paginación interna:** lectura por lotes de 1.000 filas con `.range()` y orden estable (`paid_at asc, id asc` / `check_in asc, id asc`).
- Los pagos **anulados se incluyen** en la hoja Pagos (tachados) pero se excluyen de los ingresos del Resumen.

### Seguridad
- ExcelJS solo se importa desde código de servidor (route handler); nunca desde Client Components.
- Los textos libres (nombres, motivos, quién registró) se escriben como valores de texto, no como fórmulas, para evitar inyección de fórmulas.

### Auditoría
Cada descarga exitosa registra en `audit_log` la acción `DATA_EXPORTED` con details:
```json
{
  "type": "report_xlsx",
  "from": "YYYY-MM-DD",
  "to": "YYYY-MM-DD",
  "payments_rows": 123,
  "attendance_rows": 456
}
```
Si el registro de auditoría falla, **no se rompe la descarga**.

### UI
- En **Reportes** (`/reports`): tarjeta "Exportar reporte" con formulario `method="get"` a `/api/export/report`, dos `input type="date"` (desde/hasta, por defecto el mes actual de Bogotá, max = hoy) y el botón "Descargar reporte (Excel)".
- En **Caja** (`/caja`): enlace "Descargar reporte del día (Excel)" que apunta a `/api/export/report?from=<fecha>&to=<fecha>`.

### Autenticación
El endpoint usa `getCurrentOwner()` (no `requireOwner`). Sin sesión válida responde `401` con JSON `{ error: "No autenticado" }`.

### Migración 007
Ejecuta `sql/migrations/007_auditoria_exportaciones.sql` para añadir `DATA_EXPORTED` a la constraint de `audit_log.action`.

---

### 5. Iniciar el Servidor de Desarrollo

```bash
npm run dev
```

Abre tu navegador en [http://localhost:3000](http://localhost:3000) e ingresa con el correo y contraseña configurados.

---

## 🛠️ Scripts Disponibles

- `npm run dev`: Ejecuta el entorno de desarrollo.
- `npm run build`: Compila el proyecto para producción.
- `npm run start`: Inicia el servidor de producción previamente compilado.
- `npm run lint`: Ejecuta ESLint (flat config).
- `npm test`: Ejecuta las pruebas unitarias con Vitest.

---

## 🔄 Integración Continua (CI)

El workflow `.github/workflows/ci.yml` se ejecuta en cada push a `master` y en cada
pull request. Con Node.js 22 instala dependencias con `npm ci` (caché de npm
habilitada) y ejecuta, en orden: `npx tsc --noEmit`, `npm run lint`, `npm test` y `npm run build`.
El build usa variables de entorno falsas solo para compilar; no se guardan secretos
reales en el repositorio.

---

## 🤝 Convenciones de Commits

En este repositorio seguimos las convenciones de **Conventional Commits**:
- `feat:` Nuevas funcionalidades.
- `fix:` Corrección de errores.
- `docs:` Cambios en documentación (`README.md`).
- `style:` Formato o estilos sin cambio de lógica.
- `refactor:` Refactorización de código.

---

## 📄 Licencia

Este proyecto es privado y de propiedad exclusiva de los administradores del gimnasio.
