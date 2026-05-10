# Arquitectura Técnica - Mi KioStreet

## 📐 Diseño de Sistema

### Arquitectura Frontend (Actual)

```
┌─────────────────────────────────────────────────────┐
│                   React Application                  │
│                  (TypeScript + Vite)                 │
├─────────────────────────────────────────────────────┤
│                                                      │
│  ┌──────────────┐  ┌──────────────┐  ┌──────────┐  │
│  │   Landing    │  │   Catalog    │  │  Auth    │  │
│  │   (Public)   │  │   (Public)   │  │  Pages   │  │
│  └──────────────┘  └──────────────┘  └──────────┘  │
│                                                      │
│  ┌──────────────┐  ┌──────────────┐                │
│  │   Vendor     │  │  Landlord    │                │
│  │  Dashboard   │  │  Dashboard   │                │
│  │  (Protected) │  │  (Protected) │                │
│  └──────────────┘  └──────────────┘                │
│                                                      │
├─────────────────────────────────────────────────────┤
│              State Management (React)                │
│  - User Context (useState + localStorage)            │
│  - Reservation Management (localStorage)             │
│  - Navigation (React Router v7)                      │
├─────────────────────────────────────────────────────┤
│                UI Component Library                  │
│  - shadcn/ui (Radix UI + Tailwind CSS)              │
│  - Lucide Icons                                      │
│  - Recharts (Data Visualization)                    │
└─────────────────────────────────────────────────────┘
```

### Arquitectura Futura (Backend)

```
┌─────────────────────────────────────────────────────┐
│                  Frontend (React)                    │
└─────────────────┬───────────────────────────────────┘
                  │ REST API / GraphQL
┌─────────────────▼───────────────────────────────────┐
│               API Gateway (Node.js)                  │
│              Express / Fastify / NestJS              │
├─────────────────────────────────────────────────────┤
│                                                      │
│  ┌──────────────┐  ┌──────────────┐  ┌──────────┐  │
│  │   Auth       │  │   Kiosks     │  │  Users   │  │
│  │   Service    │  │   Service    │  │  Service │  │
│  └──────────────┘  └──────────────┘  └──────────┘  │
│                                                      │
│  ┌──────────────┐  ┌──────────────┐  ┌──────────┐  │
│  │  Payments    │  │  Credit      │  │  Analytics│ │
│  │  Service     │  │  Scoring     │  │  Service  │ │
│  └──────────────┘  └──────────────┘  └──────────┘  │
│                                                      │
├─────────────────────────────────────────────────────┤
│                  Database Layer                      │
│                                                      │
│  ┌──────────────┐  ┌──────────────┐  ┌──────────┐  │
│  │  PostgreSQL  │  │    Redis     │  │  MongoDB │  │
│  │ (Relational) │  │   (Cache)    │  │  (Logs)  │  │
│  └──────────────┘  └──────────────┘  └──────────┘  │
│                                                      │
├─────────────────────────────────────────────────────┤
│              External Integrations                   │
│                                                      │
│  ┌──────────────┐  ┌──────────────┐  ┌──────────┐  │
│  │ Bancolombia  │  │    Nequi     │  │Daviplata │  │
│  │     API      │  │     API      │  │   API    │  │
│  └──────────────┘  └──────────────┘  └──────────┘  │
│                                                      │
│  ┌──────────────┐  ┌──────────────┐                │
│  │  DataCrédito │  │  Google Maps │                │
│  │     API      │  │     API      │                │
│  └──────────────┘  └──────────────┘                │
└─────────────────────────────────────────────────────┘
```

---

## 🧠 Algoritmo de Asignación Inteligente

### Versión 1.0: Sistema de Puntuación (Scoring)

#### Criterios de Evaluación

