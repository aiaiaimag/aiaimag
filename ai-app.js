/**
 * AI 이슈 큐레이터 - 데이터 매니저 (Brand & Influencer Edition)
 * 코다리 부장 & 뿌리 제작 🫡
 * 최신 업데이트: 2026-12-14
 */

// ─── 📰 AI 핵심 이슈 TOP 3 ── 코다리 선별, 카드뉴스 터질 가능성 기준 ───
const aiNewsData = [
    {
        "rank": 1,
        "koTitle": "2027년 일자리의 미래를 결정지을 수 있는 9가지 AI 관련 직업",
        "enTitle": "9 AI Jobs That Could Define The Future Of Work In 2027",
        "date": "2026-12-14",
        "originalDate": "2026-12-14",
        "sourceName": "Forbes",
        "sourceUrl": "https://news.google.com/rss/articles/CBMiqwFBVV95cUxOc0lzNzNtU3JhUGVsR0ZoSHFJV0haZ2J2QWtlTng4M1o4eTYtTkY5NWxMZ1ZOZ0RGRE41dmFzNHVxT2x3dVhnUHNhemZTbXJIczhTdTlIQXlITG9XTFBhMnpidDd2bDAyeUlKNm9VbmowRmlTaUpyLXB2ZE5SRjdkSHpKUVI5QklqQVJHSGM2RF9wb1RQdzVaaWMzXzVDYl9jZ0dPdkFxcWU3Rlk?oc=5",
        "isRepublished": false,
        "viralRate": "97%",
        "analysis": "글로벌 AI 트렌드 체크! 2027년 일자리의 미래를 결정지을 수 있는 9가지 AI 관련 직업 소식은 현재 북미권에서 화제입니다. 우리에게 어떤 기회가 될지 분석이 필요합니다.",
        "isTopPick": true
    },
    {
        "rank": 2,
        "koTitle": "최고의 경제학자이자 미래학자인 제이슨 쉥커(Jason Schenker)의 '로봇을 위한 일자리'가 아마존 베스트셀러 1위에 올랐습니다.",
        "enTitle": "Top-Ranked Economist and Futurist Jason Schenker’s Jobs for Robots Becomes a #1 Amazon Bestseller",
        "date": "2026-12-14",
        "originalDate": "2026-12-13",
        "sourceName": "Bergen Record",
        "sourceUrl": "https://news.google.com/rss/articles/CBMi6AFBVV95cUxNZVFCbVhTXzRuNnI4bUFJUUFEcXJJUEVKZ095LXR2RFBBV2dpN2NvWUtmSTd2WWZJWllKYktwcHdQQ1p1cUFJclhMQnpwODgyeG5pWDMyeHR2Sll1NHNhMVNaVFdlcUtZUjFRbExpRjZnSjFrdU1ETmx2SlFncDVFRXN0RzBvOWUyRjBUd1U4aEp5cHZaSnZNMUctbDhUVXlLT3NrRTVoeFBSellIWlU5aWVSaEQtWWx6UENBMmU4bHh2N3M0LS0yX09NamlqOElDVDQyZWVyN2t2VmZGNnd6VWpRUmxKRVZv?oc=5",
        "isRepublished": false,
        "viralRate": "96%",
        "analysis": "글로벌 AI 트렌드 체크! 최고의 경제학자이자 미래학자인 제이슨 쉥커(Jason Schenker)의 '로봇을 위한 일자리'가 아마존 베스트셀러 1위에 올랐습니다. 소식은 현재 북미권에서 화제입니다. 우리에게 어떤 기회가 될지 분석이 필요합니다."
    },
    {
        "rank": 3,
        "koTitle": "AI 시대에 지속 가능한 커리어를 선택하는 방법은 무엇인가요?",
        "enTitle": "How to choose a sustainable career in the age of AI?",
        "date": "2026-12-14",
        "originalDate": "2026-12-14",
        "sourceName": "Vietnam.vn",
        "sourceUrl": "https://news.google.com/rss/articles/CBMikgFBVV95cUxNQ2RDbTg2YmloSnZzbkJuV3RHbGVRcFI3U1hXcTVILXpibUhLRW81bk5ZdGVrQ09Ob0FwUHJNWjBJcHpLXzRGRjNpZUJBSmp6YmxuUUJRR1RMR2RuTVNnNm1ia0paMzdCNHl6NHUxWW0wRjNfald3clpXY2s0cWlOTWhTNnl2WlhETlJ0S1BXWTVQQQ?oc=5",
        "isRepublished": false,
        "viralRate": "94%",
        "analysis": "글로벌 AI 트렌드 체크! AI 시대에 지속 가능한 커리어를 선택하는 방법은 무엇인가요? 소식은 현재 북미권에서 화제입니다. 우리에게 어떤 기회가 될지 분석이 필요합니다."
    }
];


