/**
 * AI 이슈 큐레이터 - 데이터 매니저 (Brand & Influencer Edition)
 * 코다리 부장 & 뿌리 제작 🫡
 * 최신 업데이트: 2026-12-04
 */

// ─── 📰 AI 핵심 이슈 TOP 3 ── 코다리 선별, 카드뉴스 터질 가능성 기준 ───
const aiNewsData = [
    {
        "rank": 1,
        "koTitle": "2027년 일자리의 미래 보고서: 새로운 일자리가 등장하고 있지만, 근로자들이 이를 얻을 수 있을까요?",
        "enTitle": "Future of Jobs Report 2027: New jobs are emerging but are they within workers’ reach?",
        "date": "2026-12-04",
        "originalDate": "2026-12-03",
        "sourceName": "World Economic Forum",
        "sourceUrl": "https://news.google.com/rss/articles/CBMisAFBVV95cUxPVDVzcWhfXzhkaXpSOWZqMVBuZEcxOWJZOVRJQlhlTDRoTXltb1BqSDFkNDVVd1hTS3FtRnJ0YkhHQzhiRHVHWjgzNnkxal9wNmpJQUt5X29UWkM5YXM4eGxYN3VfbzZmRDd0VnIyNUs1YktZTmtNZmZwZ0g5RHNmdkNkTjI5SkFlYUtTamc3ZENaY1hEMUJHUzgyeGF5M1dTakdJanBtQ2dWT1NiNjhLMQ?oc=5",
        "isRepublished": false,
        "viralRate": "99%",
        "analysis": "글로벌 AI 트렌드 체크! 2027년 일자리의 미래 보고서: 새로운 일자리가 등장하고 있지만, 근로자들이 이를 얻을 수 있을까요? 소식은 현재 북미권에서 화제입니다. 우리에게 어떤 기회가 될지 분석이 필요합니다.",
        "isTopPick": true
    },
    {
        "rank": 2,
        "koTitle": "2050년까지 AI가 우리의 모든 일자리를 빼앗아갈까요? 미래의 일자리가 실제로 어떻게 될지 알아보겠습니다.",
        "enTitle": "Will AI Take All Our Jobs by 2050? Here’s What the Future of Work May Really Look Like",
        "date": "2026-12-04",
        "originalDate": "2026-12-03",
        "sourceName": "Opportunity Desk",
        "sourceUrl": "https://news.google.com/rss/articles/CBMiwgFBVV95cUxPV3RDT2VNTC0tNW9La1MtLVM5X0xkay1LQWVrc2puV2JPSVR2N2pfQ0hMRlVIbjdSQzdZQXFUTXc4cE1jWmFiUlc4emxoWDcwZ0ZKd0FwNDF2bUg2X2h0RFlrQXpQS3pjNWZKeFhsXzh0Mi1CUUg3ZmVwalJrTl9jb01wR0R1S21KcFduQkQ4REpidk5wQUNTMXI2NFBpajVtR0dON0JGZTBVYnh0RTdUYm14VkhrYnBoY1pMSTlJNDhoUQ?oc=5",
        "isRepublished": false,
        "viralRate": "96%",
        "analysis": "글로벌 AI 트렌드 체크! 2050년까지 AI가 우리의 모든 일자리를 빼앗아갈까요? 미래의 일자리가 실제로 어떻게 될지 알아보겠습니다. 소식은 현재 북미권에서 화제입니다. 우리에게 어떤 기회가 될지 분석이 필요합니다."
    },
    {
        "rank": 3,
        "koTitle": "2032년까지 8,900만 개의 순 신규 일자리 창출이 예상되지만, 근로자 7명 중 1명이 뒤처질 위험에 처해 있습니다.",
        "enTitle": "89 Million Net New Jobs Expected by 2032, but One in Seven Workers Risk Being Left Behind",
        "date": "2026-12-04",
        "originalDate": "2026-12-03",
        "sourceName": "Fair Play Talks",
        "sourceUrl": "https://news.google.com/rss/articles/CBMiygFBVV95cUxNSzBkUDJDSWtRVXl2QUUtVW8xWmp4c2VlWkNpcklqTDE4YXhldVRHcDVvbUU3LXhZejhaSWhKMGJlSFJjYzktWk5XLTRFXzVoU1c3blZJWkpHWWVrWlIyYVM5alI5dDBVTWFUdGZDUmQ4ZEtQckJLSk5xNFhXRWx5SDVKTjJHc0hCc2tWZDlQN2h5bHl4T0U4czYzRlRmZW5zc0JLMEIwcERPNlg5WVN2NS1TTElWTVpMbmppVDFUSnJnOWl6S0JNX1hB?oc=5",
        "isRepublished": false,
        "viralRate": "95%",
        "analysis": "글로벌 AI 트렌드 체크! 2032년까지 8,900만 개의 순 신규 일자리 창출이 예상되지만, 근로자 7명 중 1명이 뒤처질 위험에 처해 있습니다. 소식은 현재 북미권에서 화제입니다. 우리에게 어떤 기회가 될지 분석이 필요합니다."
    }
];


