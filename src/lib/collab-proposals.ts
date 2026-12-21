import type {Entry} from './types';

// Draft outreach ideas for Creator Scout. Every line proposes something to make with a creator;
// none of them describes finished or past work. The English topic names match the scoring groups.
const creatorProposals:Record<string,{en:string;ko:string}>={
  "UC3KK7ENB_ierAXvrxVNnbZQ": {"en":"Build a working web app with an AI coding agent on camera, from prompt to launch.","ko":"AI 코딩 에이전트로 프롬프트부터 출시까지 작동하는 웹 앱을 카메라 앞에서 만듭니다."}, // Ben AI
  "UCPCWramiVZXiBxVuBWo0SgQ": {"en":"Record a Japanese episode on turning a business idea into a working app with an AI product maker.","ko":"비즈니스 아이디어를 AI 프로덕트 메이커로 작동하는 앱으로 만드는 일본어 에피소드를 녹화합니다."}, // CEO Nagashima's AI Practice Channel
  "UCk_xkR8ORNwtMkaffvYArGA": {"en":"Create a tutorial on building a login-protected web service with vibe coding.","ko":"바이브 코딩으로 로그인이 되는 웹 서비스를 만드는 튜토리얼을 제작합니다."}, // Designing AI
  "UCYTdaynrpPIm1bMzgdbzTgw": {"en":"Film a studio session where an AI agent builds a client's landing page from a brief.","ko":"AI 에이전트가 브리프에서 고객용 랜딩 페이지를 만드는 스튜디오 세션을 촬영합니다."}, // Aigen AI
  "UCvjTW12xqQmPn_e8r_jkzjA": {"en":"Record a build-along that ships a small AI tool in one hour for complete beginners.","ko":"왕초보도 한 시간 안에 작은 AI 도구를 출시하는 빌드얼롱을 녹화합니다."}, // Jo's AI Playbook
  "UCvxCGKv4WSq49LfNIfZEEtg": {"en":"Record a tutorial on building an internal tool with an AI coding agent for non-developers.","ko":"비개발자가 AI 코딩 에이전트로 사내 도구를 만드는 튜토리얼을 녹화합니다."}, // Lisa Crosbie
  "UCMcoud_ZW7cfxeIugBflSBw": {"en":"Film a 30-day series on shipping an app entirely with AI agents.","ko":"AI 에이전트만으로 앱을 출시하는 30일 시리즈를 촬영합니다."}, // Riley Brown
  "UCwSozl89jl2zUDzQ4jGJD3g": {"en":"Create a step-by-step review of building and launching a product with an AI app builder.","ko":"AI 앱 빌더로 제품을 만들고 출시하는 과정을 단계별로 리뷰하는 영상을 제작합니다."}, // Skill Leap AI
  "UCVmHbp7L5_SY7WkG0hSwh0g": {"en":"Record a Japanese walkthrough of shipping a client web app with Claude Code.","ko":"Claude Code로 고객용 웹 앱을 출시하는 일본어 워크스루를 녹화합니다."}, // Mucho | Claude Code Mastery
  "UC4zyMdFPl2uOPQLfY2p3xrQ": {"en":"Film a tutorial on turning a prompt into a working AI video app for beginners.","ko":"프롬프트를 작동하는 AI 영상 앱으로 바꾸는 입문 튜토리얼을 촬영합니다."}, // Learn AI with Ritika
  "UChpleBmo18P08aKCIgti38g": {"en":"Review an AI product maker live and build a working app during the stream.","ko":"AI 프로덕트 메이커를 라이브로 리뷰하고 방송 중에 작동하는 앱을 만듭니다."}, // Matt Wolfe
};
const topicProposals:Record<string,{en:string;ko:string}>={
  "AI Tools & Deals": {"en":"Produce a guide to the AI tools and credits a startup needs in its first year.","ko":"스타트업이 첫해에 필요로 하는 AI 도구와 크레딧을 정리한 가이드를 제작합니다."},
  "AI Coding & Agents": {"en":"Build a real product with an AI coding agent on camera, from prompt to launch.","ko":"AI 코딩 에이전트로 프롬프트부터 출시까지 실제 제품을 카메라 앞에서 만듭니다."},
  "No-code & Automation": {"en":"Create a tutorial on automating a workflow without writing code.","ko":"코드를 쓰지 않고 워크플로를 자동화하는 튜토리얼을 제작합니다."},
  "Startups & Founders": {"en":"Record a founder session on building and launching a product in a weekend.","ko":"주말 안에 제품을 만들고 출시하는 파운더 세션을 녹화합니다."},
  "AI Tools & Reviews": {"en":"Review an AI product builder live and show what it makes.","ko":"AI 프로덕트 빌더를 라이브로 리뷰하고 결과물을 보여 줍니다."},
  "Productivity & Workflows": {"en":"Record a setup walkthrough that removes manual steps from a weekly workflow.","ko":"주간 업무에서 수작업 단계를 없애는 세팅 실사 영상을 녹화합니다."},
  "Tech & AI News": {"en":"Produce a news segment on what AI product builders mean for small teams.","ko":"AI 프로덕트 빌더가 소규모 팀에 의미하는 것을 다루는 뉴스 세그먼트를 제작합니다."},
  "Business & Entrepreneurship": {"en":"Film a guide on adopting AI tools for a small business, step by step.","ko":"중소기업이 AI 도구를 도입하는 과정을 단계별로 안내하는 영상을 촬영합니다."},
};
const defaultProposal={en:'We would like to discuss a piece of content to make together.',ko:'함께 만들 콘텐츠를 논의하고 싶습니다.'};

export function collabProposal(e:Entry,categoryEn:string,ko:boolean):string{
 const pick=creatorProposals[e.fields.channelId||'']||topicProposals[categoryEn]||defaultProposal;
 return ko?pick.ko:pick.en;
}
export const outreachProposal={
 en:(name:string,brand:string,idea:string)=>`Hi ${name}, we would love to explore a creator collaboration with ${brand}. Proposal: ${idea} Please let us know your availability and collaboration terms.`,
 ko:(name:string,brand:string,idea:string)=>`안녕하세요, ${name}님. ${brand}의 크리에이터 협업을 제안드립니다. 제안: ${idea} 진행 가능 여부와 협업 조건을 알려주시면 감사하겠습니다.`,
};
export const proposalCreatorIds=Object.keys(creatorProposals);
