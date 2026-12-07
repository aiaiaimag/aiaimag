/**
 * AI 이슈 큐레이터 - 데이터 매니저 (Brand & Influencer Edition)
 * 코다리 부장 & 뿌리 제작 🫡
 * 최신 업데이트: 2026-12-07
 */

// ─── 📰 AI 핵심 이슈 TOP 3 ── 코다리 선별, 카드뉴스 터질 가능성 기준 ───
const aiNewsData = [
    {
        "rank": 1,
        "koTitle": "AI는 1,900만 개의 일자리를 창출할 것이지만, 누가 뒤처질까요?",
        "enTitle": "AI will create 19 million jobs, but who will be left behind?",
        "date": "2026-12-07",
        "originalDate": "2026-12-07",
        "sourceName": "Vietnam.vn",
        "sourceUrl": "https://news.google.com/rss/articles/CBMijwFBVV95cUxPcHp6eWJYNWpnUnMwVy1tU1VlVTV2YWYtMEpsQzQtSFJTOEljTm1HRmNuQ1JuMDItZzJuNEVBLWxvbE10eXNxMmNyNjBGajRjNDVtc0l0ZTRFRnlJa0RhT1JLWDZETDNtOEpYNDJ1VmNVSllMNUxkVXYwZE9oeTRCOW5fZllmdUJUN3YzVjJQbw?oc=5",
        "isRepublished": false,
        "viralRate": "92%",
        "analysis": "글로벌 AI 트렌드 체크! AI는 1,900만 개의 일자리를 창출할 것이지만, 누가 뒤처질까요? 소식은 현재 북미권에서 화제입니다. 우리에게 어떤 기회가 될지 분석이 필요합니다.",
        "isTopPick": true
    },
    {
        "rank": 2,
        "koTitle": "AI 활용 능력만으로는 영국 근로자들이 다가오는 고용 시장의 변화에 대비할 수 없을 수 있습니다.",
        "enTitle": "AI literacy alone may not prepare UK workers for coming job market shifts",
        "date": "2026-12-07",
        "originalDate": "2026-12-04",
        "sourceName": "Phys.org",
        "sourceUrl": "https://news.google.com/rss/articles/CBMibkFVX3lxTE1OTHhKaEhaMW5oSkppb0VlYkJ1RGFtZnJzZVVfcWYwcHdPczZQOEV3cmFmd2QtMEVXZ2hKRk1ONGI3T3VPRFk2QS1ldWlSclB5Y016ZDhNWDFfYkNQRndCeFhCcVgxdGJCOF9BY0x3?oc=5",
        "isRepublished": false,
        "viralRate": "94%",
        "analysis": "글로벌 AI 트렌드 체크! AI 활용 능력만으로는 영국 근로자들이 다가오는 고용 시장의 변화에 대비할 수 없을 수 있습니다. 소식은 현재 북미권에서 화제입니다. 우리에게 어떤 기회가 될지 분석이 필요합니다."
    },
    {
        "rank": 3,
        "koTitle": "2032년까지 8,900만 개의 신규 일자리(순)가 창출될 것으로 예상되지만, 기술 격차가 인력 전환을 위협: WEF",
        "enTitle": "89 million net new jobs expected by 2032, but skills gap threatens workforce transition: WEF",
        "date": "2026-12-07",
        "originalDate": "2026-12-04",
        "sourceName": "People Matters Global",
        "sourceUrl": "https://news.google.com/rss/articles/CBMi7wFBVV95cUxPVnNETGc1Zk5DUDE3Vm5ORHJUcDVHQUV1ZHlCVksyQ1JzVTFJV3RoY1JIY25ZUy1wRHJ2cktKdXJLUmgxdU9ZcnRIQ08zTWVaSk1uQWdGNHZZTWhIZnFySDloc1JIN2dNQ3Nrckhfb2lfMWViU1BXVlFvY1RRQS02bF9RdGdoN01PM2JEd2N6NXQ2U0p4SmtJVG1zSGRmNmFmX3RITGhlUy1TQ3ZVX1l6c2dnS0J1V0hqUVQzQXFXeFg3OHJKN2FPVTZzeTFxWE9Oa1ZqcnBBUUlvVGQ0Z3pWN1pTaTFQTG9CbExvWEZlWQ?oc=5",
        "isRepublished": false,
        "viralRate": "92%",
        "analysis": "글로벌 AI 트렌드 체크! 2032년까지 8,900만 개의 신규 일자리(순)가 창출될 것으로 예상되지만, 기술 격차가 인력 전환을 위협: WEF 소식은 현재 북미권에서 화제입니다. 우리에게 어떤 기회가 될지 분석이 필요합니다."
    }
];


