/**
 * AI 이슈 큐레이터 - 데이터 매니저 (Brand & Influencer Edition)
 * 코다리 부장 & 뿌리 제작 🫡
 * 최신 업데이트: 2026-12-08
 */

// ─── 📰 AI 핵심 이슈 TOP 3 ── 코다리 선별, 카드뉴스 터질 가능성 기준 ───
const aiNewsData = [
    {
        "rank": 1,
        "koTitle": "일의 미래: 인간의 강점",
        "enTitle": "The future of work: The human advantage",
        "date": "2026-12-08",
        "originalDate": "2026-12-07",
        "sourceName": "Harvard Kennedy School",
        "sourceUrl": "https://news.google.com/rss/articles/CBMifkFVX3lxTFBVZjZIZy05NlkxcGt4eG1OMGFBOXFySERFMVdpdDRzbjBBUlVvLTZRQjJNTE5IMmJNMmRNYWtoUUVBY2ZRTkFwbnB4T0k5Y0kzOWV6dlFzN2NPNkY0aXhKbmhMQkdWenZTTm5FcVY2TUdDVHI5TUxKc3RGWHpsZw?oc=5",
        "isRepublished": false,
        "viralRate": "95%",
        "analysis": "글로벌 AI 트렌드 체크! 일의 미래: 인간의 강점 소식은 현재 북미권에서 화제입니다. 우리에게 어떤 기회가 될지 분석이 필요합니다.",
        "isTopPick": true
    },
    {
        "rank": 2,
        "koTitle": "AI를 넘어: 일의 미래를 형성하는 인간의 기술",
        "enTitle": "Beyond AI: The human skills shaping the future of work",
        "date": "2026-12-08",
        "originalDate": "2026-12-07",
        "sourceName": "The Business Journals",
        "sourceUrl": "https://news.google.com/rss/articles/CBMipAFBVV95cUxNZVFZUHZYdlpHNUpwaE53QWJCTW45X24wejMtWFNuYzJ2WENqRXFTd3ZYVE9rTFJ3T3lmUE9EVVJtY1BRTmltV1RrVzZ1VHFLc2tnYkdxU3Y5UVZpUmdiSFZfWlpMUkdrOEh2UXhjU0dBenhTbXowUF9HdHNLS0ppLTVVSXJFNDhBdWZnbXJRMG5id05UX2tsYUp0MWVVeDd2bU9uSQ?oc=5",
        "isRepublished": false,
        "viralRate": "93%",
        "analysis": "글로벌 AI 트렌드 체크! AI를 넘어: 일의 미래를 형성하는 인간의 기술 소식은 현재 북미권에서 화제입니다. 우리에게 어떤 기회가 될지 분석이 필요합니다."
    },
    {
        "rank": 3,
        "koTitle": "WEF 2027년 일자리의 미래: AI, 순일자리 및 교육 격차",
        "enTitle": "WEF Future of Jobs 2027: AI, net jobs and the training gap",
        "date": "2026-12-08",
        "originalDate": "2026-12-07",
        "sourceName": "businessnewssouthafrica.co.za",
        "sourceUrl": "https://news.google.com/rss/articles/CBMixAFBVV95cUxQeTZaNTl3Z3RMTTZseE5mYzYwckhseDdZNXNoMW1NZkFFd2pITzVtNWllUU5wbUpFNzNzT3BvZXF0b1p4dTZLTzFHZFNvclNSNE00dWhfZlVvM1ZBTEdIcENJMFV0SkhtNWZ3VV9CMjBpRUZRV2FVMDZac3ppc2R3V05wMWU2TjRIemMyZjVSeVE1bm1GNXJPODZza0RKMHdhNVFhZ0pzNHJiZlBsZVV0ZjdzaW42VVBSY01FUGN6bFVWdWZY?oc=5",
        "isRepublished": false,
        "viralRate": "92%",
        "analysis": "글로벌 AI 트렌드 체크! WEF 2027년 일자리의 미래: AI, 순일자리 및 교육 격차 소식은 현재 북미권에서 화제입니다. 우리에게 어떤 기회가 될지 분석이 필요합니다."
    }
];


