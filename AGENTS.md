## Repository practices

- Preserve published Git history and keep the production branch in a working state.
- Regenerate files through their build tools and keep secrets out of the repository.

## Portfolio architecture
- Keep the portfolio static and single-page; use hash anchors for sections and the existing TanStack Start shell for hosting compatibility.
- Centralize personal links, skills, projects and resume descriptors in src/data/portfolio.ts so content remains consistent.
- Keep portfolio presentation and interactions in src/components/portfolio; use Motion and reduced-motion-aware transitions.
- Serve the original images and résumés from public/images and public/resumes.
