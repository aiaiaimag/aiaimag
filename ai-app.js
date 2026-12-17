/**
 * AI 이슈 큐레이터 - 데이터 매니저 (Brand & Influencer Edition)
 * 코다리 부장 & 뿌리 제작 🫡
 * 최신 업데이트: 2026-12-17
 */

// ─── 📰 AI 핵심 이슈 TOP 3 ── 코다리 선별, 카드뉴스 터질 가능성 기준 ───
const aiNewsData = [
    {
        "rank": 1,
        "koTitle": "트럼프 행정부, AI 및 일자리 추적을 위한 SI 인력 허브(SI Workforce Hub) 개설",
        "enTitle": "Trump administration launches SI Workforce Hub to track AI and jobs",
        "date": "2026-12-17",
        "originalDate": "2026-12-16",
        "sourceName": "Quartz",
        "sourceUrl": "https://news.google.com/rss/articles/CBMidkFVX3lxTE42SkJUYXdFZHJDcEY2RDQ5MzhyR25xQlQ3WEszaWlOMTh5N09ONjRMTWZBZXZPMlNmWWVRbXRaVlAtU0VGUXBJMm5DN3JlQlIyS1NwSlBoT191ZXNWZm1Jb3RYLWtnT1hycEphMHNfcmhOZV8yUmc?oc=5",
        "isRepublished": false,
        "viralRate": "98%",
        "analysis": "글로벌 AI 트렌드 체크! 트럼프 행정부, AI 및 일자리 추적을 위한 SI 인력 허브(SI Workforce Hub) 개설 소식은 현재 북미권에서 화제입니다. 우리에게 어떤 기회가 될지 분석이 필요합니다.",
        "isTopPick": true
    },
    {
        "rank": 2,
        "koTitle": "AI와 일의 미래: 인공지능이 직업을 변화시키는 방식",
        "enTitle": "AI and the Future of Work: How Artificial Intelligence Is Changing Jobs",
        "date": "2026-12-17",
        "originalDate": "2026-12-16",
        "sourceName": "WageIndicator",
        "sourceUrl": "https://news.google.com/rss/articles/CBMijwFBVV95cUxPaG5rV0JGenA1dEt3X3Z2SVR0WGVDQmMwRmdPbWMwd2VPaWQ0N3J0WlM1cjZ1UW1XV0pmNDY4UTZKVG5vSml4R0NPSDNfQzVOazNmT0tGeDlKazdjT1FZb1lSTHRVVDVqbG1CZ1hNNjhVZk1ISUJpck8zbVVJa1E2eTVKSkJ1QllSNUdwU2VNSQ?oc=5",
        "isRepublished": false,
        "viralRate": "93%",
        "analysis": "글로벌 AI 트렌드 체크! AI와 일의 미래: 인공지능이 직업을 변화시키는 방식 소식은 현재 북미권에서 화제입니다. 우리에게 어떤 기회가 될지 분석이 필요합니다."
    },
    {
        "rank": 3,
        "koTitle": "AI에 대한 근로자들의 우려가 일자리 상실을 넘어 실존적 공포로 커지고 있습니다.",
        "enTitle": "Workers' fears about AI grow beyond job loss to existential dread",
        "date": "2026-12-17",
        "originalDate": "2026-12-16",
        "sourceName": "Quartz",
        "sourceUrl": "https://news.google.com/rss/articles/CBMidkFVX3lxTE1ta2txcTlQMDUtRnF3R0NLcFY4ZTIybkNkblQwQVBfSVZlU00ydndhQ3RyV0c4T05pU255X0tEa2YzTDg3SnhSRXBhM2pJRFZtTWthbkNvLTM2dGNRMW9IOHMzbTZaeklmU3kzMlZNV0ZwdmNRNkE?oc=5",
        "isRepublished": false,
        "viralRate": "92%",
        "analysis": "글로벌 AI 트렌드 체크! AI에 대한 근로자들의 우려가 일자리 상실을 넘어 실존적 공포로 커지고 있습니다. 소식은 현재 북미권에서 화제입니다. 우리에게 어떤 기회가 될지 분석이 필요합니다."
    }
];


