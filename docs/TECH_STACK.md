# ReuseIt 기술 스택

## Frontend

<img src="https://cdn.jsdelivr.net/gh/devicons/devicon/icons/react/react-original.svg" width="30" height="30" /> **React 19** - UI 컴포넌트 라이브러리

<img src="https://cdn.jsdelivr.net/gh/devicons/devicon/icons/nextjs/nextjs-original.svg" width="30" height="30" /> **Next.js 15** - React 풀스택 프레임워크 (App Router, Server Components)

<img src="https://cdn.jsdelivr.net/gh/devicons/devicon/icons/typescript/typescript-original.svg" width="30" height="30" /> **TypeScript 5.7** - 정적 타입 시스템

<img src="https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/tailwindcss/tailwindcss-original.svg" width="30" height="30" /> **Tailwind CSS v4** - 유틸리티 퍼스트 CSS 프레임워크

**Zustand** - 경량 상태 관리

**TanStack React Query** - 서버 상태 관리 및 캐싱

**React Hook Form + Zod** - 폼 관리 및 유효성 검증

**Socket.IO Client** - 실시간 WebSocket 통신

## Backend

<img src="https://cdn.jsdelivr.net/gh/devicons/devicon/icons/nestjs/nestjs-original.svg" width="30" height="30" /> **NestJS 11** - Node.js 프레임워크 (모듈 기반 아키텍처)

**TypeORM** - ORM (Object-Relational Mapping)

**Passport + JWT** - 인증 및 인가

**Swagger** - API 문서 자동 생성

**class-validator** - 요청 데이터 유효성 검증

## Database

<img src="https://cdn.jsdelivr.net/gh/devicons/devicon/icons/postgresql/postgresql-original.svg" width="30" height="30" /> **PostgreSQL 16** - 관계형 데이터베이스

<img src="https://cdn.jsdelivr.net/gh/devicons/devicon/icons/redis/redis-original.svg" width="30" height="30" /> **Redis 7** - 캐시, 세션, 실시간 데이터

## Infrastructure

<img src="https://cdn.jsdelivr.net/gh/devicons/devicon/icons/docker/docker-original.svg" width="30" height="30" /> **Docker** - 컨테이너화

<img src="https://cdn.jsdelivr.net/gh/devicons/devicon/icons/kubernetes/kubernetes-original.svg" width="30" height="30" /> **Kubernetes** - 컨테이너 오케스트레이션

<img src="https://cdn.jsdelivr.net/gh/devicons/devicon/icons/argocd/argocd-original.svg" width="30" height="30" /> **ArgoCD** - GitOps 기반 CD

**GitHub Actions** - CI/CD 파이프라인

## Architecture

| Layer | Technology | Purpose |
|-------|-----------|---------|
| Presentation | React 19 + Next.js 15 | SSR/CSR 하이브리드 렌더링 |
| State | Zustand + React Query | 클라이언트/서버 상태 분리 |
| API | NestJS 11 + Swagger | RESTful API + WebSocket |
| Auth | Passport JWT | 대학교 이메일 인증 |
| Data | TypeORM + PostgreSQL | 관계형 데이터 관리 |
| Cache | Redis | 세션, 캐시, pub/sub |
| Infra | Docker + K8s + ArgoCD | 컨테이너 배포 자동화 |
