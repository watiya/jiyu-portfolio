---
slug: ai-design-harness
order: 12
tag: Design system
title: Taking design rules out of the document, so people, AI and a checker read the same ones
role: Design and build
summary: Once AI starts making screens, keeping design rules cannot end at a person's eye. The rules live in one file, and the docs, the checker and the guidance for AI are all generated from it. It went onto two apps of my own, where hardcoded colors were gathered into tokens, and an edit hook now stops new violations.
image: before-after
imageCaption: The before and after on the harness tab of the public site. A transfer-confirm screen that breaks the rules on purpose goes from 42 violations to 14 after auto-fix, then 0 after hand fixes. The numbered pins are where the violations are.
shot: figma-widget
shotCaption: The debit card widget redrawn in Figma from the harness components and variables alone. The frame and badge are components, and the colors and sizes of the donut and text are variables, so pushing new dial values changes it too.
figure: ai-design-harness
figureCaption: Rules are written in one file only. The doc people read, the guidance and lookup server for AI, and the checker config all come from it, and the check runs in two places, right after an edit and on the PR.
---

## The problem

When AI helps make screens, there are more screens faster, and the speed of keeping the rules stays the same.
The rules sit in a document, and a person checks by eye whether they are kept.
The document is somewhere AI does not read, and an eye can only see so many screens in a day.

The same rules also ended up written in three places. The doc for people, the instructions
for AI, and the checker config. Fix one and forget two, and you have three sets of rules.

## The call: one source for the rules

The rules went into a single file, `rules/rules.ts`. There are twelve of them. The two Korean speech-style rules are alternatives, one per app, so eleven apply to any one app.
No colors outside tokens, type sizes only from the scale, spacing in multiples of 4,
touch targets of 44px or more, text contrast of 4.5:1, and so on. Each rule carries its reason,
a good example, a bad example and the way to mark an exception.

DESIGN.md, llms.txt and the checker config are all generated from that file.
People, AI and the checker read the same rules, so there is one set.
To change a rule you edit that file and rebuild.

## The process

**The checker came first.** `ds-lint` finds violations, and `--fix` repairs only the safe ones.
That means swapping in the nearest token or snapping to the nearest step.
Anything that needs judgment, such as color contrast or touch size, is not fixed. It gets the reason
and a candidate. That is the line that keeps a machine from making design decisions.

**The check was hung on the edit itself.** Edit a file and a hook runs the check at once,
then hands the violations back to the AI. It does not block. Blocking stops the work,
while handing back lets the AI fix its own mistake.
An MCP server that looks up the same rules (seven tools), a `ds-screen` skill for making screens,
and a check action that leaves a score on every PR all sit on the same source.

**One dial moves the tokens together.** Turn color, radius, type, density or motion and the tokens
of every screen change with it, and the engine keeps text contrast at 4.5:1 on its own.
Keeping the rules and changing the design happen on the same tokens.

**Figma uses the same tokens.** The dial values go into Figma as 79 variables, and values a designer
changes in Figma are read back into the dial. Through the Figma MCP they went into a real file, then the
button radius and brand color were changed in Figma and read back, and only those two values moved on the dial.
Variables with the same name are updated in place, so pushing again does not add more.
Shared components such as the button, card, text field and widget frame were built as Figma components bound
to those variables, and all 39 widgets were captured by domain as editable layers. The widget captures are a
visual reference, so they are not bound to the variables.

**A public showcase to touch.** 39 widgets in five domains, all moving in real time.
Three things can be taken away: a token export, a starter zip that unpacks the same checker, hook and
skill into your own project, and a one-line `npx shadcn add` install for each widget.

## The result

The same checker ran on two apps I built, with only the app config changed.

- **Ttokuoka (a travel app).** 412 violations became 0. 308 auto-fixed, 25 by hand, 79 exceptions.
  The checker and the hook are on master now
- **Akasha (a fortune and journal app).** 1,752 became 0. 1,626 auto, 3 by hand, 123 exceptions.
  Most of that is hardcoded colors moved automatically into a token list, and it is not a redesign

Read the numbers like this. Zero violations means the hardcoded colors are gathered into tokens
and the hook stops new ones. It does not mean the screens got better. The 202 exceptions are kept
apart, each with its reason in a comment.

The before and after, the numbers from the real apps and all 39 widgets are on the public site.
[AI Design Harness](https://harness-v1.brainchild.studio)
