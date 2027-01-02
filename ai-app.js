/**
 * AI 이슈 큐레이터 - 데이터 매니저 (Brand & Influencer Edition)
 * 코다리 부장 & 뿌리 제작 🫡
 * 최신 업데이트: 2027-01-02
 */

// ─── 📰 AI 핵심 이슈 TOP 3 ── 코다리 선별, 카드뉴스 터질 가능성 기준 ───
const aiNewsData = [
    {
        "rank": 1,
        "koTitle": "Anthropic, 생산성 향상은 빠르지만 미국 내 임금 격차는 여전히 지속되고 있음을 발견",
        "enTitle": "Anthropic finds faster productivity growth but a steady US pay gap",
        "date": "2027-01-02",
        "originalDate": "2027-01-01",
        "sourceName": "Quasa.io",
        "sourceUrl": "https://news.google.com/rss/articles/CBMiqwFBVV95cUxNSF9WS05FUjNFd09CYnMxNjFzdTNvNXVVekRSMkUtS243VnJVVVJxVXNXcDg0TlZOd2FtMTBLMzVrQkxNOWwwbkhrY0h5S3pUZXluSnBoWmlKdWlnbGRfYW5OZ0pVTm55bmwwLVRuaGJmY2hMOUc5RzFWVGs4WUZ5LTdjWklqOHdjbmlzVUl4X245RFdpYWVJZ1dPRkFhSzFvYjhzWG9keWVITkk?oc=5",
        "isRepublished": false,
        "viralRate": "92%",
        "analysis": "글로벌 AI 트렌드 체크! Anthropic, 생산성 향상은 빠르지만 미국 내 임금 격차는 여전히 지속되고 있음을 발견 소식은 현재 북미권에서 화제입니다. 우리에게 어떤 기회가 될지 분석이 필요합니다.",
        "isTopPick": true
    },
    {
        "rank": 2,
        "koTitle": "2027년에 AI로 인해 어떤 직업이 변화할까요?",
        "enTitle": "What jobs will change in 2027 because of AI?",
        "date": "2027-01-02",
        "originalDate": "2027-01-02",
        "sourceName": "Vietnam.vn",
        "sourceUrl": "https://news.google.com/rss/articles/CBMifEFVX3lxTFBZS2wtM1JWS0w1Zkk3bm93dFRSZXFJSjQ1ZXA4OHg0bmt1UFpMbGMzRWNncmhzN1dlbkZrM1FOUU1ZU2J2d1pPdnh1UEwzZTlkWnNqTlcxWlM5RFNYYzB6anYwMDlHd0VYNEtpeC1QWEh5SDFaTGlpYUxpems?oc=5",
        "isRepublished": false,
        "viralRate": "92%",
        "analysis": "글로벌 AI 트렌드 체크! 2027년에 AI로 인해 어떤 직업이 변화할까요? 소식은 현재 북미권에서 화제입니다. 우리에게 어떤 기회가 될지 분석이 필요합니다."
    },
    {
        "rank": 3,
        "koTitle": "'AI와 미래의 일자리' 시리즈 — 대학이 학생들을 미래에 대비해 준비시키는 방법",
        "enTitle": "The ‘AI and Future of Work’ Series — How the University is preparing students for what is next",
        "date": "2027-01-02",
        "originalDate": "2026-12-31",
        "sourceName": "The Cavalier Daily",
        "sourceUrl": "https://news.google.com/rss/articles/CBMi0gFBVV95cUxNdGFyR2EwcXM5VHM0a2lONU91QUk3MkMwUGtRdlRqRFFxcjk1bjJVWXdzdi1IZzdTekxFS1FfSkZxTE45d3JjdWJzb2RDWmE3NWxVRnJBSy0wTTdtdnZwTE9LY0hiRHZKNjU1dk5sR3RoM25vcXdvdDV3Zks3bW1vNzFiTXRGbW5oVy00OGY5TWtNSE0wbERseFBKeTY3VTN3VDBPZFNKM3BVc2ljSTdoVG5MS3loeEZ1dVcybm5WeHd1MzFzMDduZEo4SFZZSVJQeXc?oc=5",
        "isRepublished": false,
        "viralRate": "93%",
        "analysis": "글로벌 AI 트렌드 체크! 'AI와 미래의 일자리' 시리즈 — 대학이 학생들을 미래에 대비해 준비시키는 방법 소식은 현재 북미권에서 화제입니다. 우리에게 어떤 기회가 될지 분석이 필요합니다."
    }
];


