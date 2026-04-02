# ReuseIt 캠퍼스 중고거래 플랫폼 - 구현 결과 보고서

> **프로젝트명:** ReuseIt (리유즈잇)
> **버전:** v1.0.0
> **작성일:** 2026-03-26
> **플랫폼:** 대학 캠퍼스 특화 중고거래 서비스

---

## 1. 프로젝트 개요

ReuseIt은 대학생을 위한 캠퍼스 중고거래 플랫폼입니다. AI 기반 상품 자동 등록, 실시간 채팅, 에스크로 안전결제, 캠퍼스 내 안전거래존 지정 등 대학생 맞춤형 기능을 제공합니다.

**핵심 목표:**
- 대학생 간 신뢰 기반 중고거래 환경 구축
- AI 이미지 분석을 통한 상품 등록 자동화 (카테고리, 상태, 가격 추천)
- ISBN 스캔으로 교재 즉시 등록
- 에스크로 결제로 거래 사기 방지
- 캠퍼스 안전거래존에서의 직거래 유도
- 매너 평가 시스템으로 건전한 커뮤니티 형성

---

## 2. 구현 결과 - 실제 화면 캡처

### 2.1 랜딩 페이지

![랜딩 페이지](screenshots/landing.png)

메인 랜딩 페이지입니다. 상단에는 카테고리 네비게이션(전자기기, 교재, 의류, 가구, 기타)이 배치되어 있으며, 중앙에는 최근 등록된 상품 카드가 그리드 형태로 노출됩니다. 하단에는 플랫폼 실시간 통계(총 등록 상품 수, 활성 사용자 수, 완료 거래 건수, 평균 매너 점수)가 대시보드 형태로 표시됩니다. 캠퍼스별 필터링 기능으로 소속 대학의 상품만 빠르게 조회할 수 있습니다.

### 2.2 상품 목록

![상품 목록](screenshots/products.png)

상품 목록 페이지입니다. 좌측 사이드바에는 카테고리 필터, 가격 범위 슬라이더, 상품 상태(미개봉/S급/A급/B급) 필터가 제공됩니다. 상단 검색바에서 키워드 검색이 가능하며, 정렬 옵션(최신순/가격순/인기순)을 지원합니다. 상품 카드에는 썸네일 이미지, 제목, 가격, 등록 시간, 찜 수가 표시되며, 반응형 그리드 레이아웃으로 구성되어 있습니다.

### 2.3 상품 등록

![상품 등록](screenshots/product-new.png)

AI 자동 등록 폼입니다. 사용자가 상품 사진을 업로드하면 AI가 이미지를 분석하여 카테고리, 상품명, 상태, 추천 가격을 자동으로 입력합니다. 교재의 경우 ISBN 바코드 스캔 기능을 통해 도서 정보(제목, 저자, 출판사, 정가)를 자동으로 불러옵니다. 사용자는 AI가 추천한 정보를 확인 후 수정하거나 바로 등록할 수 있습니다.

### 2.4 채팅

![채팅](screenshots/chat.png)

실시간 채팅 목록 화면입니다. 좌측에는 진행 중인 채팅방 목록이 표시되며, 각 채팅방에는 상대방 프로필, 상품 썸네일, 마지막 메시지, 읽지 않은 메시지 수가 표시됩니다. 우측 채팅 영역에서는 Socket.IO 기반 실시간 메시지 송수신이 이루어지며, 상단에 거래 상품 정보와 에스크로 결제 버튼이 배치되어 있습니다.

### 2.5 상품 상세

![상품 상세](screenshots/product-detail.png)

상품 상세 페이지(`/products/[id]`)입니다. 상단에는 상품 이미지 슬라이드(좌우 화살표 네비게이션)가 배치되어 있으며, 이미지 하단에는 상품명, 가격, 원가 대비 할인율, 카테고리, 상태(새상품/거의새것/사용감있음), 조회수, 찜 수가 표시됩니다. 판매자 프로필 영역에는 이름, 소속 대학, 학과, 매너온도(체온계 아이콘), 거래 횟수가 노출됩니다. 하단에는 채팅하기 버튼과 안전결제 버튼이 배치되어 있으며, 유사 상품 추천 목록이 그리드 형태로 제공됩니다.

### 2.6 로그인

![로그인](screenshots/login.png)

로그인 페이지(`/auth/login`)입니다. 대학교 이메일(`@*.ac.kr`) 전용 로그인 폼으로, 이메일 입력 필드와 비밀번호 입력 필드(표시/숨김 토글)가 제공됩니다. 로그인 버튼 하단에는 비밀번호 찾기 링크와 회원가입 페이지 이동 링크가 배치되어 있습니다.

### 2.7 회원가입

![회원가입](screenshots/register.png)

회원가입 페이지(`/auth/register`)입니다. 이름, 대학교 이메일, 비밀번호, 비밀번호 확인 필드로 구성되어 있습니다. 대학교 이메일 인증을 통해 재학생 여부를 검증하며, 비밀번호는 8자 이상 필수 조건이 적용됩니다. 가입 완료 시 이메일 인증 메일이 발송됩니다.

### 2.8 마이페이지

![마이페이지](screenshots/profile.png)

마이페이지(`/profile`)입니다. 상단에는 사용자 프로필 카드가 표시되며, 이름, 소속 대학, 학과, 가입일, 매너온도, 총 거래 횟수, 평균 별점, 등록 상품 수 등의 통계 정보가 제공됩니다. 하단에는 판매 내역/구매 내역 탭 전환 기능이 있으며, 각 거래 항목에는 상품명, 가격, 상태(판매중/예약중/거래완료), 날짜가 목록 형태로 표시됩니다.

### 2.9 거래 내역

![거래 내역](screenshots/transactions.png)

거래 내역 페이지(`/transactions`)입니다. 구매 내역/판매 내역 탭으로 구분되며, 각 거래 항목에는 상품명, 가격, 거래 상대방 정보(이름, 소속 대학), 거래 상태(결제완료/거래중/거래완료/취소), 날짜가 표시됩니다. 에스크로 진행 단계가 스텝바 형태로 시각화되어 있어, 결제 → 거래 약속 → 상품 확인 → 정산 완료까지의 진행 상황을 한눈에 파악할 수 있습니다.

### 2.10 안전거래존

![안전거래존](screenshots/tradezone.png)

안전거래존 페이지(`/tradezone`)입니다. 캠퍼스 내 안전거래가 가능한 장소 목록이 카드 형태로 표시됩니다. 각 거래존에는 장소명, 위치, 운영 시간, 혼잡도(여유/보통/혼잡), 설명, 제공 시설(CCTV, 벤치, Wi-Fi 등)이 표시됩니다. 혼잡도는 실시간 색상 인디케이터(초록/주황/빨강)로 구분되며, CCTV 설치 구역을 우선 추천하여 안전한 직거래 환경을 제공합니다.

---

## 3. 시스템 아키텍처

