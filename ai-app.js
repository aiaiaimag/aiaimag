/**
 * AI 이슈 큐레이터 - 데이터 매니저 (Brand & Influencer Edition)
 * 코다리 부장 & 뿌리 제작 🫡
 * 최신 업데이트: 2026-12-05
 */

// ─── 📰 AI 핵심 이슈 TOP 3 ── 코다리 선별, 카드뉴스 터질 가능성 기준 ───
const aiNewsData = [
    {
        "rank": 1,
        "koTitle": "AI 활용 능력만으로는 영국 근로자들이 다가오는 고용 시장의 변화에 대비할 수 없을 수 있습니다.",
        "enTitle": "AI literacy alone may not prepare UK workers for coming job market shifts",
        "date": "2026-12-05",
        "originalDate": "2026-12-04",
        "sourceName": "Phys.org",
        "sourceUrl": "https://news.google.com/rss/articles/CBMibkFVX3lxTE1OTHhKaEhaMW5oSkppb0VlYkJ1RGFtZnJzZVVfcWYwcHdPczZQOEV3cmFmd2QtMEVXZ2hKRk1ONGI3T3VPRFk2QS1ldWlSclB5Y016ZDhNWDFfYkNQRndCeFhCcVgxdGJCOF9BY0x3?oc=5",
        "isRepublished": false,
        "viralRate": "97%",
        "analysis": "글로벌 AI 트렌드 체크! AI 활용 능력만으로는 영국 근로자들이 다가오는 고용 시장의 변화에 대비할 수 없을 수 있습니다. 소식은 현재 북미권에서 화제입니다. 우리에게 어떤 기회가 될지 분석이 필요합니다.",
        "isTopPick": true
    },
    {
        "rank": 2,
        "koTitle": "불확실한 AI 일자리 증거 속에서 진로를 선택하는 젊은 호주인들",
        "enTitle": "Young Australians choose careers amid uncertain AI job evidence",
        "date": "2026-12-05",
        "originalDate": "2026-12-04",
        "sourceName": "Quasa.io",
        "sourceUrl": "https://news.google.com/rss/articles/CBMiowFBVV95cUxNeTFtOWlQUWZwc0lZRlJxMFRzWFRoTjZSMWJiU3Q5RzIzNVRhRFNuOWhMSDhOMUhrNk0zcWJkRE9YdWdoTnR3aTBEMkh1NVl0dmNlZ0xMRWxLRHZMdTZ5SmJVckNKYjlWWFFYZHN6eHVPcFBra21zUU9RTEI5RnJ3cDNINUptNzRWMWY5UXJxYnpUUW5fOUJNZXRHNklSUlJYOGVN?oc=5",
        "isRepublished": false,
        "viralRate": "94%",
        "analysis": "글로벌 AI 트렌드 체크! 불확실한 AI 일자리 증거 속에서 진로를 선택하는 젊은 호주인들 소식은 현재 북미권에서 화제입니다. 우리에게 어떤 기회가 될지 분석이 필요합니다."
    },
    {
        "rank": 3,
        "koTitle": "AI가 10명 중 9명의 전문가의 업무를 변화시켰습니다 – CWC 설문조사",
        "enTitle": "AI has changed jobs of 9 in 10 professionals – CWC Poll",
        "date": "2026-12-05",
        "originalDate": "2026-12-04",
        "sourceName": "Vanguard News",
        "sourceUrl": "https://news.google.com/rss/articles/CBMilAFBVV95cUxOemRrN0R4OFdnSGxid1dZcUs3WFlQYUREMGFPcXJsd00xZ2hNZHVERDh1c3ZULWhNTVVTTXBoWlA5SU5nSVFoS0plbUFpMmZuZWRKNWRGbFlVZllYZzk3NE1WU0Z2OHRWeVlBQzNJeGRnTEw3OFhhSzh0YVJzSmlFWWhPS040TFUzcS1MT0NSaGxuZHFT0gGaAUFVX3lxTE9ScXdJNHZsOWdqcnAyN0dtRmJva0dYTnB6WXJuYkE3Sjk5bEk3QUt6TGlwd3hvX1hmWHBra0lqN19lWlJEUy1GbU11dFpMcllwMmI4MzJROThhOS1YZWJHazVwRmVRdE96bEV5WXpXd3FZN3IzUU1sa1FXbWI3QTlqLVlTVzhVdTJOaUdmUDlFbUJJV19ZV1dBWlE?oc=5",
        "isRepublished": false,
        "viralRate": "94%",
        "analysis": "글로벌 AI 트렌드 체크! AI가 10명 중 9명의 전문가의 업무를 변화시켰습니다 – CWC 설문조사 소식은 현재 북미권에서 화제입니다. 우리에게 어떤 기회가 될지 분석이 필요합니다."
    }
];


