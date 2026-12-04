/**
 * AI 이슈 큐레이터 - 데이터 매니저 (Brand & Influencer Edition)
 * 코다리 부장 & 뿌리 제작 🫡
 * 최신 업데이트: 2026-12-04
 */

// ─── 📰 AI 핵심 이슈 TOP 3 ── 코다리 선별, 카드뉴스 터질 가능성 기준 ───
const aiNewsData = [
    {
        "rank": 1,
        "koTitle": "2050년까지 AI가 우리의 모든 일자리를 빼앗아갈까요? 미래의 일자리가 실제로 어떻게 될지 알아보겠습니다.",
        "enTitle": "Will AI Take All Our Jobs by 2050? Here’s What the Future of Work May Really Look Like",
        "date": "2026-12-04",
        "originalDate": "2026-12-03",
        "sourceName": "Opportunity Desk",
        "sourceUrl": "https://news.google.com/rss/articles/CBMiwgFBVV95cUxPV3RDT2VNTC0tNW9La1MtLVM5X0xkay1LQWVrc2puV2JPSVR2N2pfQ0hMRlVIbjdSQzdZQXFUTXc4cE1jWmFiUlc4emxoWDcwZ0ZKd0FwNDF2bUg2X2h0RFlrQXpQS3pjNWZKeFhsXzh0Mi1CUUg3ZmVwalJrTl9jb01wR0R1S21KcFduQkQ4REpidk5wQUNTMXI2NFBpajVtR0dON0JGZTBVYnh0RTdUYm14VkhrYnBoY1pMSTlJNDhoUQ?oc=5",
        "isRepublished": false,
        "viralRate": "96%",
        "analysis": "글로벌 AI 트렌드 체크! 2050년까지 AI가 우리의 모든 일자리를 빼앗아갈까요? 미래의 일자리가 실제로 어떻게 될지 알아보겠습니다. 소식은 현재 북미권에서 화제입니다. 우리에게 어떤 기회가 될지 분석이 필요합니다.",
        "isTopPick": true
    },
    {
        "rank": 2,
        "koTitle": "SAP의 자체 조사에 따르면 기업들이 업무의 미래를 잘못 판단했다고 합니다. 이제 2,500억 달러 규모의 이 기술 대기업은 10,000명의 인력 감축을 고려하고 있는 것으로 알려졌습니다.",
        "enTitle": "SAP’s own research said companies have misjudged the future of work. Now, the $250 billion tech giant is reportedly weighing 10,000 job cuts",
        "date": "2026-12-04",
        "originalDate": "2026-12-03",
        "sourceName": "Fortune",
        "sourceUrl": "https://news.google.com/rss/articles/CBMixwFBVV95cUxNZGRHYm5qVzhEbldKa0JjNGFKMDVmaXZIOHREUy1wRkdHamdRTXM4LWotNzl5YWsySW1aeHpCZzF3SlB3ZC1vUTQ3ZTAxeW9kRkh0azRYd1ZpejJINXVQYlJydE5pRXlFZnRNdVNFTGg0WjFPT25MbGR6dDk0ZWIxcG1UeVFJSmF3TG1KSUVfR0Y5UmNCUFA3bEd1TWJJbUZhbnY4U1owa1ZzMWpITmZpN1FGNDVMTzhTaEh0SE9oX3BiTWZEM3Y4?oc=5",
        "isRepublished": false,
        "viralRate": "95%",
        "analysis": "글로벌 AI 트렌드 체크! SAP의 자체 조사에 따르면 기업들이 업무의 미래를 잘못 판단했다고 합니다. 이제 2,500억 달러 규모의 이 기술 대기업은 10,000명의 인력 감축을 고려하고 있는 것으로 알려졌습니다. 소식은 현재 북미권에서 화제입니다. 우리에게 어떤 기회가 될지 분석이 필요합니다."
    },
    {
        "rank": 3,
        "koTitle": "2027년 비즈니스 소유자를 위한 생산성 팁 8가지",
        "enTitle": "8 Productivity Tips for Business Owners in 2027",
        "date": "2026-12-04",
        "originalDate": "2026-12-03",
        "sourceName": "London Daily News",
        "sourceUrl": "https://news.google.com/rss/articles/CBMiugFBVV95cUxPb1B6bWh4cGctNXBQc2xta2ljd2htdkwyYndwUEtBZkRDTTJqRkJOVDNzZTFtWmNRbVJ0UGlydHRKcDBpb1VrS2pPVDNpNm03UUJub2dENkpabWt2UkE5WTktNERvTDI0MVUxVlI4emFqRGhkeGpaR0l2aWpiRjdzNV9wOTJtSk0wQ19sTmtKRmJCeHA1cmh4Wk9GWHgzbmZGR1NDVnkxeGt0MWtESy0zZzJNZ29ZX1RhbXc?oc=5",
        "isRepublished": false,
        "viralRate": "94%",
        "analysis": "글로벌 AI 트렌드 체크! 2027년 비즈니스 소유자를 위한 생산성 팁 8가지 소식은 현재 북미권에서 화제입니다. 우리에게 어떤 기회가 될지 분석이 필요합니다."
    }
];


