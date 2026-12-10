/**
 * AI 이슈 큐레이터 - 데이터 매니저 (Brand & Influencer Edition)
 * 코다리 부장 & 뿌리 제작 🫡
 * 최신 업데이트: 2026-12-10
 */

// ─── 📰 AI 핵심 이슈 TOP 3 ── 코다리 선별, 카드뉴스 터질 가능성 기준 ───
const aiNewsData = [
    {
        "rank": 1,
        "koTitle": "최고의 경제학자이자 미래학자인 제이슨 쉥커(Jason Schenker)의 '로봇을 위한 일자리'가 아마존 베스트셀러 1위에 올랐습니다.",
        "enTitle": "Top-Ranked Economist and Futurist Jason Schenker’s Jobs for Robots Becomes a #1 Amazon Bestseller",
        "date": "2026-12-10",
        "originalDate": "2026-12-10",
        "sourceName": "The Detroit News",
        "sourceUrl": "https://news.google.com/rss/articles/CBMi5gFBVV95cUxQeWF3Z01uWWhZa05sN3I1OEh0X1dCc2tlMlE2MFJmQ3BZMHNoa3NvRlJNYzdhVnpCeHE0UHZ0UGkxRE9xSGZIb1dXQnYtTmgxNUU0ZHBXNjVFZmlKeDNrb0dUU0JmR2cwQm5ldE9UaVZSZFcxWmxhTXlLWlZscEZ4TTFEWEh3N1d0RUR3MTBfV2wza1dCd2kyc201aUo0NXNBYlh4aVFmQnluVldrUmNybmdZMWpBelRTX3FzeE1XdFVBcmFYQjZYZ2lsYms2QVpRRU40ME9BOUNfY0dNSXI2d3dGVnUxdw?oc=5",
        "isRepublished": false,
        "viralRate": "99%",
        "analysis": "글로벌 AI 트렌드 체크! 최고의 경제학자이자 미래학자인 제이슨 쉥커(Jason Schenker)의 '로봇을 위한 일자리'가 아마존 베스트셀러 1위에 올랐습니다. 소식은 현재 북미권에서 화제입니다. 우리에게 어떤 기회가 될지 분석이 필요합니다.",
        "isTopPick": true
    },
    {
        "rank": 2,
        "koTitle": "OECD, AI 관련 일자리 감소로 인해 경력 초기의 근로자가 가장 큰 타격을 받고 향후 인재 파이프라인에 대한 우려가 커지고 있다고 밝혀",
        "enTitle": "AI-Related Job Cuts Hit Early-Career Workers Hardest, Raising Concerns Over Future Talent Pipelines, OECD Finds",
        "date": "2026-12-10",
        "originalDate": "2026-12-09",
        "sourceName": "Fair Play Talks",
        "sourceUrl": "https://news.google.com/rss/articles/CBMi5gFBVV95cUxNdlpDMC13aVBKS0kyaXlGX1BBLWtzZUR3QkZCYzkwQVVUSVJYZTVSVG1kVHF6RXlPTVNNSXY3M3NUSzJocW1wMmVsaFFjUGlhWTVVUldfZV9CR0dfRldWbXdvS1JYWTA4Sjh4OUdFRFJaMVBET1V2ZVc4SEZjOW42dl9yN3puZlJudFd5UXpGYWxQaXJFOXFjMndmaDgyWV9rc2h6QXlrVFBNT3VDMTVZSVJqbWVkSjVCMHlIa2RscXNZc0VvdFpyOU9xZjB2eVY1TFptUlF6eTkzalB6WGJycHppSG5DQQ?oc=5",
        "isRepublished": false,
        "viralRate": "97%",
        "analysis": "글로벌 AI 트렌드 체크! OECD, AI 관련 일자리 감소로 인해 경력 초기의 근로자가 가장 큰 타격을 받고 향후 인재 파이프라인에 대한 우려가 커지고 있다고 밝혀 소식은 현재 북미권에서 화제입니다. 우리에게 어떤 기회가 될지 분석이 필요합니다."
    },
    {
        "rank": 3,
        "koTitle": "트리니티 심포지엄, AI, 진로 교육 및 일자리의 미래 탐구",
        "enTitle": "Trinity symposium explores AI, career education and the future of work",
        "date": "2026-12-10",
        "originalDate": "2026-12-09",
        "sourceName": "Trinity College Dublin",
        "sourceUrl": "https://news.google.com/rss/articles/CBMisAFBVV95cUxNeE1MUjJJejh2OUxoSlhBQVZ3bEg1aEROeGkzc3YxbEpvYjMwUmN4SjVEeEVUQm5GR1R1bmcyeEhDZnZwZGlOVXZZUUVkSTMtQWtVV3I4SXZxUWMteU84N0dxeTdjZmphWWo2Z2xDQW1tcEpZMHdQeWktOFRlOFFWTC02X3BCb2I1TGFPdkQtbUVuQkdlZ21ZSlJNZl85YkV5MDFmb2h1TjJMZTRra19KNQ?oc=5",
        "isRepublished": false,
        "viralRate": "94%",
        "analysis": "글로벌 AI 트렌드 체크! 트리니티 심포지엄, AI, 진로 교육 및 일자리의 미래 탐구 소식은 현재 북미권에서 화제입니다. 우리에게 어떤 기회가 될지 분석이 필요합니다."
    }
];