// ─── 💡 2030 세대 AI 트렌드 TOP 3 ── 디팀장 X 코다리 기획 주제 ───
// 단순 뉴스가 아닌, 2030의 삶을 바꿀 '기가 막힌 주제' 기반 큐레이션
const generalTrendingData = [
    {
        "rank": 1,
        "koTitle": "과기정통부, AI 에이전트 장터 개방…여행 서비스도 출시",
        "enTitle": "과기정통부, AI 에이전트 장터 개방…여행 서비스도 출시",
        "date": "2026-12-05",
        "originalDate": "2026-12-04",
        "sourceName": "이데일리",
        "sourceUrl": "https://news.google.com/rss/articles/CBMigAFBVV95cUxPSkMwTks2R19WV2oyRVdRdzNBWG8yZURRYkZrSmMwTkZlTmJBcDJVbzZEUGxlTG1PS2Z1b0p0QzdUeW1PRXRJM2JRalp3QlFfLTNhYkxnR1hSMTUtbVdqUDBoQWVqSERQbFk1MDlXNGNnekNRYU5tNmg1UzBoanRtQw?oc=5",
        "isRepublished": false,
        "viralRate": "98%",
        "analysis": "2030을 위한 AI 실무 팁! 과기정통부, AI 에이전트 장터 개방…여행 서비스도 출시 관련 소식입니다. 이 기술을 어떻게 내 업무나 수익에 연결할지 고민해볼 시점입니다.",
        "category": "Hot Issue"
    },
    {
        "rank": 2,
        "koTitle": "유럽 은행 99%가 인공지능 쓴다…유럽은행감독청, 특정 AI 기술 공급업체 의존에 경고",
        "enTitle": "유럽 은행 99%가 인공지능 쓴다…유럽은행감독청, 특정 AI 기술 공급업체 의존에 경고",
        "date": "2026-12-05",
        "originalDate": "2026-12-04",
        "sourceName": "인공지능신문",
        "sourceUrl": "https://news.google.com/rss/articles/CBMiZ0FVX3lxTE12OWV5SGljYkNUZEN4d19Wb2g1dnptX3A5d3dsblVKLVd2YlNrQ2YxRXNoYzEtcnpXcUhiMjFEVXhZU3hwUGFfQ1pCOWJQTWtCMkwzNlJGY1dWZ2ZjQlYxQWxJemljOGc?oc=5",
        "isRepublished": false,
        "viralRate": "97%",
        "analysis": "2030을 위한 AI 실무 팁! 유럽 은행 99%가 인공지능 쓴다…유럽은행감독청, 특정 AI 기술 공급업체 의존에 경고 관련 소식입니다. 이 기술을 어떻게 내 업무나 수익에 연결할지 고민해볼 시점입니다.",
        "category": "Life & Money"
    },
    {
        "rank": 3,
        "koTitle": "'AI 부정행위, 자격 박탈 넘어 범죄수익 환수까지'…경실련 “교육평가 체계 전면 개편해야”",
        "enTitle": "'AI 부정행위, 자격 박탈 넘어 범죄수익 환수까지'…경실련 “교육평가 체계 전면 개편해야”",
        "date": "2026-12-05",
        "originalDate": "2026-12-05",
        "sourceName": "한국NGO신문",
        "sourceUrl": "https://news.google.com/rss/articles/CBMiaEFVX3lxTFA3bktZWmhkdC1SU3RPcllBYVFRRnRuNWFka21Dd2xFQTE3THJfdVZCbWR0NmQyNmFlcHNYNnBTQ1EzNUFxNDEyeUdzZTd2Vnh6dGJmNzJHbDlNenYxVmFtZTBjelBNcWVs?oc=5",
        "isRepublished": false,
        "viralRate": "97%",
        "analysis": "2030을 위한 AI 실무 팁! 'AI 부정행위, 자격 박탈 넘어 범죄수익 환수까지'…경실련 “교육평가 체계 전면 개편해야” 관련 소식입니다. 이 기술을 어떻게 내 업무나 수익에 연결할지 고민해볼 시점입니다.",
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
