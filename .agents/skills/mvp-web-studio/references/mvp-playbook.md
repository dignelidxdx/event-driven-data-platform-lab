# MVP Web Studio Playbook

Use this playbook to turn an initial business idea into a small, reviewable frontend product. Keep the conversation in the user's language and project artifacts in the repository's required language.

## Discovery interview

Ask in compact batches, not as a long questionnaire. Start with unanswered decisions that can change platform, scope, or design:

1. What business/product is this, who is the first target user, and what problem are they trying to solve?
2. What is the one most important action the user should complete, and what outcome would make this MVP useful?
3. Where and how will people use it (phone/desktop, on the move/in a workplace, public discovery/private workflow)? Does it need camera, GPS, push notifications, offline use, or app-store distribution?
4. What is in the first version and explicitly out? Is sample/local data acceptable? Which actions can be demonstrations or redirects?
5. What repository/app and stack already exist? Is there a required hosting/runtime constraint?
6. Which two sites, screenshots, or products express the desired visual direction? What palette, logo, fonts, and imagery exist? May the skill suggest these if absent?

Do not repeat questions already answered. Permit “decide for me”; turn inferred choices into labeled assumptions and surface consequential ones for review. Ask the palette question only when branding matters and no palette is supplied. A URL may require the user to provide screenshots if it is inaccessible.

## Platform and stack decision

Recommend responsive web when discovery, link sharing, low-friction access, and a frontend-only MVP are primary. Recommend mobile when the core value depends on native capabilities, reliable offline workflows, background activity, or app-store distribution. Consider a responsive web MVP first if it can validate the main workflow without those capabilities; explain what it cannot validate.

Choose from the existing project first. In a new frontend-only project, Vite + React + TypeScript is a small default when client-side interaction is sufficient. Consider Next.js when server rendering, public SEO pages, server actions, or framework routing materially serves requirements. Consider a mobile framework only when the platform decision supports it. Name the trade-off; do not claim universal superiority or add a backend, state library, router, UI kit, or design package by habit. Verify current project versions from its manifests, not memory.

## Product and design specification

Before substantial implementation, record a brief containing:

- Problem, desired outcome, stakeholders, primary persona, and context.
- Goals, non-goals, boundary, assumptions, dependencies, and open questions.
- Top user journey and prioritized observable behaviors with acceptance evidence.
- MVP screens/routes, navigation, domain vocabulary/data shape, and redirect destinations.
- Quality needs relevant to the product: accessibility, responsive behavior, privacy, performance, and browser support. Keep targets unknown unless supplied or measured.
- Visual direction, palette tokens or proposed palette, typography, density, image style, and references. Extract principles (hierarchy, spacing, tone) rather than cloning layouts, copy, logos, or proprietary assets.
- Explicit implementation boundary: local state/sample data only unless a real service already exists and is in scope.

Use the repository's requirements brief and workflow. If work spans files or has architectural consequences, prepare a short plan, task slices, and ADR only for a significant decision. Keep unrelated Delivery Framework artifacts optional: a frontend MVP may need no API contract, event flow, or infrastructure diagram.

## Implementation shape

- Build the primary journey first, then supporting routes and polish.
- Prefer simple component boundaries and typed data; use the project's current structure and naming conventions.
- Make every visible control perform its stated action or mark it clearly as unavailable in this phase. Use real anchors for navigation/redirects and safe external link attributes.
- Include useful empty, validation, confirmation, and failure feedback for implemented interactions.
- Use realistic, domain-specific sample content; avoid fake metrics, testimonials, integrations, or unsupported claims.
- Ensure usable small-screen layout, visible focus, labels, sensible heading order, sufficient contrast, and reduced-motion support if motion is used.
- Do not create fake persistence: local storage, if explicitly chosen, is browser-local and must be described as such.

## Handoff checklist

Confirm the start command from the repository scripts; run available focused lint/typecheck/build and relevant tests when authorized. Check that the defined happy path works, routes and redirects resolve, controls have outcomes, and no personal machine paths, credentials, or local configuration entered artifacts. Summarize verified results and limitations. Do not imply this frontend is production-ready or backend-integrated merely because it builds.
