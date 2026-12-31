/**
 * AI 이슈 큐레이터 - 데이터 매니저 (Brand & Influencer Edition)
 * 코다리 부장 & 뿌리 제작 🫡
 * 최신 업데이트: 2026-12-31
 */

// ─── 📰 AI 핵심 이슈 TOP 3 ── 코다리 선별, 카드뉴스 터질 가능성 기준 ───
const aiNewsData = [
    {
        "rank": 1,
        "koTitle": "Workers Aren’t Ready for What’s About to Happen to Their Jobs",
        "enTitle": "Workers Aren’t Ready for What’s About to Happen to Their Jobs",
        "date": "2026-12-31",
        "originalDate": "2026-12-30",
        "sourceName": "The Atlantic",
        "sourceUrl": "https://news.google.com/rss/articles/CBMid0FVX3lxTE9MRFRZTVNqNEtSVm1NeWN4dWstaVpMODFabXM3THEtcVdSdGFOMV9BdWNENDlCOEUyTnI1UUtZeUM3YnhPbkFDZUhyN0R2Z19CVmFPM2h3NG5Jb2dScjBWekVtX1I5Q0Zpbm1DemdGODh2Y09ab2V3?oc=5",
        "isRepublished": false,
        "viralRate": "97%",
        "analysis": "글로벌 AI 트렌드 체크! Workers Aren’t Ready for What’s About to Happen to Their Jobs 소식은 현재 북미권에서 화제입니다. 우리에게 어떤 기회가 될지 분석이 필요합니다.",
        "isTopPick": true
    },
    {
        "rank": 2,
        "koTitle": "Meta AI Chief Wang’s Leaked Remarks: What They Mean for the Future of Jobs",
        "enTitle": "Meta AI Chief Wang’s Leaked Remarks: What They Mean for the Future of Jobs",
        "date": "2026-12-31",
        "originalDate": "2026-12-30",
        "sourceName": "Around Prague",
        "sourceUrl": "https://news.google.com/rss/articles/CBMiqwFBVV95cUxQRG84Y2gwODB1Wk42ZGJxaGJWQ2UzR2hjOHVKck5ScVBYeWttTzZUV2p1NEhEaE51QVZxdVF3WDdjak05X0JLczRuTWZneDNtQVRFOHljamtIOXE2NzkxVTFtbHNFT2p4NFZoTzhlVzA4MU1RVWhfSjNIV1hLWTVsUFlYTXFxNklnUmlVOWNIMFRtdXdocjlxd1RNTU1pcV9JNlR1bDdUOFNuN3M?oc=5",
        "isRepublished": false,
        "viralRate": "92%",
        "analysis": "글로벌 AI 트렌드 체크! Meta AI Chief Wang’s Leaked Remarks: What They Mean for the Future of Jobs 소식은 현재 북미권에서 화제입니다. 우리에게 어떤 기회가 될지 분석이 필요합니다."
    },
    {
        "rank": 3,
        "koTitle": "'AI is changing everything. But it's my generation that will pay the price'",
        "enTitle": "'AI is changing everything. But it's my generation that will pay the price'",
        "date": "2026-12-31",
        "originalDate": "2026-12-30",
        "sourceName": "The Herald",
        "sourceUrl": "https://news.google.com/rss/articles/CBMiqAFBVV95cUxOTXBGZkU3ZzdiSWFBVjQyYUljSmJmX2ZWOHNQNUVOVXFTZlhmX1hOSnYxQlZSSTVTVEFkOTZONzlUNjFZRmxwNFRsRXhUODZyZFVSMnF1ZGZzUnluR1B2d3RhSElEbFk0eVpsZERPYWdFQTc1SGoyTHp5NlFuNjN2cDhMNVBuRHpUSXY2WHRKRmxWTlpEMXdWREMyMzg3U01hRXJpcExVdmk?oc=5",
        "isRepublished": false,
        "viralRate": "90%",
        "analysis": "글로벌 AI 트렌드 체크! 'AI is changing everything. But it's my generation that will pay the price' 소식은 현재 북미권에서 화제입니다. 우리에게 어떤 기회가 될지 분석이 필요합니다."
    }
];


