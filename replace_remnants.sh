#!/bin/bash
sed -i 's/bg-amber-100/bg-zinc-800/g' src/components/*.tsx
sed -i 's/text-amber-800/text-zinc-300/g' src/components/*.tsx
sed -i 's/fill-amber-100/fill-zinc-400/g' src/components/*.tsx
sed -i 's/border-amber-100\/50/border-zinc-700\/50/g' src/components/*.tsx

# We also used "text-rosewood-dark" in Secrets, which might be hard to see against zinc-900.
# The user wants "silver plus white things", let's use silver text.