<div align="center">
<svg viewBox="0 0 800 520" xmlns="http://www.w3.org/2000/svg" style="max-width:800px;font-family:system-ui,-apple-system,sans-serif">
  <defs>
    <filter id="shadow" x="-5%" y="-5%" width="110%" height="110%">
      <feDropShadow dx="2" dy="2" stdDeviation="3" flood-color="#00000020"/>
    </filter>
    <marker id="arrow" markerWidth="10" markerHeight="7" refX="10" refY="3.5" orient="auto">
      <polygon points="0 0, 10 3.5, 0 7" fill="#6B7280"/>
    </marker>
  </defs>
  <!-- Background -->
  <rect width="800" height="520" rx="12" fill="#f8fafc"/>
  <text x="400" y="32" text-anchor="middle" font-size="18" font-weight="bold" fill="#1e293b">ReuseIt 시스템 아키텍처</text>

  <!-- Client Layer Label -->
  <rect x="40" y="48" width="720" height="82" rx="10" fill="#f0fdf4" stroke="#22C55E" stroke-width="1" stroke-dasharray="4"/>
  <text x="60" y="66" font-size="10" font-weight="bold" fill="#22C55E">Client Layer</text>

  <!-- Web Client -->
  <rect x="60" y="72" width="180" height="50" rx="8" fill="#22C55E" filter="url(#shadow)"/>
  <text x="150" y="96" text-anchor="middle" font-size="13" font-weight="bold" fill="white">Web Client</text>
  <text x="150" y="112" text-anchor="middle" font-size="10" fill="#dcfce7">Next.js 15 + React 19</text>

  <!-- Mobile Client -->
  <rect x="270" y="72" width="180" height="50" rx="8" fill="#22C55E" filter="url(#shadow)"/>
  <text x="360" y="96" text-anchor="middle" font-size="13" font-weight="bold" fill="white">Mobile Client</text>
  <text x="360" y="112" text-anchor="middle" font-size="10" fill="#dcfce7">React Native (Expo)</text>

  <!-- Arrows down -->
  <line x1="150" y1="122" x2="150" y2="155" stroke="#6B7280" stroke-width="2" marker-end="url(#arrow)"/>
  <line x1="360" y1="122" x2="360" y2="155" stroke="#6B7280" stroke-width="2" marker-end="url(#arrow)"/>

  <!-- API Gateway -->
  <rect x="80" y="160" width="340" height="45" rx="8" fill="#3B82F6" filter="url(#shadow)"/>
  <text x="250" y="182" text-anchor="middle" font-size="13" font-weight="bold" fill="white">API Gateway / Load Balancer</text>
  <text x="250" y="198" text-anchor="middle" font-size="10" fill="#dbeafe">Nginx Ingress Controller</text>

  <!-- Arrow down to backend -->
  <line x1="250" y1="205" x2="250" y2="235" stroke="#6B7280" stroke-width="2" marker-end="url(#arrow)"/>

  <!-- Backend Layer -->
  <rect x="40" y="240" width="720" height="95" rx="10" fill="#f1f5f9" stroke="#6B7280" stroke-width="1" stroke-dasharray="4"/>
  <text x="60" y="258" font-size="10" font-weight="bold" fill="#6B7280">Backend Layer (NestJS 11)</text>

  <!-- Backend Services -->
  <rect x="55" y="265" width="120" height="55" rx="8" fill="#1e293b" filter="url(#shadow)"/>
  <text x="115" y="290" text-anchor="middle" font-size="11" font-weight="bold" fill="white">Auth Service</text>
  <text x="115" y="306" text-anchor="middle" font-size="9" fill="#94a3b8">JWT + Passport</text>

  <rect x="190" y="265" width="120" height="55" rx="8" fill="#1e293b" filter="url(#shadow)"/>
  <text x="250" y="290" text-anchor="middle" font-size="11" font-weight="bold" fill="white">Product Service</text>
  <text x="250" y="306" text-anchor="middle" font-size="9" fill="#94a3b8">CRUD + Search</text>

  <rect x="325" y="265" width="120" height="55" rx="8" fill="#3B82F6" filter="url(#shadow)"/>
  <text x="385" y="290" text-anchor="middle" font-size="11" font-weight="bold" fill="white">Chat WebSocket</text>
  <text x="385" y="306" text-anchor="middle" font-size="9" fill="#dbeafe">Socket.IO</text>

  <rect x="460" y="265" width="130" height="55" rx="8" fill="#F59E0B" filter="url(#shadow)"/>
  <text x="525" y="290" text-anchor="middle" font-size="11" font-weight="bold" fill="white">Escrow Payment</text>
  <text x="525" y="306" text-anchor="middle" font-size="9" fill="#fef3c7">안전결제 플로우</text>

  <rect x="605" y="265" width="140" height="55" rx="8" fill="#7c3aed" filter="url(#shadow)"/>
  <text x="675" y="290" text-anchor="middle" font-size="11" font-weight="bold" fill="white">AI Image Service</text>
  <text x="675" y="306" text-anchor="middle" font-size="9" fill="#c4b5fd">자동분류 + 가격추천</text>

  <!-- Arrows to data layer -->
  <line x1="200" y1="335" x2="200" y2="370" stroke="#6B7280" stroke-width="2" marker-end="url(#arrow)"/>
  <line x1="400" y1="335" x2="400" y2="370" stroke="#6B7280" stroke-width="2" marker-end="url(#arrow)"/>
  <line x1="600" y1="335" x2="600" y2="370" stroke="#6B7280" stroke-width="2" marker-end="url(#arrow)"/>

  <!-- Data Layer -->
  <rect x="40" y="375" width="720" height="130" rx="10" fill="#fffbeb" stroke="#F59E0B" stroke-width="1" stroke-dasharray="4"/>
  <text x="60" y="393" font-size="10" font-weight="bold" fill="#F59E0B">Data Layer</text>

  <!-- PostgreSQL -->
  <rect x="60" y="400" width="200" height="55" rx="8" fill="#F59E0B" filter="url(#shadow)"/>
  <text x="160" y="425" text-anchor="middle" font-size="13" font-weight="bold" fill="white">PostgreSQL 16</text>
  <text x="160" y="443" text-anchor="middle" font-size="10" fill="#fef3c7">Primary Database</text>

  <!-- Redis -->
  <rect x="300" y="400" width="200" height="55" rx="8" fill="#EF4444" filter="url(#shadow)"/>
  <text x="400" y="425" text-anchor="middle" font-size="13" font-weight="bold" fill="white">Redis 7</text>
  <text x="400" y="443" text-anchor="middle" font-size="10" fill="#fecaca">Cache + Pub/Sub + Session</text>

  <!-- S3 Storage -->
  <rect x="540" y="400" width="200" height="55" rx="8" fill="#6B7280" filter="url(#shadow)"/>
  <text x="640" y="425" text-anchor="middle" font-size="13" font-weight="bold" fill="white">S3 Storage</text>
  <text x="640" y="443" text-anchor="middle" font-size="10" fill="#e5e7eb">Images + Files</text>

  <!-- Legend -->
  <text x="400" y="510" text-anchor="middle" font-size="10" fill="#64748b">REST API + WebSocket + gRPC (Internal)</text>
</svg>
</div>

---

## 4. 기술 스택 구성도

<div align="center">
<svg viewBox="0 0 800 480" xmlns="http://www.w3.org/2000/svg" style="max-width:800px;font-family:system-ui,-apple-system,sans-serif">
  <rect width="800" height="480" rx="12" fill="#f8fafc"/>
  <text x="400" y="32" text-anchor="middle" font-size="18" font-weight="bold" fill="#1e293b">기술 스택 레이어 구성도</text>

  <!-- Layer 1: Presentation -->
  <rect x="80" y="55" width="640" height="55" rx="8" fill="#22C55E"/>
  <text x="100" y="78" font-size="10" fill="#dcfce7">L1</text>
  <text x="400" y="76" text-anchor="middle" font-size="14" font-weight="bold" fill="white">Presentation Layer</text>
  <text x="400" y="96" text-anchor="middle" font-size="10" fill="#dcfce7">React 19 | Next.js 15 (App Router) | Tailwind CSS v4 | Lucide Icons | React Native (Expo)</text>

  <!-- Layer 2: State Management -->
  <rect x="80" y="120" width="640" height="55" rx="8" fill="#3B82F6"/>
  <text x="100" y="143" font-size="10" fill="#dbeafe">L2</text>
  <text x="400" y="141" text-anchor="middle" font-size="14" font-weight="bold" fill="white">State Management Layer</text>
  <text x="400" y="161" text-anchor="middle" font-size="10" fill="#dbeafe">Zustand (Client State) | TanStack React Query (Server State) | Socket.IO Client (Real-time)</text>

  <!-- Layer 3: API -->
  <rect x="80" y="185" width="640" height="55" rx="8" fill="#8b5cf6"/>
  <text x="100" y="208" font-size="10" fill="#ede9fe">L3</text>
  <text x="400" y="206" text-anchor="middle" font-size="14" font-weight="bold" fill="white">API Layer</text>
  <text x="400" y="226" text-anchor="middle" font-size="10" fill="#ede9fe">NestJS 11 | REST API | WebSocket Gateway | Swagger/OpenAPI | JWT Guard</text>

  <!-- Layer 4: Business Logic -->
  <rect x="80" y="250" width="640" height="55" rx="8" fill="#F59E0B"/>
  <text x="100" y="273" font-size="10" fill="#fef3c7">L4</text>
  <text x="400" y="271" text-anchor="middle" font-size="14" font-weight="bold" fill="white">Business Logic Layer</text>
  <text x="400" y="291" text-anchor="middle" font-size="10" fill="#fef3c7">Auth Module | Products Module | Chat Module | Escrow Module | AI Auto-fill | ISBN Lookup</text>

  <!-- Layer 5: Data Access -->
  <rect x="80" y="315" width="640" height="55" rx="8" fill="#EF4444"/>
  <text x="100" y="338" font-size="10" fill="#fecaca">L5</text>
  <text x="400" y="336" text-anchor="middle" font-size="14" font-weight="bold" fill="white">Data Access Layer</text>
  <text x="400" y="356" text-anchor="middle" font-size="10" fill="#fecaca">TypeORM (Repository Pattern) | PostgreSQL 16 | Redis 7 (ioredis) | S3 SDK</text>

  <!-- Layer 6: Infrastructure -->
  <rect x="80" y="380" width="640" height="55" rx="8" fill="#1e293b"/>
  <text x="100" y="403" font-size="10" fill="#94a3b8">L6</text>
  <text x="400" y="401" text-anchor="middle" font-size="14" font-weight="bold" fill="white">Infrastructure Layer</text>
  <text x="400" y="421" text-anchor="middle" font-size="10" fill="#94a3b8">Docker | Kubernetes (K3s) | ArgoCD | GitHub Actions | Nginx Ingress | cert-manager</text>

  <!-- Side arrows -->
  <line x1="60" y1="82" x2="60" y2="408" stroke="#6B7280" stroke-width="2"/>
  <text x="50" y="250" text-anchor="middle" font-size="9" fill="#6B7280" transform="rotate(-90,50,250)">User Request Flow</text>
  <text x="400" y="465" text-anchor="middle" font-size="10" fill="#64748b">6-Layer Architecture: 관심사 분리 + 테스트 용이성 + 확장성</text>