// ─── 💡 2030 세대 AI 트렌드 TOP 3 ── 디팀장 X 코다리 기획 주제 ───
// 단순 뉴스가 아닌, 2030의 삶을 바꿀 '기가 막힌 주제' 기반 큐레이션
const generalTrendingData = [
    {
        "rank": 1,
        "koTitle": "원하는 직업까지 몇 년?…AI가 취업·이직 '로드맵' 짜준다",
        "enTitle": "원하는 직업까지 몇 년?…AI가 취업·이직 '로드맵' 짜준다",
        "date": "2026-12-31",
        "originalDate": "2026-12-31",
        "sourceName": "뉴시스",
        "sourceUrl": "https://news.google.com/rss/articles/CBMiYEFVX3lxTE9yLWNFWWJYUHBxeTRuVlJQcllYNXRQMFlkYlJqTV83UUQwSW5zRUQ4emU0Z25fQ3pKTUt3eHhTd2NwcGZaNU9lWldLRjZNY2IwUnp1U0x2T2pFZEI5M19CSdIBeEFVX3lxTE9xU3lsRDRZNlNsajhiQk05Qm02dl9MdFVHYVRseHBZdEFidkpGZnp3WlM1bGVJNHd4WUtOVkljczU4LXdVaDVEUGcxZHpzZkUzdHNQeFNqS3liQVpudk0wVmtSaUt1M0dfV3pmLTV4eWo5RUo3U3JwXw?oc=5",
        "isRepublished": false,
        "viralRate": "99%",
        "analysis": "2030을 위한 AI 실무 팁! 원하는 직업까지 몇 년?…AI가 취업·이직 '로드맵' 짜준다 관련 소식입니다. 이 기술을 어떻게 내 업무나 수익에 연결할지 고민해볼 시점입니다.",
        "category": "Hot Issue"
    },
    {
        "rank": 2,
        "koTitle": "제논, 개인용 AI 에이전트 베타 서비스 공개…내년 2월 정식 출시",
        "enTitle": "제논, 개인용 AI 에이전트 베타 서비스 공개…내년 2월 정식 출시",
        "date": "2026-12-31",
        "originalDate": "2026-12-30",
        "sourceName": "전자신문",
        "sourceUrl": "https://news.google.com/rss/articles/CBMiTkFVX3lxTE1OcVpZalJwZjRSclpnNE1CdWpCQU1pT0I5NXJiY0ZiZERHVnBxY2h2dG1HWWkwTnlOakpFWEk3MlFIZ1FsdWN4NnRORGdEQQ?oc=5",
        "isRepublished": false,
        "viralRate": "99%",
        "analysis": "2030을 위한 AI 실무 팁! 제논, 개인용 AI 에이전트 베타 서비스 공개…내년 2월 정식 출시 관련 소식입니다. 이 기술을 어떻게 내 업무나 수익에 연결할지 고민해볼 시점입니다.",
        "category": "Life & Money"
    },
    {
        "rank": 3,
        "koTitle": "새해 화두는 '신뢰할 수 있는 AI'...NIA, 12대 AI·디지털 트렌드 발표",
        "enTitle": "새해 화두는 '신뢰할 수 있는 AI'...NIA, 12대 AI·디지털 트렌드 발표",
        "date": "2026-12-31",
        "originalDate": "2026-12-31",
        "sourceName": "전자신문",
        "sourceUrl": "https://news.google.com/rss/articles/CBMiTkFVX3lxTE9SME4tZmtHLW5DbUxoRUxMeVI5bUxaZnFtRGt3WW9RVlp1aG43WUJOWkFPakplYmdmU0MtanotOFNhTk5ObXhaYW52a0lQdw?oc=5",
        "isRepublished": false,
        "viralRate": "98%",
        "analysis": "2030을 위한 AI 실무 팁! 새해 화두는 '신뢰할 수 있는 AI'...NIA, 12대 AI·디지털 트렌드 발표 관련 소식입니다. 이 기술을 어떻게 내 업무나 수익에 연결할지 고민해볼 시점입니다.",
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
