const { chromium } = require('playwright');

(async () => {
  const browser = await chromium.launch({ headless: true });

  const desktop = await browser.newContext({
    viewport: { width: 1440, height: 900 },
    locale: 'ko-KR',
  });

  const BASE = 'http://localhost:3333';
  const DIR = '/Users/ywlee/reuseit/docs/screenshots';
  let count = 0;

  async function capture(ctx, url, name, opts = {}) {
    try {
      const page = await ctx.newPage();
      await page.goto(`${BASE}${url}`, { waitUntil: 'networkidle', timeout: 15000 });
      await page.waitForTimeout(300);

      // Execute any pre-capture actions
      if (opts.action) await opts.action(page);
      if (opts.wait) await page.waitForTimeout(opts.wait);

      await page.screenshot({
        path: `${DIR}/${name}.png`,
        fullPage: opts.fullPage || false,
      });
      count++;
      console.log(`  [${count}] OK: ${name}`);
      await page.close();
    } catch (e) {
      console.log(`  ERR: ${name} - ${e.message.substring(0, 100)}`);
    }
  }

  // ─── Desktop Captures ───────────────────────────────
  console.log('=== Desktop Screenshots ===\n');

  // 1. 메인 페이지
  await capture(desktop, '/', '01_메인_히어로');
  await capture(desktop, '/', '02_메인_전체', { fullPage: true });

  // 2. 메인 - 카테고리 영역 스크롤
  await capture(desktop, '/', '03_메인_카테고리영역', {
    action: async (p) => await p.evaluate(() => window.scrollTo(0, 500))
  });

  // 3. 메인 - 상품 그리드 영역
  await capture(desktop, '/', '04_메인_상품그리드', {
    action: async (p) => await p.evaluate(() => window.scrollTo(0, 900))
  });

  // 4. 로그인
  await capture(desktop, '/login', '05_로그인_폼');

  // 5. 로그인 - 입력 상태
  await capture(desktop, '/login', '06_로그인_입력중', {
    action: async (p) => {
      await p.fill('input[type="email"], input[placeholder*="university"]', 'student@korea.ac.kr');
      await p.fill('input[type="password"]', '••••••••');
    }
  });

  // 6. 회원가입
  await capture(desktop, '/register', '07_회원가입_폼');
  await capture(desktop, '/register', '08_회원가입_전체', { fullPage: true });

  // 7. 상품 목록
  await capture(desktop, '/products', '09_상품목록_전체뷰');
  await capture(desktop, '/products', '10_상품목록_전체', { fullPage: true });

  // 8. 상품 목록 - 필터 영역 클로즈업
  await capture(desktop, '/products', '11_상품목록_필터사이드바', {
    action: async (p) => {
      await p.evaluate(() => {
        const el = document.querySelector('aside') || document.querySelector('[class*="sidebar"]');
        if (el) el.scrollIntoView();
      });
    }
  });

  // 9. 상품 상세
  await capture(desktop, '/products/1', '12_상품상세_상단');
  await capture(desktop, '/products/1', '13_상품상세_전체', { fullPage: true });

  // 10. 상품 상세 - 판매자 정보 영역
  await capture(desktop, '/products/1', '14_상품상세_판매자정보', {
    action: async (p) => await p.evaluate(() => window.scrollTo(0, 400))
  });

  // 11. 상품 상세 - 하단 추천 영역
  await capture(desktop, '/products/1', '15_상품상세_추천상품', {
    action: async (p) => await p.evaluate(() => window.scrollTo(0, 999))
  });

  // 12. 상품 등록
  await capture(desktop, '/products/new', '16_상품등록_폼');
  await capture(desktop, '/products/new', '17_상품등록_전체', { fullPage: true });

  // 13. 채팅
  await capture(desktop, '/chat', '18_채팅_목록');

  // 14. 마이페이지
  await capture(desktop, '/mypage', '19_마이페이지_프로필');
  await capture(desktop, '/mypage', '20_마이페이지_전체', { fullPage: true });

  // 15. 검색 결과
  await capture(desktop, '/search?q=교재', '21_검색_결과');
  await capture(desktop, '/search?q=노트북', '22_검색_노트북');

  // 16. 커뮤니티
  await capture(desktop, '/community', '23_커뮤니티_메인');

  // 17. 관리자 대시보드
  await capture(desktop, '/admin', '24_관리자_대시보드');
  await capture(desktop, '/admin', '25_관리자_전체', { fullPage: true });

  // 18. 관리자 - 차트 영역
  await capture(desktop, '/admin', '26_관리자_차트', {
    action: async (p) => await p.evaluate(() => window.scrollTo(0, 400))
  });

  // 19. 관리자 - 테이블 영역
  await capture(desktop, '/admin', '27_관리자_테이블', {
    action: async (p) => await p.evaluate(() => window.scrollTo(0, 800))
  });

  // ─── NEW PAGES ──────────────────────────────────────

  // 20. 거래 후기 작성
  await capture(desktop, '/products/1/review', '28_거래후기_작성');
  await capture(desktop, '/products/1/review', '29_거래후기_전체', { fullPage: true });

  // 21. 에스크로 결제
  await capture(desktop, '/products/1/payment', '30_결제_페이지');
  await capture(desktop, '/products/1/payment', '31_결제_전체', { fullPage: true });

  // 22. 알림
  await capture(desktop, '/notifications', '32_알림_목록');
  await capture(desktop, '/notifications', '33_알림_전체', { fullPage: true });

  // 23. 설정
  await capture(desktop, '/settings', '34_설정_프로필');
  await capture(desktop, '/settings', '35_설정_전체', { fullPage: true });

  // 24. 설정 하단 (알림/계정)
  await capture(desktop, '/settings', '36_설정_알림토글', {
    action: async (p) => await p.evaluate(() => window.scrollTo(0, 600))
  });

  // 25. 캠퍼스 거래존
  await capture(desktop, '/trade-zone', '37_거래존_지도');
  await capture(desktop, '/trade-zone', '38_거래존_전체', { fullPage: true });

  // 26. 신고 페이지
  await capture(desktop, '/report', '39_신고_페이지');
  await capture(desktop, '/report', '40_신고_전체', { fullPage: true });

  // 27. 이메일 인증 완료
  await capture(desktop, '/verify', '41_이메일인증_완료');

  // 28. 판매 완료 내역
  await capture(desktop, '/mypage/sold', '42_판매완료_내역');
  await capture(desktop, '/mypage/sold', '43_판매완료_전체', { fullPage: true });

  // 29. 무료나눔
  await capture(desktop, '/community/free', '44_무료나눔_목록');
  await capture(desktop, '/community/free', '45_무료나눔_전체', { fullPage: true });

  // 30. ISBN 교재 검색
  await capture(desktop, '/isbn', '46_ISBN_교재검색');
  await capture(desktop, '/isbn', '47_ISBN_전체', { fullPage: true });

  // 31. ESG 환경 리포트
  await capture(desktop, '/eco', '48_ESG_환경리포트');
  await capture(desktop, '/eco', '49_ESG_전체', { fullPage: true });

  await desktop.close();

  // ─── Mobile Captures ────────────────────────────────
  console.log('\n=== Mobile Screenshots ===\n');

  const mobile = await browser.newContext({
    viewport: { width: 390, height: 844 },
    locale: 'ko-KR',
    isMobile: true,
  });

  await capture(mobile, '/', '50_모바일_메인', { fullPage: true });
  await capture(mobile, '/login', '51_모바일_로그인');
  await capture(mobile, '/register', '52_모바일_회원가입', { fullPage: true });
  await capture(mobile, '/products', '53_모바일_상품목록', { fullPage: true });
  await capture(mobile, '/products/1', '54_모바일_상품상세', { fullPage: true });
  await capture(mobile, '/chat', '55_모바일_채팅');
  await capture(mobile, '/mypage', '56_모바일_마이페이지', { fullPage: true });
  await capture(mobile, '/admin', '57_모바일_관리자', { fullPage: true });
  await capture(mobile, '/notifications', '58_모바일_알림');
  await capture(mobile, '/products/1/payment', '59_모바일_결제', { fullPage: true });
  await capture(mobile, '/eco', '60_모바일_ESG리포트', { fullPage: true });

  await mobile.close();
  await browser.close();
  console.log(`\n=== Total: ${count} screenshots captured ===`);
})();
