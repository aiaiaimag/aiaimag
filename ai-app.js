/**
 * AI 이슈 큐레이터 - 데이터 매니저 (Brand & Influencer Edition)
 * 코다리 부장 & 뿌리 제작 🫡
 * 최신 업데이트: 2026-12-23
 */

// ─── 📰 AI 핵심 이슈 TOP 3 ── 코다리 선별, 카드뉴스 터질 가능성 기준 ───
const aiNewsData = [
    {
        "rank": 1,
        "koTitle": "2026년, AI는 업무 방식을 변화시켰습니다. 하지만 대부분의 사람들이 예상했던 것과는 다릅니다.",
        "enTitle": "AI changed work in 2026 – just not how most predicted",
        "date": "2026-12-23",
        "originalDate": "2026-12-22",
        "sourceName": "The Guardian",
        "sourceUrl": "https://news.google.com/rss/articles/CBMie0FVX3lxTE05bWZ1UUluU1hTbjU4VFRNRDBTclREVUVaeTVHMWR6MTBJaF9lbklRdlFiWVJaeEtLMGdXUjRUUnpRSmo5aDNFWDBVZ3h1ejNzTGplMTVSaklGWk1fNkFpQVdTTDNhSHZKV0t0bDBWUS1NOUw1djN6dWM4TQ?oc=5",
        "isRepublished": false,
        "viralRate": "97%",
        "analysis": "글로벌 AI 트렌드 체크! 2026년, AI는 업무 방식을 변화시켰습니다. 하지만 대부분의 사람들이 예상했던 것과는 다릅니다. 소식은 현재 북미권에서 화제입니다. 우리에게 어떤 기회가 될지 분석이 필요합니다.",
        "isTopPick": true
    },
    {
        "rank": 2,
        "koTitle": "일자리의 미래: AI 기반 인력에서 인간의 기술이 중요한 이유",
        "enTitle": "The future of jobs: Why human skills matter in an AI-driven workforce",
        "date": "2026-12-23",
        "originalDate": "2026-12-22",
        "sourceName": "safety4sea",
        "sourceUrl": "https://news.google.com/rss/articles/CBMimwFBVV95cUxOanlfNG5tbDhNT0p1aGRsVXFSTmZrOXYwM2ctU0RFTUFTY0ZJMFh3bU5XcUVzTXp6dzIyUDBZRGYtaG1ZNnktSHhNam5aU1Rfc25DNkMzdUNRUDczczV5SXlzVjBzUUxzWlJkRi1GTnpGZTZobm9USTVpWlJvQW1MYmV4UjJfRzRMRlRTakM0SUcxQTV0MFd2YmkwNA?oc=5",
        "isRepublished": false,
        "viralRate": "95%",
        "analysis": "글로벌 AI 트렌드 체크! 일자리의 미래: AI 기반 인력에서 인간의 기술이 중요한 이유 소식은 현재 북미권에서 화제입니다. 우리에게 어떤 기회가 될지 분석이 필요합니다."
    },
    {
        "rank": 3,
        "koTitle": "2026년 AI와 일자리: 사라지고 있는 직업과 새롭게 떠오르고 있는 직업은 무엇인가요?",
        "enTitle": "AI And Jobs In 2026: Which Professions Are Being Disrupted And Which Are Emerging?",
        "date": "2026-12-23",
        "originalDate": "2026-12-22",
        "sourceName": "News18",
        "sourceUrl": "https://news.google.com/rss/articles/CBMiqwFBVV95cUxOMno4SFNqRFUxbThqRjllQWhWaVdleW1HQ1lTWWFxLXZiY3o3d0pJaW5PRnpyQlhZZlkxUXA3UUtxQ3lqZjd3MG0weGtYeThRWWpSMkVsYjZuSnJvUGJJZDFqM2dxVmN1RXk4SDZuSU12MW1UcmxwYkgzLVlJYV9xaDFGYVZka2lvUnFscnRxSmlETUxaeGJKclc3N2NzOUs1SlhsNmNJY2swbHPSAbABQVVfeXFMUHVsRGlwZGVZVFgxcTQ3M05zTHFZd1dfVjh5dUExTWtEdjRZS1d5R3JGQ0hXaWk1VGpERjQ2ZzRIRDVKQTJTQk5RaEREY1JmWjlBZlBhV01WRlhFWFJ1RXhLZDBzU1lZLV9ta3ZFdWdkcXJJWmFLT3hMNllkS2tFcFBldVB5YXhLbUtFT0RZR0dqVW5ZZTdwSGNCRWFHMkJOLUxBbm1oZjAwdjRWUUVyZWk?oc=5",
        "isRepublished": false,
        "viralRate": "94%",
        "analysis": "글로벌 AI 트렌드 체크! 2026년 AI와 일자리: 사라지고 있는 직업과 새롭게 떠오르고 있는 직업은 무엇인가요? 소식은 현재 북미권에서 화제입니다. 우리에게 어떤 기회가 될지 분석이 필요합니다."
    }
];


