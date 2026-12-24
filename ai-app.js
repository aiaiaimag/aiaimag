/**
 * AI 이슈 큐레이터 - 데이터 매니저 (Brand & Influencer Edition)
 * 코다리 부장 & 뿌리 제작 🫡
 * 최신 업데이트: 2026-12-24
 */

// ─── 📰 AI 핵심 이슈 TOP 3 ── 코다리 선별, 카드뉴스 터질 가능성 기준 ───
const aiNewsData = [
    {
        "rank": 1,
        "koTitle": "AI와 일자리의 미래: WEF 2027년 전망은 이야기의 절반에 불과합니다",
        "enTitle": "AI and the future of jobs: The WEF 2027 forecast tells only half the story",
        "date": "2026-12-24",
        "originalDate": "2026-12-23",
        "sourceName": "Firstpost",
        "sourceUrl": "https://news.google.com/rss/articles/CBMivgFBVV95cUxNQW5HNXRCcGtPT2ZiQ29SNXJQRmROQUZITHlab3JieDlTOXJwMjlTOERfS3hWc0tWVUpTeUdKM2ZZLUMzQ0hpTExrQWNvbWJJU2RGREVZVHNwOGNURG5yQkt4QWhVOVd2aTE3ZUpsTEJzLUlBVEYxckJSN3lWQ3o1RnU1UXU1MjU0dG1OeTBFdV9QZFRkS3h5eW1iLTVqMHhTTDhQT0l6VkcyeDJodm5ZSXV0S3lhblI5QVlYeTZB0gHDAUFVX3lxTE82SWIyS0RCMXBGbG5uekFDOXdtOTV3VFFrUV9laUlEMkV1Q1VDblYybTYzbGdyVHYzRk1HTHljNldidWxmZEJSWEFXUnBNY3RmeHlxU0lpVDY1azRMc002Wm00RGpzRDRkZXhPLWhrYm9pVXVKd0xMb19KWnl2Zk0zcUE5OWZTOThYdnJsRkphR1dWTndQMU96UHU1Z241djlEb2FwVEpsZHBXTDhtc2tlMjFEV3kyaWFIOXNJOGRZNnFxMA?oc=5",
        "isRepublished": false,
        "viralRate": "92%",
        "analysis": "글로벌 AI 트렌드 체크! AI와 일자리의 미래: WEF 2027년 전망은 이야기의 절반에 불과합니다 소식은 현재 북미권에서 화제입니다. 우리에게 어떤 기회가 될지 분석이 필요합니다.",
        "isTopPick": true
    },
    {
        "rank": 2,
        "koTitle": "AI는 2026년에 업무 방식을 변화시켰지만, 대부분의 사람들이 예측한 방식과는 달랐습니다.",
        "enTitle": "AI changed work in 2026 – just not how most predicted",
        "date": "2026-12-24",
        "originalDate": "2026-12-22",
        "sourceName": "The Guardian",
        "sourceUrl": "https://news.google.com/rss/articles/CBMie0FVX3lxTE05bWZ1UUluU1hTbjU4VFRNRDBTclREVUVaeTVHMWR6MTBJaF9lbklRdlFiWVJaeEtLMGdXUjRUUnpRSmo5aDNFWDBVZ3h1ejNzTGplMTVSaklGWk1fNkFpQVdTTDNhSHZKV0t0bDBWUS1NOUw1djN6dWM4TQ?oc=5",
        "isRepublished": false,
        "viralRate": "94%",
        "analysis": "글로벌 AI 트렌드 체크! AI는 2026년에 업무 방식을 변화시켰지만, 대부분의 사람들이 예측한 방식과는 달랐습니다. 소식은 현재 북미권에서 화제입니다. 우리에게 어떤 기회가 될지 분석이 필요합니다."
    },
    {
        "rank": 3,
        "koTitle": "일자리의 미래: AI 기반 인력에서 인간의 역량이 중요한 이유",
        "enTitle": "The future of jobs: Why human skills matter in an AI-driven workforce",
        "date": "2026-12-24",
        "originalDate": "2026-12-22",
        "sourceName": "safety4sea",
        "sourceUrl": "https://news.google.com/rss/articles/CBMimwFBVV95cUxOanlfNG5tbDhNT0p1aGRsVXFSTmZrOXYwM2ctU0RFTUFTY0ZJMFh3bU5XcUVzTXp6dzIyUDBZRGYtaG1ZNnktSHhNam5aU1Rfc25DNkMzdUNRUDczczV5SXlzVjBzUUxzWlJkRi1GTnpGZTZobm9USTVpWlJvQW1MYmV4UjJfRzRMRlRTakM0SUcxQTV0MFd2YmkwNA?oc=5",
        "isRepublished": false,
        "viralRate": "90%",
        "analysis": "글로벌 AI 트렌드 체크! 일자리의 미래: AI 기반 인력에서 인간의 역량이 중요한 이유 소식은 현재 북미권에서 화제입니다. 우리에게 어떤 기회가 될지 분석이 필요합니다."
    }
];


