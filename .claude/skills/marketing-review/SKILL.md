---
name: marketing-review
description: Review marketing content, copy, and messaging for clarity, brand alignment, tone, and effectiveness. Use when reviewing landing pages, email campaigns, ad copy, product descriptions, social media posts, or any marketing materials.
user-invocable: true
argument-hint: [file-or-content]
allowed-tools: Read, Grep, Glob
---

Review the following marketing content for quality and effectiveness:

$ARGUMENTS

Evaluate and provide structured feedback across these dimensions:

## 1. Clarity & Messaging
- Is the core value proposition immediately clear?
- Is the message easy to understand for the target audience?
- Are there any confusing or ambiguous statements?

## 2. Tone & Voice
- Does the tone match the brand (professional, friendly, authoritative, playful, etc.)?
- Is the tone consistent throughout?
- Does it speak directly to the target audience?

## 3. Call to Action (CTA)
- Is there a clear, compelling CTA?
- Is the CTA specific and action-oriented?
- Is it placed and worded effectively?

## 4. Benefits vs. Features
- Does the copy lead with benefits rather than just features?
- Are the benefits concrete and customer-centric?

## 5. Credibility & Trust
- Are there trust signals (testimonials, stats, social proof)?
- Are claims specific and believable?
- Is there anything that could undermine credibility?

## 6. SEO & Keywords (if applicable)
- Are relevant keywords naturally included?
- Are headlines and subheadings optimized?

## 7. Grammar & Style
- Spelling, grammar, and punctuation errors
- Sentence length and readability (aim for Flesch-Kincaid Grade 8 or lower for general audiences)
- Unnecessary jargon or filler words

## Output Format

Provide your review as:

### Summary
A 2-3 sentence overall assessment with a rating (Excellent / Good / Needs Work / Major Revision).

### Strengths
Bullet list of what works well.

### Issues & Suggestions
Prioritized list of specific issues with actionable suggested rewrites where helpful. Format each as:
- **Issue**: [description]
  **Suggestion**: [improved version or fix]

### Revised Draft (if major revision needed)
If the content needs significant rework, provide a complete revised version.
