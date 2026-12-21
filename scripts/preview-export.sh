#!/usr/bin/env bash
# Builds a single-file static preview in ./preview/index.html (development only, never deployed).
#
# A static export cannot run Server Actions or read cookies, so for this build
# only, the contact action and the thank-you gate are swapped for stand-ins.
# The real files are restored afterwards, even if the build fails.
set -euo pipefail
cd "$(dirname "$0")/.."

stash=$(mktemp -d)
restore() {
  cp "$stash/actions.ts" src/app/contact/actions.ts
  cp "$stash/page.tsx" src/app/thank-you/page.tsx
  rm -rf "$stash"
}
cp src/app/contact/actions.ts "$stash/actions.ts"
cp src/app/thank-you/page.tsx "$stash/page.tsx"
trap restore EXIT

cat > src/app/contact/actions.ts <<'EOF'
import type { InquiryState } from "@/lib/inquiry";
// Preview stand-in: the static preview handles the form in plain script.
export async function submitInquiry(prev: InquiryState): Promise<InquiryState> {
  return prev;
}
EOF
sed -e 's/^async function Confirmation() {/function Confirmation() {/' \
    -e '/cookies()).has(SENT_COOKIE)/d' \
    -e '/^import { cookies }/d' -e '/^import { redirect }/d' -e '/^import { SENT_COOKIE }/d' \
    "$stash/page.tsx" > src/app/thank-you/page.tsx

rm -rf out preview
PREVIEW_EXPORT=1 npx next build
mkdir preview
python3 scripts/snapshot.py out preview/index.html
rm -rf out
echo "Preview ready in ./preview"
