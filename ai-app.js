/**
 * AI 이슈 큐레이터 - 데이터 매니저 (Brand & Influencer Edition)
 * 코다리 부장 & 뿌리 제작 🫡
 * 최신 업데이트: 2026-12-29
 */

// ─── 📰 AI 핵심 이슈 TOP 3 ── 코다리 선별, 카드뉴스 터질 가능성 기준 ───
const aiNewsData = [
    {
        "rank": 1,
        "koTitle": "Mistral AI의 바이브 코딩 및 생산성 도구 해킹됨",
        "enTitle": "Mistral AI’s vibe coding and productivity tools hacked",
        "date": "2026-12-29",
        "originalDate": "2026-12-28",
        "sourceName": "SC Media",
        "sourceUrl": "https://news.google.com/rss/articles/CBMiigFBVV95cUxPeWpQVmdWQkt4T3VzdzNkZWY3TGQweVFCTDcxODVJcEhXU2YxNzVkQTJSMHRuTXVoQlcyaXFFc0ZrQmZqT0hkVHQxNkJBYkdOdVhVUDY0ZDg4T1JaX3Z6eWFvN3AxMXVSRzBNWFl6d0Iza3l3aFlaVGN4aVpaZGRGMHplVWZTcEFNRVE?oc=5",
        "isRepublished": false,
        "viralRate": "97%",
        "analysis": "글로벌 AI 트렌드 체크! Mistral AI의 바이브 코딩 및 생산성 도구 해킹됨 소식은 현재 북미권에서 화제입니다. 우리에게 어떤 기회가 될지 분석이 필요합니다.",
        "isTopPick": true
    },
    {
        "rank": 2,
        "koTitle": "AI는 업무를 더 수월하게 만들 수 있지만, 일자리를 덜 안정적으로 만들지는 않을까요?",
        "enTitle": "AI may make work easier, but will it make jobs less secure?",
        "date": "2026-12-29",
        "originalDate": "2026-12-28",
        "sourceName": "Focus Malaysia",
        "sourceUrl": "https://news.google.com/rss/articles/CBMiiwFBVV95cUxNZjN1TVA4SFNfVS1KUGRRWG5pUC1JemF0VGRyZVpROVROakZqVUM4cmQ3UHExQ3R2ZmQxV3ZSVWpNMGN0RkFJRGs4UnlnWWNyVjZWemNzMFdoLVIwRkVrUC15T1MzeE9zN2FPX2dwc2k4N0lHQzMwaXFxQ2hSa0otZUxrLWF0SWlPUV9V?oc=5",
        "isRepublished": false,
        "viralRate": "92%",
        "analysis": "글로벌 AI 트렌드 체크! AI는 업무를 더 수월하게 만들 수 있지만, 일자리를 덜 안정적으로 만들지는 않을까요? 소식은 현재 북미권에서 화제입니다. 우리에게 어떤 기회가 될지 분석이 필요합니다."
    },
    {
        "rank": 3,
        "koTitle": "일의 미래: 2035년에 어떤 커리어가 '안정적'일까요? 학위뿐만 아니라 스킬이 중요한 이유",
        "enTitle": "Future of work: What makes a career ‘safe’ in 2035? Why skills, not just degree titles, will decide",
        "date": "2026-12-29",
        "originalDate": "2026-12-28",
        "sourceName": "Education Times",
        "sourceUrl": "https://news.google.com/rss/articles/CBMi8AFBVV95cUxPNENHV1ZCMS1Va3R6N3owMENianNfcnh1SkhTMjZob085WHphR0V6dG9VSXJDRGg2a2ZLbFJoTkVTdTYxTVUtVEgwNFd4eFBEaFl1V1U1b0IzRklRRDJuTFlYR0FHTXJKMWNuOHhSSGQ3ZXhMQkpCVmJiSE1LTDhnaDBQQmltS2hmVHJOU0Fob0tXWlk1bUFNa1hTS2t4em5NQUNTZUhMcDJkS003cW9qdkVuTk5fMnlMU05yZGhIcHNnLWRrcW1YTWNKZVZWbjd0dVFaLTR1LVVQQVYzMEpJdjFYbVQ0aVZKc2FnWkZtSTTSAfYBQVVfeXFMUDRFaDU5dnBkN25UV21wdVZFcks4SkY5TUlNYmVCZEZ2XzhzaHN6TGt6VXlKUmU0cG8yOU9qMDlybnQ2S3ZYeDlJeFN0QmtGS2h4OEJVU0lPSjlUVXVzRFowR3dON2sxVU5YbXExd0dzOWRMbG5rUUUyMG85eWEyQXh6R3BTb1FzRmRqbGszaGplaTFSWm42RGRERWxPeVZpQVVFamJZWE9ITWQxTVktSVRlWGgxbkZUZXdHZldwNUZJZ1hTVjdSQTkzQWxlbEQ1STNMazdKX2lGVG8zWTdoLUF5Vm9aS3lVNWVKeWlhUHZqaHJKb0hn?oc=5",
        "isRepublished": false,
        "viralRate": "92%",
        "analysis": "글로벌 AI 트렌드 체크! 일의 미래: 2035년에 어떤 커리어가 '안정적'일까요? 학위뿐만 아니라 스킬이 중요한 이유 소식은 현재 북미권에서 화제입니다. 우리에게 어떤 기회가 될지 분석이 필요합니다."
    }
];


