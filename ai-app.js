/**
 * AI 이슈 큐레이터 - 데이터 매니저 (Brand & Influencer Edition)
 * 코다리 부장 & 뿌리 제작 🫡
 * 최신 업데이트: 2026-12-16
 */

// ─── 📰 AI 핵심 이슈 TOP 3 ── 코다리 선별, 카드뉴스 터질 가능성 기준 ───
const aiNewsData = [
    {
        "rank": 1,
        "koTitle": "어떤 목적을 위해 학생을 모집하나요? AI, 일자리의 미래, 그리고 대학이 제공해야 하는 학위",
        "enTitle": "Recruiting students for what? AI, the future of work, and the degrees universities need to offer",
        "date": "2026-12-16",
        "originalDate": "2026-12-15",
        "sourceName": "ICEF Monitor",
        "sourceUrl": "https://news.google.com/rss/articles/CBMixgFBVV95cUxNSjNqeTFUaHJabDVHeC04R0lqV0dEWjA2N1FQX3FfQXpvdW9pZ0xSdlBONl9GejhjelJFRHhSaGl5WmZSU2VVUXRpTVNXd29UdU00cE11VzZZcHRRUWx0RmtnQ1hucGNnbk5jNlFDS0NtWWpKM1AxcEZTU1ZsV0pnYnFhSE5nbDJqQW1UUGlHWmdya05SVlQycDYxRW5wNEpxUGV4QVVqQ2d2YVd4RkhPU0M1OVpZTVM3eWpyRFhCdTdFRHk2Vmc?oc=5",
        "isRepublished": false,
        "viralRate": "92%",
        "analysis": "글로벌 AI 트렌드 체크! 어떤 목적을 위해 학생을 모집하나요? AI, 일자리의 미래, 그리고 대학이 제공해야 하는 학위 소식은 현재 북미권에서 화제입니다. 우리에게 어떤 기회가 될지 분석이 필요합니다.",
        "isTopPick": true
    },
    {
        "rank": 2,
        "koTitle": "2027년 구직자 서밋, AI 주도형 구직 시장의 중심에 인간을 두다",
        "enTitle": "2027 Job Seeker Summit Puts Humans at the Center of an AI-Driven Job Market",
        "date": "2026-12-16",
        "originalDate": "2026-12-15",
        "sourceName": "The Detroit News",
        "sourceUrl": "https://news.google.com/rss/articles/CBMiywFBVV95cUxQNEEwTTctbVJfNk1CY2h0aWVBTmt6RV9pc2s3d3padlBaeGdjMWZ5czhpNU1FemN6ai1zOFV5TWFnMmktSkdwaUc0TWRPeDdLN2UwTVNGandjV1BweTF0clBIV1A2Um5za1pJdWdjU25EbXdBdHNCbmZpOTFGaF92bUZhb041WnFOWXNJeDk1QlNRUEE5YnBVQXllY3VlN0kxQ2YwakxWcEJGUW95UE1BblRCSTlTcE9BMzNscDdyWXd0Vi01bkFIQk5DUQ?oc=5",
        "isRepublished": false,
        "viralRate": "93%",
        "analysis": "글로벌 AI 트렌드 체크! 2027년 구직자 서밋, AI 주도형 구직 시장의 중심에 인간을 두다 소식은 현재 북미권에서 화제입니다. 우리에게 어떤 기회가 될지 분석이 필요합니다."
    },
    {
        "rank": 3,
        "koTitle": "AI의 영향을 받는 직업군",
        "enTitle": "The jobs in the AI line of fire",
        "date": "2026-12-16",
        "originalDate": "2026-12-15",
        "sourceName": "Bangkok Post",
        "sourceUrl": "https://news.google.com/rss/articles/CBMigwFBVV95cUxQX2pOTmpWd3ZaQ19FNUlUMFFWUEd1akQ5b3NpQlc0ejc2bDhzajJabjNELXg1bkhkcmdTUXB4dGN5NG9zUjhWbmVrekI0VXo1cEZpeUdnbW1BZWVBVTV4LVp5V2J2QXB1aXJLTXhaek9iMXQ1ZGhVaWRGTGpQMzl0bXBLUQ?oc=5",
        "isRepublished": false,
        "viralRate": "92%",
        "analysis": "글로벌 AI 트렌드 체크! AI의 영향을 받는 직업군 소식은 현재 북미권에서 화제입니다. 우리에게 어떤 기회가 될지 분석이 필요합니다."
    }
];