// ─── 💡 2030 세대 AI 트렌드 TOP 3 ── 디팀장 X 코다리 기획 주제 ───
// 단순 뉴스가 아닌, 2030의 삶을 바꿀 '기가 막힌 주제' 기반 큐레이션
const generalTrendingData = [
    {
        "rank": 1,
        "koTitle": "구글, 최고수준 보안AI 제미나이 티타늄 출시…GPT·클로드 제쳐",
        "enTitle": "구글, 최고수준 보안AI 제미나이 티타늄 출시…GPT·클로드 제쳐",
        "date": "2026-12-17",
        "originalDate": "2026-12-17",
        "sourceName": "연합뉴스",
        "sourceUrl": "https://news.google.com/rss/articles/CBMiW0FVX3lxTFBNWTAwVmMtdDExRTVDaG5GSTA0Rk5iVWdaQTFwTmFaVG9OczZTMXJJVDhIeFp1WDF5bUJMdzgwTm0wVjdVYkp4S01kcmhnZ0ZCOHJhZTNiT1oxWTDSAWBBVV95cUxPWXZYcHQyOVFrZkxodlRLUGFSLWdRQ1RVTDNreTFVaE1qY1RkYTlCWDNIVG5BM3V6RnpHUUVQLVBqMFZOYnBPOU1jX3Q5UFYyWWFPYlpmQlpWcEVKeTg0Tko?oc=5",
        "isRepublished": false,
        "viralRate": "99%",
        "analysis": "2030을 위한 AI 실무 팁! 구글, 최고수준 보안AI 제미나이 티타늄 출시…GPT·클로드 제쳐 관련 소식입니다. 이 기술을 어떻게 내 업무나 수익에 연결할지 고민해볼 시점입니다.",
        "category": "Hot Issue"
    },
    {
        "rank": 2,
        "koTitle": "AI통번역으로 건설현장 외국인 근로자와 대화…구독서비스 출시",
        "enTitle": "AI통번역으로 건설현장 외국인 근로자와 대화…구독서비스 출시",
        "date": "2026-12-17",
        "originalDate": "2026-12-17",
        "sourceName": "매일경제 마켓",
        "sourceUrl": "https://news.google.com/rss/articles/CBMiUkFVX3lxTE56Yno1anhzQWE2TEItYzVGUUNzQ29kUlVReS1jbzZMX180LWdzdnhFNFFtVzNud2FRbzFKU3Q4OGZIaDhGaGVVS2M1WmZpeTNGLWc?oc=5",
        "isRepublished": false,
        "viralRate": "99%",
        "analysis": "2030을 위한 AI 실무 팁! AI통번역으로 건설현장 외국인 근로자와 대화…구독서비스 출시 관련 소식입니다. 이 기술을 어떻게 내 업무나 수익에 연결할지 고민해볼 시점입니다.",
        "category": "Life & Money"
    },
    {
        "rank": 3,
        "koTitle": "구글, 보안 특화 AI '제미나이 티타늄' 공개…벤치마크 8개 부문 1위",
        "enTitle": "구글, 보안 특화 AI '제미나이 티타늄' 공개…벤치마크 8개 부문 1위",
        "date": "2026-12-17",
        "originalDate": "2026-12-16",
        "sourceName": "전자신문",
        "sourceUrl": "https://news.google.com/rss/articles/CBMiTkFVX3lxTE1XcEdtSXF2NkZQV1FpaU5oUzRGWEJfU3RxOWNzWmQ3Y3hZZEtQbFN1WDg0OXZtNkZNWXF0QTJ4UXBPSFMzMlRwT0stNGFldw?oc=5",
        "isRepublished": false,
        "viralRate": "98%",
        "analysis": "2030을 위한 AI 실무 팁! 구글, 보안 특화 AI '제미나이 티타늄' 공개…벤치마크 8개 부문 1위 관련 소식입니다. 이 기술을 어떻게 내 업무나 수익에 연결할지 고민해볼 시점입니다.",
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