// ─── 💡 2030 세대 AI 트렌드 TOP 3 ── 디팀장 X 코다리 기획 주제 ───
// 단순 뉴스가 아닌, 2030의 삶을 바꿀 '기가 막힌 주제' 기반 큐레이션
const generalTrendingData = [
    {
        "rank": 1,
        "koTitle": "[AI 이슈트렌드] 트럼프 쿠바 공습 속 구글 해킹·힌튼 AI 체르노빌 경고 화제",
        "enTitle": "[AI 이슈트렌드] 트럼프 쿠바 공습 속 구글 해킹·힌튼 AI 체르노빌 경고 화제",
        "date": "2027-01-02",
        "originalDate": "2027-01-01",
        "sourceName": "AI타임스",
        "sourceUrl": "https://news.google.com/rss/articles/CBMiakFVX3lxTE1ETEluWl9IVnJ2bExuc1ZlYXZieDViNXo2QV9XLXNwNjlHX180dDdCbmt6bHN4UHR5NkJiNTNjYXIzbU5uMjczU04tLS1mOUZkaFRJNmdnUjRVLUZORjhyRVhuYlhWa25KZlE?oc=5",
        "isRepublished": false,
        "viralRate": "99%",
        "analysis": "2030을 위한 AI 실무 팁! [AI 이슈트렌드] 트럼프 쿠바 공습 속 구글 해킹·힌튼 AI 체르노빌 경고 화제 관련 소식입니다. 이 기술을 어떻게 내 업무나 수익에 연결할지 고민해볼 시점입니다.",
        "category": "Hot Issue"
    },
    {
        "rank": 2,
        "koTitle": "클로드, 최신 모델일수록 사용자 추적에 적극적...25회 모두 구현",
        "enTitle": "클로드, 최신 모델일수록 사용자 추적에 적극적...25회 모두 구현",
        "date": "2027-01-02",
        "originalDate": "2027-01-02",
        "sourceName": "AI타임스",
        "sourceUrl": "https://news.google.com/rss/articles/CBMiakFVX3lxTFBuTkU0aXd3NDBHZ0VycjQ3Q2dYWVBxUGloOWlRTmY4SVM0M1JSQkppZlZzVVRKeGRDX0dSMVV1M21BQ0dUUy02T1V1a01tVkVyaE5QXzUxbm9pcDZ2RG1pYjFwTU1mWTB4SHc?oc=5",
        "isRepublished": false,
        "viralRate": "97%",
        "analysis": "2030을 위한 AI 실무 팁! 클로드, 최신 모델일수록 사용자 추적에 적극적...25회 모두 구현 관련 소식입니다. 이 기술을 어떻게 내 업무나 수익에 연결할지 고민해볼 시점입니다.",
        "category": "Life & Money"
    },
    {
        "rank": 3,
        "koTitle": "반쯤 닫힌 '취업문', 그 틈 비집으려면...AI가 바꿔 놓은 '채용 기준'",
        "enTitle": "반쯤 닫힌 '취업문', 그 틈 비집으려면...AI가 바꿔 놓은 '채용 기준'",
        "date": "2027-01-02",
        "originalDate": "2027-01-01",
        "sourceName": "머니투데이",
        "sourceUrl": "https://news.google.com/rss/articles/CBMiZ0FVX3lxTFBPb2drbzVSS1NCbng5cEJ4NEZ1YWpPTE9aMGNXZWFUYml6OGZUQXZKUGRleVhKSXNvU3czQ2pIQjVlb1ZFbklvQmY5VHNuNWhvY1VuM3BsQndWX2lsMmRybDcyYTBkX2vSAWxBVV95cUxNcXhsVXNWTkh6N1htNkV1QkZlMng0ZXdobk03VEtKYzBCN2VXLXRJcFBzSkplVTFFSjM2T1liVkJPeEdQVTNIYjZLaHJ2WUNLZVRYMXZOMzB4c3pDN2VyVVl4WmZjbEVIaWNzeUc?oc=5",
        "isRepublished": false,
        "viralRate": "97%",
        "analysis": "2030을 위한 AI 실무 팁! 반쯤 닫힌 '취업문', 그 틈 비집으려면...AI가 바꿔 놓은 '채용 기준' 관련 소식입니다. 이 기술을 어떻게 내 업무나 수익에 연결할지 고민해볼 시점입니다.",
        "category": "Tech & Service"
    }
];



// ─── 렌더링 함수 ──────────────────────────────────────────────

async function fetchLatestNewsFromServer() {
    return new Promise((resolve) => {
        setTimeout(() => {
            resolve({ aiNewsData, generalTrendingData });
        }, 800);
    });
}

function renderHero(item) {
    // 히어로 섹션 미사용
}

/**
 * renderSection: containerId에 해당하는 영역에 카드를 렌더링합니다.
 * @param {string} containerId
 * @param {Array}  data
 * @param {Object} options
 *   - showDates   {boolean} 수집일·최초발행일 표시 여부 (default: true)
 *   - showEnTitle {boolean} 영문 제목 표시 여부 (default: true)
 *   - showLink    {boolean} 원문 링크 버튼 표시 여부 (default: true)
 */
