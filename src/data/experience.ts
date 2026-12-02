export interface RoleLink {
  readonly text: string;
  readonly href: string;
}

export interface Role {
  readonly id: string;
  readonly title: string;
  readonly org: string;
  readonly location: string;
  readonly start: string;
  readonly end: string | null;
  readonly description: string;
  readonly links?: readonly RoleLink[];
  readonly kind: "work" | "community";
}

export const experience: readonly Role[] = [
  {
    id: "opensearch",
    title: "Open Source Contributor - OpenSearch",
    org: "OpenSearch (Linux Foundation / AWS)",
    location: "Remote",
    start: "2026-07",
    end: null,
    description:
      "Fixed blank-page TypeScript crashes in visual search comparison views using runtime type guards and added Jest regression tests across irregular schemas in OpenSearch Dashboards. Re-architected bulk indexing in opensearch-go with worker-partitioned queues and deterministic documentID shard hashing, and refined OpenAPI analyzer specs.",
    links: [
      {
        text: "Dashboards · 973",
        href: "https://github.com/opensearch-project/dashboards-search-relevance/pull/973",
      },
      {
        text: "opensearch-go · 950",
        href: "https://github.com/opensearch-project/opensearch-go/pull/950",
      },
    ],
    kind: "work",
  },
  {
    id: "onebusaway",
    title: "Open Source Contributor - OneBusAway",
    org: "OneBusAway",
    location: "Remote",
    start: "2026-10",
    end: null,
    description:
      "Built persistent pinned-trips state in Wayfinder via local storage with directional coordinate matching, recent-route deduplication, focus navigation improvements, and Vitest suites. Fixed server recovery attribution bugs and removed dead duplicate flags in Watchdog.",
    links: [
      {
        text: "Wayfinder · 655",
        href: "https://github.com/OneBusAway/wayfinder/pull/655",
      },
      {
        text: "Watchdog · 183",
        href: "https://github.com/OneBusAway/watchdog/pull/183",
      },
    ],
    kind: "work",
  },
  {
    id: "chorus-quepid",
    title: "Open Source Contributor - Chorus & Quepid",
    org: "OpenSource Connections",
    location: "Remote",
    start: "2026-06",
    end: null,
    description:
      "Built React Router v6 product detail routing with on-demand OpenSearch queries, persisted analytics sessions, fixed brand filters, and decoupled click telemetry. Replaced direct DOM updates with a custom-event cart bus, migrated React 18 root APIs, fixed uncontrolled inputs, and added null guards and image alt tags. Built a GitHub Actions CI pipeline running Dockerized OpenSearch index seeding, Node 20 upgrades, and Playwright E2E tests; fixed Nginx 502 port fallbacks and MySQL startup races in Quepid.",
    links: [
      {
        text: "Chorus · 192",
        href: "https://github.com/o19s/chorus-opensearch-edition/pull/192",
      },
      {
        text: "Chorus · 190",
        href: "https://github.com/o19s/chorus-opensearch-edition/pull/190",
      },
      {
        text: "Chorus · 188",
        href: "https://github.com/o19s/chorus-opensearch-edition/pull/188",
      },
      {
        text: "Chorus · 184",
        href: "https://github.com/o19s/chorus-opensearch-edition/pull/184",
      },
      {
        text: "Quepid · 1726",
        href: "https://github.com/o19s/quepid/pull/1726",
      },
    ],
    kind: "work",
  },
] as const;
