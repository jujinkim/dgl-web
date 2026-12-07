import type { Language } from './site';

interface Content {
  title: string;
  description: string;
  nav: { label: string; language: string; stars: string; download: string };
  hero: string;
  preview: { android: string; desktop: string };
  features: {
    title: string;
    sessions: string;
    keys: string;
    hosts: string;
    split: string;
    alerts: string;
    sessionsAlt: string;
    keysAlt: string;
  };
  workflow: { title: string; body: string };
  faq: {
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
    title: 'DaGaLi Client — tmux session manager',
    description:
      'Connect over SSH and manage tmux sessions with DaGaLi Client.',
    nav: {
      label: 'On this page',
      language: 'Language',
      stars: 'GitHub stars at build time',
      download: 'Download',
    },
    hero: 'Connect over SSH and manage your tmux sessions.',
    preview: {
      android:
        'A terminal above the Android shortcut keys for Ctrl, Tab and Esc.',
      desktop:
        'The tmux session sidebar beside two terminals running Codex and Claude Code.',
    },
    features: {
      title: 'Features',
      sessions: 'Browse and reattach to tmux sessions',
      keys: 'Android shortcut keys',
      hosts: 'SSH host management',
      split: 'Split desktop terminals',
      alerts: 'Optional agent notifications',
      sessionsAlt:
        'Four named tmux sessions in the sidebar, each with its own window and pane count.',
      keysAlt: 'Two rows of shortcuts, including Ctrl, Tab, Esc and Enter.',
    },
    workflow: {
      title: 'Quick start',
      body: 'Already using tmux on your server? Connect with your existing SSH account. Otherwise, install tmux first.',
    },
    faq: {
      persistence: 'Does my work survive a disconnect?',
      answer:
        'Yes, while the server, tmux session and processes inside it keep running. Reconnect and open the same session.',
      platforms: 'Where can I download the app?',
      unavailable: 'Unavailable',
      docs: 'Client documentation',
    },
    top: 'Back to top ↑',
  },
  ko: {
    title: 'DaGaLi Client — tmux 세션 관리자',
    description: 'DaGaLi Client로 SSH에 접속하고 tmux 세션을 관리하세요.',
    nav: {
      label: '페이지 탐색',
      language: '언어',
      stars: '빌드 시점의 GitHub Star 수',
      download: '다운로드',
    },
    hero: 'SSH로 접속하고 tmux 세션을 관리하세요.',
    preview: {
      android: '터미널 아래에 Ctrl, Tab, Esc 입력 키가 있는 Android 앱 화면.',
      desktop:
        'tmux 세션 목록 옆에 Codex와 Claude Code 터미널을 나란히 연 화면.',
    },
    features: {
      title: '주요 기능',
      sessions: 'tmux 세션 탐색·재연결',
      keys: 'Android 입력 키',
      hosts: 'SSH 호스트 관리',
      split: '데스크톱 화면 분할',
      alerts: '에이전트 알림 옵션',
      sessionsAlt:
        '사이드바에 세션 네 개의 이름과 각 세션의 창, 패널 수가 표시된 모습.',
      keysAlt: 'Ctrl, Tab, Esc, Enter 등이 두 줄로 배치된 단축키 바.',
    },
    workflow: {
      title: '사용 가이드',
      body: '서버에서 이미 tmux를 쓰고 있다면 기존 SSH 계정으로 연결하세요. 없다면 tmux를 먼저 설치하세요.',
    },
    faq: {
      persistence: '연결이 끊겨도 작업이 남나요?',
      answer:
        '서버와 tmux 세션, 그 안의 프로세스가 계속 실행 중이면 작업이 남습니다. 다시 연결해 같은 세션을 여세요.',
      platforms: '어떤 플랫폼에서 받을 수 있나요?',
      unavailable: '미제공',
      docs: 'Client 문서',
    },
    top: '맨 위로 ↑',
  },
};