// ─── 💡 2030 세대 AI 트렌드 TOP 3 ── 디팀장 X 코다리 기획 주제 ───
// 단순 뉴스가 아닌, 2030의 삶을 바꿀 '기가 막힌 주제' 기반 큐레이션
const generalTrendingData = [
    {
        "rank": 1,
        "koTitle": "비개발자의 클로드 코드 앱 개발, 그때보다 쉬워진 4가지",
        "enTitle": "비개발자의 클로드 코드 앱 개발, 그때보다 쉬워진 4가지",
        "date": "2026-12-04",
        "originalDate": "2026-12-03",
        "sourceName": "요즘IT",
        "sourceUrl": "https://news.google.com/rss/articles/CBMiWkFVX3lxTE1OdkM0U1JBLWpfZS1YeHdMSFI0Nm1nWEdFV0hsQ2h6ZjF3THlOTC1GRk1sbEQyWnh1Y2ZYc2RPSWplSXNxcmFwSEgySFFKVVZVV2Y0dEVuTDJ0QQ?oc=5",
        "isRepublished": false,
        "viralRate": "99%",
        "analysis": "2030을 위한 AI 실무 팁! 비개발자의 클로드 코드 앱 개발, 그때보다 쉬워진 4가지 관련 소식입니다. 이 기술을 어떻게 내 업무나 수익에 연결할지 고민해볼 시점입니다.",
        "category": "Hot Issue"
    },
    {
        "rank": 2,
        "koTitle": "출시 앞둔 ‘모두의 AI’…서비스 경쟁력은 넘어야 할 과제",
        "enTitle": "출시 앞둔 ‘모두의 AI’…서비스 경쟁력은 넘어야 할 과제",
        "date": "2026-12-04",
        "originalDate": "2026-12-03",
        "sourceName": "아시아투데이",
        "sourceUrl": "https://news.google.com/rss/articles/CBMibkFVX3lxTFBEQkEycW1DUE1ZeV9vMUpoZVJKSGFjbHY2TVFoYkh5dVBReWk1N3ZLbG4tOU01ajVKcTVGZlZEX3BwaDBhcjYyWjBZcEVvcDVNYXJNNENZYS1YTnY3bzFBQjNGN1BjWmVXU3ZqQ1Nn?oc=5",
        "isRepublished": false,
        "viralRate": "98%",
        "analysis": "2030을 위한 AI 실무 팁! 출시 앞둔 ‘모두의 AI’…서비스 경쟁력은 넘어야 할 과제 관련 소식입니다. 이 기술을 어떻게 내 업무나 수익에 연결할지 고민해볼 시점입니다.",
        "category": "Life & Money"
    },
    {
        "rank": 3,
        "koTitle": "세일즈포스, 사용량 과금으로 AI 수익화 추진…AI 에이전트 `닷츠` 사례 공개",
        "enTitle": "세일즈포스, 사용량 과금으로 AI 수익화 추진…AI 에이전트 `닷츠` 사례 공개",
        "date": "2026-12-04",
        "originalDate": "2026-12-03",
        "sourceName": "디지털데일리",
        "sourceUrl": "https://news.google.com/rss/articles/CBMiYkFVX3lxTE4xOUltRmxEcFBra09haVY4Q2dyRU9CS0RkSmVqczREYVhfWmt5azdEcVNuZFZpQ1lqS2tBMlExb3NqemlPTkVHdWhKdlJ5TUk3YkozNXpCQk11NmM2YXg0ZzB3?oc=5",
        "isRepublished": false,
        "viralRate": "97%",
        "analysis": "2030을 위한 AI 실무 팁! 세일즈포스, 사용량 과금으로 AI 수익화 추진…AI 에이전트 `닷츠` 사례 공개 관련 소식입니다. 이 기술을 어떻게 내 업무나 수익에 연결할지 고민해볼 시점입니다.",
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
