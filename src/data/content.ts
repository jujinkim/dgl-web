import type { Language } from './site';

interface Content {
  title: string;
  description: string;
  socialAlt: string;
  nav: { label: string; language: string; stars: string; download: string };
  hero: string;
  preview: { android: string; desktop: string };
  features: {
    title: string;
    manual: {
      title: string;
      body: string;
      sessions: string;
      sessionsAlt: string;
      split: string;
      keys: string;
      keysAlt: string;
    };
    vibe: {
      title: string;
      status: string;
      body: string;
      orchestration: string;
      delegation: string;
      alerts: string;
      notifications: string;
    };
  };
  workflow: { title: string; body: string; switchMode: string; setup: string };
  faq: {
    audience: string;
    audienceAnswer: string;
    persistence: string;
    answer: string;
    platforms: string;
    unavailable: string;
    docs: string;
  };
  top: string;
}

export const content: Record<Language, Content> = {
  en: {
    title: 'DaGaLi Client — SSH terminal and AI IDE',
    description:
      'Manage SSH and tmux sessions in DaGaLi Client’s Manual mode. In the development build, use Vibe mode to coordinate AI agents, edit code and review Git diffs.',
    socialAlt:
      'DaGaLi Client — SSH and tmux in Manual mode, AI agent orchestration in Vibe mode (development build).',
    nav: {
      label: 'On this page',
      language: 'Language',
      stars: 'GitHub stars at build time',
      download: 'Download',
    },
    hero: 'An SSH terminal and AI IDE for Android and desktop.',
    preview: {
      android:
        'A terminal above the Android shortcut keys for Ctrl, Tab and Esc.',
      desktop:
        'The tmux session sidebar beside two terminals running Codex and Claude Code.',
    },
    features: {
      title: 'Modes',
      manual: {
        title: 'Manual mode',
        body: 'Run a build over SSH from your laptop. Open the same tmux session on your phone to check its progress.',
        sessions: 'tmux sessions',
        sessionsAlt:
          'Four named tmux sessions in the sidebar, each with its own window and pane count.',
        split: 'Split desktop terminals',
        keys: 'Android shortcuts',
        keysAlt: 'Two rows of shortcuts, including Ctrl, Tab, Esc and Enter.',
      },
      vibe: {
        title: 'Vibe mode',
        status: 'Development build',
        body: 'Use the AI IDE to request a bug fix in chat, review the Git diff line by line and edit the code yourself.',
        orchestration: 'Agent orchestration',
        delegation:
          'Pick a model for each role. The lead agent can delegate coding and testing, then review the results.',
        alerts: 'Optional agent notifications',
        notifications:
          'Open a chat from a notification to answer a question or approve a tool request.',
      },
    },
    workflow: {
      title: 'Quick start',
      body: 'Add an SSH host or choose Local on desktop. Managing sessions requires tmux (psmux on Windows).',
      switchMode:
        'Select “Open in Vibe” from the session menu. The current folder opens as a project and tmux keeps running.',
      setup: 'Set up Vibe mode (Korean)',
    },
    faq: {
      audience: 'Who is it for?',
      audienceAnswer:
        'Developers who use the terminal or work with agents like Codex and Claude Code. You can check build results and review changes away from your desk.',
      persistence: 'Does my work survive a disconnect?',
      answer:
        'Reconnect to the same running tmux session to pick up where you left off. Jobs in a plain SSH shell may stop. Vibe chats stay with your account on the host.',
      platforms: 'Where can I download the app?',
      unavailable: 'Unavailable',
      docs: 'Client documentation',
    },
    top: 'Back to top ↑',
  },
  ko: {
    title: 'DaGaLi Client — SSH 터미널과 AI IDE',
    description:
      'DaGaLi Client의 수동 모드에서 SSH 연결과 tmux 세션을 관리하세요. 개발 버전의 바이브 모드에서는 AI 에이전트에게 작업을 나눠 맡기고 코드를 편집하며 Git 변경 사항을 검토할 수 있습니다.',
    socialAlt:
      'DaGaLi Client — 수동 모드의 SSH·tmux 터미널과 개발 버전 바이브 모드의 AI 에이전트 오케스트레이션.',
    nav: {
      label: '페이지 탐색',
      language: '언어',
      stars: '빌드 시점의 GitHub Star 수',
      download: '다운로드',
    },
    hero: '폰과 PC를 오가는 개발자를 위한 SSH 터미널과 AI IDE',
    preview: {
      android: '터미널 아래에 Ctrl, Tab, Esc 입력 키가 있는 Android 앱 화면.',
      desktop:
        'tmux 세션 목록 옆에 Codex와 Claude Code 터미널을 나란히 연 화면.',
    },
    features: {
      title: '작업 모드',
      manual: {
        title: '수동 모드',
        body: '노트북의 SSH 터미널에서 빌드 명령을 실행하고, 폰에서 같은 tmux 세션을 열어 진행 상황을 확인하세요.',
        sessions: 'tmux 세션 관리',
        sessionsAlt:
          '사이드바에 세션 네 개의 이름과 각 세션의 창, 패널 수가 표시된 모습.',
        split: '데스크톱 화면 분할',
        keys: 'Android 단축키',
        keysAlt: 'Ctrl, Tab, Esc, Enter 등이 두 줄로 배치된 단축키 바.',
      },
      vibe: {
        title: '바이브 모드',
        status: '개발 버전',
        body: 'AI IDE에서 채팅으로 버그 수정을 맡기세요. Git 변경 사항을 줄별로 검토하고 코드를 직접 편집할 수 있습니다.',
        orchestration: '에이전트 오케스트레이션',
        delegation:
          '역할별로 모델을 정하면 메인 에이전트가 구현과 테스트를 나눠 맡기고 결과를 검토할 수 있습니다.',
        alerts: '에이전트 알림',
        notifications:
          '알림을 켜면 질문이나 승인 요청이 온 대화를 바로 열 수 있습니다.',
      },
    },
    workflow: {
      title: '시작하기',
      body: 'SSH 호스트를 추가하거나 데스크톱에서 Local을 선택하세요. 세션 관리에는 tmux(Windows는 psmux)가 필요합니다.',
      switchMode:
        '세션 메뉴에서 ‘바이브에서 열기’를 누르면 tmux 세션을 유지한 채 현재 폴더가 프로젝트로 열립니다.',
      setup: '바이브 모드 설정하기',
    },
    faq: {
      audience: '누구를 위한 앱인가요?',
      audienceAnswer:
        '터미널에서 직접 개발하거나 Codex, Claude Code 같은 에이전트에 작업을 맡기는 분을 위한 앱입니다. 이동 중에도 폰으로 빌드 결과와 코드 변경 사항을 확인할 수 있습니다.',
      persistence: '연결이 끊겨도 작업이 남나요?',
      answer:
        'tmux 세션이 실행 중이면 다시 연결해 이어갈 수 있습니다. 일반 SSH 셸의 작업은 종료될 수 있습니다. 바이브 대화는 같은 호스트 계정에서 다시 열 수 있습니다.',
      platforms: '어떤 플랫폼에서 받을 수 있나요?',
      unavailable: '미제공',
      docs: 'Client 문서',
    },
    top: '맨 위로 ↑',
  },
};
