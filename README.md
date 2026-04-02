# ReuseIt - 캠퍼스 중고거래 플랫폼

<div align="center">

<img src="https://img.shields.io/badge/status-in%20development-yellow" alt="Status">
<img src="https://img.shields.io/badge/license-MIT-green" alt="License">
<img src="https://img.shields.io/badge/version-0.1.0-blue" alt="Version">

**대학생 전용 캠퍼스 중고거래 플랫폼**

전공서적, 전자기기, 기숙사용품을 안전하게 거래하세요.

</div>

---

## Tech Stack

<div align="center">

<img src="https://cdn.jsdelivr.net/gh/devicons/devicon/icons/react/react-original.svg" width="40" height="40" alt="React" />
<img src="https://cdn.jsdelivr.net/gh/devicons/devicon/icons/nextjs/nextjs-original.svg" width="40" height="40" alt="Next.js" />
<img src="https://cdn.jsdelivr.net/gh/devicons/devicon/icons/typescript/typescript-original.svg" width="40" height="40" alt="TypeScript" />
<img src="https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/tailwindcss/tailwindcss-original.svg" width="40" height="40" alt="Tailwind CSS" />
<img src="https://cdn.jsdelivr.net/gh/devicons/devicon/icons/nestjs/nestjs-original.svg" width="40" height="40" alt="NestJS" />
<img src="https://cdn.jsdelivr.net/gh/devicons/devicon/icons/postgresql/postgresql-original.svg" width="40" height="40" alt="PostgreSQL" />
<img src="https://cdn.jsdelivr.net/gh/devicons/devicon/icons/redis/redis-original.svg" width="40" height="40" alt="Redis" />
<img src="https://cdn.jsdelivr.net/gh/devicons/devicon/icons/docker/docker-original.svg" width="40" height="40" alt="Docker" />
<img src="https://cdn.jsdelivr.net/gh/devicons/devicon/icons/kubernetes/kubernetes-original.svg" width="40" height="40" alt="Kubernetes" />
<img src="https://cdn.jsdelivr.net/gh/devicons/devicon/icons/argocd/argocd-original.svg" width="40" height="40" alt="ArgoCD" />

</div>

| Layer | Technology |
|-------|-----------|
| **Frontend** | React 19, Next.js 15, TypeScript, Tailwind CSS v4 |
| **State Management** | Zustand, TanStack React Query |
| **Backend** | NestJS 11, TypeORM, Passport JWT |
| **Database** | PostgreSQL 16, Redis 7 |
| **Real-time** | Socket.IO (WebSocket) |
| **Infrastructure** | Docker, Kubernetes, ArgoCD |
| **CI/CD** | GitHub Actions |

---

## Quick Start

### Prerequisites

- Node.js 20+
- Docker & Docker Compose
- npm or yarn

### Development (Local)

```bash
# Clone
git clone https://github.com/your-org/reuseit.git
cd reuseit

# Frontend
cd src/frontend
npm install
npm run dev    # http://localhost:3001

# Backend
cd src/backend
npm install
npm run start:dev    # http://localhost:4000

# API Docs
open http://localhost:4000/api/docs
```

### Docker Compose

```bash
docker-compose up -d

# Frontend:  http://localhost:3001
# Backend:   http://localhost:4001
# Postgres:  localhost:5433
# Redis:     localhost:6380
```

### Kubernetes

```bash
kubectl apply -k k8s/base/
```

---

## Project Structure

```
reuseit/
├── src/
│   ├── frontend/              # Next.js 15 + React 19
│   │   └── src/
│   │       ├── app/           # App Router pages
│   │       └── components/    # Shared components
│   └── backend/               # NestJS 11
│       └── src/
│           ├── auth/          # Authentication (university email)
│           ├── products/      # Product CRUD
│           ├── chat/          # WebSocket chat
│           ├── transactions/  # Escrow transactions
│           └── users/         # User entities
├── k8s/                       # Kubernetes manifests
│   └── base/
├── .github/workflows/         # CI/CD pipelines
├── docs/                      # Documentation
├── Dockerfile                 # Frontend container
├── Dockerfile.backend         # Backend container
└── docker-compose.yml         # Local development
```

---

## Key Features

- **University Email Verification**: Only `.ac.kr` / `.edu` domains accepted
- **AI Auto-Fill**: Automatic product info from photos
- **ISBN Scan**: Auto-populate book details
- **Real-time Chat**: Socket.IO powered messaging
- **Escrow Payments**: Safe transaction flow
- **Safe Trading Zones**: Campus meeting points
- **Manner Score**: User reputation system (36.5 default)

---

## Deployment

ArgoCD watches the `k8s/` directory for changes. The CD pipeline automatically updates image tags after successful CI, triggering ArgoCD auto-sync.

```
Push → CI (lint/test/build) → Docker Image → Update k8s manifests → ArgoCD Sync → Production
```

---

## License

MIT
# reuseit
# reuseit
# reuseit
