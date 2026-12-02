/**
 * AI 이슈 큐레이터 - 데이터 매니저 (Brand & Influencer Edition)
 * 코다리 부장 & 뿌리 제작 🫡
 * 최신 업데이트: 2026-12-03
 */

// ─── 📰 AI 핵심 이슈 TOP 3 ── 코다리 선별, 카드뉴스 터질 가능성 기준 ───
const aiNewsData = [
    {
        "rank": 1,
        "koTitle": "알아두어야 할 사항: 미래의 일터에도 여전히 사람이 필요합니다",
        "enTitle": "In the Know: The future of work still needs people",
        "date": "2026-12-03",
        "originalDate": "2026-12-02",
        "sourceName": "Alexandria Echo Press",
        "sourceUrl": "https://news.google.com/rss/articles/CBMilgFBVV95cUxPNVRtcG5TNzRCam1FSkZUaE9GLWJkT2h5RkZYcHdJc05nNjc4TWd6VVpMYlVtNXBaWXhFcnJYZTBYV1BWeXBTQy1sVkoweDM3SFptTkN3SjRFZjRhNmZxZkg5YjlwMk5ERVRUUW50aGxjTTB0V2ZJMG9QY3dxczR5LUQ3elNvMlRXZWdja2txQVpJaE85UFE?oc=5",
        "isRepublished": false,
        "viralRate": "95%",
        "analysis": "글로벌 AI 트렌드 체크! 알아두어야 할 사항: 미래의 일터에도 여전히 사람이 필요합니다 소식은 현재 북미권에서 화제입니다. 우리에게 어떤 기회가 될지 분석이 필요합니다.",
        "isTopPick": true
    },
    {
        "rank": 2,
        "koTitle": "아일랜드 EU 의장국, AI 일자리 및 기술 연구에 관한 '더블린 미래의 일자리 콘퍼런스' 개최",
        "enTitle": "Irish EU Presidency Hosts Dublin Future of Work Conference on AI Jobs and Skills Research",
        "date": "2026-12-03",
        "originalDate": "2026-12-01",
        "sourceName": "CASRAI",
        "sourceUrl": "https://news.google.com/rss/articles/CBMigwFBVV95cUxNLUQwbDJ1UVV1akNySTl3d2Z1WFRKTU5GY3ZDTTNJVDU5RHNxNkQzWUJib2laSld5R3VwalF6RWgxem5YQW9TWnFYZXE0TkJLNjl0SkZWTzhjMjNtTTNwNTVsWDdRaHp4LUs5OTZxS0Y3dnd3LXp2TGc4emFCS01SRjJXVQ?oc=5",
        "isRepublished": false,
        "viralRate": "95%",
        "analysis": "글로벌 AI 트렌드 체크! 아일랜드 EU 의장국, AI 일자리 및 기술 연구에 관한 '더블린 미래의 일자리 콘퍼런스' 개최 소식은 현재 북미권에서 화제입니다. 우리에게 어떤 기회가 될지 분석이 필요합니다."
    },
    {
        "rank": 3,
        "koTitle": "고려해 볼 만한 AI 및 ML 분야의 미래 지향적인 직업 대부분",
        "enTitle": "Most Future-Proof careers in AI and ML to Consider",
        "date": "2026-12-03",
        "originalDate": "2026-12-01",
        "sourceName": "Simplilearn.com",
        "sourceUrl": "https://news.google.com/rss/articles/CBMieEFVX3lxTE9DWDRNNDcycGhfTS1zVXdJYUJMa2l6OVpxR3M2R1ZRQXlocFMyNkZDUGZBRkFIRm4yVk1vVHpnX1JFUE0tZFVlZE93emZxWjlCcDlVUTA5Z1FFelNvNEoyZnl3cDByZFlaSTZTLWFWcGYzQ19HZlUxTQ?oc=5",
        "isRepublished": false,
        "viralRate": "92%",
        "analysis": "글로벌 AI 트렌드 체크! 고려해 볼 만한 AI 및 ML 분야의 미래 지향적인 직업 대부분 소식은 현재 북미권에서 화제입니다. 우리에게 어떤 기회가 될지 분석이 필요합니다."
    }
];