```typescript
interface AssignmentCriteria {
  creditScore: number;        // 0-100 (40% peso)
  businessMatch: number;       // 0-100 (30% peso)
  economicCapacity: number;    // 0-100 (20% peso)
  socialImpact: number;        // 0-100 (10% peso)
}

function calculateAssignmentScore(
  vendor: Vendor,
  kiosk: Kiosk
): number {
  // 1. Credit Score (40%)
  const creditScore = calculateCreditScore(vendor);
  
  // 2. Business Match (30%)
  const businessMatch = calculateBusinessMatch(
    vendor.businessType,
    kiosk.zone,
    kiosk.size
  );
  
  // 3. Economic Capacity (20%)
  const economicCapacity = calculateEconomicCapacity(
    vendor.income,
    vendor.salesHistory,
    kiosk.price
  );
  
  // 4. Social Impact (10%)
  const socialImpact = calculateSocialImpact(
    vendor.vulnerabilityIndex,
    vendor.familyDependents
  );
  
  const finalScore = 
    (creditScore * 0.4) +
    (businessMatch * 0.3) +
    (economicCapacity * 0.2) +
    (socialImpact * 0.1);
  
  return finalScore;
}
```

#### Cálculo de Credit Score

```typescript
function calculateCreditScore(vendor: Vendor): number {
  let score = 50; // Base score
  
  // Historial de pagos (0-30 puntos)
  const paymentHistory = vendor.payments.filter(p => p.status === 'paid');
  const onTimePayments = paymentHistory.filter(p => p.onTime).length;
  const paymentRate = onTimePayments / paymentHistory.length;
  score += paymentRate * 30;
  
  // Antigüedad en plataforma (0-20 puntos)
  const monthsActive = calculateMonthsSince(vendor.createdAt);
  score += Math.min(monthsActive * 2, 20);
  
  // No se incluyen deudas externas (-30 a 0 puntos)
  const externalDebt = vendor.externalDebt || 0;
  if (externalDebt > 0) {
    score -= Math.min(externalDebt / 100000, 30);
  }
  
  return Math.max(0, Math.min(100, score));
}
```

#### Cálculo de Business Match

```typescript
interface ZoneProfile {
  zone: string;
  demographics: string[];
  peakHours: string[];
  averageIncome: number;
  footTraffic: number;
}

const ZONE_PROFILES: Record<string, ZoneProfile> = {
  'Zona T': {
    zone: 'Zona T',
    demographics: ['young-professionals', 'tourists'],
    peakHours: ['lunch', 'dinner', 'nightlife'],
    averageIncome: 3000000,
    footTraffic: 9500
  },
  'La Candelaria': {
    zone: 'La Candelaria',
    demographics: ['tourists', 'students', 'locals'],
    peakHours: ['morning', 'afternoon'],
    averageIncome: 1500000,
    footTraffic: 8000
  },
  // ... más zonas
};

function calculateBusinessMatch(
  businessType: string,
  zone: string,
  kioskSize: KioskSize
): number {
  const zoneProfile = ZONE_PROFILES[zone];
  let matchScore = 50;
  
  // Match tipo de negocio vs perfil demográfico
  const businessZoneMatrix = {
    'Alimentos Premium': ['Zona T', 'Usaquén'],
    'Comida Rápida': ['La Candelaria', 'San Victorino'],
    'Artesanías': ['La Candelaria', 'Usaquén'],
    'Bebidas': ['Zona T', 'Chapinero'],
    'Ropa': ['San Victorino', 'Restrepo']
  };
  
  if (businessZoneMatrix[businessType]?.includes(zone)) {
    matchScore += 30;
  }
  
  // Match tamaño vs tipo de negocio
  const sizeBusinessMatrix = {
    'small': ['Bebidas', 'Dulces', 'Cigarrillos'],
    'medium': ['Alimentos', 'Jugos', 'Comida Rápida'],
    'large': ['Restaurante', 'Ropa', 'Varios'],
    'xlarge': ['Restaurante Premium', 'Múltiples Productos']
  };
  
  if (sizeBusinessMatrix[kioskSize]?.includes(businessType)) {
    matchScore += 20;
  }
  
  return Math.min(100, matchScore);
}
```

#### Cálculo de Capacidad Económica