function renderSection(containerId, data, options = {}) {
    const {
        showDates = true,
        showEnTitle = true,
        showLink = true,
    } = options;

    const container = document.getElementById(containerId);
    if (!container) return;
    container.innerHTML = '';

    data.forEach(item => {
        const card = document.createElement('div');
        card.className = 'news-card';

        const rateValue = parseInt(item.viralRate.replace('%', ''));
        const hotClass = rateValue >= 90 ? 'hot' : '';

        // 영문 제목 (뉴스만 표시)
        const enTitleHtml = showEnTitle && item.enTitle
            ? `<p class="en-title">${item.enTitle}</p>`
            : '';

        // 날짜 & 재발행 배지 (뉴스만 표시)
        let dateHtml = '';
        if (showDates) {
            const originalDateDisplay = item.originalDate
                ? `<span class="original-date" title="최초발행일">📅 최초발행: ${item.originalDate} · ${item.sourceName || '출처미상'}</span>`
                : '';
            const republishedBadge = item.isRepublished
                ? `<span class="republished-badge" title="재발행된 기사입니다.">♻️ 재발행</span>`
                : '';
            dateHtml = `
                <div class="date-info">
                    ${republishedBadge}
                    <span class="news-date">수집일: ${item.date || ''}</span>
                    ${originalDateDisplay}
                </div>`;
        }

        // 원문 링크 버튼 (뉴스만 표시)
        const sourceLinkBtn = showLink && item.sourceUrl && item.sourceUrl !== '#'
            ? `<a class="source-link-btn" href="${item.sourceUrl}" target="_blank" rel="noopener noreferrer">
                <i data-lucide="external-link" style="width:13px;"></i> 뉴스 원문 보기
               </a>`
            : '';

        // 카드 footer: 날짜 또는 링크가 있을 때만 렌더링
        const hasFooterContent = dateHtml || sourceLinkBtn;
        const footerHtml = hasFooterContent
            ? `<div class="card-footer">${dateHtml}${sourceLinkBtn}</div>`
            : '';

        card.innerHTML = `
            <div class="rank">
                <i data-lucide="${item.category ? 'zap' : 'trending-up'}" style="width:14px;"></i>
                ${item.category ? item.category : 'AI'} TOP ${item.rank}
            </div>
            <h2 class="ko-title">${item.koTitle}</h2>
            ${enTitleHtml}
            <div class="viral-badge ${hotClass}">
                <i data-lucide="flame" style="width:14px;"></i> 터질 가능성: ${item.viralRate}
            </div>
            <div class="meta-section">
                <div class="meta-item">
                    <span class="meta-label">🦞 코다리 분석</span>
                    <p class="analysis-text">${item.analysis}</p>
                </div>
            </div>
            ${footerHtml}
        `;
        container.appendChild(card);
    });
}

function sortAndRankData(data) {
    data.sort((a, b) => {
        const rateA = parseInt(a.viralRate.replace('%', ''));
        const rateB = parseInt(b.viralRate.replace('%', ''));
        return rateB - rateA;
    });
    data.forEach((item, index) => {
        item.rank = index + 1;
    });
    return data;
}

// ─── 초기화 ───────────────────────────────────────────────────

async function initializeApp() {
    const timeDisplay = document.getElementById('update-time');
    const titleElement = document.getElementById('main-title');
    const now = new Date();

    const month = now.getMonth() + 1;
    const date = now.getDate();
    if (titleElement) {
        titleElement.innerText = `${month}/${date} 이슈 리포트`;
    }

    try {
        const freshData = await fetchLatestNewsFromServer();

        const sortedAiNews = sortAndRankData([...freshData.aiNewsData]);
        const sortedTrends = sortAndRankData([...freshData.generalTrendingData]);

        // 📰 뉴스 섹션: 영문 제목 + 날짜 + 원문 링크 모두 표시
        renderSection('news-list', sortedAiNews, {
            showDates: true,
            showEnTitle: true,
            showLink: true,
        });

        // 💡 트렌드 섹션: 한글만, 날짜 없음, 링크 없음
        renderSection('general-trends-list', sortedTrends, {
            showDates: false,
            showEnTitle: false,
            showLink: false,
        });

        // 업데이트 시간 표시
        const nextUpdate = new Date(now);
        nextUpdate.setHours(7, 0, 0, 0);
        if (now >= nextUpdate) nextUpdate.setDate(nextUpdate.getDate() + 1);

        if (timeDisplay) {
            timeDisplay.innerHTML = `
                <div style="font-size: 0.85rem; color: var(--accent-primary); opacity: 0.9;">
                    <i data-lucide="check-circle" style="width:14px; vertical-align: middle;"></i>
                    오늘 자 업데이트 완료 | 다음 예정: ${nextUpdate.toLocaleDateString()} 07:00 AM
                </div>
            `;
        }

        if (window.lucide) lucide.createIcons();

    } catch (error) {
        console.error("데이터 로딩 실패:", error);
    }
}

window.onload = initializeApp;
