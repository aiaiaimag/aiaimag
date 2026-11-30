/**
 * AI 이슈 큐레이터 - 데이터 매니저 (Brand & Influencer Edition)
 * 코다리 부장 & 뿌리 제작 🫡
 * 최신 업데이트: 2026-11-30
 */

// ─── 📰 AI 핵심 이슈 TOP 3 ── 코다리 선별, 카드뉴스 터질 가능성 기준 ───
const aiNewsData = [
    {
        "rank": 1,
        "koTitle": "McKinsey에 따르면, AI가 업무 방식을 변화시키면서 흑인 및 라틴계 근로자가 새로운 직업을 필요로 할 가능성이 20% 더 높다고 합니다.",
        "enTitle": "As AI reshapes work, Black and Latino workers are 20% likelier to need a new career, McKinsey says",
        "date": "2026-11-30",
        "originalDate": "2026-11-27",
        "sourceName": "Fortune",
        "sourceUrl": "https://news.google.com/rss/articles/CBMiogFBVV95cUxNbUExN0JOakJfbWQzNFAtckNBaW85VVI3ZFJsMU1ZWE5RVHgxZW1abEVsQjduMzFFcXY3TGxQdkh3NElvTi1VLXBVN19vekNfbUJ0YkhJSloyV2UtaE1fYmxKMDhuR1l2dGM3S3QwaTMyNGJvMXoxWkpQX09KQnFmNnFzc1RhX0FEcElUT19pbFgtLWFvTzdSdTBEVi1MRjNMalE?oc=5",
        "isRepublished": false,
        "viralRate": "97%",
        "analysis": "글로벌 AI 트렌드 체크! McKinsey에 따르면, AI가 업무 방식을 변화시키면서 흑인 및 라틴계 근로자가 새로운 직업을 필요로 할 가능성이 20% 더 높다고 합니다. 소식은 현재 북미권에서 화제입니다. 우리에게 어떤 기회가 될지 분석이 필요합니다.",
        "isTopPick": true
    },
    {
        "rank": 2,
        "koTitle": "미국 사무직 일자리, 이전 추세보다 150만 개 뒤처져",
        "enTitle": "U.S. white-collar jobs trail old path by 1.5 million",
        "date": "2026-11-30",
        "originalDate": "2026-11-27",
        "sourceName": "Quasa.io",
        "sourceUrl": "https://news.google.com/rss/articles/CBMilgFBVV95cUxOWnBkTWVkaGVjTnpIQ0JWb3h2VmdGMmtLaExpLWhBcHJSTmYxUUlZb2FpMzhVem9hSDk3OEpnZER4NGViTFRocExKOHgxbG5wQlBycGdSTWc2dXoxYndQV0tqM0NoV0hpbVczU0FWUTE1ckdoU0RYX0ZwZncyYnkzbXFSa29ORFNTeUkxeW9La2ZzWEVZQXc?oc=5",
        "isRepublished": false,
        "viralRate": "94%",
        "analysis": "글로벌 AI 트렌드 체크! 미국 사무직 일자리, 이전 추세보다 150만 개 뒤처져 소식은 현재 북미권에서 화제입니다. 우리에게 어떤 기회가 될지 분석이 필요합니다."
    },
    {
        "rank": 3,
        "koTitle": "AI가 새로운 일자리 혁명을 일으킬 수 있을까요? | 수닐 마투르가 말하는 일의 미래",
        "enTitle": "Can AI Create A New Jobs Revolution? | Sunil Mathur On The Future Of Work",
        "date": "2026-11-30",
        "originalDate": "2026-11-27",
        "sourceName": "Business Today",
        "sourceUrl": "https://news.google.com/rss/articles/CBMi1gFBVV95cUxNUWF4MXQzQm5mYnlOY0JEVzhmcWZGekllOS1IRnNrTHpMOEM2bGk4bE9kUVQwQ2hqLVB3emJsQldQQmtwTncyMmdSbll6RFJNbUZyTklmaDZUdWk4SWFyeTh2NlVidE92ZG5qSnlFamh5Y0FsRzFCNlFnYnl4c1U5NEIxTU9jOVIyYUU4dFE3T1Z0ZXY4ajBjQ0JMdFZVdXFWR29aSUY2TjZTcU8weXN4ZGRITGhheENBeUI1RlZJaEQwN0xtNF9FUGtzaVpsQ0M3M3ppWC1n0gHbAUFVX3lxTE1JbWJrSC1QaGhER29keDVGWWp0ZVE1YUljRFZYcjBGWkpZeE5FUFJyR3ZwdEgwWjdqWnJZVnR1TW1BdGtUNk9NZEdnYnNsU1VscDdCZEFhUkJackJtN1FTWUdGNXB4YThmUlQwT2EtekhRcUNRb0xMcHhXVUFHQlhqdlRZdDUydGI5bTZYam52dGVzcERkSzRkSTIxVm1NQzZkOHhwb1JKbW43VnNSalFCXzRHaWxiQnNkNHhOcVdwS2pvNERTOGVpNnBLNlQ4eWx0TWdJVlhVSzZlMA?oc=5",
        "isRepublished": false,
        "viralRate": "92%",
        "analysis": "글로벌 AI 트렌드 체크! AI가 새로운 일자리 혁명을 일으킬 수 있을까요? | 수닐 마투르가 말하는 일의 미래 소식은 현재 북미권에서 화제입니다. 우리에게 어떤 기회가 될지 분석이 필요합니다."
    }
];


