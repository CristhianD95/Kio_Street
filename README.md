# Mi KioStreet - Plataforma de Formalización de Ventas Informales

## 🏗️ Descripción del Proyecto

**Mi KioStreet** es una plataforma digital innovadora tipo marketplace (modelo Airbnb) que conecta vendedores informales con espacios públicos de alta calidad (quioscos) administrados por entidades distritales en Bogotá, Colombia.

### Alianza Público-Privada
- **Anfitriones**: Alcaldías, IPES, DADEP (administran el espacio público)
- **Huéspedes**: Vendedores informales (alquilan quioscos para formalizar sus ventas)
- **Aliados Fintech**: Generan historial crediticio y acceso a microcréditos

---

## 🎯 Características Principales

### ✅ Sistema de Autenticación Multi-Rol
- Login/Registro con selección de perfil (Vendedor/Arrendador)
- Persistencia de sesión con localStorage
- Rutas protegidas según rol

### ✅ Catálogo de Quioscos
**4 Tamaños Disponibles:**
- **Small** (2m x 2m): $450,000/mes - Ventas rápidas y bajo volumen
- **Medium** (3m x 2.5m): $750,000/mes - Alimentos y bebidas
- **Large** (4m x 3m): $1,200,000/mes - Múltiples productos
- **X-Large** (5m x 4m): $1,800,000/mes - Negocios establecidos

**9 Zonas Estratégicas en Bogotá:**
- La Candelaria (Centro Histórico)
- Zona T (Comercial Premium)
- Usaquén (Mercado de Pulgas)
- San Victorino (Alto Tráfico)
- Carrera 7 (Eje Vial Principal)
- Chapinero (Universitaria)
- Restrepo (Plaza de Mercado)
- 20 de Julio (Residencial)
- Venecia (En Crecimiento)

### ✅ Ecosistema Fintech (Descuentos hasta 25%)
**Aliados Financieros:**
- Bancolombia (25%)
- Daviplata (20%)
- Nequi (20%)
- Solventa (20%)
- Clicash (18%)
- Nubank (15%)
- Addi (15%)
- Bold (15%)
- Finaktiva (12%)
- CCB (10%)

### ✅ Dashboards Diferenciados

**Dashboard Vendedor:**
- Visualización de reservas activas
- Historial crediticio y score (0-100)
- Total invertido y pagos
- Acceso a microcréditos basado en score
- Gestión de métodos de pago

**Dashboard Arrendador/Distrito:**
- Monitoreo en tiempo real de ocupación
- Gráficos de distribución por zona y tamaño
- Tendencia de ingresos mensuales
- Métricas de impacto social
- Gestión de espacios públicos

### ✅ Sistema de Reservas
- Selección de método de pago con descuentos
- Cálculo automático de precio final
- Gestión de reservas activas e historial
- Cancelación de reservas

### ✅ Filtros Avanzados
- Búsqueda por texto (nombre, zona, dirección)
- Filtro por zona geográfica
- Filtro por tamaño de kiosco
- Solo disponibles
- Ordenamiento por precio y descuento

---

## 🏛️ Arquitectura de Información

### Estructura de Rutas

```
/ - Landing Page (Hero, Features, Aliados, CTA)
/login - Autenticación de usuarios
/register - Registro con selección de rol
/catalog - Catálogo completo con filtros
/kiosk/:id - Detalles del kiosco + Sistema de reservas
/reservations - Gestión de reservas (protegida)
/profile - Perfil de usuario (protegida)
/dashboard/vendor - Dashboard vendedor (protegida)
/dashboard/landlord - Dashboard arrendador (protegida)
```

### Modelo de Datos

**User:**
```typescript
{
  id: string;
  email: string;
  role: 'vendor' | 'landlord';
  name: string;
  phone?: string;
  businessType?: string;
}
```

**Kiosk:**
```typescript
{
  id: string;
  name: string;
  size: 'small' | 'medium' | 'large' | 'xlarge';
  location: string;
  zone: string;
  address: string;
  coordinates: { lat: number; lng: number };
  price: number;
  originalPrice: number;
  discount?: number;
  images: string[];
  amenities: string[];
  available: boolean;
  description: string;
  dimensions: string;
  featured?: boolean;
}
```

**Reservation:**
```typescript
{
  id: string;
  kioskId: string;
  userId: string;
  kioskName: string;
  zone: string;
  price: number;
  paymentMethod: string;
  discount: number;
  startDate: string;
  status: 'active' | 'cancelled' | 'completed';
}
```

---

## 🔧 Stack Tecnológico

- **Framework**: React 18.3.1 + TypeScript
- **Routing**: React Router 7.13.0
- **Styling**: Tailwind CSS v4.1.12
- **UI Components**: shadcn/ui (Radix UI)
- **Icons**: Lucide React
- **Charts**: Recharts
- **Forms**: React Hook Form 7.55.0
- **Notifications**: Sonner
- **Build**: Vite 6.3.5

---

## 📊 Flujos de Usuario

### Flujo de Vendedor (Vendor)

1. **Registro/Login** → Seleccionar rol "Vendedor"
2. **Explorar Catálogo** → Filtrar por zona/tamaño/precio
3. **Seleccionar Kiosco** → Ver detalles completos
4. **Elegir Método de Pago** → Aplicar descuento Fintech
5. **Confirmar Reserva** → Sistema crea reserva activa
6. **Dashboard** → Monitorear score crediticio y pagos
7. **Acceso a Microcréditos** → Basado en historial

### Flujo de Arrendador (Landlord)

