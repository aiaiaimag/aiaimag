/**
 * AI 이슈 큐레이터 - 데이터 매니저 (Brand & Influencer Edition)
 * 코다리 부장 & 뿌리 제작 🫡
 * 최신 업데이트: 2026-12-12
 */

// ─── 📰 AI 핵심 이슈 TOP 3 ── 코다리 선별, 카드뉴스 터질 가능성 기준 ───
const aiNewsData = [
    {
        "rank": 1,
        "koTitle": "일자리는 늘어나지만, 누가 그 일자리를 얻을까요? WEF 2027년 일자리의 미래 보고서가 밝히는 내용",
        "enTitle": "More jobs, but who gets them? What the WEF 2027 Future of Jobs Report reveals",
        "date": "2026-12-12",
        "originalDate": "2026-12-12",
        "sourceName": "Firstpost",
        "sourceUrl": "https://news.google.com/rss/articles/CBMiwAFBVV95cUxQaHBhQTd3UFpyRlVBM24tMENEcHpEcHhiMlhfd1ExbmZlNE4zQVNsSDhMaHFCa3JrT3IzdGNtcU5Ga2s5U1VWN1UzdVJOU1BIUXphd2ZBS0lLb25IRDRiNVVlbU5aaDRiWlMyREVmWkVEYmEyQ18wd3RrRkRkX3pkZWY3dXYxN2hfU2FlWnZoV1R1c09LbDFoUnAyaEFrU2xWVnVSNmRKaEJQV1VpcDNzS0JQU2hMUE1icE5zZnk5LXrSAcYBQVVfeXFMUF9NdTdKRnZKUHZyZ0d5NVR5TDRXQWt4MzdlRnZWd3pfZzd3bS1iTTJ4cXFZQklHTElIdjFkRnhBckJnT0pJMmxnZ0JqNHpBOW04VG5SVWIxYTZNRTlRcmthWGI4ODRvUlFuRGdZS2ZmaDFuSndkSWd6clpYOFBtQm1VVEpPNEx5RHRSMXlLbVVxVDJkSl9rZVV5Mjc3WWtuUXIxNDc5TC0yRlUwMU1ZakY1bDRhV2hqR1ZmZVBLbzFaeVJ4ZWFR?oc=5",
        "isRepublished": false,
        "viralRate": "96%",
        "analysis": "글로벌 AI 트렌드 체크! 일자리는 늘어나지만, 누가 그 일자리를 얻을까요? WEF 2027년 일자리의 미래 보고서가 밝히는 내용 소식은 현재 북미권에서 화제입니다. 우리에게 어떤 기회가 될지 분석이 필요합니다.",
        "isTopPick": true
    },
    {
        "rank": 2,
        "koTitle": "글로벌 구조조정: AI가 일의 미래를 재편하는 가운데 2027년 일자리의 미래는 어떤 모습일까요? | 스포트라이트",
        "enTitle": "Global Layoffs: What Future of Jobs Will Look Like in 2027 as AI Reshapes Future of Work | Spotlight",
        "date": "2026-12-12",
        "originalDate": "2026-12-11",
        "sourceName": "Firstpost",
        "sourceUrl": "https://news.google.com/rss/articles/CBMi5gFBVV95cUxNaUtlM3ZmRGJYTDV6YVM3M1E2TEhTTDlSY2tPTmhnQzlNYmdlbW96SnlyTDFHYi1iNGJBUTBweVVaTlYybVpkcnNsTFBSZVFKemROQ3BEMktsd3VFUXU5aVpuMTZaeVl1SXphWjVJTlBRXzUzX1BEVnZoY1RNR0lnRGdEd3ZSVzdONjhKLWp3UTFXaTQ5V2RhVUgwdHVwOHloTWNoV0hpRjZCVUVYRG4wRE1sbDFXLUNvczF6Q2xUbWJINmpVczctbUlwRHVYZVVCM3hxT1BNMXA1eGYtQXFBcjA0Vlc5d9IB6wFBVV95cUxPU2VVbUN1NG5JX0VtbzV2UWYxQkk0dElRRlh4OFpEZndDRE43YXpyZkQ1YjgwM0R2TU5FeXB2TjJEWWh2M1VpLWxhMnFOMExvOENGS0NkWXhFWkgzaWNmVGd6MzN0aUROb2xQQ1Q3dU80RWdPS0JZZnhCc25peE45QWRweXAwSlE5ai1Yb3VuMlVOWFRtSGt2XzNMYTgyeUg1YmpsRWVlSkk1aGFPZ2VGR19xcjRGR0NnZVlYMnRWeV9qTkpDTkFQa3BjN0ozc1F4aDhSZllzUUNSanVQSlRaN01HX1pMWERJNkg0?oc=5",
        "isRepublished": false,
        "viralRate": "94%",
        "analysis": "글로벌 AI 트렌드 체크! 글로벌 구조조정: AI가 일의 미래를 재편하는 가운데 2027년 일자리의 미래는 어떤 모습일까요? | 스포트라이트 소식은 현재 북미권에서 화제입니다. 우리에게 어떤 기회가 될지 분석이 필요합니다."
    },
    {
        "rank": 3,
        "koTitle": "‘주니어는 어떻게 시니어가 될까요?’: Zerodha CTO 카일라시 나드(Kailash Nadh), AI, 일자리 및 소프트웨어의 미래에 대해 이야기하다",
        "enTitle": "‘How will juniors become seniors?’: Zerodha CTO Kailash Nadh on AI, jobs and the future of software",
        "date": "2026-12-12",
        "originalDate": "2026-12-12",
        "sourceName": "Moneycontrol.com",
        "sourceUrl": "https://news.google.com/rss/articles/CBMi7AFBVV95cUxQcTJwZE0tTnhCZ0pidHBkTDA2bDlwLUtfbjE0alM4MVBqRVJzcXFjRWZKYnFTNDZlTlAtM0lDLXpFUVh4WnpaX2ZhbWJkWVVOdkk3VVFJZkFHZVMyWjA3by1wMkh2dTRqeXpjMEJVNXhLNWV5M1VsYlFFY055YVlQdG90OHFGSmNOREFsWkdHMExoUlpjOWZPUjhfWGhFUDZDc0d0YnRPUzFxUDE3My00MFNpeU40UUhLZ0lLM2N1eFVuazZ0b096YjVVXzBDWWN2YXoyd3pNOGdEN1NIcWdEOThqRXU1V09KNVI4Z9IB8gFBVV95cUxNZkZubzB4YlBrSUVMNW1abloydXBBN3doNEVqTnEwVXhJQkpvakFaYUE2Yy1SUHIyMHhnaXdTT1JOR3hkbVM4dlNPUXktbFVxRWhtQXlneUFMb0YtU1AweHdfUDlvVmlOek1NNFlJdVl5NS1IUlBnTGwyM2d3bjJsYjdFVkhpal9weGhyMURGLTZGRWVmUnNBV3FOd05WRHRobkVZaE15a0lXTENWLWFTZkJ3amZZakV0eFdsWUhjR21VSm9uWnhQT2ZQcDJSa3FCMml2TUhkSjc4TWg2NHljRGh3N1ZwaFJ4ekU5RGNEcldfZw?oc=5",
        "isRepublished": false,
        "viralRate": "92%",
        "analysis": "글로벌 AI 트렌드 체크! ‘주니어는 어떻게 시니어가 될까요?’: Zerodha CTO 카일라시 나드(Kailash Nadh), AI, 일자리 및 소프트웨어의 미래에 대해 이야기하다 소식은 현재 북미권에서 화제입니다. 우리에게 어떤 기회가 될지 분석이 필요합니다."
    }
];


