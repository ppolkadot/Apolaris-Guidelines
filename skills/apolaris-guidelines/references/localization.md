# Localization and numbers

For RTL interfaces, start from the platform's reading direction, not a visual flip of the whole page. In web projects, set the appropriate `lang` and `dir` and prefer logical layout properties. Mirror navigation symbols only when their meaning depends on direction. Preserve brand marks and symbols that don't encode reading order. Isolate mixed-direction text such as a Latin gate code within an Arabic label, then verify the punctuation and reading order in real content.

For Chinese, Japanese, Korean and other non-Latin scripts, check the actual locale's glyphs, line breaks, fallback fonts, and line height before applying Latin typography choices. Verify a narrow layout with translated labels and mixed numerals or identifiers. Use native equivalents on mobile or desktop rather than importing web CSS assumptions.

## Comparison and precision

In numerical interfaces, give any change a known comparison period and baseline. Preserve meaningful precision and distinguish percentage points from relative change. Keep units next to values and test what happens when numbers change length.
