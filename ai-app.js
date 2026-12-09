/**
 * AI 이슈 큐레이터 - 데이터 매니저 (Brand & Influencer Edition)
 * 코다리 부장 & 뿌리 제작 🫡
 * 최신 업데이트: 2026-12-09
 */

// ─── 📰 AI 핵심 이슈 TOP 3 ── 코다리 선별, 카드뉴스 터질 가능성 기준 ───
const aiNewsData = [
    {
        "rank": 1,
        "koTitle": "교육대학원, AI, 진로 교육 및 미래의 일자리에 관한 심포지엄 개최",
        "enTitle": "School of Education Hosts Symposium on AI, Career Education and the Future of Work",
        "date": "2026-12-09",
        "originalDate": "2026-12-08",
        "sourceName": "Trinity College Dublin",
        "sourceUrl": "https://news.google.com/rss/articles/CBMilgFBVV95cUxPN0tFR25zbkFtbm5IaU5rMXpjbUg3TjhVOWZ1dlFLRTNIM1plSWRLdGxaZXpaUGxfLUlJN2FSR2xQQ251UE1RdFcwTS1FSzVmUGNXNmE2enpjWTl0cjgzVVBibHBGc2Q5YkJkVjdaeTk2RU1QQ0x2U2hwb1hTdXR4MXFoX2QzdUpWTlpVQkIxTTNvWWRoMkE?oc=5",
        "isRepublished": false,
        "viralRate": "96%",
        "analysis": "글로벌 AI 트렌드 체크! 교육대학원, AI, 진로 교육 및 미래의 일자리에 관한 심포지엄 개최 소식은 현재 북미권에서 화제입니다. 우리에게 어떤 기회가 될지 분석이 필요합니다.",
        "isTopPick": true
    },
    {
        "rank": 2,
        "koTitle": "미래의 업무 환경에는 새로운 인재 전략이 필요합니다",
        "enTitle": "The Future Of Work Demands A New Talent Strategy",
        "date": "2026-12-09",
        "originalDate": "2026-12-08",
        "sourceName": "Forbes",
        "sourceUrl": "https://news.google.com/rss/articles/CBMiqgFBVV95cUxOY0pLOENTUXplMl92Y2tyVDNsQjkweEhrY3VESVY5N2JnNU9PcE1wMHl3ejBtRHl2OGM4RUNfbXY1RkhkekZpRXlmUEJuWkRZTDJSUGYxMkFXako5VmtGWTNsRlFmU0J5RUJQYUNOMTNQM21HandnTS1IVDhPb21wSVRqVThEck84THJVeUdvbXRRS0h3Z3VEUkZlRlVyLUxwMTQwNGtwYU5Ydw?oc=5",
        "isRepublished": false,
        "viralRate": "95%",
        "analysis": "글로벌 AI 트렌드 체크! 미래의 업무 환경에는 새로운 인재 전략이 필요합니다 소식은 현재 북미권에서 화제입니다. 우리에게 어떤 기회가 될지 분석이 필요합니다."
    },
    {
        "rank": 3,
        "koTitle": "미래 일자리에 필수적인 AI 스킬. 고용주의 63%가 스킬 격차를 디지털 전환의 주요 장애물로 꼽음",
        "enTitle": "AI skills crucial for future jobs; 63% of employers cite skills gaps as major barriers to transformation",
        "date": "2026-12-09",
        "originalDate": "2026-12-08",
        "sourceName": "The Times of India",
        "sourceUrl": "https://news.google.com/rss/articles/CBMiiwJBVV95cUxQZjlwdnYzdm9HNXN1a1FCZ2FkSFlTLUV3OS1LYzJrQU9uNGc4VDJhZlJtcFZLbUlJc240WlM2TjhjeDY4VHpkTDhuTHhnbG1NREdBcnBOWEhHaGpZQWN5RXhNWXRyNmtKRl9ZU2E4WmRDaTNnWGFTWU1YY0M1OXFVSWxuX2RkcTdjN1p3Z2JOZEJ4eEMzNUlUVmdla3pBZ3lDOVNJV1IyNWxCdXpTbW84QVR2T0Y3REZxMURsdzFxNmdiZkpMZnFIdHFNMmhMTGFDV2JPUnUzUUx2eHRYSVhjeUZlSTRlbm5fNnJTR1FNQjU3UlZNR1B0RkwtWU52ZENCWkJ3NFl5UTg5NVHSAZACQVVfeXFMT2ozUXF5ZXVMNVNXa21NWU5nVnJFWkpUa1BlaVFZeldwZkxwdDhFV1hrYWl1YlFwSzdDWXV6UDdfLXNxMkZsMUxRbTRIV2Y5M3RhR2tXaGNiRVZYRS1BZXRndGpmOWRTT3ZrNGQ0clFkcWpzVEsxT182b01Va01veGxuS0cwTW82eGcyUWEtT0Z4cktINGRGZ0doUmJRUmtjTzF3cjFxX09ZV1pCSFFHbFJqdURVQk1JZFVfT0Q4SGdXa2JuQVpTZjJZOWR3WmNpLXhHZ040QVN6enNOaGUyOEhLQ2Rsc2dud2Uxd3FqeHhMbUNVXzJyaGFsUWhJUThRdlFyMmx3WmxnSnJleHJyYUk?oc=5",
        "isRepublished": false,
        "viralRate": "92%",
        "analysis": "글로벌 AI 트렌드 체크! 미래 일자리에 필수적인 AI 스킬. 고용주의 63%가 스킬 격차를 디지털 전환의 주요 장애물로 꼽음 소식은 현재 북미권에서 화제입니다. 우리에게 어떤 기회가 될지 분석이 필요합니다."
    }
];