// ─── 💡 2030 세대 AI 트렌드 TOP 3 ── 디팀장 X 코다리 기획 주제 ───
// 단순 뉴스가 아닌, 2030의 삶을 바꿀 '기가 막힌 주제' 기반 큐레이션
const generalTrendingData = [
    {
        "rank": 1,
        "koTitle": "클로드·제미나이·GPT 등 멀티모달 LLM, 유방암 병리 판독 한계",
        "enTitle": "클로드·제미나이·GPT 등 멀티모달 LLM, 유방암 병리 판독 한계",
        "date": "2026-12-14",
        "originalDate": "2026-12-13",
        "sourceName": "메디칼업저버",
        "sourceUrl": "https://news.google.com/rss/articles/CBMia0FVX3lxTE9VRU5iRlo1cEJyYzhQRUc5aUtMZFpXaVc3NWxRRno3T3VhZmtfcUl1bkdjZnBFa3lzOUp5M1FNOTZPSzNXWWU4UzdRSU84REhKN0h3UXZ4ZHhOdUwyWjdiSVJMZVV3V3ZEdkY4?oc=5",
        "isRepublished": false,
        "viralRate": "99%",
        "analysis": "2030을 위한 AI 실무 팁! 클로드·제미나이·GPT 등 멀티모달 LLM, 유방암 병리 판독 한계 관련 소식입니다. 이 기술을 어떻게 내 업무나 수익에 연결할지 고민해볼 시점입니다.",
        "category": "Hot Issue"
    },
    {
        "rank": 2,
        "koTitle": "챗GPT 추천 산길서 7.6m 추락…제미나이·클로드 쓴 등산객도 조난",
        "enTitle": "챗GPT 추천 산길서 7.6m 추락…제미나이·클로드 쓴 등산객도 조난",
        "date": "2026-12-14",
        "originalDate": "2026-12-14",
        "sourceName": "뉴시스",
        "sourceUrl": "https://news.google.com/rss/articles/CBMiYEFVX3lxTFA4aDRqa0xiLUJwbXlXUDExTzRPczlHYzBkN2doRFdOLXNlVVZzOGxBUDVLazFOQUFGaFliamtESFNqdzFNekdBOVZRTnJKQUZlNkdzZEJkVXVVR0tsWkRLVNIBeEFVX3lxTFA4OG9ac0o1M1htOGU0VFRYaTQ1X3Z3OHdSbHR6S0ZydUpWam5BZkVyUzJrV0dpUXFvX0c3bUdueENDbE1CdUNaZmtwR0pXV1ZWRUZYQTlkUXhCb3RqUmlNYU9JXzNPb0NpTVNEMFRJNmhtYnlXWGNPWg?oc=5",
        "isRepublished": false,
        "viralRate": "99%",
        "analysis": "2030을 위한 AI 실무 팁! 챗GPT 추천 산길서 7.6m 추락…제미나이·클로드 쓴 등산객도 조난 관련 소식입니다. 이 기술을 어떻게 내 업무나 수익에 연결할지 고민해볼 시점입니다.",
        "category": "Life & Money"
    },
    {
        "rank": 3,
        "koTitle": "전국민 무료 AI 서비스 '모두의 AI' 공개‥내일 정식 출시",
        "enTitle": "전국민 무료 AI 서비스 '모두의 AI' 공개‥내일 정식 출시",
        "date": "2026-12-14",
        "originalDate": "2026-12-14",
        "sourceName": "MBC 뉴스",
        "sourceUrl": "https://news.google.com/rss/articles/CBMidkFVX3lxTE1XaXJ6RG04SEp2LVBVcm9OSW1qS2tKYm5FZkl6WWxFTDc1bmFydkUwbHR6R01Gb2tKNHk3dWtpclZLLTZFMkl3TG95bGlGWXBDVURWa1RsSkZJSy1TYmdfWHNqalRodzlsSk5YSDZGLTB1X0RDQmfSAXZBVV95cUxQYllrQTdNZXg1NDctTTQxaGp2RkF4bWdnRUxYT0VCU3hVUjFZbnVtcDBqZ1g5aHNKX01FdmdlYl9qUkhMRFBDazdLbWw1UXRaWU40cG03UC1LcVRsbElPTl9LQXIwaVNYRHNKZjZWSWZhd3BhOFpR?oc=5",
        "isRepublished": false,
        "viralRate": "99%",
        "analysis": "2030을 위한 AI 실무 팁! 전국민 무료 AI 서비스 '모두의 AI' 공개‥내일 정식 출시 관련 소식입니다. 이 기술을 어떻게 내 업무나 수익에 연결할지 고민해볼 시점입니다.",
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
