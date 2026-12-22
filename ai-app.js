/**
 * AI 이슈 큐레이터 - 데이터 매니저 (Brand & Influencer Edition)
 * 코다리 부장 & 뿌리 제작 🫡
 * 최신 업데이트: 2026-12-22
 */

// ─── 📰 AI 핵심 이슈 TOP 3 ── 코다리 선별, 카드뉴스 터질 가능성 기준 ───
const aiNewsData = [
    {
        "rank": 1,
        "koTitle": "백악관의 새로운 AI 일자리 허브에서는 대규모 해고가 없을 것으로 보입니다. 스탠퍼드대 데이터에 따르면 젊은 근로자의 임금이 19% 뒤처진 것으로 나타났습니다.",
        "enTitle": "The White House's new AI jobs hub sees no mass layoffs. Stanford data shows young workers 19% behind",
        "date": "2026-12-22",
        "originalDate": "2026-12-21",
        "sourceName": "Fortune",
        "sourceUrl": "https://news.google.com/rss/articles/CBMie0FVX3lxTFBtdkpDZ0NoSlNJWGVLa18yTE50c2xXWkpTTmVDbHRVRDI2T3h4NVl3Q04wN0Rqc0NFMFBmdVByV01iRkg2RXdIR01kQzczVjZGZXZRMGJZcHZ6UXlham9ZV3g5Z3dwelFudUpIdjlyb1huLXJoZHlRMEYxYw?oc=5",
        "isRepublished": false,
        "viralRate": "99%",
        "analysis": "글로벌 AI 트렌드 체크! 백악관의 새로운 AI 일자리 허브에서는 대규모 해고가 없을 것으로 보입니다. 스탠퍼드대 데이터에 따르면 젊은 근로자의 임금이 19% 뒤처진 것으로 나타났습니다. 소식은 현재 북미권에서 화제입니다. 우리에게 어떤 기회가 될지 분석이 필요합니다.",
        "isTopPick": true
    },
    {
        "rank": 2,
        "koTitle": "미국 Workforce Hub가 AI의 일자리 영향력을 추적합니다",
        "enTitle": "US Workforce Hub Tracks AI’s Impact on Jobs",
        "date": "2026-12-22",
        "originalDate": "2026-12-21",
        "sourceName": "TechRepublic",
        "sourceUrl": "https://news.google.com/rss/articles/CBMie0FVX3lxTE1oZXlMZEZoU3huSU9XTWpLZVREMWRKODNXd0hRMi1lNWNqY0J4MXZ2RTEyU3dKUmJPdzN0aFZIMlc0dGM2YUNHM3N4aE00SUNyYVVZTzBmSVdTZEZ5dzJ6Q2tZNkNZWVR2M09kUjY5U2NTMURJaFItdHF4cw?oc=5",
        "isRepublished": false,
        "viralRate": "95%",
        "analysis": "글로벌 AI 트렌드 체크! 미국 Workforce Hub가 AI의 일자리 영향력을 추적합니다 소식은 현재 북미권에서 화제입니다. 우리에게 어떤 기회가 될지 분석이 필요합니다."
    },
    {
        "rank": 3,
        "koTitle": "세계경제포럼, AI가 글로벌 고용에 미치는 영향에 대한 '2027년 일자리의 미래' 보고서 발표",
        "enTitle": "World Economic Forum Releases Future of Jobs Report 2027 on AI's Impact on Global Employment",
        "date": "2026-12-22",
        "originalDate": "2026-12-21",
        "sourceName": "Benzinga",
        "sourceUrl": "https://news.google.com/rss/articles/CBMiwwFBVV95cUxOb2NoNWlXalV2MkhZam8zajNuWlBJaUFmV1dGcmhEOE1YLWJkRWtqNjNZMHYwS1BQdkZxZnAzOWlBemU2c0d2V3M0ZWhVNl8zTHFvLTlCZjFmQmZfbVZJRFBaM3pfMXRNaXhsOFJCM21mb24wUUpqanRMU2ZlTThEaUY1RnVjd0UyWGVLaEZGR2pLMzlZZ2FmZFBVbFdvYkkzSnFFbXZYZEZIQTQ5YnhDWGhrZjB1bjU2LVdLZXY1Tm1lT2s?oc=5",
        "isRepublished": false,
        "viralRate": "94%",
        "analysis": "글로벌 AI 트렌드 체크! 세계경제포럼, AI가 글로벌 고용에 미치는 영향에 대한 '2027년 일자리의 미래' 보고서 발표 소식은 현재 북미권에서 화제입니다. 우리에게 어떤 기회가 될지 분석이 필요합니다."
    }
];


