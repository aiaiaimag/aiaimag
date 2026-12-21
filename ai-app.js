/**
 * AI 이슈 큐레이터 - 데이터 매니저 (Brand & Influencer Edition)
 * 코다리 부장 & 뿌리 제작 🫡
 * 최신 업데이트: 2026-12-21
 */

// ─── 📰 AI 핵심 이슈 TOP 3 ── 코다리 선별, 카드뉴스 터질 가능성 기준 ───
const aiNewsData = [
    {
        "rank": 1,
        "koTitle": "빌 게이츠, AI가 일자리를 없앨 수 있다고 경고. 재교육의 의미는 무엇인가?",
        "enTitle": "Bill Gates Warns AI Can End Jobs. What’s The Point Of Reskilling?",
        "date": "2026-12-21",
        "originalDate": "2026-12-20",
        "sourceName": "Forbes",
        "sourceUrl": "https://news.google.com/rss/articles/CBMitgFBVV95cUxNaV9ZTUJsY0N3RkYxVzR1bjhrVFdkUjJWTHJ2Z3o1ZFJNSm9IeVFkS2xadDJ2T0djUU9JcDFHZE9vLUVaNmFoZ2ZTekUzRE12V0FOSlMwb2lnNVFxMEE5OVU4elN3ZXBmc3h6a2ZyQzFCd09PTnRLUGIzUU5HeEdRNE1qUmNsYzFuMlpmdWQtdS15Z19Xd09qZ1NIaFYtYlM4MkkxSEVvQkhSbTU3X3IzSFVRdzRKUQ?oc=5",
        "isRepublished": false,
        "viralRate": "96%",
        "analysis": "글로벌 AI 트렌드 체크! 빌 게이츠, AI가 일자리를 없앨 수 있다고 경고. 재교육의 의미는 무엇인가? 소식은 현재 북미권에서 화제입니다. 우리에게 어떤 기회가 될지 분석이 필요합니다.",
        "isTopPick": true
    },
    {
        "rank": 2,
        "koTitle": "우주비행사로부터 배울 수 있는 일자리의 미래에 대한 교훈",
        "enTitle": "What Astronauts Can Teach Us About the Future of Jobs",
        "date": "2026-12-21",
        "originalDate": "2026-12-20",
        "sourceName": "The New Indian Express",
        "sourceUrl": "https://news.google.com/rss/articles/CBMitAFBVV95cUxNcVAxdlRBUFFpdy1Sc00wYjFlYnp3ZUdpVjJQakVvNDM3LUtXY2FnN19jVGJQUlozUVN1VHQwZDhEZjFDM3hvVWVLWk90dDhoZW1JS3djSE1yQmJma2lLSTIyVEczOU03X0RrZ084UDNZLWh0T3hZeUtnbXF6NEo2VGlVNm5CejNUTi1wcGs2U3BWT0VRWlZkNW5hQzIwMHg4ekI0TVp6Qm1scnRrRjc5VVVtSHPSAcIBQVVfeXFMTmNTMEVDTjc5WnZza0QyNjdLM1FRU2oxbGFualZVLXU2SFVqSXVUelVxbFdpZ2tZRUlOc0psMGVVU2FKOV9qT3h2ZWlyQkV1Z0Z1SnVwXzh1WW5HLVhvMXN1MzRteFFyZE5lOHZaaXltRTdsckllNm1SeGZsWXloSy02SmszYloxVGVjQ2V2S1pLU0hfRGQxa25teEo0TTNMTDFTS05TZ2JyTnlzVWw3c0RxSG9wRFh5eDBCRWxmNXhYbEE?oc=5",
        "isRepublished": false,
        "viralRate": "92%",
        "analysis": "글로벌 AI 트렌드 체크! 우주비행사로부터 배울 수 있는 일자리의 미래에 대한 교훈 소식은 현재 북미권에서 화제입니다. 우리에게 어떤 기회가 될지 분석이 필요합니다."
    },
    {
        "rank": 3,
        "koTitle": "2032년까지 사라지는 일자리보다 더 많은 일자리가 창출될 것: 미래 일자리 보고서에 따르면 여전히 인간의 기술이 중요하다고 합니다.",
        "enTitle": "More Jobs Created Than Lost by 2032: Future Work Report Says Human Skills Still Matter",
        "date": "2026-12-21",
        "originalDate": "2026-12-18",
        "sourceName": "Hope 103.2",
        "sourceUrl": "https://news.google.com/rss/articles/CBMitgFBVV95cUxOdDlPbVNtd2tPXzhYVUdxVVVmN2o3ZjR0VVBCY2V3Y1BLY1haYzhyZmdZX2J4SHU3aVNkYjNsemwyUm92Q2xqZjk1YkQ5WXNNRW42Zi1fdDJfLWx2UkpFZGVJSjdtNkdnUkUzTWRtTWxEN0VlMGN0a3hTa2lMd0ZQd2NTa3h6U0VEZ09KTG9DM2JWamRDYWxCQmhtRTdzbG8yTm1wS0x1dmZzRUFPTUN2eEtGS01KUQ?oc=5",
        "isRepublished": false,
        "viralRate": "90%",
        "analysis": "글로벌 AI 트렌드 체크! 2032년까지 사라지는 일자리보다 더 많은 일자리가 창출될 것: 미래 일자리 보고서에 따르면 여전히 인간의 기술이 중요하다고 합니다. 소식은 현재 북미권에서 화제입니다. 우리에게 어떤 기회가 될지 분석이 필요합니다."
    }
];


