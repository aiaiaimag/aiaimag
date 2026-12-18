/**
 * AI 이슈 큐레이터 - 데이터 매니저 (Brand & Influencer Edition)
 * 코다리 부장 & 뿌리 제작 🫡
 * 최신 업데이트: 2026-12-18
 */

// ─── 📰 AI 핵심 이슈 TOP 3 ── 코다리 선별, 카드뉴스 터질 가능성 기준 ───
const aiNewsData = [
    {
        "rank": 1,
        "koTitle": "AI job apocalypse, or worker shortage? Our newly elected leaders should plan for both",
        "enTitle": "AI job apocalypse, or worker shortage? Our newly elected leaders should plan for both",
        "date": "2026-12-18",
        "originalDate": "2026-12-17",
        "sourceName": "Fortune",
        "sourceUrl": "https://news.google.com/rss/articles/CBMimwFBVV95cUxNazZqeTBrdFVLYk1xRmZ4ZjV0LW50dlVrU25fcVZJV29CdXhhdWtzSEh3bG1OTWFuZFcxSFRRaWNlYUY5aERLanl5eGtvaWNrbEpXMDB5dVFiM3p1WjZWQWVNUnZ1YlRYVjdTVmxOOFhDS1BGNUt2a3E2bXRydXQ0anpHN1ozaDJWbzY1MHY2R0VTOVlpVjZOaGpzbw?oc=5",
        "isRepublished": false,
        "viralRate": "98%",
        "analysis": "글로벌 AI 트렌드 체크! AI job apocalypse, or worker shortage? Our newly elected leaders should plan for both 소식은 현재 북미권에서 화제입니다. 우리에게 어떤 기회가 될지 분석이 필요합니다.",
        "isTopPick": true
    },
    {
        "rank": 2,
        "koTitle": "The impact of AI on jobs by 2032",
        "enTitle": "The impact of AI on jobs by 2032",
        "date": "2026-12-18",
        "originalDate": "2026-12-17",
        "sourceName": "World Economic Forum",
        "sourceUrl": "https://news.google.com/rss/articles/CBMiqwFBVV95cUxPNkhPSWl3Y1U3ZDJwLTJhOHNDaE53SGpZdUVpVGRKMW8tWWJZZUxGSzk4UTY5eHdDbkNuZXVqSHpxZ0RScjdNQjR1OE9mbmQ3TFpodnVxa0Y0am9hUVNMRFJwLXQ1bkhKUVNVSE9nVHp3YlVTRFFhOTRld3oyUEQ1ZDltRURfdFRHY19YTllwcFM5clloWU45a1dqa2R3U1puR1dMNGJwN3F4UVk?oc=5",
        "isRepublished": false,
        "viralRate": "97%",
        "analysis": "글로벌 AI 트렌드 체크! The impact of AI on jobs by 2032 소식은 현재 북미권에서 화제입니다. 우리에게 어떤 기회가 될지 분석이 필요합니다."
    },
    {
        "rank": 3,
        "koTitle": "More Jobs Created Than Lost by 2032: Future Work Report Says Human Skills Still Matter",
        "enTitle": "More Jobs Created Than Lost by 2032: Future Work Report Says Human Skills Still Matter",
        "date": "2026-12-18",
        "originalDate": "2026-12-18",
        "sourceName": "Hope 103.2",
        "sourceUrl": "https://news.google.com/rss/articles/CBMitgFBVV95cUxOdDlPbVNtd2tPXzhYVUdxVVVmN2o3ZjR0VVBCY2V3Y1BLY1haYzhyZmdZX2J4SHU3aVNkYjNsemwyUm92Q2xqZjk1YkQ5WXNNRW42Zi1fdDJfLWx2UkpFZGVJSjdtNkdnUkUzTWRtTWxEN0VlMGN0a3hTa2lMd0ZQd2NTa3h6U0VEZ09KTG9DM2JWamRDYWxCQmhtRTdzbG8yTm1wS0x1dmZzRUFPTUN2eEtGS01KUQ?oc=5",
        "isRepublished": false,
        "viralRate": "93%",
        "analysis": "글로벌 AI 트렌드 체크! More Jobs Created Than Lost by 2032: Future Work Report Says Human Skills Still Matter 소식은 현재 북미권에서 화제입니다. 우리에게 어떤 기회가 될지 분석이 필요합니다."
    }
];