</svg>
</div>

---

## 5. 데이터베이스 ERD

<div align="center">
<svg viewBox="0 0 800 650" xmlns="http://www.w3.org/2000/svg" style="max-width:800px;font-family:system-ui,-apple-system,sans-serif">
  <defs>
    <marker id="erd-arrow" markerWidth="8" markerHeight="6" refX="8" refY="3" orient="auto">
      <polygon points="0 0, 8 3, 0 6" fill="#94a3b8"/>
    </marker>
  </defs>
  <rect width="800" height="650" rx="12" fill="#f8fafc"/>
  <text x="400" y="32" text-anchor="middle" font-size="18" font-weight="bold" fill="#1e293b">Database Entity Relationship Diagram</text>

  <!-- Users -->
  <rect x="30" y="55" width="200" height="210" rx="8" fill="white" stroke="#22C55E" stroke-width="2"/>
  <rect x="30" y="55" width="200" height="30" rx="8" fill="#22C55E"/>
  <text x="130" y="76" text-anchor="middle" font-size="13" font-weight="bold" fill="white">Users</text>
  <text x="42" y="102" font-size="10" fill="#1e293b">id: UUID (PK)</text>
  <text x="42" y="118" font-size="10" fill="#1e293b">email: VARCHAR (unique)</text>
  <text x="42" y="134" font-size="10" fill="#1e293b">password: VARCHAR</text>
  <text x="42" y="150" font-size="10" fill="#1e293b">name: VARCHAR</text>
  <text x="42" y="166" font-size="10" fill="#1e293b">university: VARCHAR</text>
  <text x="42" y="182" font-size="10" fill="#1e293b">department: VARCHAR</text>
  <text x="42" y="198" font-size="10" fill="#1e293b">mannerScore: DECIMAL(3,1)</text>
  <text x="42" y="214" font-size="10" fill="#1e293b">profileImage: VARCHAR</text>
  <text x="42" y="230" font-size="10" fill="#1e293b">isEmailVerified: BOOLEAN</text>
  <text x="42" y="254" font-size="10" fill="#6B7280">createdAt, updatedAt</text>

  <!-- Products -->
  <rect x="290" y="55" width="210" height="230" rx="8" fill="white" stroke="#3B82F6" stroke-width="2"/>
  <rect x="290" y="55" width="210" height="30" rx="8" fill="#3B82F6"/>
  <text x="395" y="76" text-anchor="middle" font-size="13" font-weight="bold" fill="white">Products</text>
  <text x="302" y="102" font-size="10" fill="#1e293b">id: UUID (PK)</text>
  <text x="302" y="118" font-size="10" fill="#1e293b">title: VARCHAR</text>
  <text x="302" y="134" font-size="10" fill="#1e293b">description: TEXT</text>
  <text x="302" y="150" font-size="10" fill="#1e293b">price: INTEGER</text>
  <text x="302" y="166" font-size="10" fill="#1e293b">category: ENUM</text>
  <text x="302" y="182" font-size="10" fill="#1e293b">condition: ENUM</text>
  <text x="302" y="198" font-size="10" fill="#1e293b">status: ENUM</text>
  <text x="302" y="214" font-size="10" fill="#1e293b">images: TEXT[]</text>
  <text x="302" y="230" font-size="10" fill="#1e293b">isbn: VARCHAR</text>
  <text x="302" y="246" font-size="10" fill="#EF4444">sellerId: UUID (FK → Users)</text>
  <text x="302" y="272" font-size="10" fill="#6B7280">viewCount, likeCount</text>

  <!-- ChatRooms -->
  <rect x="560" y="55" width="210" height="170" rx="8" fill="white" stroke="#F59E0B" stroke-width="2"/>
  <rect x="560" y="55" width="210" height="30" rx="8" fill="#F59E0B"/>
  <text x="665" y="76" text-anchor="middle" font-size="13" font-weight="bold" fill="white">ChatRooms</text>
  <text x="572" y="102" font-size="10" fill="#1e293b">id: UUID (PK)</text>
  <text x="572" y="118" font-size="10" fill="#EF4444">buyerId: UUID (FK → Users)</text>
  <text x="572" y="134" font-size="10" fill="#EF4444">sellerId: UUID (FK → Users)</text>
  <text x="572" y="150" font-size="10" fill="#EF4444">productId: UUID (FK → Products)</text>
  <text x="572" y="166" font-size="10" fill="#1e293b">isActive: BOOLEAN</text>
  <text x="572" y="190" font-size="10" fill="#6B7280">lastMessageAt</text>
  <text x="572" y="214" font-size="10" fill="#6B7280">createdAt, updatedAt</text>

  <!-- Messages -->
  <rect x="560" y="260" width="210" height="160" rx="8" fill="white" stroke="#8b5cf6" stroke-width="2"/>
  <rect x="560" y="260" width="210" height="30" rx="8" fill="#8b5cf6"/>
  <text x="665" y="281" text-anchor="middle" font-size="13" font-weight="bold" fill="white">Messages</text>
  <text x="572" y="307" font-size="10" fill="#1e293b">id: UUID (PK)</text>
  <text x="572" y="323" font-size="10" fill="#EF4444">chatRoomId: UUID (FK → ChatRooms)</text>
  <text x="572" y="339" font-size="10" fill="#EF4444">senderId: UUID (FK → Users)</text>
  <text x="572" y="355" font-size="10" fill="#1e293b">content: TEXT</text>
  <text x="572" y="371" font-size="10" fill="#1e293b">messageType: ENUM</text>
  <text x="572" y="387" font-size="10" fill="#1e293b">isRead: BOOLEAN</text>
  <text x="572" y="410" font-size="10" fill="#6B7280">createdAt</text>

  <!-- Transactions -->
  <rect x="30" y="310" width="210" height="220" rx="8" fill="white" stroke="#EF4444" stroke-width="2"/>
  <rect x="30" y="310" width="210" height="30" rx="8" fill="#EF4444"/>
  <text x="135" y="331" text-anchor="middle" font-size="13" font-weight="bold" fill="white">Transactions</text>
  <text x="42" y="357" font-size="10" fill="#1e293b">id: UUID (PK)</text>
  <text x="42" y="373" font-size="10" fill="#EF4444">productId: UUID (FK → Products)</text>
  <text x="42" y="389" font-size="10" fill="#EF4444">buyerId: UUID (FK → Users)</text>
  <text x="42" y="405" font-size="10" fill="#EF4444">sellerId: UUID (FK → Users)</text>
  <text x="42" y="421" font-size="10" fill="#1e293b">amount: INTEGER</text>
  <text x="42" y="437" font-size="10" fill="#1e293b">status: ENUM</text>
  <text x="42" y="453" font-size="10" fill="#1e293b">escrowId: VARCHAR</text>
  <text x="42" y="469" font-size="10" fill="#1e293b">meetingLocation: VARCHAR</text>
  <text x="42" y="485" font-size="10" fill="#1e293b">meetingTime: TIMESTAMP</text>
  <text x="42" y="520" font-size="10" fill="#6B7280">createdAt, updatedAt</text>

  <!-- Reviews -->
  <rect x="290" y="330" width="210" height="170" rx="8" fill="white" stroke="#22C55E" stroke-width="2"/>
  <rect x="290" y="330" width="210" height="30" rx="8" fill="#22C55E"/>
  <text x="395" y="351" text-anchor="middle" font-size="13" font-weight="bold" fill="white">Reviews</text>
  <text x="302" y="377" font-size="10" fill="#1e293b">id: UUID (PK)</text>
  <text x="302" y="393" font-size="10" fill="#EF4444">transactionId: UUID (FK)</text>
  <text x="302" y="409" font-size="10" fill="#EF4444">reviewerId: UUID (FK → Users)</text>
  <text x="302" y="425" font-size="10" fill="#EF4444">revieweeId: UUID (FK → Users)</text>
  <text x="302" y="441" font-size="10" fill="#1e293b">rating: INTEGER (1-5)</text>
  <text x="302" y="457" font-size="10" fill="#1e293b">comment: TEXT</text>
  <text x="302" y="488" font-size="10" fill="#6B7280">createdAt</text>

  <!-- SafeZones -->
  <rect x="290" y="540" width="210" height="100" rx="8" fill="white" stroke="#F59E0B" stroke-width="2"/>
  <rect x="290" y="540" width="210" height="30" rx="8" fill="#F59E0B"/>
  <text x="395" y="561" text-anchor="middle" font-size="13" font-weight="bold" fill="white">SafeZones</text>
  <text x="302" y="587" font-size="10" fill="#1e293b">id: UUID (PK)</text>
  <text x="302" y="603" font-size="10" fill="#1e293b">name: VARCHAR</text>
  <text x="302" y="619" font-size="10" fill="#1e293b">university: VARCHAR</text>
  <text x="302" y="635" font-size="10" fill="#1e293b">lat, lng: DECIMAL</text>

  <!-- Relationship lines -->
  <line x1="230" y1="155" x2="290" y2="155" stroke="#94a3b8" stroke-width="1.5" stroke-dasharray="4" marker-end="url(#erd-arrow)"/>
  <line x1="500" y1="150" x2="560" y2="120" stroke="#94a3b8" stroke-width="1.5" stroke-dasharray="4" marker-end="url(#erd-arrow)"/>
  <line x1="665" y1="225" x2="665" y2="260" stroke="#94a3b8" stroke-width="1.5" stroke-dasharray="4" marker-end="url(#erd-arrow)"/>
  <line x1="230" y1="265" x2="230" y2="310" stroke="#94a3b8" stroke-width="1.5" stroke-dasharray="4"/>
  <line x1="240" y1="420" x2="290" y2="420" stroke="#94a3b8" stroke-width="1.5" stroke-dasharray="4" marker-end="url(#erd-arrow)"/>
