/**
 * AI 이슈 큐레이터 - 데이터 매니저 (Brand & Influencer Edition)
 * 코다리 부장 & 뿌리 제작 🫡
 * 최신 업데이트: 2026-12-01
 */

// ─── 📰 AI 핵심 이슈 TOP 3 ── 코다리 선별, 카드뉴스 터질 가능성 기준 ───
const aiNewsData = [
    {
        "rank": 1,
        "koTitle": "AI, 일자리, 기업: 일의 미래에 대한 7가지 통찰",
        "enTitle": "AI, Jobs, and the Firm: Seven Insights on the Future of Work",
        "date": "2026-12-01",
        "originalDate": "2026-11-30",
        "sourceName": "The Official Microsoft Blog",
        "sourceUrl": "https://news.google.com/rss/articles/CBMiswFBVV95cUxPMDZZSVMwM0I3NTZPVzA2OGg0Tnluc1FHZGFmelhoWnBsVGd3XzdpVmdUQl9icHpnVElwZm95WkJ2QnZaZ0d3WXREUHhCQTZMNXcxVDJoRXZwX2NPUWFRWVp2RUVrYWhRMnVnTTlfdXRoZS16ZEQybXRObml3UEdrRHh0bDA0QjdkNHF5UGZtYjRNaDNVRVJ0eFhqd1pMQW51cklvbEpyZU5SbzdqUXlLTkhKVQ?oc=5",
        "isRepublished": false,
        "viralRate": "99%",
        "analysis": "글로벌 AI 트렌드 체크! AI, 일자리, 기업: 일의 미래에 대한 7가지 통찰 소식은 현재 북미권에서 화제입니다. 우리에게 어떤 기회가 될지 분석이 필요합니다.",
        "isTopPick": true
    },
    {
        "rank": 2,
        "koTitle": "CEO와 커리어 코치들이 말하는 2026년에도 여전히 채용이 이뤄질 사무직 일자리",
        "enTitle": "CEOs and career coaches say these are the white-collar jobs that are still hiring in 2026",
        "date": "2026-12-01",
        "originalDate": "2026-11-30",
        "sourceName": "Business Insider",
        "sourceUrl": "https://news.google.com/rss/articles/CBMinwFBVV95cUxQdmE5QjFVcXMwSm5wbVN6aHFHUy0xcHdmbUZ1c29VOGJCLVcyWi1oVnpTaWVPZEZaaDVONnJRbnlDQTctMWo3b3ZjM1BQWWtNMENncDc5c1BQM0J4ek1KTkVJOG5YTm9ZQm0wMVY4R2lfSVpCaWFjZll0Nzl2eDZpemRrNkhfSTRwc0JQVjBuSDF5X1I4QURONlNpVjNzNU0?oc=5",
        "isRepublished": false,
        "viralRate": "98%",
        "analysis": "글로벌 AI 트렌드 체크! CEO와 커리어 코치들이 말하는 2026년에도 여전히 채용이 이뤄질 사무직 일자리 소식은 현재 북미권에서 화제입니다. 우리에게 어떤 기회가 될지 분석이 필요합니다."
    },
    {
        "rank": 3,
        "koTitle": "미래의 일자리 키노트 연사 아이디어 고용 #1 스콧 스타인버그",
        "enTitle": "Future of Work Keynote Speaker Ideas Hire #1 Scott Steinberg",
        "date": "2026-12-01",
        "originalDate": "2026-11-30",
        "sourceName": "https://www.futuristsspeakers.com/",
        "sourceUrl": "https://news.google.com/rss/articles/CBMihAFBVV95cUxOTXF6MG5ja1Z3RDM5R3M4WUI5aEp1Ull5UTJkUXUwWWVSeVp2Z1dzaFljemN0NHluVnBITVBaclRpaldwY0h5ZUVDd1JyQk42LXFkekpwSjNqLWphMXdZeDV2YjlIcE94R1VxMllxbzZXSDg2Y2poY0k5ZllDQkx2NjlTZGs?oc=5",
        "isRepublished": false,
        "viralRate": "92%",
        "analysis": "글로벌 AI 트렌드 체크! 미래의 일자리 키노트 연사 아이디어 고용 #1 스콧 스타인버그 소식은 현재 북미권에서 화제입니다. 우리에게 어떤 기회가 될지 분석이 필요합니다."
    }
];