```typescript
function calculateEconomicCapacity(
  income: number,
  salesHistory: Sale[],
  kioskPrice: number
): number {
  let score = 0;
  
  // Ratio ingreso vs precio del kiosco
  const affordabilityRatio = kioskPrice / income;
  
  if (affordabilityRatio < 0.3) {
    score = 100; // Muy asequible
  } else if (affordabilityRatio < 0.5) {
    score = 75;  // Asequible
  } else if (affordabilityRatio < 0.7) {
    score = 50;  // Moderado
  } else {
    score = 25;  // Desafiante
  }
  
  // Historial de ventas (tendencia)
  if (salesHistory.length >= 3) {
    const recentSales = salesHistory.slice(-3);
    const salesTrend = calculateTrend(recentSales.map(s => s.amount));
    
    if (salesTrend > 0) score += 20; // Crecimiento
    else if (salesTrend === 0) score += 10; // Estable
  }
  
  return Math.min(100, score);
}
```

#### Cálculo de Impacto Social

```typescript
interface SocialProfile {
  isWomanHeadOfHousehold: boolean;
  hasDisability: boolean;
  isDISPLACED: boolean;
  familyDependents: number;
  vulnerabilityIndex: number; // 0-100 (SISBEN)
}

function calculateSocialImpact(
  vulnerabilityIndex: number,
  familyDependents: number
): number {
  let score = 0;
  
  // Índice de vulnerabilidad (0-50 puntos)
  score += (vulnerabilityIndex / 100) * 50;
  
  // Dependientes económicos (0-30 puntos)
  score += Math.min(familyDependents * 6, 30);
  
  // Priorización de grupos vulnerables (0-20 puntos)
  const vendor = getCurrentVendor();
  if (vendor.isWomanHeadOfHousehold) score += 10;
  if (vendor.hasDisability) score += 10;
  if (vendor.isDisplaced) score += 10;
  
  return Math.min(100, score);
}
```

### Versión 2.0: Machine Learning (Futuro)

#### Modelo de Recomendación

```python
import numpy as np
from sklearn.ensemble import RandomForestClassifier
from sklearn.preprocessing import StandardScaler

class KioskAssignmentML:
    def __init__(self):
        self.model = RandomForestClassifier(
            n_estimators=100,
            max_depth=10,
            random_state=42
        )
        self.scaler = StandardScaler()
    
    def prepare_features(self, vendor, kiosk):
        """
        Extrae características para el modelo ML
        """
        features = [
            vendor.credit_score,
            vendor.months_active,
            vendor.payment_rate,
            vendor.average_sales,
            kiosk.price,
            kiosk.foot_traffic,
            kiosk.zone_index,
            self.business_similarity(vendor.business_type, kiosk.zone),
            vendor.vulnerability_index,
            vendor.family_dependents
        ]
        return np.array(features).reshape(1, -1)
    
    def predict_success_probability(self, vendor, kiosk):
        """
        Predice probabilidad de éxito del vendor en el kiosk
        """
        features = self.prepare_features(vendor, kiosk)
        features_scaled = self.scaler.transform(features)
        probability = self.model.predict_proba(features_scaled)[0][1]
        return probability
    
    def recommend_kiosks(self, vendor, available_kiosks, top_n=5):
        """
        Recomienda los mejores kiosks para un vendedor
        """
        predictions = []
        for kiosk in available_kiosks:
            prob = self.predict_success_probability(vendor, kiosk)
            predictions.append((kiosk, prob))
        
        # Ordenar por probabilidad de éxito
        predictions.sort(key=lambda x: x[1], reverse=True)
        return predictions[:top_n]
```

---

## 🔐 Seguridad y Cumplimiento

### Protección de Datos Personales (Habeas Data)

```typescript
interface DataProtection {
  encryption: 'AES-256';
  storage: 'encrypted-at-rest';
  transmission: 'TLS-1.3';
  retention: '5-years';
  deletion: 'right-to-be-forgotten';
}

// Consentimiento informado
interface Consent {
  userId: string;
  consentType: 'data-processing' | 'credit-check' | 'marketing';
  granted: boolean;
  timestamp: Date;
  ipAddress: string;
}
```

### KYC (Know Your Customer)

