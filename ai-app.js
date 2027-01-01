/**
 * AI 이슈 큐레이터 - 데이터 매니저 (Brand & Influencer Edition)
 * 코다리 부장 & 뿌리 제작 🫡
 * 최신 업데이트: 2027-01-01
 */

// ─── 📰 AI 핵심 이슈 TOP 3 ── 코다리 선별, 카드뉴스 터질 가능성 기준 ───
const aiNewsData = [
    {
        "rank": 1,
        "koTitle": "'AI와 미래의 일자리' 시리즈 — 대학이 학생들을 미래에 대비해 준비시키는 방법",
        "enTitle": "The ‘AI and Future of Work’ Series — How the University is preparing students for what is next",
        "date": "2027-01-01",
        "originalDate": "2026-12-31",
        "sourceName": "The Cavalier Daily",
        "sourceUrl": "https://news.google.com/rss/articles/CBMi0gFBVV95cUxNdGFyR2EwcXM5VHM0a2lONU91QUk3MkMwUGtRdlRqRFFxcjk1bjJVWXdzdi1IZzdTekxFS1FfSkZxTE45d3JjdWJzb2RDWmE3NWxVRnJBSy0wTTdtdnZwTE9LY0hiRHZKNjU1dk5sR3RoM25vcXdvdDV3Zks3bW1vNzFiTXRGbW5oVy00OGY5TWtNSE0wbERseFBKeTY3VTN3VDBPZFNKM3BVc2ljSTdoVG5MS3loeEZ1dVcybm5WeHd1MzFzMDduZEo4SFZZSVJQeXc?oc=5",
        "isRepublished": false,
        "viralRate": "95%",
        "analysis": "글로벌 AI 트렌드 체크! 'AI와 미래의 일자리' 시리즈 — 대학이 학생들을 미래에 대비해 준비시키는 방법 소식은 현재 북미권에서 화제입니다. 우리에게 어떤 기회가 될지 분석이 필요합니다.",
        "isTopPick": true
    },
    {
        "rank": 2,
        "koTitle": "순위: 2032년까지 가장 빠르게 증가하고 감소할 직업",
        "enTitle": "Ranked: The Fastest-Growing and Shrinking Jobs by 2032",
        "date": "2027-01-01",
        "originalDate": "2026-12-31",
        "sourceName": "Visual Capitalist",
        "sourceUrl": "https://news.google.com/rss/articles/CBMiiwFBVV95cUxQNmRaRE9YT3RNdGhhUWdyeVppcE1ubTBLcmlRZlM2ZHJDcVVVV0R1NU9tU0ZuUWNoRXJJanYtQi1OaGxsRmFSUFgtM0ZReTdEVFRYWHNrWEd3UHc2RFphMTFSZE4tcG44MTVsNlRLYUp1RVEtNFdWWm1JRHhDTlhianlMQ05IYjAxQTNF?oc=5",
        "isRepublished": false,
        "viralRate": "94%",
        "analysis": "글로벌 AI 트렌드 체크! 순위: 2032년까지 가장 빠르게 증가하고 감소할 직업 소식은 현재 북미권에서 화제입니다. 우리에게 어떤 기회가 될지 분석이 필요합니다."
    },
    {
        "rank": 3,
        "koTitle": "인도 기업의 2027년 목표: 채용, 고용 증가; AI를 통해 더 큰 가치 창출",
        "enTitle": "India Inc's 2027 target: Hire, higher; create greater value with AI",
        "date": "2027-01-01",
        "originalDate": "2027-01-01",
        "sourceName": "The Economic Times",
        "sourceUrl": "https://news.google.com/rss/articles/CBMi2AFBVV95cUxQeURqX1MxX0pEcjZYaGJHY1cxZkhydUk2enVXZmdSSDhjdXd4c3lFMDNlWllkNklLZlFhLWZONWQxSDM4eU5GS0RDTlI5aGhxb20td04zaEwxOXd4ZlpaRGIxMnNEMHlPbjlBZmN0bWM3UlRjNGgweWx1ZV9NLTU3WVltT0dQR2V2ZFBUOEZZdkV2eEtDbGlvV3FnNFVTN1lMRTl0TndoUHcwSWFCeVVlUGt1SkNKVTN3bktuOTg3bTV1NlVqNjA4VDBEVnFOWTkxM0hSTmNsN1DSAd4BQVVfeXFMTmhKODZ2TC1TblE0UEhVOUhlQmhfUEFiaExrMDczNlBPd3pGNFUxZkhDUWtKZHlneVhMdi1vZ0dRT01yWnAxMnNTemZ3bDg4Y3hmcmNRSU9nVE1ORGU3UlkyeGNQQU9XSEZ2TWpLMDJ0bDAtdWVkU0d2SUNNUU1ob0x2VFBvb3ZqWHRRejgyTHFVZmRQaXlXelNlYUhqWTdGVzBXZUQtWkRvaUI2b0FGbk1raF9mR0RDTzJYU1dqdTg0NVNqaFBNdlFZZ0ZoUHI0THFwdlVibGNUTlRmUDV3?oc=5",
        "isRepublished": false,
        "viralRate": "90%",
        "analysis": "글로벌 AI 트렌드 체크! 인도 기업의 2027년 목표: 채용, 고용 증가; AI를 통해 더 큰 가치 창출 소식은 현재 북미권에서 화제입니다. 우리에게 어떤 기회가 될지 분석이 필요합니다."
    }
];


