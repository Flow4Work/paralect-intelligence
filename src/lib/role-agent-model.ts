type Copy = [string, string];
export type Workflow = {id:string; name:Copy; steps:Copy; measurement:Copy; channels:string[]};


export const workflows: Workflow[] = [
  {id:'funnel',name:['PostHog funnel agent','PostHog 퍼널 에이전트'],
    steps:['Map visit → catalogue view → perk open → signup → trial start → paid. Define the unit and event for each stage and check a redacted, consented sample of sessions at the biggest drop-off.','방문 → 카탈로그 조회 → 혜택 열기 → 가입 → 체험 시작 → 유료 전환을 정의합니다. 단계별 집계 단위와 이벤트를 정하고 가장 큰 이탈 구간에서 동의받은 세션을 익명으로 확인합니다.'],
    measurement:['Report rates by source and device, compare eligible cohorts, and pick one experiment. Track refunds and cancellation alongside paid conversion.','채널·기기별 전환율과 자격 충족 코호트를 비교해 실험 하나를 고릅니다. 유료 전환과 함께 환불·해지도 봅니다.'],channels:['analytics','docs','slack']},
  {id:'catalogue',name:['Catalogue and paywall CRO agent','카탈로그·페이월 전환 에이전트'],
    steps:['Pick one surface: landing page, perks table, signup or trial paywall. Draft an A/B test with one change. Keep eligibility, price, renewal timing and cancellation visible wherever the test affects them.','랜딩페이지·혜택 표·가입·체험 페이월 중 한 곳에서 변경 요소 하나만 실험합니다. 관련 화면에서는 자격 조건·가격·갱신 시점·해지 방법을 명확히 표시합니다.'],
    measurement:['Define one step-level KPI plus paid conversion and refund limits. Set the minimum sample and end date before starting. Stop a variant that breaches the agreed guardrail.','단계별 핵심 지표 하나와 유료 전환·환불 기준을 정합니다. 시작 전에 최소 표본과 종료일을 확정하고, 허용 기준을 넘으면 해당 안을 중단합니다.'],channels:['analytics','github','docs']},
  {id:'partner',name:['Partner launch agent','파트너 혜택 출시 에이전트'],
    steps:['Start with one partner perk. Confirm eligibility and expiry with the partner, draft a catalogue deep link, email and a short demo, and use a tagged paid or social link only when approved.','파트너 혜택 한 건으로 시작합니다. 자격 조건과 종료일을 확인하고 카탈로그 상세 링크·메일·짧은 데모를 작성합니다. 승인받은 유료·소셜 링크에만 추적 태그를 붙입니다.'],
    measurement:['Compare perk opens, eligible trials and paid conversion by tagged channel. Check refund and eligibility support volume before repeating a launch.','태그별 혜택 열기·유효 체험·유료 전환을 비교하고, 환불과 자격 관련 문의를 본 뒤 다음 출시 여부를 정합니다.'],channels:['gmail','youtube','instagram','meta','analytics']},
  {id:'lifecycle',name:['Catalogue distribution agent','카탈로그 유입 에이전트'],
    steps:['Choose one high-intent query, paid ad or opted-in email segment. Match the message to a relevant catalogue page, with a clear reason to click and UTMs per placement.','구매 의도 검색어, 검색 광고, 수신 동의 이메일 중 한 가지를 고릅니다. 메시지와 연결할 카탈로그 페이지를 맞추고 클릭 이유와 게재 위치별 UTM을 정합니다.'],
    measurement:['Compare catalogue views, perk opens, eligible trials and paid CAC by channel. Pause acquisition that leads to shallow visits or low-quality trials.','채널별 카탈로그 조회·혜택 열기·유효 체험·유료 고객 획득 비용을 비교합니다. 유효 체험으로 이어지지 않는 유입은 중단합니다.'],channels:['searchconsole','googleads','gmail','analytics']},
];

const taskWorkflows: Record<string,string> = {
  'baseline':'funnel','weekly-growth':'funnel','report-automation':'funnel',
  'catalogue-experiment':'catalogue','trust':'catalogue','activation':'catalogue','first-redemption-experiment':'catalogue',
  'partner-perk-launch':'partner','partner-pilot':'partner','search-growth':'lifecycle','lifecycle':'lifecycle',
};

export function workflowForTask(id:string) {
  return workflows.find(workflow => workflow.id === taskWorkflows[id]);
}