// ─── 💡 2030 세대 AI 트렌드 TOP 3 ── 디팀장 X 코다리 기획 주제 ───
// 단순 뉴스가 아닌, 2030의 삶을 바꿀 '기가 막힌 주제' 기반 큐레이션
const generalTrendingData = [
    {
        "rank": 1,
        "koTitle": "한투운용, 내년 투자전략 공개…AI 수익화·휴머노이드 주목",
        "enTitle": "한투운용, 내년 투자전략 공개…AI 수익화·휴머노이드 주목",
        "date": "2026-12-16",
        "originalDate": "2026-12-16",
        "sourceName": "매일일보",
        "sourceUrl": "https://news.google.com/rss/articles/CBMiZEFVX3lxTE1xaHZKR3ItSDlOQkd3NFN0Xzc3bnZVVW44elVzZjZjX2tKR1J0bnNjOE1iOTZmazlBVGhFaVZlUGNGdUxQTlBDd1oxNGlxX0F3WkV1XzZ0ckxyZGR2T0UzcW5FUlI?oc=5",
        "isRepublished": false,
        "viralRate": "99%",
        "analysis": "2030을 위한 AI 실무 팁! 한투운용, 내년 투자전략 공개…AI 수익화·휴머노이드 주목 관련 소식입니다. 이 기술을 어떻게 내 업무나 수익에 연결할지 고민해볼 시점입니다.",
        "category": "Hot Issue"
    },
    {
        "rank": 2,
        "koTitle": "[AI 트렌드] KT 컨소시엄, ‘모두의 AI’ 이음큐브 정식 출시…TV·전화로 누구나 AI 이용 外",
        "enTitle": "[AI 트렌드] KT 컨소시엄, ‘모두의 AI’ 이음큐브 정식 출시…TV·전화로 누구나 AI 이용 外",
        "date": "2026-12-16",
        "originalDate": "2026-12-15",
        "sourceName": "베이비뉴스",
        "sourceUrl": "https://news.google.com/rss/articles/CBMibEFVX3lxTE95SWJNNEpvSkxEbmVvc1A3V1BTSmQ3UFl2N05CZ2c4eFE3Zk1BVUlCNHNXRUQteExSTUYzRkpkNWVheE9wSGlXd2xmUElURmVrdjdjbFFHV2h4WGFHV3V1aXN2cVQ5ZHZGZ09BdA?oc=5",
        "isRepublished": false,
        "viralRate": "99%",
        "analysis": "2030을 위한 AI 실무 팁! [AI 트렌드] KT 컨소시엄, ‘모두의 AI’ 이음큐브 정식 출시…TV·전화로 누구나 AI 이용 外 관련 소식입니다. 이 기술을 어떻게 내 업무나 수익에 연결할지 고민해볼 시점입니다.",
        "category": "Life & Money"
    },
    {
        "rank": 3,
        "koTitle": "전 국민 무료 ‘모두의 AI’ 출시… KTX 예매 등 공공서비스 연동 강점",
        "enTitle": "전 국민 무료 ‘모두의 AI’ 출시… KTX 예매 등 공공서비스 연동 강점",
        "date": "2026-12-16",
        "originalDate": "2026-12-16",
        "sourceName": "주간동아",
        "sourceUrl": "https://news.google.com/rss/articles/CBMiaEFVX3lxTE9RU3BvdTgxSUlzMTU5TTZFSjBzdlVBT3M5anp3dTkyc2hPY3lDWnBPT19JenFRMzJnbzVoT3NiZkdicUlTcFVGMldoOExiN2xTNVNmOW5wN2ZFdXZWZ2ZYOUJLejJ0QlBB?oc=5",
        "isRepublished": false,
        "viralRate": "99%",
        "analysis": "2030을 위한 AI 실무 팁! 전 국민 무료 ‘모두의 AI’ 출시… KTX 예매 등 공공서비스 연동 강점 관련 소식입니다. 이 기술을 어떻게 내 업무나 수익에 연결할지 고민해볼 시점입니다.",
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