// ─── 💡 2030 세대 AI 트렌드 TOP 3 ── 디팀장 X 코다리 기획 주제 ───
// 단순 뉴스가 아닌, 2030의 삶을 바꿀 '기가 막힌 주제' 기반 큐레이션
const generalTrendingData = [
    {
        "rank": 1,
        "koTitle": "[AI 트렌드] 국내 보안의 다음 과제...클로드 암호 연구가 던진 ‘전환과 검증’",
        "enTitle": "[AI 트렌드] 국내 보안의 다음 과제...클로드 암호 연구가 던진 ‘전환과 검증’",
        "date": "2026-12-08",
        "originalDate": "2026-12-07",
        "sourceName": "AI라이프경제",
        "sourceUrl": "https://news.google.com/rss/articles/CBMia0FVX3lxTE1DdVQ2Y21kdWdLNVR1NDZRNTdDN2w0SnZXWkVoRjBoQzNxZkFxVERMZnY3ZlBPMmpuOFh0aUpjbUpiNUhRNjJZQzRXZG8tR3dKc3hYeUFGZE5mUlF1YjZ0TEZJWDZMcE9jbzlV0gFvQVVfeXFMTm1RcnNnTDRxaU8zb05wbFprY3hobEs3OE8wWlpvbXoySzY3bEJfYm1UNVQwV2FVQm9ySHg2ejI1TEdBTjRiQm5ERlE1dUJ4V3Y0c0NrTElZbmZSQW9hbUpZVm51TENPRE5JTWg1WjJn?oc=5",
        "isRepublished": false,
        "viralRate": "99%",
        "analysis": "2030을 위한 AI 실무 팁! [AI 트렌드] 국내 보안의 다음 과제...클로드 암호 연구가 던진 ‘전환과 검증’ 관련 소식입니다. 이 기술을 어떻게 내 업무나 수익에 연결할지 고민해볼 시점입니다.",
        "category": "Hot Issue"
    },
    {
        "rank": 2,
        "koTitle": "카카오뱅크, AI가 지출관리 돕는 'AI 소비분석' 서비스 출시",
        "enTitle": "카카오뱅크, AI가 지출관리 돕는 'AI 소비분석' 서비스 출시",
        "date": "2026-12-08",
        "originalDate": "2026-12-08",
        "sourceName": "연합뉴스",
        "sourceUrl": "https://news.google.com/rss/articles/CBMiW0FVX3lxTE1VWG5rd3NYYnBtTTlpMV96NV9nTVlpUXFPUEV2V196T1BidlZ6V0tvcnkyUDktTWNDZXZ0WklNM2tJQjZoNURhQTJ5SEp0VlJLRThPbTdMNml1YnfSAWBBVV95cUxOUV9MUW5GWFR5aEUtNm9tbHh5OUM5UHo0VmRRR2F4aklNZ0pfRlV4ZUh3RG8zRjJCX0hydEVhd05lcWotZHI4emZ1WThsNkpJOUNSWXF4b1NLZmx3YThaSEM?oc=5",
        "isRepublished": false,
        "viralRate": "99%",
        "analysis": "2030을 위한 AI 실무 팁! 카카오뱅크, AI가 지출관리 돕는 'AI 소비분석' 서비스 출시 관련 소식입니다. 이 기술을 어떻게 내 업무나 수익에 연결할지 고민해볼 시점입니다.",
        "category": "Life & Money"
    },
    {
        "rank": 3,
        "koTitle": "KT, 신규 디지털 통신 브랜드 '냅냅' 앱 출시···엔비디아와 AI 기반 6G 핵심 기술 개발",
        "enTitle": "KT, 신규 디지털 통신 브랜드 '냅냅' 앱 출시···엔비디아와 AI 기반 6G 핵심 기술 개발",
        "date": "2026-12-08",
        "originalDate": "2026-12-08",
        "sourceName": "한국NGO신문",
        "sourceUrl": "https://news.google.com/rss/articles/CBMiaEFVX3lxTE1XaVhHOWxlN25uNWV1a21EV2IzajQ5WFZzajBYYmpibF9Sd2twamtPbUZ0aTZTUi1CY3o0bFJLdTFoWWtCN21MMWVSTS13MVdadlRMWXV6REZyZ2Z4YnpoSXJxdHhzNXZr?oc=5",
        "isRepublished": false,
        "viralRate": "98%",
        "analysis": "2030을 위한 AI 실무 팁! KT, 신규 디지털 통신 브랜드 '냅냅' 앱 출시···엔비디아와 AI 기반 6G 핵심 기술 개발 관련 소식입니다. 이 기술을 어떻게 내 업무나 수익에 연결할지 고민해볼 시점입니다.",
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
