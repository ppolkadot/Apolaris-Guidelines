# Match the platform and the task

Use this when the same cleanup idea behaves differently across devices, frameworks or input methods. Start by naming the task, what cannot disappear and which environment the user can actually test. Reuse the product's components and platform conventions.

| Surface | Preserve | Check before calling it better |
| --- | --- | --- |
| Responsive web and storefronts | Costs, consent choices, navigation, recovery, form state and shareable links | Keyboard and touch, narrow layout, zoom and normal/error/confirmation states. Use web CSS recipes only on web surfaces. |
| Native mobile | System back, dynamic type, safe areas and user-visible permission states | Text scaling, gesture alternatives, screen-reader order, interrupted task and resumption. Don't replace platform controls with CSS-style assumptions. |
| Desktop and productivity tools | Menus, focus/shortcuts, window behavior, bulk and expert paths | Resize, keyboard-only use, system contrast or scaling, disabled and destructive states. |
| Data tables and internal tools | Comparison columns, units, filtering, selection, unknown values and high-stakes actions | Track one real decision. Test record density, long labels and focus after sorting or actions; keep detail in context where it matters. |
| Product listings and screenshots | Supported capabilities, recognizable product vocabulary and authentic claims | Each panel makes sense alone. Confirm facts, identify demo data and separate verified capabilities from aspiration. |
| Shared component library | Tokens, public component API, semantics, variants and existing screen behavior | Check one consumer of each changed variant plus negative states. Favor a scoped fix; do not widen a shared change for a single screen. |

For motion, reuse the platform's own transitions and test with its reduced-motion setting on: Reduce Motion on Apple platforms, Remove animations on Android, Animation effects on Windows, and `prefers-reduced-motion` on the web. See [motion and feedback](motion-and-feedback.md), and [motion craft](motion-craft.md) for the API that reads the setting on each platform.

If a project has no interface or user-facing presentation, this skill isn't the right tool. If you only have source or screenshots, do the useful audit you can and say which behavior you couldn't check.
