import type { Language } from './site';

type Mode = {
  name: string;
  action: string;
  headline: string;
  outcome: string;
  body: string;
  tool: string;
  benefits: [Benefit, Benefit];
};

type Benefit = { title: string; body: string };

interface Content {
  title: string;
  description: string;
  socialAlt: string;
  nav: {
    label: string;
    language: string;
    stars: string;
    download: string;
    features: string;
    workflow: string;
  };
  choose: string;
  manual: Mode;
  ade: Mode & { status: string; build: string };
  preview: {
    android: string;
    desktop: string;
    sessions: string;
    keys: string;
  };
  example: {
    label: string;
    orchestration: string;
    prompt: string;
    implementation: string;
    test: string;
    review: string;
    removed: string;
    added: string;
  };
  workflow: { title: string; body: string; switchMode: string; setup: string };
  faq: {
    server: string;
    serverAnswer: string;
    persistence: string;
    answer: string;
    agents: string;
    agentsAnswer: string;
    platforms: string;
    unavailable: string;
    docs: string;
  };
  top: string;
}

export const content: Record<Language, Content> = {
  en: {
    title: 'DaGaLi Client — Take your terminal and AI coding agents with you',
    description:
      'Run a build over SSH and check it on Android with DaGaLi Client. Use Manual for tmux sessions or try ADE (Vibe) in the development build to review AI changes.',
    socialAlt:
      'DaGaLi Client on Android and desktop. Resume a tmux session in Manual or delegate to AI agents in ADE (Vibe), available in development builds.',
    nav: {
      label: 'On this page',
      language: 'Language',
      stars: 'GitHub stars at build time',
      download: 'Download',
      features: 'Features',
      workflow: 'Switch modes',
    },
    choose: 'How do you want to work?',
    manual: {
      name: 'Manual',
      action: 'Run commands',
      headline: 'Start at your desk.',
      outcome: 'Resume on Android.',
      body: 'Open the same tmux session over SSH to check your build log.',
      tool: 'tmux wrapper',
      benefits: [
        {
          title: 'Find your session',
          body: 'Pick a session by name. Split the view to keep logs beside your code.',
        },
        {
          title: 'Send Ctrl+C from Android',
          body: 'Put Ctrl, Esc and Tab on your shortcut bar. Compose several lines before sending.',
        },
      ],
    },
    ade: {
      name: 'ADE (Vibe)',
      action: 'Ask AI',
      status: 'ADE in dev builds only',
      build: 'Build from source',
      headline: 'Delegate the fix',
      outcome: 'and the tests.',
      body: 'Describe the bug in chat. Review and edit the fix on your phone.',
      tool: 'AI IDE',
      benefits: [
        {
          title: 'Work in parallel',
          body: 'Pick a model for each role. The lead agent can split the work. If a task fails, independent tasks keep running.',
        },
        {
          title: 'Review on the go',
          body: 'Open approvals from notifications. Comment on Git diffs and apply isolated changes by task.',
        },
      ],
    },
    preview: {
      android:
        'Android terminal with Ctrl, Tab and Esc shortcuts below the session.',
      desktop:
        'A tmux session list beside Codex and Claude Code terminals on desktop.',
      sessions: 'Four named sessions with window and pane counts.',
      keys: 'Android shortcuts including Ctrl, Tab, Esc and Enter.',
    },
    example: {
      label: 'Example',
      orchestration: 'Agent orchestration',
      prompt: 'Trim search terms and add a test.',
      implementation: 'Trim the query',
      test: 'Test padded input',
      review: 'Review changes',
      removed: 'Removed',
      added: 'Added',
    },
    workflow: {
      title: 'Spotted a bug?',
      body: 'In the development build, choose “Open in Vibe” from the session menu. Ask for a fix in the same folder while tmux keeps running.',
      switchMode: 'Use the top-left icon to return to Manual.',
      setup: 'ADE setup (Korean)',
    },
    faq: {
      server: 'Do I need a server?',
      serverAnswer:
        'On desktop, choose Local. On Android, add your computer or a server as an SSH host. Install tmux on the host to manage sessions, or psmux on Windows.',
      persistence: 'What if my connection drops?',
      answer:
        'DaGaLi tries to reconnect and reattach to your running tmux session. A plain SSH shell can lose work. To resume a Vibe chat, sign in to the same host account.',
      agents: 'Can I use my own agents?',
      agentsAnswer:
        'Run Codex or Claude Code in Manual. For ADE, install the Vibe runner and sign in to your agent CLI on the host. Existing CLI conversations stay in the terminal.',
      platforms: 'Where can I download it?',
      unavailable: 'Unavailable',
      docs: 'Client documentation',
    },
    top: 'Get the app ↑',
  },
  ko: {
    title: 'DaGaLi Client — 터미널 작업과 AI 코딩을 폰에서도 이어가세요',
    description:
      'DaGaLi Client로 PC에서 시작한 빌드를 폰에서 확인하세요. Manual에서 SSH로 tmux 세션을 열거나 개발 버전의 ADE (Vibe)에서 AI에 작업을 맡기고 코드를 검토하세요.',
    socialAlt:
      'DaGaLi Client로 폰과 PC에서 작업하기. Manual은 tmux 세션 관리, 개발 버전의 ADE (Vibe)는 AI 에이전트 협업을 지원합니다.',
    nav: {
      label: '페이지 탐색',
      language: '언어',
      stars: '빌드 시점의 GitHub Star 수',
      download: '다운로드',
      features: '활용법',
      workflow: '모드 전환',
    },
    choose: '어떻게 작업할까요?',
    manual: {
      name: 'Manual',
      action: '터미널 쓰기',
      headline: 'PC에서 시작한 빌드,',
      outcome: '폰에서 확인하세요.',
      body: 'SSH로 같은 tmux 세션을 열어 로그를 보고 다음 명령을 실행하세요.',
      tool: 'tmux 래퍼',
      benefits: [
        {
          title: '세션 바로 열기',
          body: '목록에서 세션 이름을 누르세요. 화면을 나눠 코드와 로그를 나란히 볼 수 있습니다.',
        },
        {
          title: '폰에서도 Ctrl+C',
          body: 'Android 단축키 바에 Ctrl, Esc, Tab을 놓고 여러 줄의 명령도 한 번에 보내세요.',
        },
      ],
    },
    ade: {
      name: 'ADE (Vibe)',
      action: 'AI에 맡기기',
      status: 'ADE는 개발 버전 전용',
      build: '빌드 방법',
      headline: '버그 수정과 테스트를',
      outcome: '한 번에 맡기세요.',
      body: '채팅으로 수정을 맡긴 뒤 폰에서 코드를 검토하고 직접 다듬으세요.',
      tool: 'AI IDE',
      benefits: [
        {
          title: '여러 AI로 병렬 작업',
          body: '역할마다 모델을 골라 일을 나눠 맡기세요. 한 작업이 실패해도 독립적인 작업은 계속됩니다.',
        },
        {
          title: '폰에서 검토와 승인',
          body: '알림으로 승인 요청을 열고 Git 변경 사항에 줄별로 의견을 남기세요.',
        },
      ],
    },
    preview: {
      android: '터미널 아래에 Ctrl, Tab, Esc 단축키가 있는 Android 앱 화면.',
      desktop:
        'tmux 세션 목록 옆에 Codex와 Claude Code 터미널을 나란히 연 화면.',
      sessions: '세션 네 개의 이름과 각 세션의 창, 패널 수.',
      keys: 'Ctrl, Tab, Esc, Enter 등이 두 줄로 배치된 Android 단축키 바.',
    },
    example: {
      label: '요청 예시',
      orchestration: '에이전트 오케스트레이션',
      prompt: '검색어 앞뒤 공백을 없애고 테스트도 추가해 줘.',
      implementation: '검색어 공백 제거',
      test: '공백 입력 테스트',
      review: '변경 검토',
      removed: '삭제',
      added: '추가',
    },
    workflow: {
      title: '터미널에서 오류를 찾았다면?',
      body: '개발 버전의 세션 메뉴에서 ‘바이브에서 열기’를 눌러 AI에 수정을 맡기세요. tmux 작업은 계속됩니다.',
      switchMode: '왼쪽 위 아이콘을 누르면 수동 모드로 돌아갑니다.',
      setup: 'ADE 설정하기',
    },
    faq: {
      server: '서버가 꼭 필요한가요?',
      serverAnswer:
        '데스크톱에서는 Local을 선택하세요. Android에서는 내 컴퓨터나 서버를 SSH 호스트로 추가하세요. 세션을 관리하려면 호스트에 tmux(Windows는 psmux)를 설치하세요.',
      persistence: '연결이 끊기면 작업도 멈추나요?',
      answer:
        'DaGaLi가 재접속을 시도하고 실행 중인 tmux 세션을 다시 엽니다. 일반 SSH 셸의 작업은 종료될 수 있습니다. 바이브 대화는 같은 호스트 계정에서 이어갈 수 있습니다.',
      agents: '쓰던 AI도 연결되나요?',
      agentsAnswer:
        '수동 모드에서 Codex나 Claude Code를 직접 실행할 수 있습니다. ADE를 쓰려면 호스트에 바이브 실행기를 설치하고 에이전트 CLI에 로그인하세요. 기존 CLI 대화는 터미널에 남습니다.',
      platforms: '어디서 받을 수 있나요?',
      unavailable: '미제공',
      docs: '사용 설명서',
    },
    top: '앱 받기 ↑',
  },
};
