import { DataSource } from 'typeorm';
import { User } from '../users/entities/user.entity';
import {
  Product,
  ProductCategory,
  ProductCondition,
  ProductStatus,
} from '../products/entities/product.entity';
import {
  Transaction,
  TransactionStatus,
} from '../transactions/entities/transaction.entity';

const DEFAULT_PASSWORD_HASH =
  '$2b$12$LJ3m4ys3Lk8nReq5GvJJdeZhBWLVJaGGOqe5aP5bU9OTBbCzBpXCm';

async function seed() {
  const dataSource = new DataSource({
    type: 'postgres',
    host: process.env.DB_HOST || 'localhost',
    port: parseInt(process.env.DB_PORT || '5433', 10),
    username: process.env.DB_USERNAME || 'reuseit',
    password: process.env.DB_PASSWORD || 'reuseit_password',
    database: process.env.DB_NAME || 'reuseit',
    entities: [User, Product, Transaction],
    synchronize: true,
  });

  try {
    await dataSource.initialize();
    console.log('[Seed] 데이터베이스 연결 성공');

    const userRepo = dataSource.getRepository(User);
    const productRepo = dataSource.getRepository(Product);
    const transactionRepo = dataSource.getRepository(Transaction);

    // ── Users ──────────────────────────────────────────────
    console.log('[Seed] 사용자 데이터 생성 중...');
    const users = await userRepo.save([
      {
        email: 'kim.dohyun@snu.ac.kr',
        password: DEFAULT_PASSWORD_HASH,
        name: '김도현',
        university: '서울대학교',
        department: '컴퓨터공학과',
        mannerScore: 37.2,
        isEmailVerified: true,
        isActive: true,
      },
      {
        email: 'lee.jiwon@yonsei.ac.kr',
        password: DEFAULT_PASSWORD_HASH,
        name: '이지원',
        university: '연세대학교',
        department: '경영학과',
        mannerScore: 36.8,
        isEmailVerified: true,
        isActive: true,
      },
      {
        email: 'park.sujin@korea.ac.kr',
        password: DEFAULT_PASSWORD_HASH,
        name: '박수진',
        university: '고려대학교',
        department: '국어국문학과',
        mannerScore: 38.0,
        isEmailVerified: true,
        isActive: true,
      },
      {
        email: 'choi.hyunwoo@skku.edu',
        password: DEFAULT_PASSWORD_HASH,
        name: '최현우',
        university: '성균관대학교',
        department: '전자공학과',
        mannerScore: 36.5,
        isEmailVerified: false,
        isActive: true,
      },
      {
        email: 'jung.eunji@hanyang.ac.kr',
        password: DEFAULT_PASSWORD_HASH,
        name: '정은지',
        university: '한양대학교',
        department: '화학공학과',
        mannerScore: 37.5,
        isEmailVerified: true,
        isActive: true,
      },
      {
        email: 'kang.taemin@cau.ac.kr',
        password: DEFAULT_PASSWORD_HASH,
        name: '강태민',
        university: '중앙대학교',
        department: '기계공학과',
        mannerScore: 36.0,
        isEmailVerified: true,
        isActive: true,
      },
      {
        email: 'yoon.haeun@ewha.ac.kr',
        password: DEFAULT_PASSWORD_HASH,
        name: '윤하은',
        university: '이화여자대학교',
        department: '수학과',
        mannerScore: 37.8,
        isEmailVerified: true,
        isActive: true,
      },
      {
        email: 'shin.jaeyoung@sogang.ac.kr',
        password: DEFAULT_PASSWORD_HASH,
        name: '신재영',
        university: '서강대학교',
        department: '물리학과',
        mannerScore: 36.5,
        isEmailVerified: false,
        isActive: true,
      },
    ]);
    console.log(`[Seed] 사용자 ${users.length}명 생성 완료`);

    // ── Products ───────────────────────────────────────────
    console.log('[Seed] 상품 데이터 생성 중...');
    const products = await productRepo.save([
      {
        title: '유기화학 (McMurry) 9판',
        description: '한 학기 사용했습니다. 밑줄 약간 있지만 상태 양호합니다. 서울대 화학과 전공 교재입니다.',
        price: 25000,
        category: ProductCategory.BOOKS,
        condition: ProductCondition.USED,
        status: ProductStatus.AVAILABLE,
        images: ['/uploads/products/organic-chem-1.jpg', '/uploads/products/organic-chem-2.jpg'],
        isbn: '9781305080485',
        sellerId: users[0].id,
        viewCount: 45,
        likeCount: 8,
      },
      {
        title: '맥북 프로 14인치 M2 Pro (2023)',
        description: '졸업으로 인해 판매합니다. 배터리 사이클 120회, 외관 깨끗합니다. 충전기, 박스 포함.',
        price: 1800000,
        category: ProductCategory.ELECTRONICS,
        condition: ProductCondition.LIKE_NEW,
        status: ProductStatus.AVAILABLE,
        images: ['/uploads/products/macbook-1.jpg', '/uploads/products/macbook-2.jpg'],
        sellerId: users[1].id,
        viewCount: 234,
        likeCount: 56,
      },
      {
        title: '자취방 미니 냉장고 46L',
        description: '기숙사에서 1년 사용한 미니 냉장고입니다. 정상 작동합니다. 직거래만 가능합니다.',
        price: 50000,
        category: ProductCategory.DORM,
        condition: ProductCondition.USED,
        status: ProductStatus.RESERVED,
        images: ['/uploads/products/mini-fridge-1.jpg'],
        sellerId: users[2].id,
        viewCount: 67,
        likeCount: 12,
      },
      {
        title: '경영학원론 (Robbins) 한국어판',
        description: '교수님 은퇴로 더 이상 사용하지 않는 교재입니다. 깨끗한 상태.',
        price: 15000,
        category: ProductCategory.BOOKS,
        condition: ProductCondition.LIKE_NEW,
        status: ProductStatus.AVAILABLE,
        images: ['/uploads/products/management-book-1.jpg'],
        isbn: '9788963542713',
        sellerId: users[1].id,
        viewCount: 23,
        likeCount: 4,
      },
      {
        title: '아이패드 에어 5세대 + 애플펜슬 2세대',
        description: '필기용으로 사용했습니다. 케이스, 펜슬, 박스 모두 포함. 화면 깨끗합니다.',
        price: 550000,
        category: ProductCategory.ELECTRONICS,
        condition: ProductCondition.USED,
        status: ProductStatus.AVAILABLE,
        images: ['/uploads/products/ipad-air-1.jpg', '/uploads/products/ipad-air-2.jpg'],
        sellerId: users[3].id,
        viewCount: 189,
        likeCount: 42,
      },
      {
        title: '전공서적 세트 (미적분학, 선형대수학, 공업수학)',
        description: '공대 기초 수학 교재 3권 세트입니다. 각각 구매 시 1만원씩.',
        price: 25000,
        category: ProductCategory.BOOKS,
        condition: ProductCondition.USED,
        status: ProductStatus.AVAILABLE,
        images: ['/uploads/products/math-books-1.jpg'],
        sellerId: users[4].id,
        viewCount: 56,
        likeCount: 9,
      },
      {
        title: '기숙사 이불 세트 (새상품)',
        description: '기숙사 입사 준비했다가 자취로 변경해서 판매합니다. 미개봉 새상품.',
        price: 35000,
        category: ProductCategory.DORM,
        condition: ProductCondition.NEW,
        status: ProductStatus.AVAILABLE,
        images: ['/uploads/products/bedding-set-1.jpg'],
        sellerId: users[5].id,
        viewCount: 34,
        likeCount: 6,
      },
      {
        title: '로지텍 MX Master 3S 마우스',
        description: '개봉 후 일주일 사용. 손에 안 맞아서 판매합니다.',
        price: 75000,
        category: ProductCategory.ELECTRONICS,
        condition: ProductCondition.LIKE_NEW,
        status: ProductStatus.SOLD,
        images: ['/uploads/products/mx-master-1.jpg'],
        sellerId: users[6].id,
        viewCount: 98,
        likeCount: 15,
      },
      {
        title: '대학 영어 Writing Skills 교재',
        description: '영어 교양 수업 교재입니다. 필기 없고 깨끗합니다.',
        price: 10000,
        category: ProductCategory.BOOKS,
        condition: ProductCondition.LIKE_NEW,
        status: ProductStatus.AVAILABLE,
        images: ['/uploads/products/english-writing-1.jpg'],
        isbn: '9780134053264',
        sellerId: users[7].id,
        viewCount: 18,
        likeCount: 2,
      },
      {
        title: '자취방 전자레인지 20L',
        description: '2년 사용한 전자레인지입니다. 데우기 기능 잘 됩니다. 신림역 직거래.',
        price: 20000,
        category: ProductCategory.DORM,
        condition: ProductCondition.USED,
        status: ProductStatus.AVAILABLE,
        images: ['/uploads/products/microwave-1.jpg'],
        sellerId: users[0].id,
        viewCount: 41,
        likeCount: 5,
      },
      {
        title: '북극곰 패딩 (L사이즈)',
        description: '작년 겨울 몇 번 입었습니다. 세탁 완료 상태로 드립니다.',
        price: 45000,
        category: ProductCategory.CLOTHING,
        condition: ProductCondition.USED,
        status: ProductStatus.AVAILABLE,
        images: ['/uploads/products/padding-1.jpg'],
        sellerId: users[3].id,
        viewCount: 72,
        likeCount: 11,
      },
      {
        title: '통계학 (Devore) 영문판',
        description: '통계학 전공 교재입니다. 형광펜 사용 흔적이 있습니다.',
        price: 18000,
        category: ProductCategory.BOOKS,
        condition: ProductCondition.USED,
        status: ProductStatus.AVAILABLE,
        images: ['/uploads/products/statistics-book-1.jpg'],
        isbn: '9781305251809',
        sellerId: users[6].id,
        viewCount: 29,
        likeCount: 3,
      },
      {
        title: '삼성 27인치 모니터 S27R350',
        description: '화면 깨끗하고 정상작동합니다. HDMI 케이블 포함. 관악구 직거래.',
        price: 120000,
        category: ProductCategory.ELECTRONICS,
        condition: ProductCondition.USED,
        status: ProductStatus.AVAILABLE,
        images: ['/uploads/products/monitor-1.jpg', '/uploads/products/monitor-2.jpg'],
        sellerId: users[2].id,
        viewCount: 156,
        likeCount: 28,
      },
      {
        title: '데스크 스탠드 LED',
        description: '기숙사 퇴소하면서 판매합니다. 밝기 조절 3단계.',
        price: 8000,
        category: ProductCategory.DORM,
        condition: ProductCondition.USED,
        status: ProductStatus.AVAILABLE,
        images: ['/uploads/products/desk-lamp-1.jpg'],
        sellerId: users[5].id,
        viewCount: 15,
        likeCount: 1,
      },
      {
        title: '공학용 계산기 TI-84 Plus',
        description: '공대생 필수 공학용 계산기입니다. 배터리 새것으로 교체 완료.',
        price: 55000,
        category: ProductCategory.ETC,
        condition: ProductCondition.USED,
        status: ProductStatus.AVAILABLE,
        images: ['/uploads/products/calculator-1.jpg'],
        sellerId: users[4].id,
        viewCount: 88,
        likeCount: 14,
      },
    ]);
    console.log(`[Seed] 상품 ${products.length}개 생성 완료`);

    // ── Transactions ───────────────────────────────────────
    console.log('[Seed] 거래 데이터 생성 중...');
    const transactions = await transactionRepo.save([
      {
        productId: products[7].id, // MX Master 마우스 (sold)
        buyerId: users[4].id,
        sellerId: users[6].id,
        amount: 75000,
        status: TransactionStatus.COMPLETED,
        meetingLocation: '연세대학교 중앙도서관 1층',
        meetingTime: new Date('2026-03-15T14:00:00'),
        buyerNote: '깨끗한 상태면 좋겠습니다.',
        sellerNote: '네, 거의 새것과 동일합니다.',
      },
      {
        productId: products[2].id, // 미니 냉장고 (reserved)
        buyerId: users[5].id,
        sellerId: users[2].id,
        amount: 50000,
        status: TransactionStatus.MEETING_SCHEDULED,
        meetingLocation: '고려대학교 정문 앞 CU',
        meetingTime: new Date('2026-03-28T11:00:00'),
        buyerNote: '직접 보고 구매하고 싶습니다.',
      },
      {
        productId: products[1].id, // 맥북 프로
        buyerId: users[3].id,
        sellerId: users[1].id,
        amount: 1800000,
        status: TransactionStatus.ESCROW_HELD,
        escrowId: 'ESC-2026-0001',
        buyerNote: '배터리 상태와 키보드 상태 확인 후 구매하겠습니다.',
        sellerNote: '배터리 건강도 92% 입니다. 키보드 완벽합니다.',
      },
      {
        productId: products[4].id, // 아이패드 에어
        buyerId: users[0].id,
        sellerId: users[3].id,
        amount: 550000,
        status: TransactionStatus.PENDING,
        buyerNote: '혹시 가격 네고 가능할까요?',
      },
      {
        productId: products[9].id, // 전자레인지
        buyerId: users[7].id,
        sellerId: users[0].id,
        amount: 20000,
        status: TransactionStatus.CANCELLED,
        buyerNote: '죄송합니다. 다른 곳에서 구매했습니다.',
      },
      {
        productId: products[12].id, // 삼성 모니터
        buyerId: users[6].id,
        sellerId: users[2].id,
        amount: 120000,
        status: TransactionStatus.DISPUTED,
        meetingLocation: '서울대입구역 3번출구',
        meetingTime: new Date('2026-03-20T16:00:00'),
        buyerNote: '화면에 미세한 흠집이 있어서 환불 요청합니다.',
        sellerNote: '거래 전에 사진으로 보여드렸던 상태 그대로입니다.',
      },
    ]);
    console.log(`[Seed] 거래 ${transactions.length}개 생성 완료`);

    console.log('[Seed] ReuseIt 시드 데이터 삽입 완료!');
  } catch (error) {
    console.error('[Seed] 시드 실행 중 오류 발생:', error);
    process.exit(1);
  } finally {
    await dataSource.destroy();
    console.log('[Seed] 데이터베이스 연결 종료');
  }
}

seed();
