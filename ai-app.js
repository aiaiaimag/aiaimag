/**
 * AI 이슈 큐레이터 - 데이터 매니저 (Brand & Influencer Edition)
 * 코다리 부장 & 뿌리 제작 🫡
 * 최신 업데이트: 2026-12-30
 */

// ─── 📰 AI 핵심 이슈 TOP 3 ── 코다리 선별, 카드뉴스 터질 가능성 기준 ───
const aiNewsData = [
    {
        "rank": 1,
        "koTitle": "2027년 인력 설계: 사람, AI 및 업무의 미래",
        "enTitle": "Designing The Workforce Of 2027: People, AI And The Future Of Work",
        "date": "2026-12-30",
        "originalDate": "2026-12-29",
        "sourceName": "BW People",
        "sourceUrl": "https://news.google.com/rss/articles/CBMipgFBVV95cUxNOHBtSUk3NkVmRlFOb2RRRTBtQzNvc29iSHNINERWX19zdmxDYXMwMm1SWnp6X0NfZzI5V0RYVzgwcWhwUy1PV2lJLWthbHp6XzdVZXhYV1E4MHpJMU42WlFWdUVhZzZMbkFYdEN2TFJnNjk1dHJxMmxtY0o5NENUVVlwYTF3SGtNTVB6SWdxWTNSWjlFTmRKOFZFTHlheWVvbTZvTEln?oc=5",
        "isRepublished": false,
        "viralRate": "90%",
        "analysis": "글로벌 AI 트렌드 체크! 2027년 인력 설계: 사람, AI 및 업무의 미래 소식은 현재 북미권에서 화제입니다. 우리에게 어떤 기회가 될지 분석이 필요합니다.",
        "isTopPick": true
    },
    {
        "rank": 2,
        "koTitle": "Mistral AI의 바이브 코딩 및 생산성 도구 해킹됨",
        "enTitle": "Mistral AI’s vibe coding and productivity tools hacked",
        "date": "2026-12-30",
        "originalDate": "2026-12-28",
        "sourceName": "SC Media",
        "sourceUrl": "https://news.google.com/rss/articles/CBMiigFBVV95cUxPeWpQVmdWQkt4T3VzdzNkZWY3TGQweVFCTDcxODVJcEhXU2YxNzVkQTJSMHRuTXVoQlcyaXFFc0ZrQmZqT0hkVHQxNkJBYkdOdVhVUDY0ZDg4T1JaX3Z6eWFvN3AxMXVSRzBNWFl6d0Iza3l3aFlaVGN4aVpaZGRGMHplVWZTcEFNRVE?oc=5",
        "isRepublished": false,
        "viralRate": "95%",
        "analysis": "글로벌 AI 트렌드 체크! Mistral AI의 바이브 코딩 및 생산성 도구 해킹됨 소식은 현재 북미권에서 화제입니다. 우리에게 어떤 기회가 될지 분석이 필요합니다."
    },
    {
        "rank": 3,
        "koTitle": "AI로 인한 일자리 감소에 대한 전문가의 예측 상위 20+",
        "enTitle": "Top 20+ Predictions from Experts on AI Job Loss",
        "date": "2026-12-30",
        "originalDate": "2026-12-25",
        "sourceName": "AIMultiple",
        "sourceUrl": "https://news.google.com/rss/articles/CBMiSkFVX3lxTE1LckFPekg2eWZXd2JuN19Bam5tNWV2WmtqOWVTbDJFT0lMNF9MSVpQUjZzZkkwaEJrZ0lmaHhYZ3FZRFVUcTJuVWx3?oc=5",
        "isRepublished": false,
        "viralRate": "89%",
        "analysis": "글로벌 AI 트렌드 체크! AI로 인한 일자리 감소에 대한 전문가의 예측 상위 20+ 소식은 현재 북미권에서 화제입니다. 우리에게 어떤 기회가 될지 분석이 필요합니다."
    }
];


