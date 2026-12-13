/**
 * AI 이슈 큐레이터 - 데이터 매니저 (Brand & Influencer Edition)
 * 코다리 부장 & 뿌리 제작 🫡
 * 최신 업데이트: 2026-12-13
 */

// ─── 📰 AI 핵심 이슈 TOP 3 ── 코다리 선별, 카드뉴스 터질 가능성 기준 ───
const aiNewsData = [
    {
        "rank": 1,
        "koTitle": "AI 구현 격차: 직원들의 기술이 충분하지 않은 이유",
        "enTitle": "The AI Implementation Gap: Why Employee Skills Aren't Enough",
        "date": "2026-12-13",
        "originalDate": "2026-12-11",
        "sourceName": "World Economic Forum",
        "sourceUrl": "https://news.google.com/rss/articles/CBMisAFBVV95cUxONlN6TTE1bnZsdlpSNm9LdHV0NDFOSmhyall4Nlo3SmstQjdQbnhzeEpmMHN2Mk1SalJiMm5acFlkbjFjWW5IZmM3cFZmdlU4aE80OVhoS3l2emFsTG5kakJKRDBXNjdkQ0I3Y3JaWmNqMUt5UjdoaHVKMXRXYzVFUUF6eXROUU1BNEJReTdaWUVMb0VjZ3FJSlIyWGxYMU5YSl9ZM1J0VzQ4aFBwX2MtaA?oc=5",
        "isRepublished": false,
        "viralRate": "93%",
        "analysis": "글로벌 AI 트렌드 체크! AI 구현 격차: 직원들의 기술이 충분하지 않은 이유 소식은 현재 북미권에서 화제입니다. 우리에게 어떤 기회가 될지 분석이 필요합니다.",
        "isTopPick": true
    },
    {
        "rank": 2,
        "koTitle": "‘주니어는 어떻게 시니어가 될까요?’: Zerodha CTO 카일라시 나드(Kailash Nadh), AI, 일자리 및 소프트웨어의 미래에 대해 이야기하다",
        "enTitle": "‘How will juniors become seniors?’: Zerodha CTO Kailash Nadh on AI, jobs and the future of software",
        "date": "2026-12-13",
        "originalDate": "2026-12-12",
        "sourceName": "Moneycontrol.com",
        "sourceUrl": "https://news.google.com/rss/articles/CBMi7AFBVV95cUxQcTJwZE0tTnhCZ0pidHBkTDA2bDlwLUtfbjE0alM4MVBqRVJzcXFjRWZKYnFTNDZlTlAtM0lDLXpFUVh4WnpaX2ZhbWJkWVVOdkk3VVFJZkFHZVMyWjA3by1wMkh2dTRqeXpjMEJVNXhLNWV5M1VsYlFFY055YVlQdG90OHFGSmNOREFsWkdHMExoUlpjOWZPUjhfWGhFUDZDc0d0YnRPUzFxUDE3My00MFNpeU40UUhLZ0lLM2N1eFVuazZ0b096YjVVXzBDWWN2YXoyd3pNOGdEN1NIcWdEOThqRXU1V09KNVI4Z9IB8gFBVV95cUxNZkZubzB4YlBrSUVMNW1abloydXBBN3doNEVqTnEwVXhJQkpvakFaYUE2Yy1SUHIyMHhnaXdTT1JOR3hkbVM4dlNPUXktbFVxRWhtQXlneUFMb0YtU1AweHdfUDlvVmlOek1NNFlJdVl5NS1IUlBnTGwyM2d3bjJsYjdFVkhpal9weGhyMURGLTZGRWVmUnNBV3FOd05WRHRobkVZaE15a0lXTENWLWFTZkJ3amZZakV0eFdsWUhjR21VSm9uWnhQT2ZQcDJSa3FCMml2TUhkSjc4TWg2NHljRGh3N1ZwaFJ4ekU5RGNEcldfZw?oc=5",
        "isRepublished": false,
        "viralRate": "90%",
        "analysis": "글로벌 AI 트렌드 체크! ‘주니어는 어떻게 시니어가 될까요?’: Zerodha CTO 카일라시 나드(Kailash Nadh), AI, 일자리 및 소프트웨어의 미래에 대해 이야기하다 소식은 현재 북미권에서 화제입니다. 우리에게 어떤 기회가 될지 분석이 필요합니다."
    },
    {
        "rank": 3,
        "koTitle": "AI가 호주의 고용 시장을 변화시키고 있습니다. 여섯 개의 차트로 증명합니다.",
        "enTitle": "AI is reshaping Australia’s job market. Here’s proof in six charts",
        "date": "2026-12-13",
        "originalDate": "2026-12-10",
        "sourceName": "AFR",
        "sourceUrl": "https://news.google.com/rss/articles/CBMitwFBVV95cUxPMy14TUNMcHJQRFhWTU9hTEtZc3R5UGFjc0JGemZkdng2WDluVUl4MGVSLUdsbEp3LS03TGpkd1c1XzNFRDVjemFZdnEtdVFsblB6bnBzdE40QVNIRjJzNkVWMGdWTFFTQldja1g1U25MNkhyTzV5bHFnZmpGdXBZRWNSeEhrU1pCakQtcG9SNVdqNEhQbmplRi1IMnA5a3hHSUFlMWdzWklMcEFGVVJWVnVKQ1p2WTg?oc=5",
        "isRepublished": false,
        "viralRate": "90%",
        "analysis": "글로벌 AI 트렌드 체크! AI가 호주의 고용 시장을 변화시키고 있습니다. 여섯 개의 차트로 증명합니다. 소식은 현재 북미권에서 화제입니다. 우리에게 어떤 기회가 될지 분석이 필요합니다."
    }
];