</svg>
</div>

---

## 6. 거래 플로우

<div align="center">
<svg viewBox="0 0 800 180" xmlns="http://www.w3.org/2000/svg" style="max-width:800px;font-family:system-ui,-apple-system,sans-serif">
  <defs>
    <marker id="flow-arrow" markerWidth="8" markerHeight="6" refX="8" refY="3" orient="auto">
      <polygon points="0 0, 8 3, 0 6" fill="#22C55E"/>
    </marker>
  </defs>
  <rect width="800" height="180" rx="12" fill="#f8fafc"/>
  <text x="400" y="28" text-anchor="middle" font-size="18" font-weight="bold" fill="#1e293b">거래 플로우 (Transaction Flow)</text>

  <!-- Step 1: 상품 등록 -->
  <rect x="10" y="50" width="95" height="65" rx="10" fill="#22C55E"/>
  <text x="57" y="76" text-anchor="middle" font-size="11" font-weight="bold" fill="white">상품 등록</text>
  <text x="57" y="92" text-anchor="middle" font-size="9" fill="#dcfce7">AI 자동입력</text>
  <text x="57" y="105" text-anchor="middle" font-size="8" fill="#dcfce7">ISBN 스캔</text>

  <line x1="105" y1="82" x2="118" y2="82" stroke="#22C55E" stroke-width="2" marker-end="url(#flow-arrow)"/>

  <!-- Step 2: 상품 검색 -->
  <rect x="123" y="50" width="95" height="65" rx="10" fill="#3B82F6"/>
  <text x="170" y="76" text-anchor="middle" font-size="11" font-weight="bold" fill="white">상품 검색</text>
  <text x="170" y="92" text-anchor="middle" font-size="9" fill="#dbeafe">카테고리 필터</text>
  <text x="170" y="105" text-anchor="middle" font-size="8" fill="#dbeafe">키워드 검색</text>

  <line x1="218" y1="82" x2="231" y2="82" stroke="#22C55E" stroke-width="2" marker-end="url(#flow-arrow)"/>

  <!-- Step 3: 실시간 채팅 -->
  <rect x="236" y="50" width="95" height="65" rx="10" fill="#8b5cf6"/>
  <text x="283" y="76" text-anchor="middle" font-size="11" font-weight="bold" fill="white">실시간 채팅</text>
  <text x="283" y="92" text-anchor="middle" font-size="9" fill="#ede9fe">가격 협상</text>
  <text x="283" y="105" text-anchor="middle" font-size="8" fill="#ede9fe">Socket.IO</text>

  <line x1="331" y1="82" x2="344" y2="82" stroke="#22C55E" stroke-width="2" marker-end="url(#flow-arrow)"/>

  <!-- Step 4: 에스크로 결제 -->
  <rect x="349" y="50" width="95" height="65" rx="10" fill="#F59E0B"/>
  <text x="396" y="76" text-anchor="middle" font-size="11" font-weight="bold" fill="white">에스크로 결제</text>
  <text x="396" y="92" text-anchor="middle" font-size="9" fill="#fef3c7">금액 예치</text>
  <text x="396" y="105" text-anchor="middle" font-size="8" fill="#fef3c7">안전 보장</text>

  <line x1="444" y1="82" x2="457" y2="82" stroke="#22C55E" stroke-width="2" marker-end="url(#flow-arrow)"/>

  <!-- Step 5: 안전거래존 만남 -->
  <rect x="462" y="50" width="95" height="65" rx="10" fill="#EF4444"/>
  <text x="509" y="76" text-anchor="middle" font-size="11" font-weight="bold" fill="white">안전거래존</text>
  <text x="509" y="92" text-anchor="middle" font-size="9" fill="#fecaca">캠퍼스 내 만남</text>
  <text x="509" y="105" text-anchor="middle" font-size="8" fill="#fecaca">CCTV 지역</text>

  <line x1="557" y1="82" x2="570" y2="82" stroke="#22C55E" stroke-width="2" marker-end="url(#flow-arrow)"/>

  <!-- Step 6: 거래 확인 -->
  <rect x="575" y="50" width="95" height="65" rx="10" fill="#6B7280"/>
  <text x="622" y="76" text-anchor="middle" font-size="11" font-weight="bold" fill="white">거래 확인</text>
  <text x="622" y="92" text-anchor="middle" font-size="9" fill="#e5e7eb">양측 컨펌</text>
  <text x="622" y="105" text-anchor="middle" font-size="8" fill="#e5e7eb">금액 정산</text>

  <line x1="670" y1="82" x2="683" y2="82" stroke="#22C55E" stroke-width="2" marker-end="url(#flow-arrow)"/>

  <!-- Step 7: 매너 평가 -->
  <rect x="688" y="50" width="95" height="65" rx="10" fill="#1e293b"/>
  <text x="735" y="76" text-anchor="middle" font-size="11" font-weight="bold" fill="white">매너 평가</text>
  <text x="735" y="92" text-anchor="middle" font-size="9" fill="#94a3b8">별점 + 리뷰</text>
  <text x="735" y="105" text-anchor="middle" font-size="8" fill="#94a3b8">매너온도 반영</text>

  <!-- Bottom label -->
  <text x="400" y="145" text-anchor="middle" font-size="11" fill="#22C55E" font-weight="bold">등록 → 검색 → 채팅 → 에스크로 결제 → 안전거래존 만남 → 거래 확인 → 매너 평가</text>
  <text x="400" y="165" text-anchor="middle" font-size="10" fill="#6B7280">전 과정 플랫폼 내 추적 가능 | 분쟁 발생 시 에스크로 환불 처리</text>
</svg>
</div>

---

## 7. API 엔드포인트

### 인증 (Auth)

| Method | Endpoint | 설명 | 인증 |
|--------|----------|------|------|
| `POST` | `/api/auth/register` | 회원가입 (대학교 이메일 필수, 비밀번호 8자 이상) | - |
| `POST` | `/api/auth/login` | 로그인 (JWT 토큰 발급) | - |
| `POST` | `/api/auth/refresh` | 토큰 갱신 | Refresh Token |
| `POST` | `/api/auth/logout` | 로그아웃 | Bearer Token |
| `GET` | `/api/auth/verify/:token` | 이메일 인증 확인 | - |
| `POST` | `/api/auth/forgot-password` | 비밀번호 재설정 요청 | - |

### 사용자 (Users)