// ─── 💡 2030 세대 AI 트렌드 TOP 3 ── 디팀장 X 코다리 기획 주제 ───
// 단순 뉴스가 아닌, 2030의 삶을 바꿀 '기가 막힌 주제' 기반 큐레이션
const generalTrendingData = [
    {
        "rank": 1,
        "koTitle": "구글 올해의 검색어 1위 '제미나이'…챗GPT·클로드도 상위권",
        "enTitle": "구글 올해의 검색어 1위 '제미나이'…챗GPT·클로드도 상위권",
        "date": "2026-12-12",
        "originalDate": "2026-12-12",
        "sourceName": "전남일보|진일보",
        "sourceUrl": "https://news.google.com/rss/articles/CBMib0FVX3lxTE5QU0NmUnFVejFtd0hpNjFQUUwtQllET2JQRFN5N09ON1JMQWRndklpMFZjMWI4RElFTFEzZTVxVEpBNjhfWFdwZ0hvaUdIdVBsbXpIN1dFeGdlNU1tZ0tTR0tORE5KbGhjODRsU3JzMA?oc=5",
        "isRepublished": false,
        "viralRate": "99%",
        "analysis": "2030을 위한 AI 실무 팁! 구글 올해의 검색어 1위 '제미나이'…챗GPT·클로드도 상위권 관련 소식입니다. 이 기술을 어떻게 내 업무나 수익에 연결할지 고민해볼 시점입니다.",
        "category": "Hot Issue"
    },
    {
        "rank": 2,
        "koTitle": "AI로 후기 쓰고 조회수 늘리고…'자동수익' 부업에 소비자 피해 우려",
        "enTitle": "AI로 후기 쓰고 조회수 늘리고…'자동수익' 부업에 소비자 피해 우려",
        "date": "2026-12-12",
        "originalDate": "2026-12-11",
        "sourceName": "뉴스핌",
        "sourceUrl": "https://news.google.com/rss/articles/CBMiXEFVX3lxTE5ndE44Y0F5MExBRTRZdWtkcWZtUDR1RW1KMzE1bmlfOWQtX0s2YUF2cjc0YlY1MVRBMmNoLWNWcTVXR1JPZzNVS2lNamJyWUNwSF9sVURQZE1jUmlX?oc=5",
        "isRepublished": false,
        "viralRate": "99%",
        "analysis": "2030을 위한 AI 실무 팁! AI로 후기 쓰고 조회수 늘리고…'자동수익' 부업에 소비자 피해 우려 관련 소식입니다. 이 기술을 어떻게 내 업무나 수익에 연결할지 고민해볼 시점입니다.",
        "category": "Life & Money"
    },
    {
        "rank": 3,
        "koTitle": "챗GPT 클로드 제미나이 그록 딥시크 AI전쟁… 올트먼 아모데이 머스크 젠슨 황 등 AI 거물 대해부",
        "enTitle": "챗GPT 클로드 제미나이 그록 딥시크 AI전쟁… 올트먼 아모데이 머스크 젠슨 황 등 AI 거물 대해부",
        "date": "2026-12-12",
        "originalDate": "2026-12-12",
        "sourceName": "뉴스클레임",
        "sourceUrl": "https://news.google.com/rss/articles/CBMicEFVX3lxTE5YMnRDOUR6S0pvRmxRU2VJRHpyOHQ5bDZ0ZGdnS0RMZjhzUjhFbDVCYTBQTFFuUHRfOU5FczNGWDFZWDVwNVE0ODJsRzRpMEF0cGJLSHFUdm9KVHlMdFJ4R2ZqZjU0QjhIX3JjYWUzbzXSAXRBVV95cUxOQjZPVEVGcXdvRUttdFFDaGY1eHVZaVdTcTZCTFdHNjlmMEJtUFRWck9ZSmlMQ2tJRWV2UC1hQm8xUUxQYjFYeGJQeWVoT0xpa2tKUHNzNFlJbGI4M2t1R2VONm9USl9HMk5IQmJvQzlPMEpQUA?oc=5",
        "isRepublished": false,
        "viralRate": "98%",
        "analysis": "2030을 위한 AI 실무 팁! 챗GPT 클로드 제미나이 그록 딥시크 AI전쟁… 올트먼 아모데이 머스크 젠슨 황 등 AI 거물 대해부 관련 소식입니다. 이 기술을 어떻게 내 업무나 수익에 연결할지 고민해볼 시점입니다.",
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
