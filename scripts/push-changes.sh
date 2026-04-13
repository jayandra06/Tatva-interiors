#!/bin/bash

cd /vercel/share/v0-project

# Configure git
git config user.email "v0[bot]@users.noreply.github.com"
git config user.name "v0[bot]"

# Add all changes
git add -A

# Commit with descriptive message
git commit -m "feat: Complete Tatva Interiors website redesign with Formspree integration

- Redesigned website with metallic green and black luxury aesthetic
- Updated company branding: Srinivasa Furniture and Interiors, Rajashekar as founder
- Created quote modal with Formspree integration (xyklyknn)
- Created contact modal with Formspree integration (xgoreonq)
- Built portfolio page with image gallery and lightbox functionality
- Added admin panel for portfolio project management
- Implemented smooth animations and immersive design effects
- Updated Next.js to version 16.0.10
- All modals support form submission, validation, and user feedback
- Portfolio includes project cards, detailed galleries, and image enlargement

Co-authored-by: v0[bot] <v0[bot]@users.noreply.github.com>"

# Push to the current branch
git push origin HEAD

echo "Changes pushed successfully!"
