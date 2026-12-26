/**
 * AI 이슈 큐레이터 - 데이터 매니저 (Brand & Influencer Edition)
 * 코다리 부장 & 뿌리 제작 🫡
 * 최신 업데이트: 2026-12-26
 */

// ─── 📰 AI 핵심 이슈 TOP 3 ── 코다리 선별, 카드뉴스 터질 가능성 기준 ───
const aiNewsData = [
    {
        "rank": 1,
        "koTitle": "2027년 일자리의 미래 보고서: 고용주가 졸업생에게 원하는 것",
        "enTitle": "Future of Jobs Report 2027: What Employers Want From Graduates",
        "date": "2026-12-26",
        "originalDate": "2026-12-24",
        "sourceName": "UC Today",
        "sourceUrl": "https://news.google.com/rss/articles/CBMiiAFBVV95cUxOREJtMnhpNFVRN092cXRwaWJIM01Tb0x2OHBHMm5EbDd1VjRNR0p2QXhsb1RzRnVJd083bHdvamtyY0tmYktGeTNaZUVFaUVadTNqVVVDVmtaVWJlZ3E2RlAzQ0VyMlZaaWxkdjdDMzJOQ3lNR2hsTklLSjBfellxZmRUZTJORDVF?oc=5",
        "isRepublished": false,
        "viralRate": "91%",
        "analysis": "글로벌 AI 트렌드 체크! 2027년 일자리의 미래 보고서: 고용주가 졸업생에게 원하는 것 소식은 현재 북미권에서 화제입니다. 우리에게 어떤 기회가 될지 분석이 필요합니다.",
        "isTopPick": true
    },
    {
        "rank": 2,
        "koTitle": "호주의 AI 예측에 따르면 초반 경력 성과가 저조한 것으로 나타났습니다.",
        "enTitle": "Australia’s AI forecast shows weaker early-career outcomes",
        "date": "2026-12-26",
        "originalDate": "2026-12-24",
        "sourceName": "Quasa.io",
        "sourceUrl": "https://news.google.com/rss/articles/CBMilwFBVV95cUxNeVFZbHR5bUNpNVNzc3hJNFlzOVVUaFZ2V255NFNWOHBrQV9rTzRZSFhyam50bmJXZ2FweEM3QnhNSDQ4V0k5OGt4dXpucVA4SFJMc0c2SjBjaGRCWGwxVDViMFcwZFNUd3VJcFBsd0RBRktsVE9hZnpWS0JpU0tpTUhpTVRWdjBrc0pIWTl3U2tVQ1pFSEJN?oc=5",
        "isRepublished": false,
        "viralRate": "90%",
        "analysis": "글로벌 AI 트렌드 체크! 호주의 AI 예측에 따르면 초반 경력 성과가 저조한 것으로 나타났습니다. 소식은 현재 북미권에서 화제입니다. 우리에게 어떤 기회가 될지 분석이 필요합니다."
    },
    {
        "rank": 3,
        "koTitle": "영국, 조기 AI 일자리 지원 제안. 세부 사항은 봄에 발표 예정",
        "enTitle": "Britain proposes early AI job help; details await spring",
        "date": "2026-12-26",
        "originalDate": "2026-12-24",
        "sourceName": "Quasa.io",
        "sourceUrl": "https://news.google.com/rss/articles/CBMinAFBVV95cUxNbk4xb3YwbHI0dW4wb0VVd1NsLUVKMm9QNG9xQWFzaldCQ2FhQnZQdVBPUk9aQ05hak5IZzVlU2FiaUs2NEczN1g1V2hDYWFId1htbG9SUmZZSjR2cmlSdlVyN0IyS3RXc2ZNNEtMX3V0TFJlZFBHT1ViZU94Rml4UzdzZy1FaWtrTWpOMDhveEx6dTBMX0hKNjNONF8?oc=5",
        "isRepublished": false,
        "viralRate": "90%",
        "analysis": "글로벌 AI 트렌드 체크! 영국, 조기 AI 일자리 지원 제안. 세부 사항은 봄에 발표 예정 소식은 현재 북미권에서 화제입니다. 우리에게 어떤 기회가 될지 분석이 필요합니다."
    }
];