// ─── 💡 2030 세대 AI 트렌드 TOP 3 ── 디팀장 X 코다리 기획 주제 ───
// 단순 뉴스가 아닌, 2030의 삶을 바꿀 '기가 막힌 주제' 기반 큐레이션
const generalTrendingData = [
    {
        "rank": 1,
        "koTitle": "[IT라운지] '같이가치 연말 선물함'·미브 'AI 취업사진 무료'·'아기상어 게임' 출시·'사외연애 송년회",
        "enTitle": "[IT라운지] '같이가치 연말 선물함'·미브 'AI 취업사진 무료'·'아기상어 게임' 출시·'사외연애 송년회",
        "date": "2026-12-09",
        "originalDate": "2026-12-09",
        "sourceName": "뉴스웍스",
        "sourceUrl": "https://news.google.com/rss/articles/CBMib0FVX3lxTE5CU3FQNlpnZGhLZDhzX1hOeVNmY2ZqNjROT2JxcW1KXzlGZTN1RDNXU21KT3BVSC02Nm13MTJ3N1RoOVlxZmZyZUpkVkVBVlh2amFOanFaaHhlb0hWMlVEUVZJczI4UVJDR19PZGVvSdIBc0FVX3lxTE1WVkxCTmdBM3J6eTc2QjVqVURGYlV0eTQ3dDdJTEFOQWlKN3VmVlNxM0E4QVctVjdmUUJ6a0kweGFrRi1rT2ZHcV93eVRkLUxBNEJEWGtNM0ZCZ0lteDA0WHhuaHA0VDBISXhwWjBGRTJOa00?oc=5",
        "isRepublished": false,
        "viralRate": "99%",
        "analysis": "2030을 위한 AI 실무 팁! [IT라운지] '같이가치 연말 선물함'·미브 'AI 취업사진 무료'·'아기상어 게임' 출시·'사외연애 송년회 관련 소식입니다. 이 기술을 어떻게 내 업무나 수익에 연결할지 고민해볼 시점입니다.",
        "category": "Hot Issue"
    },
    {
        "rank": 2,
        "koTitle": "아이즈비전, AI 중고폰 공정가 인증 플랫폼 '써클' 베타 서비스 출시",
        "enTitle": "아이즈비전, AI 중고폰 공정가 인증 플랫폼 '써클' 베타 서비스 출시",
        "date": "2026-12-09",
        "originalDate": "2026-12-09",
        "sourceName": "머니투데이",
        "sourceUrl": "https://news.google.com/rss/articles/CBMiaEFVX3lxTE5EWV9XV3JtMElNcWE2WmhBQW1rdktNckxxbjJIaFRoSno2STN1MTNIbzJJMEdyRjhPT05QOHhfMmgyd2VDM1ZfcWs0NldYRWh4TU5wME9lWU5hQUY2ck52YjBqNzdoOHF30gFuQVVfeXFMT1JCdndtR1UzWDFubVdXeHBUN21MRGtHcjFtc0pFSnYzYUJXQVc2TTZNai1pcng5QWNMWDN5WWVHb1hBamJkTFd4TnZ5TUlTU2hHQVFENVA3WGJJejNSVnBVSWZuRDhDdjhpQWEyYlE?oc=5",
        "isRepublished": false,
        "viralRate": "99%",
        "analysis": "2030을 위한 AI 실무 팁! 아이즈비전, AI 중고폰 공정가 인증 플랫폼 '써클' 베타 서비스 출시 관련 소식입니다. 이 기술을 어떻게 내 업무나 수익에 연결할지 고민해볼 시점입니다.",
        "category": "Life & Money"
    },
    {
        "rank": 3,
        "koTitle": "AI 비서 他서비스 접근 어디까지 가능할까...‘모두의 AI’ 출시 앞두고 논란 가열",
        "enTitle": "AI 비서 他서비스 접근 어디까지 가능할까...‘모두의 AI’ 출시 앞두고 논란 가열",
        "date": "2026-12-09",
        "originalDate": "2026-12-08",
        "sourceName": "조선일보",
        "sourceUrl": "https://news.google.com/rss/articles/CBMigwFBVV95cUxOUGhvUGM5QlEtajlLc0h4eUdhNXI0eHlRTHBzdm55cFlkQWg5WUlSOTlFenZsUkNFQUVkLTloR0ZJMGdwNTZyWnVjQmNxZHZobTlNTXR4VUxkVGFiVFNRUzIxTktQYWc0ZVJrSWgtWFlFYzY4WEJ1N3NZTURtYXBucXZVWQ?oc=5",
        "isRepublished": false,
        "viralRate": "99%",
        "analysis": "2030을 위한 AI 실무 팁! AI 비서 他서비스 접근 어디까지 가능할까...‘모두의 AI’ 출시 앞두고 논란 가열 관련 소식입니다. 이 기술을 어떻게 내 업무나 수익에 연결할지 고민해볼 시점입니다.",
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