// ─── 💡 2030 세대 AI 트렌드 TOP 3 ── 디팀장 X 코다리 기획 주제 ───
// 단순 뉴스가 아닌, 2030의 삶을 바꿀 '기가 막힌 주제' 기반 큐레이션
const generalTrendingData = [
    {
        "rank": 1,
        "koTitle": "'악성코드? 계정단속?'…클로드, 무단 개인정보 수집 논란",
        "enTitle": "'악성코드? 계정단속?'…클로드, 무단 개인정보 수집 논란",
        "date": "2026-12-29",
        "originalDate": "2026-12-28",
        "sourceName": "연합뉴스",
        "sourceUrl": "https://news.google.com/rss/articles/CBMiW0FVX3lxTE1nVzEwZFI1YzZpZmNaTFdPNG45aF9tbDdfamNscVdXT0dVNWlFb2k1N0pQLUI1Q2kwaXNjRXhJWXMwRU5hVzJyN2FQeVJJZXpQc2FuaXJWRlpjb2fSAWBBVV95cUxQUGEtSjVTdHhWOW5BMUpSZHRxMTd5akdLaXJibm5UMUxyY0dEV0I3TEJuU2Q4M01sRW12Ym1vRnkwa0JjdmRUdzFWNkdmellzdURtUXp0eUtMWkRRaU00LVc?oc=5",
        "isRepublished": false,
        "viralRate": "99%",
        "analysis": "2030을 위한 AI 실무 팁! '악성코드? 계정단속?'…클로드, 무단 개인정보 수집 논란 관련 소식입니다. 이 기술을 어떻게 내 업무나 수익에 연결할지 고민해볼 시점입니다.",
        "category": "Hot Issue"
    },
    {
        "rank": 2,
        "koTitle": "오픈AI, 내년 광고 수익으로 무료 사용자 전체 비용 충당 전망",
        "enTitle": "오픈AI, 내년 광고 수익으로 무료 사용자 전체 비용 충당 전망",
        "date": "2026-12-29",
        "originalDate": "2026-12-29",
        "sourceName": "AI타임스",
        "sourceUrl": "https://news.google.com/rss/articles/CBMiakFVX3lxTE85ei1ZVzhEZFc3aGtNRkJSbWRiNUI0VG42UlNWZnJsQy1KUi1VeldpajZqZjVJelNnc2haaGV1djFDVVFZdFpYT1ZsTEdRTWVKVDBBdFpiNE5xaDN4czdDd25ENnpqU2ZkX0E?oc=5",
        "isRepublished": false,
        "viralRate": "98%",
        "analysis": "2030을 위한 AI 실무 팁! 오픈AI, 내년 광고 수익으로 무료 사용자 전체 비용 충당 전망 관련 소식입니다. 이 기술을 어떻게 내 업무나 수익에 연결할지 고민해볼 시점입니다.",
        "category": "Life & Money"
    },
    {
        "rank": 3,
        "koTitle": "AI 무역 업무 OS 글로브페이스, 글로벌 서비스 출시",
        "enTitle": "AI 무역 업무 OS 글로브페이스, 글로벌 서비스 출시",
        "date": "2026-12-29",
        "originalDate": "2026-12-28",
        "sourceName": "와우테일",
        "sourceUrl": "https://news.google.com/rss/articles/CBMiT0FVX3lxTE5mak5ZMmdfYVlzSG9uQndNTlRiamxEbXJUeUEtdVpoQVoxR2Vxal8wZmFvM056WVpOS0dTRFZfalpIS0ZON2lIYkZld2ZsdXM?oc=5",
        "isRepublished": false,
        "viralRate": "98%",
        "analysis": "2030을 위한 AI 실무 팁! AI 무역 업무 OS 글로브페이스, 글로벌 서비스 출시 관련 소식입니다. 이 기술을 어떻게 내 업무나 수익에 연결할지 고민해볼 시점입니다.",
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