// ─── 💡 2030 세대 AI 트렌드 TOP 3 ── 디팀장 X 코다리 기획 주제 ───
// 단순 뉴스가 아닌, 2030의 삶을 바꿀 '기가 막힌 주제' 기반 큐레이션
const generalTrendingData = [
    {
        "rank": 1,
        "koTitle": "이미 ‘돈 내는 고객’ 생겼다…韓 AI 서비스 수익화 속도",
        "enTitle": "이미 ‘돈 내는 고객’ 생겼다…韓 AI 서비스 수익화 속도",
        "date": "2026-12-21",
        "originalDate": "2026-12-20",
        "sourceName": "이데일리",
        "sourceUrl": "https://news.google.com/rss/articles/CBMigAFBVV95cUxOclhXZENzcnhURXAwV2h3dHRwdnhONHoyb1laZWZoSmVLQXpFYkthU2dXLVR3azFOQXVkS1dtenRoSkoxeEw3TEx6NUlWa21HNkI5QjRWMTZrTHlfQzVSclVjWVRpZ0N6YXVVM01jOEo5NjF3VHhxZWxfY0tNRllSMw?oc=5",
        "isRepublished": false,
        "viralRate": "99%",
        "analysis": "2030을 위한 AI 실무 팁! 이미 ‘돈 내는 고객’ 생겼다…韓 AI 서비스 수익화 속도 관련 소식입니다. 이 기술을 어떻게 내 업무나 수익에 연결할지 고민해볼 시점입니다.",
        "category": "Hot Issue"
    },
    {
        "rank": 2,
        "koTitle": "블루파머스, 소상공인 대상 ‘AI 미디어 콘텐츠’ 서비스 출시",
        "enTitle": "블루파머스, 소상공인 대상 ‘AI 미디어 콘텐츠’ 서비스 출시",
        "date": "2026-12-21",
        "originalDate": "2026-12-21",
        "sourceName": "한국일보",
        "sourceUrl": "https://news.google.com/rss/articles/CBMibkFVX3lxTE1IcEV4VHV3OHRwUWVheWNuWDZwb2k2bVNWNGVhMnlTUGllMFhkSklqcFpldHVnMkhBS1JkdGZCWlJrWWIzTjdwcnVIVWd6cXIzSHZiYUJ1OGpuc1lsSTJwMFFwWXAxeFpXOUxMU0tn0gFzQVVfeXFMTjVhSDQ3ckNxSFFnaFFTOW03YmN1dk9WUkxpMjZuZklxN2JaVnRCUU0tTlFPaVkyall1QWJQMl9RdzJ3bWdSWW94X3A1RVZkcUZFTjZpUEtOSkU5ZUJjdW1XXzRncGlVV25laW1HN2pueDBMYw?oc=5",
        "isRepublished": false,
        "viralRate": "99%",
        "analysis": "2030을 위한 AI 실무 팁! 블루파머스, 소상공인 대상 ‘AI 미디어 콘텐츠’ 서비스 출시 관련 소식입니다. 이 기술을 어떻게 내 업무나 수익에 연결할지 고민해볼 시점입니다.",
        "category": "Life & Money"
    },
    {
        "rank": 3,
        "koTitle": "미래에셋운용, 신한은행과 퇴직연금 AI 일임서비스 출시",
        "enTitle": "미래에셋운용, 신한은행과 퇴직연금 AI 일임서비스 출시",
        "date": "2026-12-21",
        "originalDate": "2026-12-21",
        "sourceName": "글로벌이코노믹",
        "sourceUrl": "https://news.google.com/rss/articles/CBMihAFBVV95cUxPN2RlR1R3em1uXzJxNHVWcTdpLTJ3bEdFQ1NKRTZkN3RWSEV1dkNsZkhmUlNqY283ZndRWmROQmNaenBPTVVLVzJrRDdPSzZOREQ2Rkc2Q3ByTFRSdXdMTHJrZXl4Qk54c0pxbnBvRzlndW5RanZnOEhUOXN0ZUpCZ1o3QWo?oc=5",
        "isRepublished": false,
        "viralRate": "98%",
        "analysis": "2030을 위한 AI 실무 팁! 미래에셋운용, 신한은행과 퇴직연금 AI 일임서비스 출시 관련 소식입니다. 이 기술을 어떻게 내 업무나 수익에 연결할지 고민해볼 시점입니다.",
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
