#!/bin/bash

# Convert pink background to black
sed -i 's/bg-pink-50/bg-black/g' src/components/*.tsx
sed -i 's/bg-pink-200/bg-zinc-800/g' src/components/*.tsx

# Convert white and light backgrounds to dark
sed -i 's/bg-white/bg-zinc-900/g' src/components/*.tsx
sed -i 's/bg-stone-50/bg-zinc-950/g' src/components/*.tsx
sed -i 's/bg-stone-100/bg-zinc-800/g' src/components/*.tsx
sed -i 's/bg-stone-200/bg-zinc-700/g' src/components/*.tsx

# Convert text black to white
sed -i 's/text-black/text-white/g' src/components/*.tsx

# Convert stone text colors to lighter zinc colors for dark mode
sed -i 's/text-stone-900/text-zinc-100/g' src/components/*.tsx
sed -i 's/text-stone-800/text-zinc-200/g' src/components/*.tsx
sed -i 's/text-stone-700/text-zinc-300/g' src/components/*.tsx
sed -i 's/text-stone-600/text-zinc-400/g' src/components/*.tsx
sed -i 's/text-stone-500/text-zinc-500/g' src/components/*.tsx

# Convert stone border colors to dark zinc colors
sed -i 's/border-white/border-zinc-800/g' src/components/*.tsx
sed -i 's/border-stone-100/border-zinc-800/g' src/components/*.tsx
sed -i 's/border-stone-200/border-zinc-700/g' src/components/*.tsx
sed -i 's/border-stone-300/border-zinc-600/g' src/components/*.tsx

# Any remaining stone to zinc (DistractionApp has some dark stones like stone-950)
sed -i 's/stone-/zinc-/g' src/components/*.tsx

# Convert Amber (primary brand) to Rosewood
sed -i 's/amber-500/rosewood/g' src/components/*.tsx
sed -i 's/amber-600/rosewood-dark/g' src/components/*.tsx
sed -i 's/amber-700/rosewood-dark/g' src/components/*.tsx
sed -i 's/amber-200/rosewood-light/g' src/components/*.tsx
sed -i 's/amber-300/rosewood-light/g' src/components/*.tsx
sed -i 's/amber-400/rosewood-light/g' src/components/*.tsx
sed -i 's/amber-50/zinc-800/g' src/components/*.tsx

# Convert Rose (Cdramas brand) to Rosewood
sed -i 's/rose-500/rosewood/g' src/components/*.tsx
sed -i 's/rose-600/rosewood-dark/g' src/components/*.tsx
sed -i 's/rose-700/rosewood-dark/g' src/components/*.tsx
sed -i 's/rose-200/rosewood-light/g' src/components/*.tsx
sed -i 's/rose-300/rosewood-light/g' src/components/*.tsx
sed -i 's/rose-400/rosewood-light/g' src/components/*.tsx
sed -i 's/rose-50/zinc-800/g' src/components/*.tsx

# Emerald overrides in rearrange buttons
sed -i 's/emerald-600/rosewood/g' src/components/*.tsx
sed -i 's/emerald-700/rosewood-dark/g' src/components/*.tsx

# Red backgrounds in delete confirms (so they aren't blinding light red)
sed -i 's/bg-red-50/bg-zinc-800/g' src/components/*.tsx
sed -i 's/border-red-100/border-zinc-700/g' src/components/*.tsx