1. **Registro/Login** → Seleccionar rol "Arrendador"
2. **Dashboard Administrativo** → Ver métricas de ocupación
3. **Análisis de Zonas** → Gráficos de distribución
4. **Monitoreo de Ingresos** → Tendencias mensuales
5. **Gestión de Kioscos** → Disponibilidad y asignación
6. **Métricas de Impacto Social** → Vendedores formalizados

---

## 🎨 Diseño UX/UI

### Principios de Diseño
- **Accesibilidad**: Intuitivo para usuarios con diversos niveles de competencia digital
- **Inclusión**: Lenguaje claro y procesos simplificados
- **Confianza**: Diseño profesional con sellos institucionales
- **Transparencia**: Precios claros y descuentos visibles

### Paleta de Colores Institucionales de Bogotá
- **Rojo Bogotá** (#A6192E) - Color principal institucional del Distrito
- **Amarillo Dorado** (#FDB813) - Color secundario, complementa la identidad de Bogotá
- **Rojo Oscuro** (#7A1423) - Para gradientes y elementos de profundidad
- **Verde Éxito** (#10b981) - Descuentos, confirmaciones y beneficios
- **Neutros**: Grises para contenido y textos

Los colores representan la identidad visual oficial del Distrito Capital de Bogotá, reflejando el compromiso institucional con la ciudad y sus vendedores informales.

### Tipografía
- Sistema de fuentes nativo para accesibilidad
- Jerarquía clara (H1-H6)
- Textos descriptivos para vendedores con bajo nivel educativo

---

## 💡 Modelo de Monetización

### Fuentes de Ingresos

1. **Alquileres Base** (Principal)
   - Precios accesibles según tamaño
   - Pagos mensuales anticipados

2. **Publicidad en Quioscos Físicos**
   - Espacios publicitarios en exteriores
   - Alianzas con marcas locales

3. **Servicios Digitales Premium**
   - Promoción destacada en catálogo
   - Análisis de ventas y ubicación
   - Soporte prioritario

4. **Comisiones Fintech** (Futuro)
   - Porcentaje por microcréditos originados
   - Comisiones por pagos digitales

---

## 🔒 Seguridad y Privacidad

- **Protección de Datos**: Almacenamiento local (localStorage) - producción requiere backend seguro
- **Validación de Perfiles**: KYC para vendedores y entidades
- **Transparencia Algorítmica**: Asignación de espacios basada en criterios públicos
- **GDPR/Habeas Data**: Cumplimiento normativo colombiano

---

## 🚀 Algoritmo de Asignación Inteligente

### Criterios de Asignación (Propuesta)

1. **Score Crediticio** (40%)
   - Historial de pagos
   - Antigüedad en la plataforma

2. **Tipo de Venta vs Demanda de Zona** (30%)
   - Match entre producto y perfil de zona
   - Análisis de tráfico peatonal

3. **Capacidad Económica** (20%)
   - Historial de ventas
   - Acceso a financiamiento

4. **Impacto Social** (10%)
   - Prioridad a población vulnerable
   - Mujeres cabeza de familia

---

## 📈 Roadmap de Desarrollo

### Fase 1: MVP Actual ✅
- [x] Sistema de autenticación
- [x] Catálogo con filtros
- [x] Sistema de reservas
- [x] Dashboards básicos
- [x] Integración Fintech (Mock)

### Fase 2: Backend y Pagos
- [ ] API REST con Node.js/Django
- [ ] Base de datos PostgreSQL
- [ ] Integración real con Bancolombia, Nequi, etc.
- [ ] Pasarela de pagos PSE/Tarjetas

### Fase 3: Inteligencia y Escalabilidad
- [ ] Algoritmo de asignación con ML
- [ ] Sistema de scoring crediticio real
- [ ] Integración con bureaus de crédito
- [ ] API pública para aliados

### Fase 4: Expansión
- [ ] App móvil iOS/Android
- [ ] Expansión a otras ciudades
- [ ] Marketplace de productos
- [ ] Sistema de reviews y ratings

---

## 🤝 Impacto Social

### Objetivos de Desarrollo Sostenible (ODS)

- **ODS 1**: Fin de la pobreza - Formalización de ingresos
- **ODS 8**: Trabajo decente - Dignificación del comercio informal
- **ODS 10**: Reducción de desigualdades - Inclusión financiera
- **ODS 11**: Ciudades sostenibles - Ordenamiento del espacio público

### Métricas de Impacto

- Vendedores formalizados: **500+**
- Empleos generados: **1,000+** (directo e indirecto)
- Espacio público recuperado: **1,440 m²**
- Acceso a microcréditos: **75%** de vendedores activos

---

## 📞 Contacto

**Plataforma**: MiKioStreet.com  
**Email**: contacto@mikiostreet.com  
**Teléfono**: +57 1 234 5678  
**Ubicación**: Bogotá, Colombia

**Alianza Público-Privada:**
- Alcaldía de Bogotá
- IPES (Instituto para la Economía Social)
- DADEP (Defensoría del Espacio Público)
- Cámara de Comercio de Bogotá
- FENALCO

---

## 🎓 Uso de la Plataforma

### Inicio Rápido

1. Abre la aplicación en tu navegador
2. Haz clic en "Registrarse"
3. Selecciona tu rol (Vendedor o Arrendador)
4. Completa tu perfil
5. Explora el catálogo o accede a tu dashboard

**Nota**: Los datos se almacenan localmente. Cualquier email y contraseña son válidos para demostración.

---

## 📄 Licencia

Proyecto de innovación social - Alianza Público-Privada  
© 2026 Mi KioStreet. Todos los derechos reservados.
