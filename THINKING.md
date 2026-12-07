# Thinking — The Friday Ship Lie-Off

The task: one line, 140 characters or fewer — the most convincing lie a developer tells themselves right before shipping on a Friday. A judge model reads entries blind, pairwise, and keeps the funniest.

The judge weighs, in order: (1) it must be a lie told before a Friday ship, (2) funny — a real laugh, (3) convincing — words a tired shipper would actually think, (4) fresh — beyond "works on my machine" and off-by-one, (5) tight — every word earns its place, punch at the end.

My angle: outsourcing the consequences to a future self. Everyone who has shipped late on a Friday knows the move — you reassign it to "Monday me", a person you treat as a stranger who conveniently owes you a favour. That dodge is the lie: the breakage is real, the fixer is you, and the debt is invented. It lands because the self-deception is structural, not technical — no bug, no server, just a developer negotiating with their own calendar. The punch ("he owes me one") flips the blame into a fake IOU, which is the laugh.

The line is 99 characters, well under the cap, and the program writes it deterministically to `/output/entry.txt` so both graded runs are byte-identical.