// ─── 💡 2030 세대 AI 트렌드 TOP 3 ── 디팀장 X 코다리 기획 주제 ───
// 단순 뉴스가 아닌, 2030의 삶을 바꿀 '기가 막힌 주제' 기반 큐레이션
const generalTrendingData = [
    {
        "rank": 1,
        "koTitle": "앤트로픽, 클로드 오퍼스·소넷 5.6 공개…성능 높이고 가격 동결",
        "enTitle": "앤트로픽, 클로드 오퍼스·소넷 5.6 공개…성능 높이고 가격 동결",
        "date": "2026-12-22",
        "originalDate": "2026-12-22",
        "sourceName": "Chosunbiz",
        "sourceUrl": "https://news.google.com/rss/articles/CBMiggFBVV95cUxNbGEwcEh3RzdmbVNtYlI5SVFaWGxBWmE3X2FTWG0walBFWVZYTkZEeGczNlhia3hremlSbmR4MWdXSnpmdDZueGI2bDFIeGhrSUw2cHFLcDlkLUpoNUVNU3MxZ3FTdV9Fb0UtZ2RQR1UwWTEyUXJFWmxDN0JsRmt6QjJ30gGWAUFVX3lxTE1rdC1pRnBDbnkxSFI0T0pXX05HOWFETFFvUUFRR2hvQ0l5MkhIRmxJd2lvVkF3RzVydzN3SzdIMlZYX3hiOHNvNzRPUmc5WThsMnZfdjlfWjQ5ZC1sQUVVYVh3MXQ5Y25qUDVnSHhjS3lYRVZkN1pYRXZieV9SNzhQS2xETnhldjlBaFFxVWR1c0lKbzVoZw?oc=5",
        "isRepublished": false,
        "viralRate": "99%",
        "analysis": "2030을 위한 AI 실무 팁! 앤트로픽, 클로드 오퍼스·소넷 5.6 공개…성능 높이고 가격 동결 관련 소식입니다. 이 기술을 어떻게 내 업무나 수익에 연결할지 고민해볼 시점입니다.",
        "category": "Hot Issue"
    },
    {
        "rank": 2,
        "koTitle": "키움증권, AI 조건검색 자동답변 서비스 출시",
        "enTitle": "키움증권, AI 조건검색 자동답변 서비스 출시",
        "date": "2026-12-22",
        "originalDate": "2026-12-22",
        "sourceName": "코리아리포트",
        "sourceUrl": "https://news.google.com/rss/articles/CBMicEFVX3lxTFBQelRBdExqVjFSaEY5dHFMS0l0RDJSZ29hbzdhb2Y0SVExY3pCd0dNaTFnVVY4Y1VUb1k0cmxxdTJXUXRBUEhIQWdzQjZ4YXhUc1VNanBFRUNPXzhPRURfMjJ0Ty1JZW9SNUo5N1ViYUM?oc=5",
        "isRepublished": false,
        "viralRate": "99%",
        "analysis": "2030을 위한 AI 실무 팁! 키움증권, AI 조건검색 자동답변 서비스 출시 관련 소식입니다. 이 기술을 어떻게 내 업무나 수익에 연결할지 고민해볼 시점입니다.",
        "category": "Life & Money"
    },
    {
        "rank": 3,
        "koTitle": "코오롱베니트, 스마트홈·모바일 앱에 AI 에이전트 적용 서비스 출시",
        "enTitle": "코오롱베니트, 스마트홈·모바일 앱에 AI 에이전트 적용 서비스 출시",
        "date": "2026-12-22",
        "originalDate": "2026-12-21",
        "sourceName": "AI타임스",
        "sourceUrl": "https://news.google.com/rss/articles/CBMiakFVX3lxTE1INlgwck1mdlVpTzRqTjNhZ1p3X2RRLWpZVG4yTFJoNDdEVHFpN0F5UFhmUEJHNXYxNDRhNFEwanEwdHc5MDdRMDJSRnQtbTJYWkN1cUhRaGdCVFpETm1iVGRZa3ZWaUtXTkE?oc=5",
        "isRepublished": false,
        "viralRate": "99%",
        "analysis": "2030을 위한 AI 실무 팁! 코오롱베니트, 스마트홈·모바일 앱에 AI 에이전트 적용 서비스 출시 관련 소식입니다. 이 기술을 어떻게 내 업무나 수익에 연결할지 고민해볼 시점입니다.",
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
