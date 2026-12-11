/**
 * AI 이슈 큐레이터 - 데이터 매니저 (Brand & Influencer Edition)
 * 코다리 부장 & 뿌리 제작 🫡
 * 최신 업데이트: 2026-12-11
 */

// ─── 📰 AI 핵심 이슈 TOP 3 ── 코다리 선별, 카드뉴스 터질 가능성 기준 ───
const aiNewsData = [
    {
        "rank": 1,
        "koTitle": "AI가 호주의 고용 시장을 변화시키고 있습니다. 여섯 개의 차트로 증명합니다.",
        "enTitle": "AI is reshaping Australia’s job market. Here’s proof in six charts",
        "date": "2026-12-11",
        "originalDate": "2026-12-10",
        "sourceName": "AFR",
        "sourceUrl": "https://news.google.com/rss/articles/CBMitwFBVV95cUxPMy14TUNMcHJQRFhWTU9hTEtZc3R5UGFjc0JGemZkdng2WDluVUl4MGVSLUdsbEp3LS03TGpkd1c1XzNFRDVjemFZdnEtdVFsblB6bnBzdE40QVNIRjJzNkVWMGdWTFFTQldja1g1U25MNkhyTzV5bHFnZmpGdXBZRWNSeEhrU1pCakQtcG9SNVdqNEhQbmplRi1IMnA5a3hHSUFlMWdzWklMcEFGVVJWVnVKQ1p2WTg?oc=5",
        "isRepublished": false,
        "viralRate": "92%",
        "analysis": "글로벌 AI 트렌드 체크! AI가 호주의 고용 시장을 변화시키고 있습니다. 여섯 개의 차트로 증명합니다. 소식은 현재 북미권에서 화제입니다. 우리에게 어떤 기회가 될지 분석이 필요합니다.",
        "isTopPick": true
    },
    {
        "rank": 2,
        "koTitle": "트리니티 심포지엄, AI, 진로 교육 및 일자리의 미래 탐구",
        "enTitle": "Trinity symposium explores AI, career education and the future of work",
        "date": "2026-12-11",
        "originalDate": "2026-12-09",
        "sourceName": "Trinity College Dublin",
        "sourceUrl": "https://news.google.com/rss/articles/CBMisAFBVV95cUxNeE1MUjJJejh2OUxoSlhBQVZ3bEg1aEROeGkzc3YxbEpvYjMwUmN4SjVEeEVUQm5GR1R1bmcyeEhDZnZwZGlOVXZZUUVkSTMtQWtVV3I4SXZxUWMteU84N0dxeTdjZmphWWo2Z2xDQW1tcEpZMHdQeWktOFRlOFFWTC02X3BCb2I1TGFPdkQtbUVuQkdlZ21ZSlJNZl85YkV5MDFmb2h1TjJMZTRra19KNQ?oc=5",
        "isRepublished": false,
        "viralRate": "92%",
        "analysis": "글로벌 AI 트렌드 체크! 트리니티 심포지엄, AI, 진로 교육 및 일자리의 미래 탐구 소식은 현재 북미권에서 화제입니다. 우리에게 어떤 기회가 될지 분석이 필요합니다."
    },
    {
        "rank": 3,
        "koTitle": "AI는 초급 수준의 업무를 수행할 수 있지만, 직원들을 미래의 전문가로 양성할 수 있을까요?",
        "enTitle": "AI may do entry-level work, but can it train employees to become tomorrow's experts?",
        "date": "2026-12-11",
        "originalDate": "2026-12-10",
        "sourceName": "India Today",
        "sourceUrl": "https://news.google.com/rss/articles/CBMi-AFBVV95cUxPdU02UnVPbjVSNEY5VVN3SDJCQmxpUFl4YjFBYkRDLUZIcks3U1hHbWctRExuRTZqdEg5enpid2pZdEpGSE84NzFNU0N6NXRiS1lEV21oWUZqWlNLYmtlYUd1SVIxcW9sVnlscUhYaDAxNWZsTHFLMzJXWGgtNGpJbjNNRnF6bEtILUl1OEpTUGJqS3o2S292YVZGaDN6c09vSGdLYmZmVExjSGNrQmdzV0pVU05HSEpUZTBzblpYZ0lJeThTNm9MQnJLMWNDVlBwb1VCbEVoaWkzN0ZwMUtIVkRWZTBrak9KYkZhMm5jckFTRUpKSktzeNIB_gFBVV95cUxQNFc4Si1KTXZhclFjVjRib0xMR0dQRjE3VlRaR0hhX0J0ellVcmo1aUt2WkdJV2JpOExxOHN1QWNZbXRIZVN3VktIQlJ0aFFhbWZabFBfQWQ3N1lsRVhyUk9PbW9RZV9IRnd2emNKXy1RMnRzZXBud19PZTE5WUZmYmxHcnhmck5ySVgtR3Vqa2ozZGlHZm9xVkwyczVjaXNuZlo1UnpIa0RqX21kS2w5NVl0UHFfQjFYN2ZCOTgyVnZyLWg2b2JzVV9Qamk4SEVFemFhT3VtN3BwOXl5MnVOUDlTcGFlWnJGLUJOaWJsblpmeTNMZmdVR3NqaGxuZw?oc=5",
        "isRepublished": false,
        "viralRate": "88%",
        "analysis": "글로벌 AI 트렌드 체크! AI는 초급 수준의 업무를 수행할 수 있지만, 직원들을 미래의 전문가로 양성할 수 있을까요? 소식은 현재 북미권에서 화제입니다. 우리에게 어떤 기회가 될지 분석이 필요합니다."
    }
];