// ─── 💡 2030 세대 AI 트렌드 TOP 3 ── 디팀장 X 코다리 기획 주제 ───
// 단순 뉴스가 아닌, 2030의 삶을 바꿀 '기가 막힌 주제' 기반 큐레이션
const generalTrendingData = [
    {
        "rank": 1,
        "koTitle": "사람인 AI 취업 서비스 사용량 급증…“AI로 구직자 어려움 해소”",
        "enTitle": "사람인 AI 취업 서비스 사용량 급증…“AI로 구직자 어려움 해소”",
        "date": "2026-12-30",
        "originalDate": "2026-12-30",
        "sourceName": "전자신문",
        "sourceUrl": "https://news.google.com/rss/articles/CBMiTkFVX3lxTFBqNkJkaEZFbHI5azBJN0dwWWsyXzJlUTMwNHlhTklESnktQ0lPcEtmc1cwRklHVy01VEhwWU1KaW54aU44czA5WmFqczRhdw?oc=5",
        "isRepublished": false,
        "viralRate": "99%",
        "analysis": "2030을 위한 AI 실무 팁! 사람인 AI 취업 서비스 사용량 급증…“AI로 구직자 어려움 해소” 관련 소식입니다. 이 기술을 어떻게 내 업무나 수익에 연결할지 고민해볼 시점입니다.",
        "category": "Hot Issue"
    },
    {
        "rank": 2,
        "koTitle": "[경제스냅] 카카오뱅크 \"AI 서비스 출시 1년 7개월만에 이용자 700만명\"",
        "enTitle": "[경제스냅] 카카오뱅크 \"AI 서비스 출시 1년 7개월만에 이용자 700만명\"",
        "date": "2026-12-30",
        "originalDate": "2026-12-30",
        "sourceName": "연합뉴스",
        "sourceUrl": "https://news.google.com/rss/articles/CBMiW0FVX3lxTFBLQWF4NWZmNThZaXBXN3poWTVveXgzdmdiOG41bldFMm5LM3VPRnhpMFBjbW5mOW5zSXdVOF9jOUZZTVROWW1uaU1XVV9keWE0VS1pZnB3SEtKWEXSAWBBVV95cUxNZlRFSlFPY1d0cWtmT2xrRHZER3I1cG5sVGdUYzlzblh5Ujl2dVRJd1N5VW8tX3llSWlJSE1jX0tkTWVLdVZkdGNBdFV2R3EwUzRyWnZiNUdYbWgxMVFOY2Q?oc=5",
        "isRepublished": false,
        "viralRate": "99%",
        "analysis": "2030을 위한 AI 실무 팁! [경제스냅] 카카오뱅크 \"AI 서비스 출시 1년 7개월만에 이용자 700만명\" 관련 소식입니다. 이 기술을 어떻게 내 업무나 수익에 연결할지 고민해볼 시점입니다.",
        "category": "Life & Money"
    },
    {
        "rank": 3,
        "koTitle": "사람인, AI 취업 서비스 사용량 172% 증가…수시채용 확산 영향",
        "enTitle": "사람인, AI 취업 서비스 사용량 172% 증가…수시채용 확산 영향",
        "date": "2026-12-30",
        "originalDate": "2026-12-30",
        "sourceName": "뉴스핌",
        "sourceUrl": "https://news.google.com/rss/articles/CBMiXEFVX3lxTE5MN3JqSWk4V1F0X0RtQ2xEVWk0Ymg3TnRPTmd1Unc1Rklwei1OZG9iWXlVTENkVG82cUQxWnhLREEwcVJ3cENnb3A0Y1UxV2tQbUZrQ2M5dXRlRkYt?oc=5",
        "isRepublished": false,
        "viralRate": "98%",
        "analysis": "2030을 위한 AI 실무 팁! 사람인, AI 취업 서비스 사용량 172% 증가…수시채용 확산 영향 관련 소식입니다. 이 기술을 어떻게 내 업무나 수익에 연결할지 고민해볼 시점입니다.",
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