// ─── 💡 2030 세대 AI 트렌드 TOP 3 ── 디팀장 X 코다리 기획 주제 ───
// 단순 뉴스가 아닌, 2030의 삶을 바꿀 '기가 막힌 주제' 기반 큐레이션
const generalTrendingData = [
    {
        "rank": 1,
        "koTitle": "디자이너 없이 클로드 코드와 'Mobbin MCP'로 앱 고친 후기",
        "enTitle": "디자이너 없이 클로드 코드와 'Mobbin MCP'로 앱 고친 후기",
        "date": "2026-12-24",
        "originalDate": "2026-12-23",
        "sourceName": "요즘IT",
        "sourceUrl": "https://news.google.com/rss/articles/CBMiWkFVX3lxTE5oSk9Lb0VwdnFuZUNhYWhGc1B4SG5IV2N4ZjU5MGlCTHZ4SDl0UnRaU0d4SjdxWHF5WGxZQXE3MXBXTDdpcG1remRQbFFNa1hMTHVzcUxESjhsQQ?oc=5",
        "isRepublished": false,
        "viralRate": "99%",
        "analysis": "2030을 위한 AI 실무 팁! 디자이너 없이 클로드 코드와 'Mobbin MCP'로 앱 고친 후기 관련 소식입니다. 이 기술을 어떻게 내 업무나 수익에 연결할지 고민해볼 시점입니다.",
        "category": "Hot Issue"
    },
    {
        "rank": 2,
        "koTitle": "AI붐에 아시아 증시 출렁이자 월가 IB '역대급' 수익 챙겨",
        "enTitle": "AI붐에 아시아 증시 출렁이자 월가 IB '역대급' 수익 챙겨",
        "date": "2026-12-24",
        "originalDate": "2026-12-23",
        "sourceName": "연합뉴스",
        "sourceUrl": "https://news.google.com/rss/articles/CBMiW0FVX3lxTE96bnZoUGJ6MEFXM0UwRW81VDV0SzRXRzk4d21aVzkzWkpGS2dkVGJqNFptN1BqY1Q0RnBnQ1pjVmxkVlF3MFEyMXM2V0RxeU5rS0ZUM1pXOTFDTjjSAWBBVV95cUxNUjFBZnF4Sm96RjktdHo4TnRLMWJudE5CeFJkVjVXeThLeXh2cmt3allJcVNxVGZ0QzhlRTE4dWpFaThvSmtOMDRwdjZ0OGhMSjlacVZXLTBTWTlyWXRVWnI?oc=5",
        "isRepublished": false,
        "viralRate": "99%",
        "analysis": "2030을 위한 AI 실무 팁! AI붐에 아시아 증시 출렁이자 월가 IB '역대급' 수익 챙겨 관련 소식입니다. 이 기술을 어떻게 내 업무나 수익에 연결할지 고민해볼 시점입니다.",
        "category": "Life & Money"
    },
    {
        "rank": 3,
        "koTitle": "네이버 AI비서 '버드', 구글 앱마켓 생산성 1위…출시 일주일만",
        "enTitle": "네이버 AI비서 '버드', 구글 앱마켓 생산성 1위…출시 일주일만",
        "date": "2026-12-24",
        "originalDate": "2026-12-24",
        "sourceName": "연합뉴스",
        "sourceUrl": "https://news.google.com/rss/articles/CBMiW0FVX3lxTE1XdXlKOG4tR3pNOEFwdGlzQmxhYV9NTnVKSGpjOFd6ZGFDc1Exa2wza0lBQWFXM1I4c01HVjZtNWljSUEyaWJqbG1xWU5xVW1oeHRjX0JWcUpHWEHSAWBBVV95cUxQdml6dDg5amFYdU41UWRtelRWY2FfRy1GTEdBMDdnSElVMi1wYnFaOE1jX2wzQUluYXJyZmxLT0VVbF9rWmFDUmVkQlNkZWFfX3kwbkhOQ0R2eDVha3dBMkM?oc=5",
        "isRepublished": false,
        "viralRate": "99%",
        "analysis": "2030을 위한 AI 실무 팁! 네이버 AI비서 '버드', 구글 앱마켓 생산성 1위…출시 일주일만 관련 소식입니다. 이 기술을 어떻게 내 업무나 수익에 연결할지 고민해볼 시점입니다.",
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