// ─── 💡 2030 세대 AI 트렌드 TOP 3 ── 디팀장 X 코다리 기획 주제 ───
// 단순 뉴스가 아닌, 2030의 삶을 바꿀 '기가 막힌 주제' 기반 큐레이션
const generalTrendingData = [
    {
        "rank": 1,
        "koTitle": "전국민 무료 인공지능 서비스 ‘모두의 AI’ 14일 첫 공개한다",
        "enTitle": "전국민 무료 인공지능 서비스 ‘모두의 AI’ 14일 첫 공개한다",
        "date": "2026-12-10",
        "originalDate": "2026-12-09",
        "sourceName": "중앙일보",
        "sourceUrl": "https://news.google.com/rss/articles/CBMiVkFVX3lxTE1kbkZpQTFkVF9Rb2FSMmYtY0xsX0dMS0daY051WFZsWjhmWldVcklwM3l3UW1TSVNnMXNWcElnTWpjdjNYRXlpTDVmTFQxX0lGb0ZITXNB?oc=5",
        "isRepublished": false,
        "viralRate": "99%",
        "analysis": "2030을 위한 AI 실무 팁! 전국민 무료 인공지능 서비스 ‘모두의 AI’ 14일 첫 공개한다 관련 소식입니다. 이 기술을 어떻게 내 업무나 수익에 연결할지 고민해볼 시점입니다.",
        "category": "Hot Issue"
    },
    {
        "rank": 2,
        "koTitle": "앤트로픽, 클로드에 업무 도구 공유 기능…동료가 만든 앱 수정·재사용",
        "enTitle": "앤트로픽, 클로드에 업무 도구 공유 기능…동료가 만든 앱 수정·재사용",
        "date": "2026-12-10",
        "originalDate": "2026-12-10",
        "sourceName": "AI타임스",
        "sourceUrl": "https://news.google.com/rss/articles/CBMiakFVX3lxTE5HWFVqNHF4WWFCQkxhMXN2alBFaHNTY3F1ZGFDcHctRDhJTXl0YnlfMXhiVDhDempsdnlRcW02NHdleFFiME5QZ05rSGc5NmtSSk1CcnpzRWpSSUtFTDBzTkJBTDNET2tSRlE?oc=5",
        "isRepublished": false,
        "viralRate": "99%",
        "analysis": "2030을 위한 AI 실무 팁! 앤트로픽, 클로드에 업무 도구 공유 기능…동료가 만든 앱 수정·재사용 관련 소식입니다. 이 기술을 어떻게 내 업무나 수익에 연결할지 고민해볼 시점입니다.",
        "category": "Life & Money"
    },
    {
        "rank": 3,
        "koTitle": "오픈AI, 기기 펌웨어 보안 취약점 탐지 서비스 출시 추진",
        "enTitle": "오픈AI, 기기 펌웨어 보안 취약점 탐지 서비스 출시 추진",
        "date": "2026-12-10",
        "originalDate": "2026-12-10",
        "sourceName": "AI타임스",
        "sourceUrl": "https://news.google.com/rss/articles/CBMiakFVX3lxTFBPR2NNNjJ4LTNkM0dtd3RVRkMtMXg5Ylh5VDRtT096LWFSX3B0aVF0RnVUTE1UUEV0alFnNWpnbXA2TzB0SHhmaFFJTHd6d2h5Qm9YcnplUHRmbHVucGd1TkJ6eHNMSmRMb1E?oc=5",
        "isRepublished": false,
        "viralRate": "99%",
        "analysis": "2030을 위한 AI 실무 팁! 오픈AI, 기기 펌웨어 보안 취약점 탐지 서비스 출시 추진 관련 소식입니다. 이 기술을 어떻게 내 업무나 수익에 연결할지 고민해볼 시점입니다.",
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
