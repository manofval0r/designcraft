# Forms and errors

- Use persistent visible labels outside the field. Placeholders vanish on input, hurt review and correction, are often low contrast, and some screen readers skip them. Use them only for extra examples. Floating labels beat placeholder-only but keep some problems.
- Validate inline when the user leaves the field, not while typing. For complex fields such as passwords, live feedback (a strength meter) helps. Skip success messages for simple requirements.
- Put error messages next to the field; a top summary only supplements. Avoid tooltip-only errors. Wording: specific, courteous, blame-free, says how to fix.
- WCAG 3.3.1 (level A): identify errors in text. Colour or an icon alone fails. Pair red with an icon and text, and keep error text static.
- If the same error occurs 3 or more times in one attempt, the design or wording is at fault; revise it.

## Sources
- https://www.nngroup.com/articles/form-design-placeholders/
- https://www.nngroup.com/articles/errors-forms-design-guidelines/
- https://www.w3.org/WAI/WCAG22/Understanding/error-identification.html