// ─── 💡 2030 세대 AI 트렌드 TOP 3 ── 디팀장 X 코다리 기획 주제 ───
// 단순 뉴스가 아닌, 2030의 삶을 바꿀 '기가 막힌 주제' 기반 큐레이션
const generalTrendingData = [
    {
        "rank": 1,
        "koTitle": "로앤컴퍼니 법률 AI ‘슈퍼로이어’, 챗봇 클로드에서도 쓴다… 연동 기능 출시",
        "enTitle": "로앤컴퍼니 법률 AI ‘슈퍼로이어’, 챗봇 클로드에서도 쓴다… 연동 기능 출시",
        "date": "2026-12-23",
        "originalDate": "2026-12-23",
        "sourceName": "Chosunbiz",
        "sourceUrl": "https://news.google.com/rss/articles/CBMigwFBVV95cUxOYTN4LTIzSkt6QWVJcjI2ckpDeEo2RjltcUtPQWM3SVB2OGFja0xuRFlxQ0VHbmV6Mm91aU1DZ2VTUEFuc1UtQl9IY01qdjcweEs4bnJUMWN5dW85WFlUUEc4aDJyYU1DM0dvc0xGcHJMZnd0WExkOVY5LTNHcG9nTzN3d9IBlwFBVV95cUxPdmlCeXpFWGxMeVR3YkFSS0wtemRIZkJTdHhYM3VJNTFOaWFtWWx1c0VNaW5wWUUyRHpjYUdrUkpsZEREYi1Cb3A3NE90SFg5elBiTElUd0Rlc3Vib1FfMUdSRm56bHd2RmR3S0xnbzdKUFZrS01ERWZkeGpOaGF3akhZUDUtdGJFV3dONTFEV1BMckc4eGNZ?oc=5",
        "isRepublished": false,
        "viralRate": "99%",
        "analysis": "2030을 위한 AI 실무 팁! 로앤컴퍼니 법률 AI ‘슈퍼로이어’, 챗봇 클로드에서도 쓴다… 연동 기능 출시 관련 소식입니다. 이 기술을 어떻게 내 업무나 수익에 연결할지 고민해볼 시점입니다.",
        "category": "Hot Issue"
    },
    {
        "rank": 2,
        "koTitle": "트레멘더스랩스, AI 사진 정리 앱 '퍼플트리' 출시…포토북 제작 지원",
        "enTitle": "트레멘더스랩스, AI 사진 정리 앱 '퍼플트리' 출시…포토북 제작 지원",
        "date": "2026-12-23",
        "originalDate": "2026-12-23",
        "sourceName": "전자신문",
        "sourceUrl": "https://news.google.com/rss/articles/CBMiTkFVX3lxTE4zLU1mMl84RWV4Y0wxazlmbG1XcmlxTUtwdkplSXduLVZ1eGw4SGdsRklBdVI0NmNuY3lTTGJ0cU5MMzVuT0NOazlEUDg0UQ?oc=5",
        "isRepublished": false,
        "viralRate": "99%",
        "analysis": "2030을 위한 AI 실무 팁! 트레멘더스랩스, AI 사진 정리 앱 '퍼플트리' 출시…포토북 제작 지원 관련 소식입니다. 이 기술을 어떻게 내 업무나 수익에 연결할지 고민해볼 시점입니다.",
        "category": "Life & Money"
    },
    {
        "rank": 3,
        "koTitle": "트레멘더스랩스, AI 사진 정리 앱 '퍼플트리' 출시",
        "enTitle": "트레멘더스랩스, AI 사진 정리 앱 '퍼플트리' 출시",
        "date": "2026-12-23",
        "originalDate": "2026-12-23",
        "sourceName": "IT조선",
        "sourceUrl": "https://news.google.com/rss/articles/CBMicEFVX3lxTE5NOHhQajFQRTU0Wm1tZC1oOER5TDZaWUYyVnR3SV9LYzZYUjJQUG5qRmtMMzFuZWNlM1dFTTYwMWVLMTA2OWRSWmdZOGZvd2w0dTBjVUtpZ3c2b3o0YmtvVWRUMV95UV9Cd19wS284NnTSAXRBVV95cUxQdEo0WlhpcTV1TkFWemJRTTlkTlJLNWdBa0s2d3lfYmdIQXEyQ3NYTXJneFBfLUk1ajNUbl9nRHlYLWZxRElwLXlLVVY1MlJ5aUxiV1c3LVRfMzVwMXE0aW1fVklGSTkyOU5paXpMbmZkYWd5NA?oc=5",
        "isRepublished": false,
        "viralRate": "99%",
        "analysis": "2030을 위한 AI 실무 팁! 트레멘더스랩스, AI 사진 정리 앱 '퍼플트리' 출시 관련 소식입니다. 이 기술을 어떻게 내 업무나 수익에 연결할지 고민해볼 시점입니다.",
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