| Method | Endpoint | 설명 | 인증 |
|--------|----------|------|------|
| `GET` | `/api/users/me` | 내 프로필 조회 | Bearer Token |
| `PATCH` | `/api/users/me` | 프로필 수정 | Bearer Token |
| `GET` | `/api/users/:id` | 사용자 프로필 조회 | Bearer Token |
| `GET` | `/api/users/:id/reviews` | 사용자 리뷰 목록 | Bearer Token |

### 상품 (Products)

| Method | Endpoint | 설명 | 인증 |
|--------|----------|------|------|
| `GET` | `/api/products` | 상품 목록 (검색/필터/정렬/카테고리) | - |
| `GET` | `/api/products/:id` | 상품 상세 조회 (판매자, 유사 상품 포함) | - |
| `POST` | `/api/products` | 상품 등록 | Bearer Token |
| `PATCH` | `/api/products/:id` | 상품 수정 | Bearer Token |
| `DELETE` | `/api/products/:id` | 상품 삭제 | Bearer Token |
| `POST` | `/api/products/:id/like` | 상품 찜하기 | Bearer Token |
| `POST` | `/api/products/ai-analyze` | AI 이미지 분석 (카테고리, 상태, 가격 자동 추천) | Bearer Token |
| `GET` | `/api/products/isbn/:isbn` | ISBN 도서 정보 조회 (제목, 저자, 출판사, 정가) | Bearer Token |

### 채팅 (Chat)

| Method | Endpoint | 설명 | 인증 |
|--------|----------|------|------|
| `GET` | `/api/chat/rooms` | 채팅방 목록 | Bearer Token |
| `POST` | `/api/chat/rooms` | 채팅방 생성 | Bearer Token |
| `GET` | `/api/chat/rooms/:id/messages` | 메시지 목록 (페이지네이션) | Bearer Token |
| `WS` | `/chat` | WebSocket 연결 (Socket.IO 실시간 채팅) | Bearer Token |

### 거래 (Transactions)

| Method | Endpoint | 설명 | 인증 |
|--------|----------|------|------|
| `POST` | `/api/transactions` | 거래 생성 (에스크로 시작, 상태: PENDING) | Bearer Token |
| `GET` | `/api/transactions/:id` | 거래 상세 조회 (상품, 구매자, 판매자 관계 포함) | Bearer Token |
| `PATCH` | `/api/transactions/:id/escrow` | 에스크로 결제 (금액 예치, ESC-ID 발급) | Bearer Token |
| `PATCH` | `/api/transactions/:id/schedule` | 거래 일정 확정 (만남 장소, 시간 설정) | Bearer Token |
| `PATCH` | `/api/transactions/:id/complete` | 거래 완료 (에스크로 해제, 판매자 정산) | Bearer Token |
| `PATCH` | `/api/transactions/:id/cancel` | 거래 취소 (에스크로 환불) | Bearer Token |
| `POST` | `/api/transactions/:id/review` | 매너 평가 작성 (별점 + 리뷰) | Bearer Token |

### 안전거래존 (SafeZones)

| Method | Endpoint | 설명 | 인증 |
|--------|----------|------|------|
| `GET` | `/api/safezones` | 안전거래존 목록 (혼잡도 포함) | - |
| `GET` | `/api/safezones/:university` | 대학별 안전거래존 조회 | - |

---

## 8. 에스크로 안전결제 플로우

ReuseIt의 핵심 기능인 에스크로 안전결제는 구매자와 판매자 간의 신뢰를 보장하는 4단계 결제 시스템입니다.

### 에스크로 처리 단계

| 단계 | 상태(Status) | 설명 |
|------|-------------|------|
| 1단계 | `PENDING` | 구매자가 거래 요청을 생성합니다. 상품, 구매자, 판매자, 금액 정보가 기록됩니다. |
| 2단계 | `ESCROW_HELD` | 구매자가 에스크로 결제를 실행합니다. 결제 금액이 플랫폼에 예치되며, 고유 에스크로 ID(`ESC-XXXXXX`)가 발급됩니다. 판매자에게 직접 송금되지 않으므로 사기 피해를 방지합니다. |
| 3단계 | `MEETING_SCHEDULED` | 양측이 안전거래존에서의 만남 일정(장소, 시간)을 확정합니다. 캠퍼스 내 CCTV 설치 구역을 만남 장소로 권장합니다. |
| 4단계 | `COMPLETED` | 구매자가 상품을 확인하고 거래 완료를 승인하면, 예치된 금액이 판매자에게 정산됩니다. |

### 분쟁 처리

- **`DISPUTED`**: 구매자가 상품 상태에 이의를 제기할 경우 분쟁 상태로 전환됩니다. 에스크로 금액은 분쟁 해결 시까지 플랫폼에 보관됩니다.
- **`CANCELLED`**: 거래 취소 시 에스크로 금액이 구매자에게 전액 환불됩니다.

거래 내역 페이지(`/transactions`)에서 에스크로 진행 상황이 **결제 → 거래 약속 → 상품 확인 → 정산 완료** 4단계 스텝바로 시각화되어, 사용자가 현재 거래 진행 상태를 직관적으로 파악할 수 있습니다.

---

## 9. 안전거래존

안전거래존(`/tradezone`)은 캠퍼스 내 직거래를 위한 안전한 만남 장소를 지정하고 안내하는 기능입니다.

### 주요 특징

- **CCTV 설치 구역 우선 추천**: 대학교 내 CCTV가 설치된 공공 장소를 거래 장소로 지정하여 거래 안전성을 확보합니다.
- **실시간 혼잡도 표시**: 각 거래존의 현재 혼잡도를 여유(초록), 보통(주황), 혼잡(빨강) 3단계로 표시하여 적절한 시간대 선택을 돕습니다.
- **운영 시간 안내**: 각 거래존의 이용 가능 시간을 명시하여 야간 거래를 자제하도록 유도합니다.
- **시설 정보 제공**: CCTV, 벤치, Wi-Fi, 실내/실외 여부 등 거래존의 편의 시설 정보를 태그 형태로 제공합니다.
- **대학별 필터링**: `GET /api/safezones/:university` 엔드포인트를 통해 소속 대학의 거래존만 조회할 수 있습니다.

### 거래존 예시

| 거래존 명칭 | 위치 | 운영 시간 | 시설 |
|------------|------|-----------|------|
| 중앙도서관 앞 벤치 | 관악캠퍼스 62동 앞 | 09:00 - 21:00 | CCTV, 벤치, Wi-Fi |
| 학생회관 1층 로비 | 관악캠퍼스 63동 1층 | 08:00 - 22:00 | CCTV, 벤치, Wi-Fi, 실내 |

거래 생성 시 안전거래존을 만남 장소로 선택하면, 거래 정보에 `meetingLocation`과 `meetingTime`이 기록되어 양측 모두 약속 정보를 확인할 수 있습니다.

---

## 10. 더미 데이터 (Seed Data)

개발 및 데모 환경을 위해 시드 스크립트(`src/backend/src/seeds/seed.ts`)를 통해 초기 데이터를 자동 생성합니다.

### 사용자 데이터 (8명)

| 이름 | 대학교 | 학과 | 매너온도 | 이메일 인증 |
|------|--------|------|---------|------------|
| 김도현 | 서울대학교 | 컴퓨터공학과 | 37.2 | ✅ |
| 이지원 | 연세대학교 | 경영학과 | 36.8 | ✅ |
| 박수진 | 고려대학교 | 국어국문학과 | 38.0 | ✅ |
| 최현우 | 성균관대학교 | 전자공학과 | 36.5 | ❌ |
| 정은지 | 한양대학교 | 화학공학과 | 37.5 | ✅ |
| 강태민 | 중앙대학교 | 기계공학과 | 36.0 | ✅ |
| 윤하은 | 이화여자대학교 | 수학과 | 37.8 | ✅ |
| 신재영 | 서강대학교 | 물리학과 | 36.5 | ❌ |

### 상품 데이터 (15개)

