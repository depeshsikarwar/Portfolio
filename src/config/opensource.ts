export interface OpenSourceHighlight {
  id: string;
  name: string;
  scope: string;
  summary: string;
  url: string;
}

export const OPEN_SOURCE_HIGHLIGHTS: OpenSourceHighlight[] = [
  {
    id: 'fusio-sdk-react',
    name: 'fusio-sdk-javascript-react',
    scope: 'TypeScript · React SDK',
    summary:
      'Community React SDK for the Fusio API providing reusable authentication components, hooks, and context.',
    url: 'https://github.com/depeshsikarwar/fusio-sdk-javascript-react',
  },
  {
    id: 'ibm-zdnn',
    name: 'IBM/zDNN',
    scope: 'C · Systems',
    summary:
      'Contributed a logger safety fix ensuring NUL-terminated string handling on no-argument paths.',
    url: 'https://github.com/IBM/zDNN',
  },
  {
    id: 'devicons',
    name: 'devicons/devicon',
    scope: 'SVG · Developer Assets',
    summary:
      'Contributed vector icon sets for developer tools and ecosystems including Binijs, rstan, and Statuspage.',
    url: 'https://github.com/devicons/devicon',
  },
  {
    id: 'event-board',
    name: 'techcsispit/event-board',
    scope: 'Testing · Reliability',
    summary:
      'Added automated regression test coverage for non-string event date input handling.',
    url: 'https://github.com/techcsispit/event-board',
  },
];
