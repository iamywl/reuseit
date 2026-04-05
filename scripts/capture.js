const { chromium } = require('playwright');

(async () => {
  const browser = await chromium.launch({ headless: true });
  const context = await browser.newContext({
    viewport: { width: 1440, height: 900 },
    locale: 'ko-KR',
  });

  const pages = [
    { url: '/', name: '01_메인페이지', desc: '메인 페이지 - 상품 피드' },
    { url: '/', name: '01_메인페이지_풀', desc: '메인 페이지 전체', fullPage: true },
    { url: '/login', name: '02_로그인', desc: '로그인 페이지' },
    { url: '/register', name: '03_회원가입', desc: '회원가입 페이지' },
    { url: '/products', name: '04_상품목록', desc: '상품 목록 페이지' },
    { url: '/products', name: '04_상품목록_풀', desc: '상품 목록 전체', fullPage: true },
    { url: '/products/1', name: '05_상품상세', desc: '상품 상세 페이지' },
    { url: '/products/1', name: '05_상품상세_풀', desc: '상품 상세 전체', fullPage: true },
    { url: '/products/new', name: '06_상품등록', desc: '상품 등록 페이지' },
    { url: '/products/new', name: '06_상품등록_풀', desc: '상품 등록 전체', fullPage: true },
    { url: '/chat', name: '07_채팅', desc: '채팅 페이지' },
    { url: '/mypage', name: '08_마이페이지', desc: '마이페이지' },
    { url: '/mypage', name: '08_마이페이지_풀', desc: '마이페이지 전체', fullPage: true },
    { url: '/search?q=교재', name: '09_검색결과', desc: '검색 결과 페이지' },
    { url: '/community', name: '10_커뮤니티', desc: '커뮤니티 페이지' },
    { url: '/admin', name: '11_관리자대시보드', desc: '관리자 대시보드' },
    { url: '/admin', name: '11_관리자대시보드_풀', desc: '관리자 대시보드 전체', fullPage: true },
  ];

  // Mobile captures
  const mobilePages = [
    { url: '/', name: '12_모바일_메인', desc: '모바일 메인 페이지' },
    { url: '/login', name: '13_모바일_로그인', desc: '모바일 로그인' },
    { url: '/products', name: '14_모바일_상품목록', desc: '모바일 상품 목록' },
    { url: '/chat', name: '15_모바일_채팅', desc: '모바일 채팅' },
  ];

  const BASE = 'http://localhost:3333';
  const DIR = '/Users/ywlee/reuseit/docs/screenshots';

  console.log('=== Desktop Screenshots ===');
  for (const p of pages) {
    try {
      const page = await context.newPage();
      await page.goto(`${BASE}${p.url}`, { waitUntil: 'networkidle', timeout: 15000 });
      await page.waitForTimeout(500);
      const path = `${DIR}/${p.name}.png`;
      await page.screenshot({ path, fullPage: p.fullPage || false });
      console.log(`  OK: ${p.name} (${p.desc})`);
      await page.close();
    } catch (e) {
      console.log(`  ERR: ${p.name} - ${e.message.substring(0, 80)}`);
    }
  }

  // Mobile context
  const mobileContext = await browser.newContext({
    viewport: { width: 390, height: 844 },
    locale: 'ko-KR',
    isMobile: true,
  });

  console.log('\n=== Mobile Screenshots ===');
  for (const p of mobilePages) {
    try {
      const page = await mobileContext.newPage();
      await page.goto(`${BASE}${p.url}`, { waitUntil: 'networkidle', timeout: 15000 });
      await page.waitForTimeout(500);
      const path = `${DIR}/${p.name}.png`;
      await page.screenshot({ path, fullPage: true });
      console.log(`  OK: ${p.name} (${p.desc})`);
      await page.close();
    } catch (e) {
      console.log(`  ERR: ${p.name} - ${e.message.substring(0, 80)}`);
    }
  }

  await mobileContext.close();
  await context.close();
  await browser.close();
  console.log('\nDone!');
})();