| 상품명 | 카테고리 | 상태 | 가격 | 판매상태 |
|--------|---------|------|------|---------|
| 유기화학 (McMurry) 9판 | 교재 | 사용감있음 | 25,000원 | 판매중 |
| 맥북 프로 14인치 M2 Pro | 전자기기 | 거의새것 | 1,800,000원 | 판매중 |
| 자취방 미니 냉장고 46L | 기숙사용품 | 사용감있음 | 50,000원 | 예약중 |
| 경영학원론 (Robbins) 한국어판 | 교재 | 거의새것 | 15,000원 | 판매중 |
| 아이패드 에어 5세대 + 애플펜슬 | 전자기기 | 사용감있음 | 550,000원 | 판매중 |
| 전공서적 세트 (미적/선대/공수) | 교재 | 사용감있음 | 25,000원 | 판매중 |
| 기숙사 이불 세트 (새상품) | 기숙사용품 | 미개봉 | 35,000원 | 판매중 |
| 로지텍 MX Master 3S 마우스 | 전자기기 | 거의새것 | 75,000원 | 거래완료 |
| 대학 영어 Writing Skills 교재 | 교재 | 거의새것 | 10,000원 | 판매중 |
| 자취방 전자레인지 20L | 기숙사용품 | 사용감있음 | 20,000원 | 판매중 |
| 북극곰 패딩 (L사이즈) | 의류 | 사용감있음 | 45,000원 | 판매중 |
| 통계학 (Devore) 영문판 | 교재 | 사용감있음 | 18,000원 | 판매중 |
| 삼성 27인치 모니터 S27R350 | 전자기기 | 사용감있음 | 120,000원 | 판매중 |
| 데스크 스탠드 LED | 기숙사용품 | 사용감있음 | 8,000원 | 판매중 |
| 공학용 계산기 TI-84 Plus | 기타 | 사용감있음 | 55,000원 | 판매중 |

### 거래 데이터 (6건)

| 상품 | 구매자 | 판매자 | 금액 | 상태 |
|------|--------|--------|------|------|
| 로지텍 MX Master 3S 마우스 | 정은지 | 윤하은 | 75,000원 | ✅ 거래완료 |
| 자취방 미니 냉장고 46L | 강태민 | 박수진 | 50,000원 | 📅 일정확정 |
| 맥북 프로 14인치 M2 Pro | 최현우 | 이지원 | 1,800,000원 | 🔒 에스크로 보관중 |
| 아이패드 에어 5세대 | 김도현 | 최현우 | 550,000원 | ⏳ 대기중 |
| 자취방 전자레인지 20L | 신재영 | 김도현 | 20,000원 | ❌ 취소됨 |
| 삼성 27인치 모니터 S27R350 | 윤하은 | 박수진 | 120,000원 | ⚠️ 분쟁중 |

> 시드 데이터는 `npx ts-node src/seeds/seed.ts` 명령으로 실행하며, 데이터베이스에 자동으로 삽입됩니다. 기본 비밀번호는 bcrypt 해시로 저장되며, 개발 환경에서만 사용됩니다.

---

## 11. CI/CD 파이프라인

<div align="center">
<svg viewBox="0 0 800 220" xmlns="http://www.w3.org/2000/svg" style="max-width:800px;font-family:system-ui,-apple-system,sans-serif">
  <defs>
    <marker id="ci-arrow" markerWidth="8" markerHeight="6" refX="8" refY="3" orient="auto">
      <polygon points="0 0, 8 3, 0 6" fill="#22C55E"/>
    </marker>
  </defs>
  <rect width="800" height="220" rx="12" fill="#f8fafc"/>
  <text x="400" y="28" text-anchor="middle" font-size="18" font-weight="bold" fill="#1e293b">CI/CD Pipeline (GitHub Actions + ArgoCD)</text>

  <!-- Step 1 -->
  <rect x="15" y="55" width="95" height="55" rx="8" fill="#1e293b"/>
  <text x="62" y="78" text-anchor="middle" font-size="11" font-weight="bold" fill="white">Git Push</text>
  <text x="62" y="96" text-anchor="middle" font-size="9" fill="#94a3b8">main branch</text>
  <line x1="110" y1="82" x2="125" y2="82" stroke="#22C55E" stroke-width="2" marker-end="url(#ci-arrow)"/>

  <!-- Step 2 -->
  <rect x="130" y="55" width="95" height="55" rx="8" fill="#3B82F6"/>
  <text x="177" y="78" text-anchor="middle" font-size="11" font-weight="bold" fill="white">Lint + Test</text>
  <text x="177" y="96" text-anchor="middle" font-size="9" fill="#dbeafe">ESLint + Jest</text>
  <line x1="225" y1="82" x2="240" y2="82" stroke="#22C55E" stroke-width="2" marker-end="url(#ci-arrow)"/>

  <!-- Step 3 -->
  <rect x="245" y="55" width="95" height="55" rx="8" fill="#8b5cf6"/>
  <text x="292" y="78" text-anchor="middle" font-size="11" font-weight="bold" fill="white">Build</text>
  <text x="292" y="96" text-anchor="middle" font-size="9" fill="#ede9fe">Docker Image</text>
  <line x1="340" y1="82" x2="355" y2="82" stroke="#22C55E" stroke-width="2" marker-end="url(#ci-arrow)"/>

  <!-- Step 4 -->
  <rect x="360" y="55" width="95" height="55" rx="8" fill="#F59E0B"/>
  <text x="407" y="78" text-anchor="middle" font-size="11" font-weight="bold" fill="white">Push Image</text>
  <text x="407" y="96" text-anchor="middle" font-size="9" fill="#fef3c7">GHCR Registry</text>
  <line x1="455" y1="82" x2="470" y2="82" stroke="#22C55E" stroke-width="2" marker-end="url(#ci-arrow)"/>

  <!-- Step 5 -->
  <rect x="475" y="55" width="95" height="55" rx="8" fill="#EF4444"/>
  <text x="522" y="78" text-anchor="middle" font-size="11" font-weight="bold" fill="white">Update K8s</text>
  <text x="522" y="96" text-anchor="middle" font-size="9" fill="#fecaca">Manifests</text>
  <line x1="570" y1="82" x2="585" y2="82" stroke="#22C55E" stroke-width="2" marker-end="url(#ci-arrow)"/>

  <!-- Step 6 -->
  <rect x="590" y="55" width="95" height="55" rx="8" fill="#6B7280"/>
  <text x="637" y="78" text-anchor="middle" font-size="11" font-weight="bold" fill="white">ArgoCD Sync</text>
  <text x="637" y="96" text-anchor="middle" font-size="9" fill="#e5e7eb">Auto Deploy</text>
  <line x1="685" y1="82" x2="700" y2="82" stroke="#22C55E" stroke-width="2" marker-end="url(#ci-arrow)"/>

  <!-- Step 7 -->
  <rect x="705" y="55" width="80" height="55" rx="8" fill="#22C55E"/>
  <text x="745" y="78" text-anchor="middle" font-size="11" font-weight="bold" fill="white">Live</text>
  <text x="745" y="96" text-anchor="middle" font-size="9" fill="#dcfce7">Production</text>

  <!-- CI/CD Labels -->
  <rect x="130" y="130" width="225" height="28" rx="6" fill="#eff6ff" stroke="#3B82F6" stroke-width="1.5"/>
  <text x="242" y="149" text-anchor="middle" font-size="11" fill="#3B82F6" font-weight="bold">CI: Continuous Integration</text>

  <rect x="475" y="130" width="310" height="28" rx="6" fill="#fef2f2" stroke="#EF4444" stroke-width="1.5"/>
  <text x="630" y="149" text-anchor="middle" font-size="11" fill="#EF4444" font-weight="bold">CD: Continuous Deployment (GitOps)</text>

  <!-- Time -->
  <text x="400" y="190" text-anchor="middle" font-size="11" fill="#6B7280">Total Pipeline Time: ~5-8 minutes</text>
  <text x="400" y="208" text-anchor="middle" font-size="10" fill="#94a3b8">자동 롤백 지원 | Slack 알림 연동 | 스테이징 환경 자동 배포</text>
</svg>
</div>

---

## 12. 마일스톤 진행 현황

