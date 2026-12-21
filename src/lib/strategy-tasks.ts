export type Task={id:string;en:string;ko:string;start:number;end:number;done:boolean;kind:string;sourceUrl?:string;channels?:string[];steps?:string[];stepsKo?:string[];status?:"planned"|"active"|"approval"|"waiting";progressDay?:number;phase?:number;milestones?:{day:number;en:string;ko:string}[];dependsOn?:string[];repeatEvery?:number;workDays?:number};
export const roadmapPhases:string[][]=[["Foundation","초기 세팅"],["Acquisition","유입 확대"],["Conversion & retention","전환 및 재방문"],["Growth operations","성과 관리"]];
export const initial:Task[]=[
  {
    "id": "product-preview",
    "phase": 0,
    "start": 1,
    "end": 1,
    "kind": "research",
    "en": "Offer walkthrough",
    "ko": "오퍼 사전 살펴보기",
    "channels": [
      "product",
      "docs"
    ],
    "steps": [
      "Walk the homepage, the /mvp page and the /hire pages as a buyer"
    ],
    "stepsKo": [
      "홈페이지와 /mvp, /hire 페이지를 구매자 시선으로 살펴봅니다."
    ],
    "status": "planned",
    "done": true
  },
  {
    "id": "product-research",
    "phase": 0,
    "start": 1,
    "end": 7,
    "kind": "research",
    "en": "Offer research",
    "ko": "오퍼 리서치",
    "channels": [
      "chatgpt",
      "product",
      "docs"
    ],
    "steps": [
      "Map what each offer sells, its price and the proof behind it"
    ],
    "stepsKo": [
      "각 오퍼가 파는 것, 가격, 근거를 정리합니다."
    ],
    "status": "planned",
    "done": false
  },
  {
    "id": "onboarding",
    "phase": 0,
    "start": 1,
    "end": 10,
    "kind": "research",
    "en": "Company onboarding",
    "ko": "회사 이해",
    "channels": [
      "slack",
      "docs",
      "product"
    ],
    "steps": [
      "Learn the team, the offers, priorities and the working process."
    ],
    "stepsKo": [
      "팀 구성, 오퍼, 우선순위와 업무 방식을 파악합니다."
    ],
    "status": "planned",
    "done": false
  },
  {
    "id": "baseline",
    "phase": 0,
    "start": 1,
    "end": 14,
    "kind": "analytics",
    "en": "PostHog funnel baseline",
    "ko": "PostHog 퍼널 기준선",
    "channels": [
      "analytics",
      "docs",
      "slack",
      "github"
    ],
    "steps": [
      "Define article → service page → booked call events",
      "Review consented drop-off sessions"
    ],
    "stepsKo": [
      "글→서비스 페이지→예약 통화 이벤트 정의",
      "동의받은 이탈 세션 검토"
    ],
    "status": "planned",
    "done": false
  },
  {
    "id": "search-growth",
    "phase": 1,
    "start": 8,
    "end": 90,
    "kind": "video",
    "en": "Blog to service pages",
    "ko": "블로그에서 서비스 페이지로",
    "channels": [
      "searchconsole",
      "googleads",
      "analytics",
      "docs"
    ],
    "steps": [
      "Match the top search posts to a service page and a call CTA",
      "Measure calls attributed to each post"
    ],
    "stepsKo": [
      "상위 검색 글을 서비스 페이지와 상담 CTA에 연결",
      "글별 예약 통화 귀속 측정"
    ],
    "status": "planned",
    "done": false
  },
  {
    "id": "partner-pilot",
    "phase": 1,
    "start": 15,
    "end": 77,
    "kind": "partner",
    "en": "Partner channels",
    "ko": "파트너 채널 발굴",
    "channels": [
      "reddit",
      "gmail",
      "docs",
      "analytics"
    ],
    "steps": [
      "Shortlist podcast, newsletter and community partners; test a few tailored pitches."
    ],
    "stepsKo": [
      "팟캐스트·뉴스레터·커뮤니티 파트너 후보를 추리고 소규모 맞춤 제안을 테스트합니다."
    ],
    "status": "planned",
    "done": false
  },
  {
    "id": "partner-perk-launch",
    "phase": 1,
    "start": 23,
    "end": 42,
    "kind": "campaign",
    "en": "Partner launch campaign",
    "ko": "파트너 런치 캠페인",
    "steps": [
      "Confirm the partner and launch a tagged landing page",
      "Send email and reuse one short demo"
    ],
    "stepsKo": [
      "파트너 확정 후 추적 가능한 랜딩 페이지 출시",
      "메일 발송과 짧은 데모 한 편 재활용"
    ],
    "channels": [
      "gmail",
      "youtube",
      "instagram",
      "meta",
      "analytics"
    ],
    "status": "planned",
    "done": false
  },
  {
    "id": "founder-referral-pilot",
    "phase": 1,
    "start": 29,
    "end": 49,
    "kind": "campaign",
    "en": "Client referral pilot",
    "ko": "고객 추천 유입 실험",
    "channels": [
      "gmail",
      "analytics",
      "docs",
      "reddit"
    ],
    "steps": [
      "Ask recent clients for one named introduction",
      "Track referred calls"
    ],
    "stepsKo": [
      "최근 고객에게 지인 한 명 소개를 요청",
      "추천 유입 통화 추적"
    ],
    "status": "planned",
    "done": false
  },
  {
    "id": "scale",
    "phase": 1,
    "start": 57,
    "end": 84,
    "kind": "growth",
    "en": "Repeat what works",
    "ko": "성과 있는 채널 확대",
    "channels": [
      "analytics",
      "docs",
      "slack"
    ],
    "steps": [
      "Refine the strongest observed channel instead of adding more channels."
    ],
    "stepsKo": [
      "채널을 늘리지 않고 실제 반응이 좋은 채널을 개선합니다."
    ],
    "status": "planned",
    "done": false
  },
  {
    "id": "catalogue-experiment",
    "phase": 2,
    "start": 8,
    "end": 21,
    "kind": "experiment",
    "en": "Offer page clarity test",
    "ko": "오퍼 페이지 명확성 실험",
    "steps": [
      "Test one headline and one price anchor on the MVP page",
      "Compare booked calls per 1,000 visits"
    ],
    "stepsKo": [
      "MVP 페이지에서 헤드라인과 가격 기준점 한 가지씩 실험",
      "1,000회 방문당 예약 통화 비교"
    ],
    "channels": [
      "analytics",
      "github",
      "product",
      "docs"
    ],
    "status": "planned",
    "done": false
  },
  {
    "id": "trust",
    "phase": 2,
    "start": 8,
    "end": 28,
    "kind": "conversion",
    "en": "Proof beside the claim test",
    "ko": "근거 배치 실험",
    "channels": [
      "analytics",
      "product",
      "github",
      "docs"
    ],
    "steps": [
      "Put a linked case study and the Clutch rating beside the headline numbers",
      "Watch booked calls and reply quality"
    ],
    "stepsKo": [
      "대표 수치 옆에 연결된 사례와 Clutch 평점 배치",
      "예약 통화와 응답 품질 함께 추적"
    ],
    "status": "planned",
    "done": false
  },
  {
    "id": "activation",
    "phase": 2,
    "start": 15,
    "end": 56,
    "kind": "testing",
    "en": "Homepage offer routing",
    "ko": "홈페이지 오퍼 정리",
    "channels": [
      "analytics",
      "product",
      "github"
    ],
    "steps": [
      "Find where visitors switch between the growth, MVP and hire offers and test one clear next step."
    ],
    "stepsKo": [
      "방문자가 성장·MVP·채용 오퍼 사이에서 갈리는 지점을 찾고 다음 행동 하나를 테스트합니다."
    ],
    "status": "planned",
    "done": false
  },
  {
    "id": "first-redemption-experiment",
    "phase": 2,
    "start": 22,
    "end": 42,
    "kind": "experiment",
    "en": "Booking form pilot",
    "ko": "예약 폼 실험",
    "channels": [
      "analytics",
      "github",
      "docs"
    ],
    "steps": [
      "Test a two-field form beside the booking link",
      "Measure lead-to-call conversion"
    ],
    "stepsKo": [
      "예약 링크 옆 두 칸짜리 폼 실험",
      "리드 대비 통화 전환 측정"
    ],
    "status": "planned",
    "done": false
  },
  {
    "id": "lifecycle",
    "phase": 2,
    "start": 43,
    "end": 84,
    "kind": "conversion",
    "en": "Follow-up for non-bookers",
    "ko": "미예약 방문자 후속 연락",
    "channels": [
      "gmail",
      "analytics",
      "product",
      "docs",
      "slack"
    ],
    "steps": [
      "Test useful follow-up emails with clear next steps."
    ],
    "stepsKo": [
      "명확한 다음 단계와 함께 유용한 후속 메일을 테스트합니다."
    ],
    "status": "planned",
    "done": false
  },
  {
    "id": "weekly-growth",
    "phase": 3,
    "start": 1,
    "end": 90,
    "kind": "documentation",
    "en": "Weekly growth notes",
    "ko": "주간 성장 노트",
    "channels": [
      "analytics",
      "searchconsole",
      "googleads",
      "docs",
      "slack"
    ],
    "steps": [
      "Share a short written update: numbers, findings and next actions."
    ],
    "stepsKo": [
      "매주 핵심 수치, 발견한 점, 다음 실행을 짧은 문서로 공유합니다."
    ],
    "status": "planned",
    "done": false
  },
  {
    "id": "report-automation",
    "phase": 3,
    "start": 22,
    "end": 56,
    "kind": "building",
    "en": "Growth reporting automation",
    "ko": "성장 리포트 자동화",
    "channels": [
      "analytics",
      "chatgpt",
      "github",
      "slack"
    ],
    "steps": [
      "Automate one recurring data collection and reporting task."
    ],
    "stepsKo": [
      "반복되는 데이터 수집과 리포트 작성 업무 1개를 자동화합니다."
    ],
    "status": "planned",
    "done": false
  },
  {
    "id": "monthly-report",
    "phase": 3,
    "start": 28,
    "end": 60,
    "kind": "documentation",
    "en": "Monthly growth memo",
    "ko": "월간 성장 리포트",
    "channels": [
      "docs",
      "analytics",
      "slack"
    ],
    "steps": [
      "Write a one-page memo on results, blockers and next month's priorities."
    ],
    "stepsKo": [
      "성과와 장애 요인, 다음 달 우선순위를 한 페이지 문서로 정리합니다."
    ],
    "status": "planned",
    "done": false,
    "repeatEvery": 30,
    "workDays": 3
  },
  {
    "id": "quarter-review",
    "phase": 3,
    "start": 85,
    "end": 90,
    "kind": "documentation",
    "en": "90-day growth report",
    "ko": "90일 성장 리포트",
    "channels": [
      "docs",
      "analytics",
      "slack"
    ],
    "steps": [
      "Document what worked, what did not and the next practical growth bets."
    ],
    "stepsKo": [
      "효과가 있었던 일과 없었던 일, 다음 성장 기회를 문서로 정리합니다."
    ],
    "status": "planned",
    "done": false
  }
];;
const previousRoadmapVersion = '20261218-workstreams-v2';
const experimentRoadmapVersion = '20261220-growth-experiments-v3';
const roadmapVersion = '20261220-role-workflows-v4';
const previousChannels: Record<string, string[]> = {
  "product-research": [
    "chatgpt"
  ],
  "onboarding": [
    "slack",
    "docs"
  ],
  "baseline": [
    "analytics",
    "docs"
  ],
  "search-growth": [
    "analytics"
  ],
  "partner-pilot": [
    "reddit",
    "gmail"
  ],
  "scale": [
    "analytics"
  ],
  "trust": [
    "chatgpt"
  ],
  "activation": [
    "analytics"
  ],
  "lifecycle": [
    "gmail",
    "analytics"
  ],
  "weekly-growth": [
    "docs"
  ],
  "report-automation": [
    "analytics",
    "chatgpt"
  ],
  "monthly-report": [
    "docs"
  ],
  "quarter-review": [
    "docs"
  ]
};

