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
    title: 'DaGaLi Client — tmux for light vibe coders',
    description:
      'DaGaLi Client is a lightweight way to manage tmux sessions over SSH, made for vibe coders who keep things simple.',
    nav: {
      label: 'On this page',
      language: 'Language',
      stars: 'GitHub stars at build time',
      download: 'Download',
    },
    hero: 'tmux over SSH, made simple for light vibe coders.',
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
      audience: 'Who is it for?',
      audienceAnswer:
        'Vibe coders who run a few AI coding agents in tmux and want to check in from their phone or desktop. If you need heavy orchestration, such as many agents, task queues or automated pipelines, a dedicated orchestration tool with more features will serve you better.',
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
    title: 'DaGaLi Client — 가볍게 바이브 코딩하는 사람을 위한 tmux',
    description:
      'DaGaLi Client는 SSH로 tmux 세션을 가볍게 관리하는 앱입니다. 단순하게 쓰고 싶은 바이브 코더를 위해 만들었습니다.',
    nav: {
      label: '페이지 탐색',
      language: '언어',
      stars: '빌드 시점의 GitHub Star 수',
      download: '다운로드',
    },
    hero: '가볍게 바이브 코딩하는 사람을 위한, 쉬운 SSH·tmux.',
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
      audience: '누구를 위한 앱인가요?',
      audienceAnswer:
        'tmux에서 AI 코딩 에이전트 몇 개를 돌리고, 폰이나 데스크톱에서 가볍게 확인하고 싶은 바이브 코더를 위한 앱입니다. 에이전트를 많이 돌리거나 작업 큐, 자동화 파이프라인 같은 무거운 오케스트레이션이 필요하다면 기능이 더 많은 전용 오케스트레이션 도구를 쓰는 편이 낫습니다.',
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