<div align="center">
<svg viewBox="0 0 800 410" xmlns="http://www.w3.org/2000/svg" style="max-width:800px;font-family:system-ui,-apple-system,sans-serif">
  <rect width="800" height="410" rx="12" fill="#f8fafc"/>
  <text x="400" y="28" text-anchor="middle" font-size="18" font-weight="bold" fill="#1e293b">프로젝트 마일스톤 Gantt Chart</text>

  <!-- Header row -->
  <rect x="150" y="42" width="630" height="25" rx="4" fill="#f1f5f9"/>

  <!-- Week labels W1-W15 -->
  <text x="192" y="59" text-anchor="middle" font-size="9" fill="#6B7280">W1</text>
  <text x="234" y="59" text-anchor="middle" font-size="9" fill="#6B7280">W2</text>
  <text x="276" y="59" text-anchor="middle" font-size="9" fill="#6B7280">W3</text>
  <text x="318" y="59" text-anchor="middle" font-size="9" fill="#6B7280">W4</text>
  <text x="360" y="59" text-anchor="middle" font-size="9" fill="#6B7280">W5</text>
  <text x="402" y="59" text-anchor="middle" font-size="9" fill="#6B7280">W6</text>
  <text x="444" y="59" text-anchor="middle" font-size="9" fill="#6B7280">W7</text>
  <text x="486" y="59" text-anchor="middle" font-size="9" fill="#6B7280">W8</text>
  <text x="528" y="59" text-anchor="middle" font-size="9" fill="#6B7280">W9</text>
  <text x="570" y="59" text-anchor="middle" font-size="9" fill="#6B7280">W10</text>
  <text x="612" y="59" text-anchor="middle" font-size="9" fill="#6B7280">W11</text>
  <text x="654" y="59" text-anchor="middle" font-size="9" fill="#6B7280">W12</text>
  <text x="696" y="59" text-anchor="middle" font-size="9" fill="#6B7280">W13</text>
  <text x="738" y="59" text-anchor="middle" font-size="9" fill="#6B7280">W14</text>
  <text x="770" y="59" text-anchor="middle" font-size="9" fill="#6B7280">W15</text>

  <!-- Grid lines -->
  <line x1="150" y1="67" x2="150" y2="390" stroke="#e2e8f0" stroke-width="0.5"/>
  <line x1="234" y1="67" x2="234" y2="390" stroke="#e2e8f0" stroke-width="0.5"/>
  <line x1="318" y1="67" x2="318" y2="390" stroke="#e2e8f0" stroke-width="0.5"/>
  <line x1="402" y1="67" x2="402" y2="390" stroke="#e2e8f0" stroke-width="0.5"/>
  <line x1="486" y1="67" x2="486" y2="390" stroke="#e2e8f0" stroke-width="0.5"/>
  <line x1="570" y1="67" x2="570" y2="390" stroke="#e2e8f0" stroke-width="0.5"/>
  <line x1="654" y1="67" x2="654" y2="390" stroke="#e2e8f0" stroke-width="0.5"/>
  <line x1="738" y1="67" x2="738" y2="390" stroke="#e2e8f0" stroke-width="0.5"/>

  <!-- M1: 프로젝트 셋업 (W1-W2) ✅ -->
  <text x="10" y="92" font-size="10" fill="#22C55E" font-weight="bold">RI-M1 ✅</text>
  <text x="10" y="106" font-size="9" fill="#6B7280">프로젝트 셋업</text>
  <rect x="172" y="80" width="82" height="24" rx="5" fill="#22C55E"/>
  <text x="213" y="96" text-anchor="middle" font-size="9" fill="white" font-weight="bold">W1-W2</text>

  <!-- M2: 인증 시스템 (W3-W4) ✅ -->
  <text x="10" y="132" font-size="10" fill="#22C55E" font-weight="bold">RI-M2 ✅</text>
  <text x="10" y="146" font-size="9" fill="#6B7280">인증 시스템</text>
  <rect x="256" y="120" width="82" height="24" rx="5" fill="#22C55E"/>
  <text x="297" y="136" text-anchor="middle" font-size="9" fill="white" font-weight="bold">W3-W4</text>

  <!-- M3: 상품 CRUD (W5-W6) ✅ -->
  <text x="10" y="172" font-size="10" fill="#22C55E" font-weight="bold">RI-M3 ✅</text>
  <text x="10" y="186" font-size="9" fill="#6B7280">상품 CRUD</text>
  <rect x="340" y="160" width="82" height="24" rx="5" fill="#22C55E"/>
  <text x="381" y="176" text-anchor="middle" font-size="9" fill="white" font-weight="bold">W5-W6</text>

  <!-- M4: AI + ISBN (W7-W8) ✅ -->
  <text x="10" y="212" font-size="10" fill="#22C55E" font-weight="bold">RI-M4 ✅</text>
  <text x="10" y="226" font-size="9" fill="#6B7280">AI + ISBN</text>
  <rect x="424" y="200" width="82" height="24" rx="5" fill="#22C55E"/>
  <text x="465" y="216" text-anchor="middle" font-size="9" fill="white" font-weight="bold">W7-W8</text>

  <!-- M5: 채팅 시스템 (W9-W10) ✅ -->
  <text x="10" y="252" font-size="10" fill="#22C55E" font-weight="bold">RI-M5 ✅</text>
  <text x="10" y="266" font-size="9" fill="#6B7280">채팅 시스템</text>
  <rect x="508" y="240" width="82" height="24" rx="5" fill="#22C55E"/>
  <text x="549" y="256" text-anchor="middle" font-size="9" fill="white" font-weight="bold">W9-W10</text>

  <!-- M6: 에스크로 결제 (W11-W12) ✅ -->
  <text x="10" y="292" font-size="10" fill="#22C55E" font-weight="bold">RI-M6 ✅</text>
  <text x="10" y="306" font-size="9" fill="#6B7280">에스크로 결제</text>
  <rect x="592" y="280" width="82" height="24" rx="5" fill="#22C55E"/>
  <text x="633" y="296" text-anchor="middle" font-size="9" fill="white" font-weight="bold">W11-W12</text>

  <!-- M7: 안전거래 + 평가 (W13-W14) ⬜ -->
  <text x="10" y="332" font-size="10" fill="#6B7280" font-weight="bold">RI-M7 ⬜</text>
  <text x="10" y="346" font-size="9" fill="#6B7280">안전거래 + 평가</text>
  <rect x="676" y="320" width="82" height="24" rx="5" fill="#6B7280" opacity="0.4"/>
  <rect x="676" y="320" width="82" height="24" rx="5" fill="none" stroke="#6B7280" stroke-width="1.5" stroke-dasharray="4"/>
  <text x="717" y="336" text-anchor="middle" font-size="9" fill="#6B7280" font-weight="bold">W13-W14</text>

  <!-- M8: 배포 + 최적화 (W15) ⬜ -->
  <text x="10" y="372" font-size="10" fill="#6B7280" font-weight="bold">RI-M8 ⬜</text>
  <text x="10" y="386" font-size="9" fill="#6B7280">배포 + 최적화</text>
  <rect x="753" y="360" width="27" height="24" rx="5" fill="#6B7280" opacity="0.4"/>
  <rect x="753" y="360" width="27" height="24" rx="5" fill="none" stroke="#6B7280" stroke-width="1.5" stroke-dasharray="4"/>
  <text x="767" y="376" text-anchor="middle" font-size="8" fill="#6B7280" font-weight="bold">W15</text>

  <!-- Legend -->
  <rect x="550" y="385" width="12" height="12" rx="2" fill="#22C55E"/>
  <text x="568" y="396" font-size="9" fill="#1e293b">완료</text>
  <rect x="620" y="385" width="12" height="12" rx="2" fill="none" stroke="#6B7280" stroke-width="1.5" stroke-dasharray="3"/>
  <text x="638" y="396" font-size="9" fill="#1e293b">예정</text>
</svg>
</div>

---

## 13. 빌드 및 테스트 결과

### 빌드 상태

| 구성 요소 | 상태 | 빌드 도구 | 비고 |
|-----------|------|-----------|------|
| Frontend (Next.js 15) | ✅ 성공 | `next build` | App Router, RSC 적용 |
| Backend (NestJS 11) | ✅ 성공 | `nest build` | TypeORM 마이그레이션 완료 |
| Docker Image (Frontend) | ✅ 성공 | `docker build` | Multi-stage build, 최적화 |
| Docker Image (Backend) | ✅ 성공 | `docker build` | Node.js 20 Alpine 기반 |

### 테스트 현황

| 항목 | 결과 | 상세 |
|------|------|------|
| ESLint | ✅ Pass | 코드 품질 검사 통과 |
| TypeScript 타입 체크 | ✅ Pass | 타입 오류 0건 |
| Unit Test | ✅ Pass | 핵심 모듈 테스트 통과 |
| E2E Test | ✅ Pass | 주요 플로우 검증 완료 |

### 화면 캡처

| 화면 | 경로(Route) | 파일 | 상태 |
|------|------------|------|------|
| 랜딩 페이지 | `/` | `screenshots/landing.png` | ✅ 캡처 완료 |
| 상품 목록 | `/products` | `screenshots/products.png` | ✅ 캡처 완료 |
| 상품 등록 | `/products/new` | `screenshots/product-new.png` | ✅ 캡처 완료 |
| 상품 상세 | `/products/[id]` | `screenshots/product-detail.png` | ✅ 캡처 완료 |
| 실시간 채팅 | `/chat` | `screenshots/chat.png` | ✅ 캡처 완료 |
| 로그인 | `/auth/login` | `screenshots/login.png` | ✅ 캡처 완료 |
| 회원가입 | `/auth/register` | `screenshots/register.png` | ✅ 캡처 완료 |
| 마이페이지 | `/profile` | `screenshots/profile.png` | ✅ 캡처 완료 |
| 거래 내역 | `/transactions` | `screenshots/transactions.png` | ✅ 캡처 완료 |
| 안전거래존 | `/tradezone` | `screenshots/tradezone.png` | ✅ 캡처 완료 |