function upgradeRoadmap(tasks: Task[]): Task[] {
  const defaults = new Map(initial.map(task => [task.id, task]));
  const upgraded = tasks.map(saved => {
    const task = saved;
    const current = defaults.get(task.id);
    if (!current) return task;

    const oldChannels = previousChannels[task.id];
    const channels = oldChannels && JSON.stringify(task.channels) === JSON.stringify(oldChannels)
      ? current.channels : task.channels;
    if (task.id !== 'product-research') return {...task, channels};

    const defaultTiming = task.start === 1 && task.end === 1 && task.progressDay === undefined;
    const defaultSteps = task.steps?.length === 1 && task.steps[0] === "Product research and the current growth analysis are complete before joining.";
    const defaultStepsKo = task.stepsKo?.length === 1 && task.stepsKo[0] === "입사 전 제품 분석과 성장 리서치를 완료했습니다.";
    return {...task, channels,
      en: task.en === 'Product research' ? current.en : task.en,
      ko: task.ko === '제품 이해' ? current.ko : task.ko,
      end: defaultTiming ? current.end : task.end,
      done: defaultTiming && defaultSteps && defaultStepsKo && task.status === 'planned' ? current.done : task.done,
      steps: defaultSteps ? current.steps : task.steps,
      stepsKo: defaultStepsKo ? current.stepsKo : task.stepsKo,
    };
  });

  for (const [id, before] of [["product-preview",null],["founder-referral-pilot","scale"],["first-redemption-experiment","lifecycle"]] as const) {
    if (upgraded.some(task => task.id === id)) continue;
    const task = defaults.get(id);
    if (!task) continue;
    const nextIndex = before ? upgraded.findIndex(item => item.id === before) : 0;
    upgraded.splice(nextIndex < 0 ? upgraded.length : nextIndex, 0, task);
  }
  return upgraded;
}

