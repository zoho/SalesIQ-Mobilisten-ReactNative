# Mobilisten Sample App — Design System

Single source of truth for the unified sample apps across **React Native, Android (Compose), Flutter,
Cordova, iOS SwiftUI, and iOS UIKit**. All values live in `design-tokens.json` — no framework may hardcode
a color, size, or font value. Approved via reference mockups v2.1.

## Rules

1. **Tokens only.** Every color/spacing/type value comes from the generated token file for your framework
   (`tokens.ts` / `Theme.kt` / `theme.dart` / `tokens.css` / `DesignTokens.swift`). If a value isn't in the
   tokens, it doesn't exist — propose adding it, don't inline it.
2. **Light + dark are pairs.** Every color token has both modes. Follow OS appearance by default; Settings
   offers light/dark/system override.
3. **Two font weights only** — regular 400, medium/semibold 600. System font stack per platform; monospace
   system stack for `ResultBlock`.
4. **Icons** — 24×24 grid, 2px safe inset, 1.7 stroke, rendered with a proper viewport (never clipped).
   One icon vocabulary across all apps (chat=message bubble, calls=phone, launcher=target, visitor=person,
   KB=book, homepage=grid, help=question-circle, core=bolt, notifications=bell, events=activity-line,
   settings=gear, logs=document).
5. **Accessibility** — min 44pt/48dp touch targets, WCAG-AA contrast in both modes (token pairs are
   pre-checked; don't derive new combinations), content labels on every icon-only control, layouts survive
   large font scaling.

## Primitives (identical composition in every framework)

| Primitive | Composition |
|---|---|
| `ScreenScaffold` | safe-area page (`page` bg) → back affordance (primary color) → large title 28/600 → subtitle 13 `textSecondary` → scrollable content, 16 h-padding, 16 gap between sections |
| `Section` + `SectionHeader` | uppercase 11/600 letter-spaced label in `textTertiary`, 6 h-padding, 9 gap to card |
| `Card` | `card` bg, 1 `border`, radius 16, card elevation; children separated by `hairline` insets |
| `ListRow` | 13/14 padding, 13 gap: [34×34 tinted icon box (radius 10, tint bg + colored 19 glyph)] + [title 14.5/500 `textPrimary` (+ optional subtitle 12 `textSecondary`)] + trailing [chevron `textTertiary` | Switch | value 13/500 `textSecondary`] |
| `Button` | height 48, radius 13, 14.5/600. primary: `primary` bg + `onPrimary` + primary shadow · secondary: `card` bg + `border` + primary text · ghost: transparent + primary text · destructive: transparent + `danger` border/text |
| `Input` / form field | label 11/600 uppercase `textTertiary` → value 14.5 `textPrimary` (placeholder `textTertiary`), 12/14 padding, hairline separators inside cards |
| `SegmentedControl` | `segmentTrack` bg radius 12, pad 3; selected: `segmentThumb` bg radius 9, 12.5/600 `textPrimary`, subtle shadow; unselected 12.5/500 `textSecondary` |
| `Switch` | 44×27 pill, thumb 22, on=`switchOn`, off=`switchOff` |
| `Badge/Pill` | radius 100, 6/11 padding, 12/500; tint bg + matching strong color text |
| `StatusBanner` | tint bg radius 14, 13/14 padding, icon box + title 13.5/600 (strong color) + body 12 `textSecondary`. Variants: info (`tintPrimary`/primary), ok (`tintSecondary`/secondary) |
| `ResultBlock` | `resultBlockBg` bg, 1 `border`, radius 12, mono 12, keys in primary / string values in secondary-green, 11/13 padding, selectable |
| `Toast` | bottom, card bg, radius 13, body 14; auto-dismiss ~2.5s |
| `EventRow` | 3px colored stripe (chat=primary, calls/support=secondary, system=accent) + name 13/600 + payload mono 11.5 `textSecondary` + time 11 `textTertiary` tabular |

## Screen inventory (11 — identical order/titles everywhere)

1 Home · 2 Core & Configuration · 3 Launcher · 4 Visitor · 5 Chat · 6 Calls · 7 Knowledge Base ·
8 Homepage & Help Center · 9 Notifications · 10 Events Console · 11 Settings.
Layouts, grouping, and copy follow reference mockups v2.1 pixel-close. Init & push are automatic —
status-only in UI (hero on Home, banners on Core/Notifications). Never showcase deprecated APIs.

## Copy rules

Sentence case everywhere; no terminal punctuation on labels; human-readable labels (never raw method
names as the primary label — method name may appear in the subtitle, e.g. "Update profile" with subtitle
"Visitor.updateProfile"); one-line description under every screen title; errors show real code + message.