// ─── 💡 2030 세대 AI 트렌드 TOP 3 ── 디팀장 X 코다리 기획 주제 ───
// 단순 뉴스가 아닌, 2030의 삶을 바꿀 '기가 막힌 주제' 기반 큐레이션
const generalTrendingData = [
    {
        "rank": 1,
        "koTitle": "[공간정보혁신]LX공간정보아카데미, AI 융합 생활밀착형 서비스 공개",
        "enTitle": "[공간정보혁신]LX공간정보아카데미, AI 융합 생활밀착형 서비스 공개",
        "date": "2026-12-04",
        "originalDate": "2026-12-04",
        "sourceName": "전국뉴스",
        "sourceUrl": "https://news.google.com/rss/articles/CBMicEFVX3lxTE5zUzluVkhIX3FaamIweFZQSmNfcHRlV0NHOFo3dFR1cUdmNmVYZ2d4dHdsRTI5TDVfZHpFX3ZNMlNobW5uVnZZWEJDdWJvY0hqNGRmaGs1MFA1bjI2WXBJVWE3UWdvZlVibllRUGc5c04?oc=5",
        "isRepublished": false,
        "viralRate": "98%",
        "analysis": "2030을 위한 AI 실무 팁! [공간정보혁신]LX공간정보아카데미, AI 융합 생활밀착형 서비스 공개 관련 소식입니다. 이 기술을 어떻게 내 업무나 수익에 연결할지 고민해볼 시점입니다.",
        "category": "Hot Issue"
    },
    {
        "rank": 2,
        "koTitle": "유럽 은행 99%가 인공지능 쓴다…유럽은행감독청, 특정 AI 기술 공급업체 의존에 경고",
        "enTitle": "유럽 은행 99%가 인공지능 쓴다…유럽은행감독청, 특정 AI 기술 공급업체 의존에 경고",
        "date": "2026-12-04",
        "originalDate": "2026-12-04",
        "sourceName": "인공지능신문",
        "sourceUrl": "https://news.google.com/rss/articles/CBMiZ0FVX3lxTE12OWV5SGljYkNUZEN4d19Wb2g1dnptX3A5d3dsblVKLVd2YlNrQ2YxRXNoYzEtcnpXcUhiMjFEVXhZU3hwUGFfQ1pCOWJQTWtCMkwzNlJGY1dWZ2ZjQlYxQWxJemljOGc?oc=5",
        "isRepublished": false,
        "viralRate": "97%",
        "analysis": "2030을 위한 AI 실무 팁! 유럽 은행 99%가 인공지능 쓴다…유럽은행감독청, 특정 AI 기술 공급업체 의존에 경고 관련 소식입니다. 이 기술을 어떻게 내 업무나 수익에 연결할지 고민해볼 시점입니다.",
        "category": "Life & Money"
    },
    {
        "rank": 3,
        "koTitle": "국가AI전략위, AI 사업과 청년 취업 연계…'청년 도약 TF' 가동",
        "enTitle": "국가AI전략위, AI 사업과 청년 취업 연계…'청년 도약 TF' 가동",
        "date": "2026-12-04",
        "originalDate": "2026-12-04",
        "sourceName": "지디넷코리아",
        "sourceUrl": "https://news.google.com/rss/articles/CBMiVkFVX3lxTE5McDYxcEhadHF2VUhwX3g5ZjFhVHRiUEY4T1IyVC1PZ3BDMmhTNjNtd2pIWDBtM0tpTWVpYXA5MTFTaHIwUEI0U3VBdWF1WkpJMXFiVVp3?oc=5",
        "isRepublished": false,
        "viralRate": "97%",
        "analysis": "2030을 위한 AI 실무 팁! 국가AI전략위, AI 사업과 청년 취업 연계…'청년 도약 TF' 가동 관련 소식입니다. 이 기술을 어떻게 내 업무나 수익에 연결할지 고민해볼 시점입니다.",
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