```typescript
interface VendorKYC {
  // Documentos requeridos
  identityDocument: {
    type: 'CC' | 'CE' | 'TI';
    number: string;
    issueDate: Date;
    verified: boolean;
  };
  
  // Verificación biométrica (Fase 2)
  biometrics?: {
    faceRecognition: boolean;
    fingerprint: boolean;
  };
  
  // Verificación de domicilio
  addressProof: {
    type: 'utility-bill' | 'lease-agreement';
    verified: boolean;
  };
  
  // Antecedentes
  backgroundCheck: {
    criminalRecord: boolean;
    creditBureau: boolean;
    status: 'approved' | 'rejected' | 'pending';
  };
}
```

### Anti-Money Laundering (AML)

```typescript
interface AMLMonitoring {
  transactionLimit: number;
  dailyLimit: number;
  monthlyLimit: number;
  suspiciousActivityThreshold: number;
  
  checkTransaction(amount: number, userId: string): {
    approved: boolean;
    requiresReview: boolean;
    reason?: string;
  };
}
```

---

## 📊 Base de Datos (Propuesta)

### Esquema PostgreSQL

```sql
-- Usuarios
CREATE TABLE users (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  email VARCHAR(255) UNIQUE NOT NULL,
  password_hash VARCHAR(255) NOT NULL,
  role VARCHAR(20) CHECK (role IN ('vendor', 'landlord', 'admin')),
  name VARCHAR(255) NOT NULL,
  phone VARCHAR(20),
  business_type VARCHAR(100),
  created_at TIMESTAMP DEFAULT NOW(),
  updated_at TIMESTAMP DEFAULT NOW(),
  is_active BOOLEAN DEFAULT true
);

-- Kioscos
CREATE TABLE kiosks (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  name VARCHAR(255) NOT NULL,
  size VARCHAR(20) CHECK (size IN ('small', 'medium', 'large', 'xlarge')),
  zone VARCHAR(100) NOT NULL,
  address TEXT NOT NULL,
  latitude DECIMAL(10, 8) NOT NULL,
  longitude DECIMAL(11, 8) NOT NULL,
  price DECIMAL(10, 2) NOT NULL,
  original_price DECIMAL(10, 2) NOT NULL,
  discount INTEGER DEFAULT 0,
  dimensions VARCHAR(50),
  description TEXT,
  amenities JSONB,
  images JSONB,
  available BOOLEAN DEFAULT true,
  featured BOOLEAN DEFAULT false,
  landlord_id UUID REFERENCES users(id),
  created_at TIMESTAMP DEFAULT NOW(),
  updated_at TIMESTAMP DEFAULT NOW()
);

-- Reservas
CREATE TABLE reservations (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  kiosk_id UUID REFERENCES kiosks(id) ON DELETE CASCADE,
  vendor_id UUID REFERENCES users(id) ON DELETE CASCADE,
  payment_method VARCHAR(100),
  price DECIMAL(10, 2) NOT NULL,
  discount INTEGER DEFAULT 0,
  start_date DATE NOT NULL,
  end_date DATE,
  status VARCHAR(20) CHECK (status IN ('active', 'cancelled', 'completed')),
  created_at TIMESTAMP DEFAULT NOW(),
  updated_at TIMESTAMP DEFAULT NOW(),
  CONSTRAINT unique_active_reservation UNIQUE (kiosk_id, status) 
    WHERE status = 'active'
);

-- Pagos
CREATE TABLE payments (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  reservation_id UUID REFERENCES reservations(id) ON DELETE CASCADE,
  amount DECIMAL(10, 2) NOT NULL,
  payment_method VARCHAR(100) NOT NULL,
  status VARCHAR(20) CHECK (status IN ('pending', 'completed', 'failed', 'refunded')),
  transaction_id VARCHAR(255),
  paid_at TIMESTAMP,
  due_date DATE NOT NULL,
  on_time BOOLEAN DEFAULT false,
  created_at TIMESTAMP DEFAULT NOW()
);

-- Credit Score
CREATE TABLE credit_scores (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  vendor_id UUID REFERENCES users(id) ON DELETE CASCADE,
  score INTEGER CHECK (score >= 0 AND score <= 100),
  payment_rate DECIMAL(5, 2),
  months_active INTEGER,
  total_paid DECIMAL(12, 2),
  late_payments INTEGER DEFAULT 0,
  calculated_at TIMESTAMP DEFAULT NOW()
);

-- Índices
CREATE INDEX idx_kiosks_zone ON kiosks(zone);
CREATE INDEX idx_kiosks_available ON kiosks(available);
CREATE INDEX idx_reservations_vendor ON reservations(vendor_id);
CREATE INDEX idx_reservations_status ON reservations(status);
CREATE INDEX idx_payments_status ON payments(status);
```