// ─── 💡 2030 세대 AI 트렌드 TOP 3 ── 디팀장 X 코다리 기획 주제 ───
// 단순 뉴스가 아닌, 2030의 삶을 바꿀 '기가 막힌 주제' 기반 큐레이션
const generalTrendingData = [
    {
        "rank": 1,
        "koTitle": "[AI 트렌드] 네이버클라우드, '보안 AI' 로드맵 공개…내년 7월 최종본 공개",
        "enTitle": "[AI 트렌드] 네이버클라우드, '보안 AI' 로드맵 공개…내년 7월 최종본 공개",
        "date": "2026-12-03",
        "originalDate": "2026-12-02",
        "sourceName": "파이낸셜포스트",
        "sourceUrl": "https://news.google.com/rss/articles/CBMidEFVX3lxTFAzLTZDVF9oaUFYdzljMGxJOWEwaS1yNExQVGY3YVZaTjMxX0lmUGJhQXh0bnlJN0hSYm9MQm1sWWVFZWVSdGgzR1dndnJhZ1UtdjJldUtSNVhXMFJfREx3YTBWSDk0Zi1MeEN2SFRGd0FNZ0E5?oc=5",
        "isRepublished": false,
        "viralRate": "99%",
        "analysis": "2030을 위한 AI 실무 팁! [AI 트렌드] 네이버클라우드, '보안 AI' 로드맵 공개…내년 7월 최종본 공개 관련 소식입니다. 이 기술을 어떻게 내 업무나 수익에 연결할지 고민해볼 시점입니다.",
        "category": "Hot Issue"
    },
    {
        "rank": 2,
        "koTitle": "대국민 서비스 '모두의 AI' 15일 출시…대화로 열차 승차권 예매도",
        "enTitle": "대국민 서비스 '모두의 AI' 15일 출시…대화로 열차 승차권 예매도",
        "date": "2026-12-03",
        "originalDate": "2026-12-02",
        "sourceName": "대한민국 정책브리핑",
        "sourceUrl": "https://news.google.com/rss/articles/CBMiigFBVV95cUxPZGFlRjBKU1VNaUlZdzZGTmRsU3pvbXhrNkwta01VMmM1dzdqTHREb1JUejRuVGc0eGdrM3ZRTy03bW5RRndkZEJpQXBMSF82cG4wc2JUbjBrTXRvR3JPeENCd2tHNnFnN2NEbktWNE5KdlNQckdNSXZjaFFhNzVSMnpteS1WR0JhUHc?oc=5",
        "isRepublished": false,
        "viralRate": "99%",
        "analysis": "2030을 위한 AI 실무 팁! 대국민 서비스 '모두의 AI' 15일 출시…대화로 열차 승차권 예매도 관련 소식입니다. 이 기술을 어떻게 내 업무나 수익에 연결할지 고민해볼 시점입니다.",
        "category": "Life & Money"
    },
    {
        "rank": 3,
        "koTitle": "공공 서비스 대전환 '모두의 AI' 출시, '데이터 배당'도 주목",
        "enTitle": "공공 서비스 대전환 '모두의 AI' 출시, '데이터 배당'도 주목",
        "date": "2026-12-03",
        "originalDate": "2026-12-02",
        "sourceName": "이코리아",
        "sourceUrl": "https://news.google.com/rss/articles/CBMib0FVX3lxTE9nQXEwLUR2dkF4QkhFVFhBbFptZHVFdzdsXy1OaElPZmt4QW83TFB1d1RDNS1oN1Z0UE9rbU40QW0tOFl5WVY1SzYxY2JnQWhLbmg2aEdFRmkwODVWSHlfSE1kVXRuV0pFMzltV20tdw?oc=5",
        "isRepublished": false,
        "viralRate": "98%",
        "analysis": "2030을 위한 AI 실무 팁! 공공 서비스 대전환 '모두의 AI' 출시, '데이터 배당'도 주목 관련 소식입니다. 이 기술을 어떻게 내 업무나 수익에 연결할지 고민해볼 시점입니다.",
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