// ─── 💡 2030 세대 AI 트렌드 TOP 3 ── 디팀장 X 코다리 기획 주제 ───
// 단순 뉴스가 아닌, 2030의 삶을 바꿀 '기가 막힌 주제' 기반 큐레이션
const generalTrendingData = [
    {
        "rank": 1,
        "koTitle": "전국민 인공지능 서비스 「모두의 AI」로 확정",
        "enTitle": "전국민 인공지능 서비스 「모두의 AI」로 확정",
        "date": "2026-12-13",
        "originalDate": "2026-12-13",
        "sourceName": "뉴뉴스",
        "sourceUrl": "https://news.google.com/rss/articles/CBMiZkFVX3lxTE8tdmFtTmNQTmwtcHhzYUYtMXdLLTBjTjlFUU52QnpUbXZxQ09kWl9weTlqVFZDVmFQWWo1Xy03NksydnlQTHh0QVpXTUtJTVEzY01HcjJGbWhvb3RqNnU1UHlLSHg1dw?oc=5",
        "isRepublished": false,
        "viralRate": "97%",
        "analysis": "2030을 위한 AI 실무 팁! 전국민 인공지능 서비스 「모두의 AI」로 확정 관련 소식입니다. 이 기술을 어떻게 내 업무나 수익에 연결할지 고민해볼 시점입니다.",
        "category": "Hot Issue"
    },
    {
        "rank": 2,
        "koTitle": "구글 \"최신 모델 적용으로 '제미나이 노트북' 환각 93% 감소\"",
        "enTitle": "구글 \"최신 모델 적용으로 '제미나이 노트북' 환각 93% 감소\"",
        "date": "2026-12-13",
        "originalDate": "2026-12-13",
        "sourceName": "AI타임스",
        "sourceUrl": "https://news.google.com/rss/articles/CBMiakFVX3lxTE1Db0otOHRfY3dKMWhRYXBnQ0lobmFnWVBQbVBaMUR4cV9GWVV2ZTdwVURZUndFeks1ZkItU1RKX001LUg1ZzVKVkdHTHRMVV9WM1ZGZlBlQzJXRUgtOWhZNExwd2JxVGIzZ1E?oc=5",
        "isRepublished": false,
        "viralRate": "97%",
        "analysis": "2030을 위한 AI 실무 팁! 구글 \"최신 모델 적용으로 '제미나이 노트북' 환각 93% 감소\" 관련 소식입니다. 이 기술을 어떻게 내 업무나 수익에 연결할지 고민해볼 시점입니다.",
        "category": "Life & Money"
    },
    {
        "rank": 3,
        "koTitle": "수노, '인간 창작(Human-authored)' 배지 도입 예고… 유튜브 AI 음원 수익 제외 방침에 호응",
        "enTitle": "수노, '인간 창작(Human-authored)' 배지 도입 예고… 유튜브 AI 음원 수익 제외 방침에 호응",
        "date": "2026-12-13",
        "originalDate": "2026-12-13",
        "sourceName": "미디어피아",
        "sourceUrl": "https://news.google.com/rss/articles/CBMibkFVX3lxTE00S0t5SVJ2aFBkSE5ET3B2eDZiR0kzZEk1QzdSN3dNemZlUDZ1Q1I5Und2Z3RfWUNBaHRRUUJ3WVlacC1mVm5YYlgxdE5mMVdicXQ3d0ZsYXdQeEFfaUhRdnB0RnNqbGpZOG0yY3ZR?oc=5",
        "isRepublished": false,
        "viralRate": "97%",
        "analysis": "2030을 위한 AI 실무 팁! 수노, '인간 창작(Human-authored)' 배지 도입 예고… 유튜브 AI 음원 수익 제외 방침에 호응 관련 소식입니다. 이 기술을 어떻게 내 업무나 수익에 연결할지 고민해볼 시점입니다.",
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