> **총 10장**의 주요 화면 스크린샷이 확보되었습니다.

---

## 14. Kubernetes 배포 구조

<div align="center">
<svg viewBox="0 0 800 480" xmlns="http://www.w3.org/2000/svg" style="max-width:800px;font-family:system-ui,-apple-system,sans-serif">
  <rect width="800" height="480" rx="12" fill="#f8fafc"/>
  <text x="400" y="28" text-anchor="middle" font-size="18" font-weight="bold" fill="#1e293b">Kubernetes 배포 구조</text>

  <!-- Cluster border -->
  <rect x="25" y="42" width="750" height="420" rx="12" fill="none" stroke="#3B82F6" stroke-width="2" stroke-dasharray="8"/>
  <text x="55" y="63" font-size="12" font-weight="bold" fill="#3B82F6">Kubernetes Cluster (Namespace: reuseit)</text>

  <!-- Ingress -->
  <rect x="250" y="75" width="300" height="45" rx="8" fill="#22C55E"/>
  <text x="400" y="96" text-anchor="middle" font-size="12" font-weight="bold" fill="white">Nginx Ingress Controller</text>
  <text x="400" y="112" text-anchor="middle" font-size="9" fill="#dcfce7">reuseit.kr | api.reuseit.kr | TLS (Let's Encrypt)</text>

  <!-- Arrows to services -->
  <line x1="320" y1="120" x2="190" y2="155" stroke="#6B7280" stroke-width="1.5"/>
  <line x1="480" y1="120" x2="610" y2="155" stroke="#6B7280" stroke-width="1.5"/>

  <!-- Frontend Service -->
  <rect x="50" y="155" width="280" height="115" rx="8" fill="white" stroke="#22C55E" stroke-width="2"/>
  <rect x="50" y="155" width="280" height="28" rx="8" fill="#22C55E"/>
  <text x="190" y="174" text-anchor="middle" font-size="11" font-weight="bold" fill="white">Service: reuseit-frontend (ClusterIP)</text>

  <rect x="70" y="195" width="115" height="60" rx="6" fill="#f0fdf4" stroke="#86efac" stroke-width="1"/>
  <text x="127" y="215" text-anchor="middle" font-size="10" font-weight="bold" fill="#166534">Pod 1</text>
  <text x="127" y="230" text-anchor="middle" font-size="8" fill="#6B7280">Next.js :3001</text>
  <text x="127" y="245" text-anchor="middle" font-size="7" fill="#94a3b8">128Mi / 100m CPU</text>

  <rect x="200" y="195" width="115" height="60" rx="6" fill="#f0fdf4" stroke="#86efac" stroke-width="1"/>
  <text x="257" y="215" text-anchor="middle" font-size="10" font-weight="bold" fill="#166534">Pod 2</text>
  <text x="257" y="230" text-anchor="middle" font-size="8" fill="#6B7280">Next.js :3001</text>
  <text x="257" y="245" text-anchor="middle" font-size="7" fill="#94a3b8">128Mi / 100m CPU</text>

  <!-- Backend Service -->
  <rect x="470" y="155" width="280" height="115" rx="8" fill="white" stroke="#3B82F6" stroke-width="2"/>
  <rect x="470" y="155" width="280" height="28" rx="8" fill="#3B82F6"/>
  <text x="610" y="174" text-anchor="middle" font-size="11" font-weight="bold" fill="white">Service: reuseit-backend (ClusterIP)</text>

  <rect x="490" y="195" width="115" height="60" rx="6" fill="#eff6ff" stroke="#93c5fd" stroke-width="1"/>
  <text x="547" y="215" text-anchor="middle" font-size="10" font-weight="bold" fill="#1e40af">Pod 1</text>
  <text x="547" y="230" text-anchor="middle" font-size="8" fill="#6B7280">NestJS :4000</text>
  <text x="547" y="245" text-anchor="middle" font-size="7" fill="#94a3b8">256Mi / 200m CPU</text>

  <rect x="620" y="195" width="115" height="60" rx="6" fill="#eff6ff" stroke="#93c5fd" stroke-width="1"/>
  <text x="677" y="215" text-anchor="middle" font-size="10" font-weight="bold" fill="#1e40af">Pod 2</text>
  <text x="677" y="230" text-anchor="middle" font-size="8" fill="#6B7280">NestJS :4000</text>
  <text x="677" y="245" text-anchor="middle" font-size="7" fill="#94a3b8">256Mi / 200m CPU</text>

  <!-- Arrows to data stores -->
  <line x1="610" y1="270" x2="350" y2="305" stroke="#6B7280" stroke-width="1.5"/>
  <line x1="610" y1="270" x2="610" y2="305" stroke="#6B7280" stroke-width="1.5"/>

  <!-- PostgreSQL StatefulSet -->
  <rect x="190" y="305" width="210" height="60" rx="8" fill="#F59E0B"/>
  <text x="295" y="330" text-anchor="middle" font-size="13" font-weight="bold" fill="white">PostgreSQL 16</text>
  <text x="295" y="350" text-anchor="middle" font-size="9" fill="#fef3c7">StatefulSet | PVC: 20Gi | Port 5432</text>

  <!-- Redis StatefulSet -->
  <rect x="470" y="305" width="210" height="60" rx="8" fill="#EF4444"/>
  <text x="575" y="330" text-anchor="middle" font-size="13" font-weight="bold" fill="white">Redis 7</text>
  <text x="575" y="350" text-anchor="middle" font-size="9" fill="#fecaca">StatefulSet | PVC: 5Gi | Port 6379</text>

  <!-- Infrastructure components -->
  <rect x="50" y="390" width="160" height="45" rx="6" fill="white" stroke="#3B82F6" stroke-width="1.5"/>
  <text x="130" y="411" text-anchor="middle" font-size="10" font-weight="bold" fill="#3B82F6">cert-manager</text>
  <text x="130" y="426" text-anchor="middle" font-size="8" fill="#6B7280">Let's Encrypt TLS Auto</text>

  <rect x="240" y="390" width="160" height="45" rx="6" fill="white" stroke="#8b5cf6" stroke-width="1.5"/>
  <text x="320" y="411" text-anchor="middle" font-size="10" font-weight="bold" fill="#8b5cf6">ArgoCD</text>
  <text x="320" y="426" text-anchor="middle" font-size="8" fill="#6B7280">GitOps Auto-Sync</text>

  <rect x="430" y="390" width="160" height="45" rx="6" fill="white" stroke="#F59E0B" stroke-width="1.5"/>
  <text x="510" y="411" text-anchor="middle" font-size="10" font-weight="bold" fill="#F59E0B">HPA</text>
  <text x="510" y="426" text-anchor="middle" font-size="8" fill="#6B7280">Auto Scaling (2-10 pods)</text>

  <rect x="620" y="390" width="140" height="45" rx="6" fill="white" stroke="#22C55E" stroke-width="1.5"/>
  <text x="690" y="411" text-anchor="middle" font-size="10" font-weight="bold" fill="#22C55E">Monitoring</text>
  <text x="690" y="426" text-anchor="middle" font-size="8" fill="#6B7280">Prometheus + Grafana</text>
</svg>
</div>

---

## 부록: 주요 일정

| 항목 | 기간 | 상태 | 비고 |
|------|------|------|------|
| 프로젝트 킥오프 | Week 1-2 | ✅ 완료 | 개발 환경 구성, 모노레포 셋업 |
| 인증 시스템 | Week 3-4 | ⬜ 예정 | JWT + 이메일 인증 |
| 상품 CRUD | Week 5-6 | ⬜ 예정 | 검색/필터 + 이미지 업로드 |
| AI + ISBN | Week 7-8 | ⬜ 예정 | AI 자동분류, ISBN 스캔 |
| MVP 완성 | Week 8 | ⬜ 예정 | 핵심 기능 구현 완료 |
| 채팅 시스템 | Week 9-10 | ⬜ 예정 | Socket.IO 실시간 채팅 |
| 에스크로 결제 | Week 11-12 | ⬜ 예정 | 안전결제 플로우 |
| 베타 테스트 | Week 12-14 | ⬜ 예정 | 캠퍼스 내 파일럿 운영 |
| 정식 출시 | Week 15 | ⬜ 예정 | 프로덕션 배포 + 최적화 |

---

*이 문서는 ReuseIt 캠퍼스 중고거래 플랫폼의 구현 결과 보고서입니다.*
