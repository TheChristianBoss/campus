# My Special Soup

A three-page chicken and potato soup website built with HTML, CSS, and a little JavaScript.

**Website:** https://thechristianboss.github.io/campus/

## Accessibility fixes

- **All three pages:** Replaced the linked site title with plain text so it does not repeat the Home navigation link.
- **About page:** Added matching `label` and input IDs so screen readers announce what each contact field is for.
- **About page:** Put the message-topic radio buttons inside a `fieldset` with a `legend` so they are read as one group.
- **About page:** Added inline error messages, `aria-invalid`, a form-level alert, and focus on the first invalid field so users can find mistakes.
- **About page:** Added a keyboard-focusable confirmation message that clearly says this practice form does not send anything.
- **All three pages:** Kept visible keyboard focus styles and reused the same dark green, cream, and warm brown colors across the site.

## Gestalt principles used

- **Proximity:** The two recipe stages and their ingredients are grouped in separate cards so readers can tell which details belong together.
- **Similarity:** Cards, section headings, buttons, and page navigation use repeated styling so the same kinds of items look and work alike.

## Colors and contrast

The same palette is used across all three pages: dark green (`#263B2E`), cream (`#FFFAF0`), light green (`#F1F3E9`), warm brown (`#913A25`), and white (`#FFFFFF`).

These ratios were calculated with the WCAG relative-luminance contrast formula; each one is above the 4.5:1 AA requirement for normal text. Verify the combinations in the [WebAIM Contrast Checker](https://webaim.org/resources/contrastchecker/).

| Foreground | Background | Calculated ratio |
| --- | --- | --- |
| Dark green `#263B2E` | Cream `#FFFAF0` | 11.55:1 |
| Dark green `#263B2E` | Light green `#F1F3E9` | 10.72:1 |
| Dark green `#263B2E` | White `#FFFFFF` | 12.02:1 |
| Warm brown `#913A25` | Cream `#FFFAF0` | 7.12:1 |
| Warm brown `#913A25` | Light green `#F1F3E9` | 6.61:1 |
| Warm brown `#913A25` | White `#FFFFFF` | 7.41:1 |
| White `#FFFFFF` | Dark green `#263B2E` | 12.02:1 |
| White `#FFFFFF` | Warm brown `#913A25` | 7.41:1 |

## WAVE test links

Use WAVE on each published page after GitHub Pages updates:

- [Home page WAVE check](https://wave.webaim.org/report?url=https%3A%2F%2Fthechristianboss.github.io%2Fcampus%2F)
- [Recipe page WAVE check](https://wave.webaim.org/report?url=https%3A%2F%2Fthechristianboss.github.io%2Fcampus%2Frecipe.html)
- [About page WAVE check](https://wave.webaim.org/report?url=https%3A%2F%2Fthechristianboss.github.io%2Fcampus%2Fabout.html)

**Latest supplied WAVE results (page with the contact form):** 0 errors, 0 contrast errors, 0 alerts, and AIM score 10/10. WAVE identified five form labels and one fieldset. These results only document the page scanned; the Home and Recipe pages still need separate checks. Manual keyboard testing is also necessary. The contact form is a practice example and does not send messages.


## JavaScript interactivity

- Recipe page: a cooking tip button uses `querySelector` and `addEventListener('click')` to show or hide text and update `aria-expanded`.
- Recipe page: typing an ingredient changes its input background and border using a CSS class.
- Recipe page: the shopping form adds items with `createElement` and `appendChild`, and each item can be removed. A status message announces changes.
- About page: the practice contact form prevents submission, validates required fields and email, shows accessible inline errors, and clears errors when corrected.
- About page: the optional GitHub API button uses `fetch()` to display live public repository information, with loading, success, and failure states.

All controls are native buttons and form fields and support keyboard interaction. The shopping list is temporary and resets on reload; the contact form never sends a message.

### Manual test checklist

- Use Tab and Enter or Space to show and hide the cooking tip.
- Type an ingredient, confirm the input changes style, add it with Enter, then remove it using the keyboard.
- Submit the empty shopping form and correct the error.
- Submit an empty contact form, correct its fields, test an invalid email, then complete the form.
- Load GitHub information; if the request fails, confirm that the error is displayed on the page.
- Check the browser console for errors and repeat accessibility checks on the updated pages.