// ─── 💡 2030 세대 AI 트렌드 TOP 3 ── 디팀장 X 코다리 기획 주제 ───
// 단순 뉴스가 아닌, 2030의 삶을 바꿀 '기가 막힌 주제' 기반 큐레이션
const generalTrendingData = [
    {
        "rank": 1,
        "koTitle": "AI 노출 큰 美 산업 생산성 가속… 신입 취업문은 좁아져",
        "enTitle": "AI 노출 큰 美 산업 생산성 가속… 신입 취업문은 좁아져",
        "date": "2026-12-18",
        "originalDate": "2026-12-17",
        "sourceName": "디지털데일리",
        "sourceUrl": "https://news.google.com/rss/articles/CBMiZEFVX3lxTE9tVmdjYm9NcXlvOGNkcWRqNm5rNjMwRTdQRzJWXzR5V0JUcmQycEdHTEFRYVNQX05jUVdmLVFsZGdnNHJfT0VTOXVXSU85aHRVNVFiYUVHOUNOMDE0VmNUS0lpS2o?oc=5",
        "isRepublished": false,
        "viralRate": "99%",
        "analysis": "2030을 위한 AI 실무 팁! AI 노출 큰 美 산업 생산성 가속… 신입 취업문은 좁아져 관련 소식입니다. 이 기술을 어떻게 내 업무나 수익에 연결할지 고민해볼 시점입니다.",
        "category": "Hot Issue"
    },
    {
        "rank": 2,
        "koTitle": "“챗GPT·제미나이·클로드 보다 모두의 AI가 좋은 이유”…17년 만에 돌아온 ‘옴니아2’의 추억",
        "enTitle": "“챗GPT·제미나이·클로드 보다 모두의 AI가 좋은 이유”…17년 만에 돌아온 ‘옴니아2’의 추억",
        "date": "2026-12-18",
        "originalDate": "2026-12-17",
        "sourceName": "주간경향",
        "sourceUrl": "https://news.google.com/rss/articles/CBMiXkFVX3lxTE5EZXc0bUxQZVdiRmlnanIyLXQxVWlpaVBQM3hGWl8xM0huRDc0M05ER0RkWi1kNFZkTzlGMTQ0ak5VWE1sM3R2Qmc3U3RIWElCaXV4VXBJcnk1czBJZ0E?oc=5",
        "isRepublished": false,
        "viralRate": "98%",
        "analysis": "2030을 위한 AI 실무 팁! “챗GPT·제미나이·클로드 보다 모두의 AI가 좋은 이유”…17년 만에 돌아온 ‘옴니아2’의 추억 관련 소식입니다. 이 기술을 어떻게 내 업무나 수익에 연결할지 고민해볼 시점입니다.",
        "category": "Life & Money"
    },
    {
        "rank": 3,
        "koTitle": "[영상] 자율주행 택시부터 생활 로봇까지…대한민국 최초 ‘AI 도시’ 원주가 달라진다",
        "enTitle": "[영상] 자율주행 택시부터 생활 로봇까지…대한민국 최초 ‘AI 도시’ 원주가 달라진다",
        "date": "2026-12-18",
        "originalDate": "2026-12-17",
        "sourceName": "강원일보",
        "sourceUrl": "https://news.google.com/rss/articles/CBMiW0FVX3lxTE9kdjgyOWhLOGpEdEJkTE5McVBQTjNNa0VtcHBuSW1od092akNCTHAwSm9IbElWMzlrQUdjVkFxeFJ1dHB5QUdLSndVZmJRbjRONlRqc2p5b1k3SU0?oc=5",
        "isRepublished": false,
        "viralRate": "97%",
        "analysis": "2030을 위한 AI 실무 팁! [영상] 자율주행 택시부터 생활 로봇까지…대한민국 최초 ‘AI 도시’ 원주가 달라진다 관련 소식입니다. 이 기술을 어떻게 내 업무나 수익에 연결할지 고민해볼 시점입니다.",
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