// ─── 💡 2030 세대 AI 트렌드 TOP 3 ── 디팀장 X 코다리 기획 주제 ───
// 단순 뉴스가 아닌, 2030의 삶을 바꿀 '기가 막힌 주제' 기반 큐레이션
const generalTrendingData = [
    {
        "rank": 1,
        "koTitle": "EBS \"챗GPT·제미나이·클로드, 온 국민 무료로 써보세요”",
        "enTitle": "EBS \"챗GPT·제미나이·클로드, 온 국민 무료로 써보세요”",
        "date": "2026-11-30",
        "originalDate": "2026-11-29",
        "sourceName": "아세안익스프레스",
        "sourceUrl": "https://news.google.com/rss/articles/CBMiaEFVX3lxTE40V3oxT1YwTEtvNmlkQzlxdFB3WFluLVhVS3RybzZrMGdMMmpfeUk4TFVZclNMMUpScXRKeUZRZmJ0UE5XcDFIZ25qSnpHRHRsZTVlbmlWWWtLLWlQRjNsWjBIZFlFd1hq?oc=5",
        "isRepublished": false,
        "viralRate": "99%",
        "analysis": "2030을 위한 AI 실무 팁! EBS \"챗GPT·제미나이·클로드, 온 국민 무료로 써보세요” 관련 소식입니다. 이 기술을 어떻게 내 업무나 수익에 연결할지 고민해볼 시점입니다.",
        "category": "Hot Issue"
    },
    {
        "rank": 2,
        "koTitle": "[AI 이슈트렌드] 조희대 탄핵 논란…젠슨 황 복귀에도 증시 출렁",
        "enTitle": "[AI 이슈트렌드] 조희대 탄핵 논란…젠슨 황 복귀에도 증시 출렁",
        "date": "2026-11-30",
        "originalDate": "2026-11-29",
        "sourceName": "AI타임스",
        "sourceUrl": "https://news.google.com/rss/articles/CBMiakFVX3lxTE1HMlBZSHVYZGRBd3pRRUJKSWxRV3Q3RFRuMUp6RlFSanZTUHgxZGdEM2JHYzBqYXREMXVPdjI0YkxPZEsyZGk2d0toNWQxRnJHdktuMUZLSENPNWFQOGIteHgzMFFkeElXaHc?oc=5",
        "isRepublished": false,
        "viralRate": "99%",
        "analysis": "2030을 위한 AI 실무 팁! [AI 이슈트렌드] 조희대 탄핵 논란…젠슨 황 복귀에도 증시 출렁 관련 소식입니다. 이 기술을 어떻게 내 업무나 수익에 연결할지 고민해볼 시점입니다.",
        "category": "Life & Money"
    },
    {
        "rank": 3,
        "koTitle": "보이스아이, AI 앱 ‘SGA VE Code’ 출시",
        "enTitle": "보이스아이, AI 앱 ‘SGA VE Code’ 출시",
        "date": "2026-11-30",
        "originalDate": "2026-11-30",
        "sourceName": "디지털포용뉴스",
        "sourceUrl": "https://news.google.com/rss/articles/CBMiTkFVX3lxTE42N0tSUDhvak5BSkFKUWdWYUpYdFo5SWFBejUtdG8xTGQxQXpERFBGN1o1Y21sckFtaWRDNXdaUFk4WjVnX3FSMXJJSjR6Zw?oc=5",
        "isRepublished": false,
        "viralRate": "99%",
        "analysis": "2030을 위한 AI 실무 팁! 보이스아이, AI 앱 ‘SGA VE Code’ 출시 관련 소식입니다. 이 기술을 어떻게 내 업무나 수익에 연결할지 고민해볼 시점입니다.",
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