// ─── 💡 2030 세대 AI 트렌드 TOP 3 ── 디팀장 X 코다리 기획 주제 ───
// 단순 뉴스가 아닌, 2030의 삶을 바꿀 '기가 막힌 주제' 기반 큐레이션
const generalTrendingData = [
    {
        "rank": 1,
        "koTitle": "베이컨, 대학생활 AI비서 '아카메이트' 정식 출시… 앱스토어·구글플레이 동시 공개",
        "enTitle": "베이컨, 대학생활 AI비서 '아카메이트' 정식 출시… 앱스토어·구글플레이 동시 공개",
        "date": "2026-12-01",
        "originalDate": "2026-12-01",
        "sourceName": "베이비뉴스",
        "sourceUrl": "https://news.google.com/rss/articles/CBMibEFVX3lxTE9CdWthMVRDZTVoRlMxdkZRbDBNRkFLM0dzTGY2OEo2MG9JTzU3NTRINVZQTElfOFNZbnNHcEphaDExQ1E4OC1ZVkRDMnNUYkE2MUpXUEkxSVk0SmZXTURNenZ1Q1NrRHhjWnhCWQ?oc=5",
        "isRepublished": false,
        "viralRate": "99%",
        "analysis": "2030을 위한 AI 실무 팁! 베이컨, 대학생활 AI비서 '아카메이트' 정식 출시… 앱스토어·구글플레이 동시 공개 관련 소식입니다. 이 기술을 어떻게 내 업무나 수익에 연결할지 고민해볼 시점입니다.",
        "category": "Hot Issue"
    },
    {
        "rank": 2,
        "koTitle": "AI가 공기가 된 시대, '트렌드 코리아 2027'이 건네는 질문",
        "enTitle": "AI가 공기가 된 시대, '트렌드 코리아 2027'이 건네는 질문",
        "date": "2026-12-01",
        "originalDate": "2026-12-01",
        "sourceName": "OhmyNews",
        "sourceUrl": "https://news.google.com/rss/articles/CBMid0FVX3lxTFB1MTduV21yaEdxejllYXluTG1ocl8xbDVCT0dNWlFNVV82U2pwcTBEby05UTBCSW9jaHFrUDkxbl9PWEFFUS14VVQyV3dSa2NCVkFxYTRZOEU1Yl9NSVVTVGhsUHhCSnhRb0xEdGtMWmRjcjBab3E40gF0QVVfeXFMUDVKR011QWtmTmcwV3d3RTJiWGlkRXRPV1h5XzFpcHBZR0htb2k0U0xtejByd0VaUTQ2Ui1rMDZpRmZybVpNX3pPZEdOU2JTYmZsalZ1SkZ2TXFvSXNseElTUV9USHNBZmEtY2dlN1FmOXp5ekk?oc=5",
        "isRepublished": false,
        "viralRate": "99%",
        "analysis": "2030을 위한 AI 실무 팁! AI가 공기가 된 시대, '트렌드 코리아 2027'이 건네는 질문 관련 소식입니다. 이 기술을 어떻게 내 업무나 수익에 연결할지 고민해볼 시점입니다.",
        "category": "Life & Money"
    },
    {
        "rank": 3,
        "koTitle": "GS샵, PC 온라인몰 모바일 방식 적용…AI 추천 기능",
        "enTitle": "GS샵, PC 온라인몰 모바일 방식 적용…AI 추천 기능",
        "date": "2026-12-01",
        "originalDate": "2026-12-01",
        "sourceName": "라이센스뉴스",
        "sourceUrl": "https://news.google.com/rss/articles/CBMia0FVX3lxTE4weENBcXhuZ21nUUhrZ1NLSE5jR0g4RGhVclFkdmFjTkNxMFgtTDRpZ2t6R05IZEJJbk93c1hjT01nMURRdjJGU3FWVEpjT1k2c3BRdnBYQ1FTejVkbldfb2hIMzFNQU5ucC1v?oc=5",
        "isRepublished": false,
        "viralRate": "97%",
        "analysis": "2030을 위한 AI 실무 팁! GS샵, PC 온라인몰 모바일 방식 적용…AI 추천 기능 관련 소식입니다. 이 기술을 어떻게 내 업무나 수익에 연결할지 고민해볼 시점입니다.",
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