// ─── 💡 2030 세대 AI 트렌드 TOP 3 ── 디팀장 X 코다리 기획 주제 ───
// 단순 뉴스가 아닌, 2030의 삶을 바꿀 '기가 막힌 주제' 기반 큐레이션
const generalTrendingData = [
    {
        "rank": 1,
        "koTitle": "앤트로픽, 업무용 AI '클로드 듀엣' 한국 출시",
        "enTitle": "앤트로픽, 업무용 AI '클로드 듀엣' 한국 출시",
        "date": "2026-12-11",
        "originalDate": "2026-12-10",
        "sourceName": "연합뉴스",
        "sourceUrl": "https://news.google.com/rss/articles/CBMiW0FVX3lxTE1rbzIwZWwtRHhGYmR0YVg3RnR2bEl6SDROazljT0hrQi1XbUhreGo5MFJCSmhEY0w3U1YzSUxKZFhOWWVPT0J0NEQwc0RuZ1haNWg5YjFYOGZuSk3SAWBBVV95cUxQTC1nYU9CYkw4Z0ZUZjEtaXFaR2RMQWVMb25FeTA4Tks5TW1wZUw3SWx4WGk4ZlFjV3F3QlVDN3dEYURZQVJPS25LR215d1lsLUFBNTZHeFpJZERNR0RCejE?oc=5",
        "isRepublished": false,
        "viralRate": "99%",
        "analysis": "2030을 위한 AI 실무 팁! 앤트로픽, 업무용 AI '클로드 듀엣' 한국 출시 관련 소식입니다. 이 기술을 어떻게 내 업무나 수익에 연결할지 고민해볼 시점입니다.",
        "category": "Hot Issue"
    },
    {
        "rank": 2,
        "koTitle": "앤트로픽 AI 클로드, 올해 베트남 구글트렌드 4위…챗GPT 앞질러",
        "enTitle": "앤트로픽 AI 클로드, 올해 베트남 구글트렌드 4위…챗GPT 앞질러",
        "date": "2026-12-11",
        "originalDate": "2026-12-11",
        "sourceName": "인사이드비나",
        "sourceUrl": "https://news.google.com/rss/articles/CBMibEFVX3lxTE4tQ2pJd0JFQVJkVVBmYjlTMFItT1FKa3VXQ0lRTFJKM2ZLSVVQUlRUaktxUHBfQTNDdjNrN0tOYzN2ZGNHSnpJb0VtMVc1dTNSYUlzVmJQRWVSaThIVUhpLXBBMzNvSjhiTTJlYg?oc=5",
        "isRepublished": false,
        "viralRate": "99%",
        "analysis": "2030을 위한 AI 실무 팁! 앤트로픽 AI 클로드, 올해 베트남 구글트렌드 4위…챗GPT 앞질러 관련 소식입니다. 이 기술을 어떻게 내 업무나 수익에 연결할지 고민해볼 시점입니다.",
        "category": "Life & Money"
    },
    {
        "rank": 3,
        "koTitle": "앤트로픽, AI 에이전트 ‘클로드 듀엣’ 韓 출시",
        "enTitle": "앤트로픽, AI 에이전트 ‘클로드 듀엣’ 韓 출시",
        "date": "2026-12-11",
        "originalDate": "2026-12-11",
        "sourceName": "Chosunbiz",
        "sourceUrl": "https://news.google.com/rss/articles/CBMiggFBVV95cUxQTDhabU52SFBMNmwyRElYUXZHR2JXRFNnRjRuOHRrcVgtMXlxcmFXcEp2bWwyYTYweU1CcWRQc3lua2R4SFNDdkhfcGZibk84UkdXV0JxMnZXVFNSb3lIX3kyQmFCX2luZGtZcVkyWFFpdElXVllZVUU3NW1NWlYydWhR0gGWAUFVX3lxTE55eVl1WWxkSWlOVWhIVDNyNVBhbmJGUm9INlFoZy1ZZ1RMWWhFYmFudGlCMnVCTTBnOFNsTWM2WTRFVU4xSlZTakpMdHZteG1CVjZIMzBEZXVaemV4TURzbVhweXV6Q3RTVG9jc0tOczJJMGcxX19TM2g1aVlaWWZwNVZzLXZRcHMxYlE1bnR3dVNvc1o2UQ?oc=5",
        "isRepublished": false,
        "viralRate": "98%",
        "analysis": "2030을 위한 AI 실무 팁! 앤트로픽, AI 에이전트 ‘클로드 듀엣’ 韓 출시 관련 소식입니다. 이 기술을 어떻게 내 업무나 수익에 연결할지 고민해볼 시점입니다.",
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
