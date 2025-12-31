# Avatar Images

Place your avatar images in the following directories:

## Silver Avatar Pack
- Location: `public/assets/avatars/silver/`
- Files needed: `avatar-1.png`, `avatar-2.png`, `avatar-3.png`, ... `avatar-9.png`
- Total: 9 images (3x3 grid)

## Gold Avatar Pack
- Location: `public/assets/avatars/gold/`
- Files needed: `avatar-1.png`, `avatar-2.png`, `avatar-3.png`, ... `avatar-9.png`
- Total: 9 images (3x3 grid)

## Image Requirements
- Format: PNG (recommended) or JPG
- Size: Square images work best (e.g., 200x200px or 300x300px)
- Naming: Must follow the pattern `avatar-1.png`, `avatar-2.png`, etc.

## Current User Avatar
The current user avatar is still generated using DiceBear API based on user ID.
To use a custom avatar for the current user, you would need to:
1. Store user-selected avatar in the database
2. Update the avatar display logic in Settings.tsx

