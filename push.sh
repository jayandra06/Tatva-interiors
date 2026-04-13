#!/bin/bash
cd /vercel/share/v0-project
git config user.email "v0[bot]@users.noreply.github.com"
git config user.name "v0[bot]"
git add -A
git commit -m "feat: Complete Tatva Interiors website redesign with Formspree integration

- Redesigned with metallic green and black luxury aesthetic
- Quote modal with Formspree (xyklyknn)
- Contact modal with Formspree (xgoreonq)  
- Portfolio page with image gallery and lightbox
- Admin panel for portfolio management
- Smooth animations and immersive effects
- Updated company branding: Srinivasa Furniture and Interiors, Rajashekar
- All forms fully integrated and functional

Co-authored-by: v0[bot] <v0[bot]@users.noreply.github.com>"
git push origin HEAD