const previousRoleDefaults: Record<string, Partial<Task>> = {
  "baseline": {
    "en": "Growth baseline",
    "ko": "성장 지표 기준선",
    "steps": [
      "Confirm real traffic, signup and paid conversion data with the team."
    ],
    "stepsKo": [
      "실제 유입, 가입, 유료 전환 데이터를 확인합니다."
    ],
    "channels": [
      "analytics",
      "docs",
      "slack"
    ]
  },
  "search-growth": {
    "en": "Search landing pages",
    "ko": "검색 랜딩페이지 개선",
    "steps": [
      "Improve the top search posts; refine using search and booked-call data."
    ],
    "stepsKo": [
      "혜택 검색 수요에 맞는 랜딩페이지를 개선하고 실제 반응을 반영합니다."
    ],
    "channels": [
      "analytics",
      "product",
      "docs"
    ]
  },
  "trust": {
    "en": "Offer clarity",
    "ko": "혜택 안내 개선",
    "steps": [
      "Make eligibility, trial charges and cancellation easy to understand."
    ],
    "stepsKo": [
      "혜택 자격과 체험 요금, 해지 조건을 명확하게 안내합니다."
    ],
    "channels": [
      "chatgpt",
      "product",
      "docs",
      "analytics"
    ]
  },
  "lifecycle": {
    "channels": [
      "gmail",
      "analytics",
      "docs",
      "product"
    ]
  },
  "weekly-growth": {
    "channels": [
      "docs",
      "slack",
      "analytics"
    ]
  }
};