// ─── 💡 2030 세대 AI 트렌드 TOP 3 ── 디팀장 X 코다리 기획 주제 ───
// 단순 뉴스가 아닌, 2030의 삶을 바꿀 '기가 막힌 주제' 기반 큐레이션
const generalTrendingData = [
    {
        "rank": 1,
        "koTitle": "네이버 AI 비서 ‘버드’, 출시 8일 만에 앱마켓 1위…메타 앱 제치고 돌풍",
        "enTitle": "네이버 AI 비서 ‘버드’, 출시 8일 만에 앱마켓 1위…메타 앱 제치고 돌풍",
        "date": "2026-12-26",
        "originalDate": "2026-12-25",
        "sourceName": "위런치",
        "sourceUrl": "https://news.google.com/rss/articles/CBMiZEFVX3lxTE5jaW11WWdmQ09RODd2bWxUc0M4clhuZjVkelFDb2xseUNhLXFLWTBwUVpIem00Y00tQmZUR3VEdGNpNkQ1elB4c0JVbUJrVE1HOXJaUXBaR1k5UWFVbWpnMkNLTjM?oc=5",
        "isRepublished": false,
        "viralRate": "99%",
        "analysis": "2030을 위한 AI 실무 팁! 네이버 AI 비서 ‘버드’, 출시 8일 만에 앱마켓 1위…메타 앱 제치고 돌풍 관련 소식입니다. 이 기술을 어떻게 내 업무나 수익에 연결할지 고민해볼 시점입니다.",
        "category": "Hot Issue"
    },
    {
        "rank": 2,
        "koTitle": "[그래픽] AI 비서 9종 비교…내 생활에 맞는 서비스는",
        "enTitle": "[그래픽] AI 비서 9종 비교…내 생활에 맞는 서비스는",
        "date": "2026-12-26",
        "originalDate": "2026-12-25",
        "sourceName": "뉴시스",
        "sourceUrl": "https://news.google.com/rss/articles/CBMiYEFVX3lxTE8xVEhZZ2lna0pKNTJiNjJLWHJFczhDOW5IRXBacXo5Y3c2OTVNMVpVay0yUTBiOGxXYjR4UzZlZ1JZNmw3WkpoOTdsU184MGlOLUhGUDA0ejhLdTVETktlcw?oc=5",
        "isRepublished": false,
        "viralRate": "98%",
        "analysis": "2030을 위한 AI 실무 팁! [그래픽] AI 비서 9종 비교…내 생활에 맞는 서비스는 관련 소식입니다. 이 기술을 어떻게 내 업무나 수익에 연결할지 고민해볼 시점입니다.",
        "category": "Life & Money"
    },
    {
        "rank": 3,
        "koTitle": "클로드 코드, 실행 시간 95%는 대기...메모리 최대 84% 절감 가능",
        "enTitle": "클로드 코드, 실행 시간 95%는 대기...메모리 최대 84% 절감 가능",
        "date": "2026-12-26",
        "originalDate": "2026-12-25",
        "sourceName": "AI타임스",
        "sourceUrl": "https://news.google.com/rss/articles/CBMiakFVX3lxTFAwX0tKbXlWOEdRdFhGRVZ3WXNEc2hPT3R4MzMySFk5d0lMZTdkUGNMSHZjd3dSSUlBUU9JNU4tbnVQdmcwZ29UUGthMnZSTkJUZGZWN2l0SU96Q0N3bVUyaDRvUFh3YlpjbXc?oc=5",
        "isRepublished": false,
        "viralRate": "97%",
        "analysis": "2030을 위한 AI 실무 팁! 클로드 코드, 실행 시간 95%는 대기...메모리 최대 84% 절감 가능 관련 소식입니다. 이 기술을 어떻게 내 업무나 수익에 연결할지 고민해볼 시점입니다.",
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