// ─── 💡 2030 세대 AI 트렌드 TOP 3 ── 디팀장 X 코다리 기획 주제 ───
// 단순 뉴스가 아닌, 2030의 삶을 바꿀 '기가 막힌 주제' 기반 큐레이션
const generalTrendingData = [
    {
        "rank": 1,
        "koTitle": "구글, 제미나이 실시간 통역 개선하고 암 연구·의료 AI 모델 공개",
        "enTitle": "구글, 제미나이 실시간 통역 개선하고 암 연구·의료 AI 모델 공개",
        "date": "2026-12-07",
        "originalDate": "2026-12-06",
        "sourceName": "테크월드",
        "sourceUrl": "https://news.google.com/rss/articles/CBMiaEFVX3lxTE53TFRyUlJKNldIVmtCMURES3JpOXNnemhtVmhoajVDejAyVGo5UTZxZ3EyZUc2NzdnRHhvemFlSk5DYlhkaXFlUUxQajB5RFJwWS1JYkpzMnRpUkVSZl9FdTFRdlhBaDNy?oc=5",
        "isRepublished": false,
        "viralRate": "99%",
        "analysis": "2030을 위한 AI 실무 팁! 구글, 제미나이 실시간 통역 개선하고 암 연구·의료 AI 모델 공개 관련 소식입니다. 이 기술을 어떻게 내 업무나 수익에 연결할지 고민해볼 시점입니다.",
        "category": "Hot Issue"
    },
    {
        "rank": 2,
        "koTitle": "\"AI 트렌드 한눈에\" KB운용, '미리보는 CES2027 관전지도' 공개",
        "enTitle": "\"AI 트렌드 한눈에\" KB운용, '미리보는 CES2027 관전지도' 공개",
        "date": "2026-12-07",
        "originalDate": "2026-12-07",
        "sourceName": "연합뉴스",
        "sourceUrl": "https://news.google.com/rss/articles/CBMiW0FVX3lxTE1PdG9xdC0wdlBfXzIwQ2d4YlZ6ZGFTcHNXQ3BWS1piWk15UlEzOWZ3R2YydktDTDl2SnFqY2xVc0xFZkdud0dXQ2J6WDh2TU12a1VVTE1xallyM03SAWBBVV95cUxPdWhOVFprbDlqZW50eElBU3I3alloSTZfR3UzdmJzTDFBZkZZc0VzSVJTekhVWDRidnNrWnk2MTRmWDJKWXFzeGg4amhRUXZ6aE9jTzczRnpmSVJoZzRLY2w?oc=5",
        "isRepublished": false,
        "viralRate": "99%",
        "analysis": "2030을 위한 AI 실무 팁! \"AI 트렌드 한눈에\" KB운용, '미리보는 CES2027 관전지도' 공개 관련 소식입니다. 이 기술을 어떻게 내 업무나 수익에 연결할지 고민해볼 시점입니다.",
        "category": "Life & Money"
    },
    {
        "rank": 3,
        "koTitle": "LG유플러스, AI 개발·배포 체계 혁신…서비스 출시 속도 높인다",
        "enTitle": "LG유플러스, AI 개발·배포 체계 혁신…서비스 출시 속도 높인다",
        "date": "2026-12-07",
        "originalDate": "2026-12-07",
        "sourceName": "워크투데이",
        "sourceUrl": "https://news.google.com/rss/articles/CBMibEFVX3lxTFBGek9pVkk3MDVFck9DN2VHblczLUJzQlJTSm4xRHlJdTFrVlFEQlZvVlNKTWQ3YWp4VzZwWDRRc0dSbG9pemg2RFlZMEY2Mmt2UHh2YnBJeXRHZzl1QmRqSUpXbWkzbU5LaHFFRA?oc=5",
        "isRepublished": false,
        "viralRate": "99%",
        "analysis": "2030을 위한 AI 실무 팁! LG유플러스, AI 개발·배포 체계 혁신…서비스 출시 속도 높인다 관련 소식입니다. 이 기술을 어떻게 내 업무나 수익에 연결할지 고민해볼 시점입니다.",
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