---

## 🚀 Escalabilidad y Performance

### Estrategias de Optimización

1. **Caching con Redis**
```typescript
// Cache de catálogo de kioscos
const CACHE_TTL = 300; // 5 minutos

async function getCatalog(): Promise<Kiosk[]> {
  const cached = await redis.get('catalog:kiosks');
  if (cached) return JSON.parse(cached);
  
  const kiosks = await db.query('SELECT * FROM kiosks WHERE available = true');
  await redis.setex('catalog:kiosks', CACHE_TTL, JSON.stringify(kiosks));
  
  return kiosks;
}
```

2. **Paginación y Lazy Loading**
```typescript
interface PaginationParams {
  page: number;
  limit: number;
  sortBy?: string;
  filters?: Record<string, any>;
}

async function getPaginatedKiosks(
  params: PaginationParams
): Promise<PaginatedResponse<Kiosk>> {
  const offset = (params.page - 1) * params.limit;
  
  const [kiosks, total] = await Promise.all([
    db.query(`
      SELECT * FROM kiosks 
      WHERE ${buildWhereClause(params.filters)}
      ORDER BY ${params.sortBy || 'created_at DESC'}
      LIMIT $1 OFFSET $2
    `, [params.limit, offset]),
    db.query(`SELECT COUNT(*) FROM kiosks WHERE ${buildWhereClause(params.filters)}`)
  ]);
  
  return {
    data: kiosks,
    total: total[0].count,
    page: params.page,
    totalPages: Math.ceil(total[0].count / params.limit)
  };
}
```

3. **CDN para Imágenes**
```typescript
// Integración con Cloudinary / AWS S3
const imageUrl = (assetId: string, transformations?: string) => {
  const baseUrl = process.env.CDN_URL;
  return `${baseUrl}/${transformations || 'w_800,q_auto'}/${assetId}`;
};
```

4. **WebSockets para Tiempo Real** (Dashboard Arrendador)
```typescript
// Actualización en tiempo real de ocupación
io.on('connection', (socket) => {
  socket.on('subscribe:landlord', (landlordId) => {
    socket.join(`landlord:${landlordId}`);
  });
  
  // Emit cuando hay nueva reserva
  io.to(`landlord:${landlordId}`).emit('reservation:new', reservationData);
});
```

---

## 🔄 CI/CD Pipeline (Propuesta)

```yaml
# .github/workflows/deploy.yml
name: Deploy Mi KioStreet

on:
  push:
    branches: [main, staging]

jobs:
  test:
    runs-on: ubuntu-latest
    steps:
      - uses: actions/checkout@v2
      - name: Run tests
        run: npm run test
  
  build:
    needs: test
    runs-on: ubuntu-latest
    steps:
      - name: Build React App
        run: npm run build
      - name: Deploy to Vercel
        run: vercel --prod
  
  notify:
    needs: build
    runs-on: ubuntu-latest
    steps:
      - name: Notify Slack
        run: |
          curl -X POST $SLACK_WEBHOOK \
          -d '{"text":"✅ Deploy exitoso de Mi KioStreet"}'
```

---

## 📱 Progressive Web App (PWA)

### Características Propuestas

1. **Instalable** - Ícono en pantalla de inicio
2. **Offline First** - Service Workers
3. **Push Notifications** - Recordatorios de pagos
4. **Geo-location** - Búsqueda de kioscos cercanos

---

Este documento vive y evoluciona con el proyecto. Para contribuciones o sugerencias, contacta al equipo técnico.
