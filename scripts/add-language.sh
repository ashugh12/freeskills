#!/bin/sh
# Makes the folder of a language in app/. Usage: sh scripts/add-language.sh ja
# Then add it to lib/lang.ts, lib/translate.ts and content/i18n (heads, shell, two dictionaries) and content/words/<id>/frontend.txt.
set -e; L=$1; D=app/$L; rm -rf "$D"; mkdir -p "$D/learn" "$D/tech/frontend" "$D/tech/[branch]/words"
one() { printf 'import { %s, %s } from "@/components/InLanguage";\n\nexport const metadata = %s("%s");\nexport default function Page() { return <%s%s />; }\n' "$2" "$3" "$3" "$L" "$2" "$4" > "$D/$1"; }
one page.tsx Home homeHead ""
one learn/page.tsx Learn learnHead " lang=\"$L\""
one tech/page.tsx Tech techHead " lang=\"$L\""
one tech/frontend/page.tsx Frontend frontendHead " lang=\"$L\""
cat > "$D/tech/[branch]/words/page.tsx" <<P
import { wordLists, wordsHead, WordsIn, type Which } from "@/components/InLanguage";

export const dynamicParams = false;
export const generateStaticParams = () => wordLists("$L");
export const generateMetadata = wordsHead("$L");
export default function Page({ params }: Which) { return <WordsIn lang="$L" params={params} />; }
P
cat > "$D/layout.tsx" <<P
import { Speak } from "@/components/speak/$L";

export default function Layout({ children }: { children: React.ReactNode }) { return <Speak>{children}</Speak>; }
P
[ "$L" = hi ] || sed "s/hi-ui/$L-ui/; s/lang=\"hi\"/lang=\"$L\"/g; s/other hindi/other/" components/speak/hi.tsx > components/speak/$L.tsx