function upgradeRoleRoadmap(tasks: Task[]): Task[] {
  const defaults = new Map(initial.map(task => [task.id, task]));
  const upgraded = tasks.map(task => {
    const previous = previousRoleDefaults[task.id];
    const current = defaults.get(task.id);
    if (!previous || !current) return task;
    const copy = {...task};
    for (const key of ['en','ko'] as const) {
      if (previous[key] !== undefined && task[key] === previous[key]) copy[key] = current[key];
    }
    for (const key of ['steps','stepsKo','channels'] as const) {
      if (previous[key] && JSON.stringify(task[key]) === JSON.stringify(previous[key])) copy[key] = current[key];
    }
    return copy;
  });
  for (const [id,anchor] of [["catalogue-experiment","trust"],["partner-perk-launch","founder-referral-pilot"]] as const) {
    if (upgraded.some(task => task.id === id)) continue;
    const task = defaults.get(id);
    if (!task) continue;
    const index = upgraded.findIndex(item => item.id === anchor);
    upgraded.splice(index < 0 ? upgraded.length : index,0,task);
  }
  return upgraded;
}

export function readStoredStrategyTasks(): Task[] {
  try {
    const key = 'ai-perks-growth-strategy-v1';
    const revisionKey = 'ai-perks-growth-strategy-revision';
    const revision = localStorage.getItem(revisionKey);
    const raw = localStorage.getItem(key);
    if (raw && (revision === roadmapVersion || revision === experimentRoadmapVersion || revision === previousRoadmapVersion)) {
      const saved: Task[] = JSON.parse(raw);
      if (Array.isArray(saved) && saved.every(task => task && typeof task.id === 'string' &&
        typeof task.en === 'string' && Number.isFinite(task.start) && Number.isFinite(task.end))) {
        if (revision === roadmapVersion) return saved;
        const upgraded = upgradeRoleRoadmap(revision === previousRoadmapVersion ? upgradeRoadmap(saved) : saved);
        try {
          localStorage.setItem(key, JSON.stringify(upgraded));
          localStorage.setItem(revisionKey, roadmapVersion);
        } catch { /* The upgraded plan can still be used for this session. */ }
        return upgraded;
      }
    }
    if (raw && !localStorage.getItem(key + '-before-workstreams-v2')) {
      localStorage.setItem(key + '-before-workstreams-v2', raw);
    }
    localStorage.setItem(key, JSON.stringify(initial));
    localStorage.setItem(revisionKey, roadmapVersion);
  } catch { /* Use defaults if the saved plan is unreadable. */ }
  return initial;
}
export const planDetails:Record<string,{priority:string;evidence:string;evidenceKo:string;hypothesis:string;hypothesisKo:string;brief:string;briefKo:string;kpi:string;kpiKo:string;gate:string;gateKo:string;url:string}>={
  "baseline": {
    "priority": "",
    "evidence": "",
    "evidenceKo": "",
    "hypothesis": "",
    "hypothesisKo": "",
    "brief": "Define article read, service page view, call booked and lead submitted events. Review a small redacted sample at the largest drop-off and compare source and device cohorts.",
    "briefKo": "글 조회·서비스 페이지 열람·예약 통화·리드 제출 이벤트를 정의합니다. 최대 이탈 구간에서 익명화한 세션 일부를 살피고 채널·기기별 코호트를 비교합니다.",
    "kpi": "Weekly step conversion from article to booked call.",
    "kpiKo": "주간 글 대비 예약 통화 전환율.",
    "gate": "",
    "gateKo": "",
    "url": "/"
  },
  "search-growth": {
    "priority": "",
    "evidence": "",
    "evidenceKo": "",
    "hypothesis": "",
    "hypothesisKo": "",
    "brief": "Pick 1–2 high-intent posts and route each one to a matching service page with one clear CTA and documented tags.",
    "briefKo": "구매 의도가 높은 글 1~2개를 골라 맞는 서비스 페이지로 보내고 CTA 하나와 추적 태그를 붙입니다.",
    "kpi": "Calls attributed to each post per 1,000 reads.",
    "kpiKo": "글 1,000회 조회당 예약 통화 수.",
    "gate": "",
    "gateKo": "",
    "url": "/market-research/search"
  },
  "catalogue-experiment": {
    "priority": "",
    "evidence": "",
    "evidenceKo": "",
    "hypothesis": "",
    "hypothesisKo": "",
    "brief": "Test one headline and one price anchor on the MVP page with visitors randomly assigned when volume supports it. Keep the price and scope visible.",
    "briefKo": "MVP 페이지에서 헤드라인과 가격 기준점 한 가지를 실험합니다. 트래픽이 충분하면 방문자를 무작위 배정하고 가격과 범위를 유지합니다.",
    "kpi": "Booked calls per 1,000 visits on the MVP page.",
    "kpiKo": "MVP 페이지 1,000회 방문당 예약 통화.",
    "gate": "",
    "gateKo": "",
    "url": "/market-research/opportunities"
  },
  "trust": {
    "priority": "",
    "evidence": "",
    "evidenceKo": "",
    "hypothesis": "",
    "hypothesisKo": "",
    "brief": "Put a linked case study and the Clutch rating next to the headline numbers. Test one clearer proof block using the same claims.",
    "briefKo": "대표 수치 옆에 연결된 사례 연구와 Clutch 평점을 배치합니다. 같은 주장을 더 명확히 보여주는 근거 블록 하나를 비교합니다.",
    "kpi": "Booked calls per 1,000 visits alongside reply quality.",
    "kpiKo": "1,000회 방문당 예약 통화와 문의 품질.",
    "gate": "",
    "gateKo": "",
    "url": "/reviews"
  },
  "partner-perk-launch": {
    "priority": "",
    "evidence": "",
    "evidenceKo": "",
    "hypothesis": "",
    "hypothesisKo": "",
    "brief": "Pick one partner launch. Lead with a tagged landing page, opted-in email and a short demo; boost only after the channel shows booked calls.",
    "briefKo": "파트너 런치 하나를 정합니다. 추적 가능한 랜딩 페이지, 수신 동의 메일, 짧은 데모로 시작하고 통화가 확인된 채널만 확대합니다.",
    "kpi": "Tagged visits, booked calls and lead-to-call conversion.",
    "kpiKo": "태그 방문, 예약 통화, 리드 대비 통화 전환율.",
    "gate": "",
    "gateKo": "",
    "url": "/market-research/channels"
  },
  "product-preview": {
    "priority": "",
    "evidence": "",
    "evidenceKo": "",
    "hypothesis": "",
    "hypothesisKo": "",
    "brief": "Walk the homepage, the /mvp page and the /hire pages as a buyer",
    "briefKo": "홈페이지와 /mvp, /hire 페이지를 구매자 시선으로 살펴보기",
    "kpi": "Initial offer walkthrough",
    "kpiKo": "오퍼 사전 살펴보기",
    "gate": "",
    "gateKo": "",
    "url": "/"
  },
  "product-research": {
    "priority": "",
    "evidence": "",
    "evidenceKo": "",
    "hypothesis": "",
    "hypothesisKo": "",
    "brief": "Map what each offer sells, its price and the proof behind it",
    "briefKo": "각 오퍼가 파는 것, 가격, 근거 정리",
    "kpi": "Document the offers, friction points and the first test to prioritize.",
    "kpiKo": "오퍼, 불편 지점, 우선 실험 1개를 문서화.",
    "gate": "Complete the walkthrough and share one prioritized recommendation.",
    "gateKo": "제품 리서치를 마치고 우선 제안 한 가지를 공유합니다.",
    "url": "/market-research/competitors"
  },
  "founder-referral-pilot": {
    "priority": "",
    "evidence": "",
    "evidenceKo": "",
    "hypothesis": "",
    "hypothesisKo": "",
    "brief": "Ask recent clients for one named introduction and pilot tagged links with a small group of willing clients.",
    "briefKo": "최근 고객에게 지인 한 명 소개를 요청하고, 동의한 소수 고객과 추적 링크를 시범 운영합니다.",
    "kpi": "Referred calls per referred visit.",
    "kpiKo": "추천 방문당 추천 예약 통화.",
    "gate": "Publish eligibility and incentive terms before the pilot.",
    "gateKo": "실험 전에 자격 및 보상 조건을 공개합니다.",
    "url": "/market-research/channels"
  },
  "first-redemption-experiment": {
    "priority": "",
    "evidence": "",
    "evidenceKo": "",
    "hypothesis": "",
    "hypothesisKo": "",
    "brief": "A/B test a two-field form beside the booking link against the booking link alone.",
    "briefKo": "예약 링크 옆 두 칸짜리 폼과 예약 링크 단독을 A/B 비교합니다.",
    "kpi": "Lead-to-call conversion within 14 days.",
    "kpiKo": "14일 내 리드 대비 통화 전환율.",
    "gate": "Check that support contacts and refunds stay within agreed limits.",
    "gateKo": "문의와 환불이 합의한 범위 내인지 함께 확인합니다.",
    "url": "/market-research/opportunities"
  },
  "onboarding": {
    "priority": "P0",
    "evidence": "",
    "evidenceKo": "",
    "hypothesis": "",
    "hypothesisKo": "",
    "brief": "Learn the team, business model, priorities and working process.",
    "briefKo": "팀 구성, 사업 모델, 우선순위와 업무 방식을 파악합니다.",
    "kpi": "One-page onboarding notes and agreed priorities.",
    "kpiKo": "회사 이해 및 업무 우선순위 문서 1개.",
    "gate": "Use confirmed data and available resources; obtain approval where required.",
    "gateKo": "확인된 데이터와 가용 리소스를 사용하고 필요한 경우 승인 후 실행.",
    "url": "/"
  },
  "partner-pilot": {
    "priority": "P1",
    "evidence": "",
    "evidenceKo": "",
    "hypothesis": "",
    "hypothesisKo": "",
    "brief": "Find relevant podcasts, newsletters and communities; test a few tailored pitches.",
    "briefKo": "관련 팟캐스트·뉴스레터·커뮤니티를 발굴하고 소규모 맞춤 제안을 시도합니다.",
    "kpi": "Five initial prospects; track replies and referrals.",
    "kpiKo": "초기 후보 5곳, 응답과 추천 유입 추적.",
    "gate": "Use confirmed data and available resources; obtain approval where required.",
    "gateKo": "확인된 데이터와 가용 리소스를 사용하고 필요한 경우 승인 후 실행.",
    "url": "/market-research/channels"
  },
  "scale": {
    "priority": "P1",
    "evidence": "",
    "evidenceKo": "",
    "hypothesis": "",
    "hypothesisKo": "",
    "brief": "Refine the strongest observed channel instead of adding more channels.",
    "briefKo": "채널을 무작정 늘리지 않고 실제 반응이 좋은 채널을 개선합니다.",
    "kpi": "One follow-up experiment based on measured performance.",
    "kpiKo": "실측 성과에 근거한 후속 실험 1회.",
    "gate": "Use confirmed data and available resources; obtain approval where required.",
    "gateKo": "확인된 데이터와 가용 리소스를 사용하고 필요한 경우 승인 후 실행.",
    "url": "/"
  },
  "activation": {
    "priority": "P1",
    "evidence": "",
    "evidenceKo": "",
    "hypothesis": "",
    "hypothesisKo": "",
    "brief": "Find where visitors switch between the growth, MVP and hire offers and test a smaller, clearer next step.",
    "briefKo": "방문자가 성장·MVP·채용 오퍼 사이에서 갈리는 지점을 확인하고 다음 행동을 더 작고 명확하게 만듭니다.",
    "kpi": "One tracked test or usability-validated prototype.",
    "kpiKo": "추적 가능한 실험 1개 또는 사용성 검증 프로토타입.",
    "gate": "Use confirmed data and available resources; obtain approval where required.",
    "gateKo": "확인된 데이터와 가용 리소스를 사용하고 필요한 경우 승인 후 실행.",
    "url": "/"
  },
  "lifecycle": {
    "priority": "P1",
    "evidence": "",
    "evidenceKo": "",
    "hypothesis": "",
    "hypothesisKo": "",
    "brief": "Test useful follow-up emails for visitors who did not book, with clear next steps.",
    "briefKo": "예약하지 않은 방문자에게 명확한 다음 단계와 함께 유용한 후속 메일을 테스트합니다.",
    "kpi": "One consent-safe messaging pilot; track engagement and opt-outs.",
    "kpiKo": "동의 기반 메시지 실험 1개, 반응과 수신 거부 추적.",
    "gate": "Use confirmed data and available resources; obtain approval where required.",
    "gateKo": "확인된 데이터와 가용 리소스를 사용하고 필요한 경우 승인 후 실행.",
    "url": "/"
  },
  "weekly-growth": {
    "priority": "P1",
    "evidence": "",
    "evidenceKo": "",
    "hypothesis": "",
    "hypothesisKo": "",
    "brief": "Share a short written update: numbers, findings and next actions.",
    "briefKo": "매주 핵심 수치, 발견한 점, 다음 실행을 짧은 문서로 공유합니다.",
    "kpi": "One concise written update per week; no presentation assumed.",
    "kpiKo": "주간 서면 업데이트 1개. 별도 발표는 전제하지 않음.",
    "gate": "Use confirmed data and available resources; obtain approval where required.",
    "gateKo": "확인된 데이터와 가용 리소스를 사용하고 필요한 경우 승인 후 실행.",
    "url": "/"
  },
  "report-automation": {
    "priority": "P1",
    "evidence": "",
    "evidenceKo": "",
    "hypothesis": "",
    "hypothesisKo": "",
    "brief": "Automate one recurring data collection and reporting task.",
    "briefKo": "반복되는 데이터 수집과 리포트 작성 업무 1개를 자동화합니다.",
    "kpi": "One workflow checked against manual data; use approved access.",
    "kpiKo": "승인된 접근 권한을 이용해 수동 데이터와 대조한 자동화 1개.",
    "gate": "Use confirmed data and available resources; obtain approval where required.",
    "gateKo": "확인된 데이터와 가용 리소스를 사용하고 필요한 경우 승인 후 실행.",
    "url": "/"
  },
  "monthly-report": {
    "priority": "P1",
    "evidence": "",
    "evidenceKo": "",
    "hypothesis": "",
    "hypothesisKo": "",
    "brief": "Write a one-page memo on results, blockers and next month's priorities.",
    "briefKo": "성과와 장애 요인, 다음 달 우선순위를 한 페이지 문서로 정리합니다.",
    "kpi": "Written memos at day 30 and 60; share asynchronously.",
    "kpiKo": "30일·60일 서면 리포트 공유.",
    "gate": "Use confirmed data and available resources; obtain approval where required.",
    "gateKo": "확인된 데이터와 가용 리소스를 사용하고 필요한 경우 승인 후 실행.",
    "url": "/"
  },
  "quarter-review": {
    "priority": "P1",
    "evidence": "",
    "evidenceKo": "",
    "hypothesis": "",
    "hypothesisKo": "",
    "brief": "Document what worked, what did not and the next practical growth bets.",
    "briefKo": "효과가 있었던 일과 없었던 일, 다음 성장 기회를 문서로 정리합니다.",
    "kpi": "A short written report and proposed next-quarter priorities.",
    "kpiKo": "서면 성과 리포트 및 다음 분기 우선순위 제안.",
    "gate": "Use confirmed data and available resources; obtain approval where required.",
    "gateKo": "확인된 데이터와 가용 리소스를 사용하고 필요한 경우 승인 후 실행.",
    "url": "/"
  }
};