// ─── 💡 2030 세대 AI 트렌드 TOP 3 ── 디팀장 X 코다리 기획 주제 ───
// 단순 뉴스가 아닌, 2030의 삶을 바꿀 '기가 막힌 주제' 기반 큐레이션
const generalTrendingData = [
    {
        "rank": 1,
        "koTitle": "네이버·카카오, AI 투자 결실 맺나…내년 수익화 시험대",
        "enTitle": "네이버·카카오, AI 투자 결실 맺나…내년 수익화 시험대",
        "date": "2027-01-01",
        "originalDate": "2026-12-31",
        "sourceName": "서울경제TV",
        "sourceUrl": "https://news.google.com/rss/articles/CBMiZEFVX3lxTE1Oc25sQ0xfd0VhSnpHR2Z5NkJZdFBZX1IwcmM1MENuUEJGLUk4c2ZDRm5FZTQ4NmNqSWY5RXZHOWtfbVoxUC1YcVBCUFBoUU92Z1pBTjVPNzFDQS1tVlpsT2dlMjU?oc=5",
        "isRepublished": false,
        "viralRate": "97%",
        "analysis": "2030을 위한 AI 실무 팁! 네이버·카카오, AI 투자 결실 맺나…내년 수익화 시험대 관련 소식입니다. 이 기술을 어떻게 내 업무나 수익에 연결할지 고민해볼 시점입니다.",
        "category": "Hot Issue"
    },
    {
        "rank": 2,
        "koTitle": "﻿새해 첫 순위표는 '주머니에 들어가는 AI'﻿ [정원훈의 AI 트렌드]",
        "enTitle": "﻿새해 첫 순위표는 '주머니에 들어가는 AI'﻿ [정원훈의 AI 트렌드]",
        "date": "2027-01-01",
        "originalDate": "2026-12-31",
        "sourceName": "IT조선",
        "sourceUrl": "https://news.google.com/rss/articles/CBMicEFVX3lxTFBuMUNUOTJ6UXltVklQQ1Q5MHFvdUJ2VGZHTDdwX1h5X0h4bHd3U0hDMThNVkIyVnZwbVUya3dxNTFaVFFoWlc5dV92bWxuZFh0NnNHY0t5VXc4QV9RLW1Zb2N2dlk4akdTWWFtZkZ5MkvSAXRBVV95cUxQdkoxN1lkVEFKUXR4MmZDV0lDOTdQVl9laWlVMjJDT1A1aG5CNzQ3SThub2h6MHh4UFBmS0FoUDU5R0VvMjZnTWRkVG9Gd1pzSjhhMU44bXRCd2FPbGRqNktkYXhnRWVRbU4zY2dDMnVPSTZJMQ?oc=5",
        "isRepublished": false,
        "viralRate": "97%",
        "analysis": "2030을 위한 AI 실무 팁! ﻿새해 첫 순위표는 '주머니에 들어가는 AI'﻿ [정원훈의 AI 트렌드] 관련 소식입니다. 이 기술을 어떻게 내 업무나 수익에 연결할지 고민해볼 시점입니다.",
        "category": "Life & Money"
    },
    {
        "rank": 3,
        "koTitle": "AI로 더 좁아진 청년 취업문…지원 늘린다지만 ’고심’",
        "enTitle": "AI로 더 좁아진 청년 취업문…지원 늘린다지만 ’고심’",
        "date": "2027-01-01",
        "originalDate": "2026-12-31",
        "sourceName": "연합뉴스TV",
        "sourceUrl": "https://news.google.com/rss/articles/CBMiZ0FVX3lxTE55UllTSF9HNENpVXdWYjdjV2JyVE9mR1VNeHN1cjVERjNZWHhTNHRfNXVjVXJoQjFSb25vTEo3Qk1UTThZTHZjRFg2REU4SFh3dF9uc2dmY2RYNnVPdG1VVExYNlBVUnM?oc=5",
        "isRepublished": false,
        "viralRate": "97%",
        "analysis": "2030을 위한 AI 실무 팁! AI로 더 좁아진 청년 취업문…지원 늘린다지만 ’고심’ 관련 소식입니다. 이 기술을 어떻게 내 업무나 수익에 연결할지 고민해볼 시점입니다.",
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
