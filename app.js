/* =====================================================================
   ROOT PAPERCUT MANUAL — app.js
   Bilingual EN/FA, papercut aesthetic, custom cursor, particles,
   scroll reveals, magnetic CTAs, hex board, quizzes, dice, achievements
   ===================================================================== */

/* ---------- I18N dictionary (EN + FA) ---------- */
const I18N = {
en: {
  brand: "Root Manual", kWin: "You've awakened the woodland.",
  nav1: "Overview", nav2: "How to Play", nav3: "Factions", nav4: "Strategy",
  nav5: "Quirks", nav6: "Expansions", nav7: "Battle Map", nav8: "Glossary", nav9: "Tools",
  hEy: "An Asymmetric Woodland Wargame",
  hSub: "A fan-made papercut manual for the woodland wargame by Cole Wehrle. Every rule, every faction, every quirk — and the strategies that win tables.",
  hCta1: "▶ How to Play", hCta2: "★ The Factions", hCta3: "🎯 Tools",
  hTag: "Volume I",
  stat1: "Factions", stat2: "Victory Points", stat3: "Players", stat4: "Expansions",
  ovEy: "Volume I · The Big Picture",
  ovT: "A woodland war where no two players play the same game.",
  ovR: "ROOT belongs to a tiny genre: the <b>asymmetric wargame</b>. Four (or more) factions sit at one table, each with their own engine, win condition, and rulebook. They only collide when pieces meet.",
  ovL1: "Designed by", ovL1v: "Cole Wehrle · Leder Games · Illustrated by Kyle Ferrin",
  ovL2: "Players", ovL3: "Time", ovL4: "Ages",
  ovP1: 'The woodland is a shared map of clearings linked by paths, each with a suit (mouse, rabbit, fox) and slots for buildings. The player with the most warriors + buildings in a clearing <b>rules</b> it — and that\'s where battles, crafting, and dominance live. Four (or more) factions are locked in a messy political war of "might and right."',
  ovP2: "Everyone chases victory points, but no two factions score the same way — and defeating the current leader usually empowers someone else. The winner is whoever times a finishing push when no one else can stop them. It's a ruthless game of \"the enemy of my enemy,\" where table politics and reading the clock matter as much as tactics.",
  htEy: "Chapter 1", htT: "How a turn actually works.", htR: "Every faction — no matter how different — runs on the same skeleton: three phases per turn. The differences live <b>inside</b> these phases.",
  ph1n: "Phase 1", ph1t: "Birdsong", ph1py: "BIR-DSONG", ph1d: "The engine phase. Factions fuel up: Cats gain wood, Eyrie add to their Decree, Alliance spread sympathy, Vagabond refresh items.",
  ph2n: "Phase 2", ph2t: "Daylight", ph2py: "DAY-LITE", ph2d: "The main action phase. Craft, move, build, recruit, battle. Everything that changes the board happens here.",
  ph3n: "Phase 3", ph3t: "Evening", ph3py: "EEV-NING", ph3d: "Cleanup & growth. Score points (many factions), draw cards to hand limit, and prepare for next turn.",
  htW1: "How you WIN", htW1d: "Two ways. <b>(1) Race to 30 victory points</b> — the moment any player hits 30, they instantly win. <b>(2) Dominance cards</b>: four special cards, one per suit. From 10+ VP, a player may activate a dominance card to switch their private goal to \"control 3 clearings of this suit.\" Achieve it at the start of your Daylight and you win even without 30 points. <i>(2P games remove dominance cards.)</i>",
  htW2: "The Golden Rules", htW2d: "<b>Card text &gt; rules reference.</b> \"Cannot\" is absolute. Agreements between players are non-binding. The current-turn player resolves simultaneous effects. Hand counts are public. Cards stay face-up. Discard pile is searchable.",
  cmEy: "Chapter 2", cmT: "The shared skeleton every faction uses.", cmR: "Master these rules and 80% of the game clicks. The other 20% is your faction's quirk sheet.",
  cm1t: "Cards & Suits", cm1d: "Every card has a <b>suit</b>: fox 🦊, rabbit 🐇, mouse 🐭, or bird 🐦. Birds are <b>wild</b>. Cards have a crafting cost; match it with crafting pieces in clearings of that suit to gain items &amp; effects. Special cards: 5 <b>Ambush</b> and 4 <b>Dominance</b>.",
  cm2t: "Rule (Control)", cm2d: 'The <b>ruler</b> of a clearing is the player with the most warriors + buildings there. Tokens and the Vagabond pawn don\'t count. <b>Ties → nobody rules.</b> This shuts down moves, crafts, and builds. Veterans tie up enemy clearings to "deny rule."',
  cm3t: "Move", cm3d: "Move any warriors to an adjacent clearing. You must <b>rule the origin, destination, or both.</b> No movement limits — a piece can move multiple times in one turn. Rivers are paths only for the Riverfolk Company.",
  cm4t: "Battle", cm4d: "Choose a clearing where you have warriors and an enemy. Roll the two custom dice: <b>attacker takes the higher roll, defender the lower.</b> Defender may play an Ambush first for 2 free hits. Score <b>1 VP per enemy building or token removed</b> (never warriors).",
  cm5t: "Craft", cm5d: "Spend matching cards to activate <b>crafting pieces</b> (workshops, roosts, gardens) in clearings. Gains <b>items</b> (boots, swords, hammers, torches) or <b>persistent effects</b>, plus the card's VP.",
  cm6t: "Scoring & VP", cm6d: "Everyone gets 1 VP for removing an enemy building/token and VP from crafting. On top, <b>each faction has its own unique scoring engine</b>. Learn YOUR engine; track the race; time the push.",
  cm7t: "Birds are wild", cm7d: "Whenever a rule asks for cards \"of a suit,\" a bird stands in. Birds are the most flexible, fought-over cards in the deck — often the trigger of Eyrie turmoil.",
  cm8t: "Negotiation", cm8d: "Talk is free and <b>non-binding.</b> Threaten, promise, ally informally — but almost nothing is enforced (only the Vagabond's formal Coalition). Deal-making is a core skill.",
  cm9t: "Pieces", cm9d: "Limited pieces per faction. <b>Warriors</b> = battle strength; <b>Buildings</b> = permanent, score &amp; act; <b>Tokens</b> = one-shot or fragile. Removed pieces return to your supply. Run out of warriors, you can't field more.",
  faEy: "The Cast", faT: "Every faction is a different game.", faR: "Tap any card to open its full teach-sheet: identity, how it scores, its loop, and its quirks.",
  fAll: "All", fBase: "Base Game", fExp: "Expansions", fSearch: "Search factions…",
  stEy: "Chapter 3", stT: "Win the meta-game, not just the board.", stR: "Five universal rules of ROOT, then per-faction advice. The meta-principles first; the specifics second.",
  stU: "The 5 Universal Rules of ROOT",
  stUL: '<li>① <b>Keep the leader honest.</b> If someone runs away while everyone squabbles, they win.</li><li>② <b>Understand each faction\'s clock.</b> Some (Cats, Eyrie, Hundreds) explode early; others (Alliance, Lizard, Keepers) ramp late.</li><li>③ <b>Negotiate, but trust nothing.</b> Offer help, ask for help, promise — but remember it\'s all non-binding.</li><li>④ <b>Don\'t fight wars you can\'t win.</b> Removing warriors scores nothing. Attack where removing buildings/tokens scores or breaks an engine.</li><li>⑤ <b>Protect your engine, then your points.</b> Early: build your scoring engine and defend its key pieces. Late: calculate exact VP and force the ending.</li>',
  quEy: "Rules Gremlins", quT: "Quirks, edge cases, timing traps.", quR: 'The corner cases that trip every new player. The "oh, THAT\'s what that rule means" moments.',
  exEy: "Expansions", exT: "Four boxes. Infinite woodland.", exR: "Each adds two factions, a new map, and fresh dynamics. Recommended buy order follows.",
  ex1t: "The Riverfolk Expansion", ex1d: "Adds the <b>Riverfolk Company</b> (merchant otters who sell their services to other players) and the <b>Lizard Cult</b> (patient conversion engine), plus 3 new Vagabonds and the <b>Mechanical Marquise</b> automa for solo play.",
  ex1m1: "+2 Factions", ex1m2: "+3 Vagabonds", ex1m3: "Solo Mode",
  ex2t: "The Underworld Expansion", ex2d: "Adds the <b>Underground Duchy</b> (ministerial moles who tunnel and sway) and the <b>Corvid Conspiracy</b> (face-down plot tokens, bluffing), plus 2 new double-sided maps (mountain &amp; lake).",
  ex2m1: "+2 Factions", ex2m2: "+2 Maps",
  ex3t: "The Marauder Expansion", ex3d: "Adds the <b>Lord of the Hundreds</b> (boar warlord with snowballing warbands) and the <b>Keepers in Iron</b> (deer knights hunting lost Relics), plus more Vagabonds and the <b>Hirelings</b> system for variable player counts.",
  ex3m1: "+2 Factions", ex3m2: "Hirelings",
  ex4t: "Clockwork & Solo Play", ex4d: "<b>Clockwork Expansion</b> lets you play solo or co-op against automa opponents. <b>Hirelings</b> (Marauder) add semi-cooperative mercenary pieces for 2–3 player games that would otherwise feel thin.",
  ex4m1: "Solo / Co-op", ex4m2: "Variable Count",
  mapEy: "The Board", mapT: "The Autumn map.", mapR: "A faithful, hand-cut rendition of the standard Autumn map from the base game: twelve clearings, three suits, a river, three forest patches, and the starting pieces of every faction. Click any clearing to see what's there.", mapR2: "Click any clearing on the board to see its suit, what's there at setup, and any notes about it.", mapIdle: "Click a clearing to inspect it.", mapSetup: "Setup", mapS1: "The Marquise starts with sawmill, workshop, and recruiter in three of the bottom clearings, plus 6 warriors and 8 wood.", mapS2: "The Eyrie starts with 3 roosts, 20 warriors, and 0 cards. Players draft the Decree on their first turn.", mapS3: "The Woodland Alliance starts with 0 warriors and 1 sympathy, hidden in a random clearing. They earn a second sympathy in setup.", mapS4: "The Vagabond starts in a random forest clearing, on the board, with no items but with 3 quest cards in hand.", mapS5: "3 random clearings start with ruins (only the Vagabond can loot them).",
  glEy: "Speak Woodland", glT: "Glossary of terms.", glR: "Every term a teaching table gets asked. Search or scroll.",
  glSearch: "Type a word… e.g. ambush, decree, sympathy",
  tlEy: "Tools", tlT: "Teaching & play tools.", tlR: "Five interactive helpers: rules quiz, faction personality quiz, turn checklist, dice roller, and an achievements system.",
  tool1t: "Rules Quiz", tool1d: "10 questions on the core rules with instant feedback and a score. Test yourself or your students.", tool1b: "Start Quiz →",
  tool2t: '"Which Faction Are You?" Quiz', tool2d: "Answer 5 gut-feeling questions and find the faction whose personality matches yours.", tool2b: "Find Out →",
  tool3t: "Battle Dice Roller", tool3d: "Roll the two custom ROOT dice. Higher roll = attacker hits, lower = defender hits. Includes Ambush.", tool3b: "Roll Dice →",
  tool4t: "Achievements", tool4d: "Unlock achievements as you explore the manual. Click sections, take quizzes, change themes, and more.", tool4b: "View All →",
  rulesQuizTitle: "🎓 Rules Quiz", rulesQuizSub: "10 questions, instant feedback, your score at the end.",
  factionQuizTitle: "🦊 Which Faction Are You?", factionQuizSub: "Answer honestly. No wrong answers — only woodland personalities.",
  diceTitle: "🎲 Battle Dice Roller", diceSub: "Roll the two custom ROOT dice. See the outcome of a battle round.",
  diceStart: "Click the dice to roll", rollBtn: "Roll!", ambushBtn: "+ Ambush (2 hits)",
  achTitle: "🏅 Achievements", achSub: "Earn these by exploring the manual.", achSub2: "unlocked.",
  helperTitle: "📋 Turn Helper Checklist", helperSub: "Tick off each step as your group works through a turn. Refresh to reset.",
  next: "Next →", retryQuiz: "Try Again",
  mClose: "Close",
  /* faction modal keys */
  "f.m.name": "Marquise de Cat", "f.m.sub": "Base Game · Builder", "f.m.diff": "★★☆☆☆", "f.m.d": "The industrial occupier. Score points by building workshops, sawmills, and recruiters, driven by a wood economy. Early board dominance, but brittle and reactive.",
  "f.m.loop1": "Build a dense cluster of matching buildings early — each one you add scores more.",
  "f.m.loop2": "Defend your sawmills; lose the wood chain and the engine stalls.",
  "f.m.score": "Score by building: each workshop/sawmill/recruiter is worth more the more you build.",
  "f.m.q": "Field Hospitals: losing warriors can return them next Birdsong — your 'dead' troops resurrect.",
  "f.e.name": "Eyrie Dynasties", "f.e.sub": "Base Game · Decree", "f.e.diff": "★★★☆☆", "f.e.d": "Proud bird empire. Commit cards to a growing Decree each turn and MUST obey it — build roosts for points. Powerful momentum, but one slip = turmoil and a reset.",
  "f.e.loop1": "Add cards to the Decree and obey every column left-to-right without fail.",
  "f.e.loop2": "Build roosts; score VP for each roost you rule at Evening.",
  "f.e.score": "Score roosts you rule at Evening; momentum snowballs as the Decree grows.",
  "f.e.q": "Turmoil: lose 1 VP per bird card in your Decree, then reset — plan the reset.",
  "f.a.name": "Woodland Alliance", "f.a.sub": "Base Game · Insurgent", "f.a.diff": "★★★☆☆", "f.a.d": "Guerrilla rebels. Spread sympathy tokens that quietly score points, then revolt into bases to spawn guerrilla warriors. Slow burn, explosive comeback.",
  "f.a.loop1": "Spread sympathy tokens quietly for steady points.",
  "f.a.loop2": "Gather supporters (cards) to fuel revolts.",
  "f.a.score": "Score by spreading sympathy and revolting; guerrilla warriors make bases stand.",
  "f.a.q": "Attacks on your sympathy give you supporters — getting hit can help you.",
  "f.v.name": "The Vagabond", "f.v.sub": "Base Game · Adventurer", "f.v.diff": "★★☆☆☆", "f.v.d": "A lone trash panda playing his own quest game. Explores ruins, crafts items, slays and befriends. Single pawn, sword & boot economy, and the Coalition power.",
  "f.v.loop1": "Craft items and explore ruins to arm yourself.",
  "f.v.loop2": "Complete quests for VP and extra items.",
  "f.v.score": "Score quests, crafting, and 'helping' other factions.",
  "f.v.q": "Your pawn is never removed — when items run out you must Rest a whole turn.",
  "f.l.name": "Lizard Cult", "f.l.sub": "Riverfolk · Converter", "f.l.diff": "★★★★☆", "f.l.d": "Weird, patient cult. Turn your warriors into acolytes, build sacred gardens, and score from discards and converted clearings. Slow, strange, surprisingly strong.",
  "f.l.loop1": "Convert discarded pieces into acolytes on your board.",
  "f.l.loop2": "Place gardens in clearings you rule and score them at Evening.",
  "f.l.score": "Score gardens each Evening by suit; conversions also yield points.",
  "f.l.q": "Your 'enlightened' warriors become acolytes when removed — killing them fuels you.",
  "f.r.name": "Riverfolk Company", "f.r.sub": "Riverfolk · Merchant", "f.r.diff": "★★★★★", "f.r.d": "The otter merchant guild. Sells card draws, warriors, and mercenary actions to OTHER players for funds, then turns funds into trade posts and victory points.",
  "f.r.loop1": "Sell services to other players for funds.",
  "f.r.loop2": "Spend funds to establish trade posts that score VP.",
  "f.r.score": "Score from trade posts and 1 VP per 2 funds each Birdsong.",
  "f.r.q": "The Vagabond can NEVER buy your mercenaries — a subtle, thematic rule.",
  "f.d.name": "Underground Duchy", "f.d.sub": "Underworld · Politicians", "f.d.diff": "★★★☆☆", "f.d.d": "The mole royals. Tunnel everywhere underground, sway and dismiss ministers for actions, and build a powerful engine. Flexible but needs careful minister management.",
  "f.d.loop1": "Sway ministers to gain repeated actions.",
  "f.d.loop2": "Use tunnels to emerge in connected clearings anywhere.",
  "f.d.score": "Score by building and by swaying ministers.",
  "f.d.q": "Ministers are limited; losing swaying tempo to exile hurts your engine.",
  "f.c.name": "Corvid Conspiracy", "f.c.sub": "Underworld · Bluffers", "f.c.diff": "★★★★☆", "f.c.d": "Prankster magpies. Place face-down plot tokens (bombs, snares, extortions, raids) and score when opponents trigger or flip them. Bluffing and chaos queens.",
  "f.c.loop1": "Place face-down plot tokens (Bomb, Snare, Extortion, Raid).",
  "f.c.loop2": "Opponents must gamble — flip or risk the bombs going off.",
  "f.c.score": "Score for plots being resolved/removed and for extortion.",
  "f.c.q": "Bluff: a face-down plot reads whatever you want.",
  "f.h.name": "Lord of the Hundreds", "f.h.sub": "Marauder · Warlord", "f.h.diff": "★★★☆☆", "f.h.d": "The boar warlord. Fields massive warbands that score for their size, with a personal Lord token. Aggressive, snowbally, and unstoppable if unchecked.",
  "f.h.loop1": "Field large warbands that score for their size.",
  "f.h.loop2": "Your Lord token battles relentlessly against enemies.",
  "f.h.score": "Score for warband size and board presence.",
  "f.h.q": "You peak mid-game — go big early before opponents stabilize.",
  "f.k.name": "Keepers in Iron", "f.k.sub": "Marauder · Relic Hunters", "f.k.diff": "★★★★★", "f.k.d": "Deer knights hunting lost Relics. Place Relic tokens, devote retainers to guard them, and score for wielded Relics. Brilliant and demanding, with a harsh recall tempo.",
  "f.k.loop1": "Place Relic tokens and devote retainers to guard them.",
  "f.k.loop2": "Score each Evening for every Relic you currently wield.",
  "f.k.score": "Score for each Relic under a retainer at Evening.",
  "f.k.q": "Pieces are limited and tempo is brutal — over-extending costs you dearly.",
  /* strategy accordion */
  "st.m.t": "Marquise de Cat", "st.m.d": "<b>Build tall, don't overextend.</b> The more of a building you have, the more it pays — so stack matching buildings. Hoard wood, defend your sawmills, and remember Field Hospitals keep your warriors coming back. Punish anyone who tries to swipe your clearings early, because your tempo is your whole game.",
  "st.e.t": "Eyrie Dynasties", "st.e.d": "<b>Momentum is everything.</b> The Decree is a promise. Plan two or three turns ahead so your required actions stay legal. Prefer bird cards as wildcards, and don't over-stuff risky columns (Build runs out of spots quick). Accept that a <b>controlled turmoil</b> is sometimes the smartest move — lose a few VP now to reset your hand.",
  "st.a.t": "Woodland Alliance", "st.a.d": "<b>Fragile early, explosive late.</b> Start with almost nothing and grow through sympathy tokens (score VP, make you hated) and revolts that turn sympathy into bases + a swarm of guerrilla warriors. Stay patient, hoard cards, and strike at the right moment.",
  "st.v.t": "Vagabond", "st.v.d": "<b>Adventure economy.</b> You're the kingmaker. Craft, quest, explore ruins — and do errands for other players to score points. Be careful who you help: helping the leader helps them win. Your items are your power, so guard your crafted arsenal and know when to go Hostile vs. stay friendly.",
  "st.l.t": "Lizard Cult", "st.l.d": "<b>Patience, conversion, gardens.</b> You convert the discarded pieces of others into your acolytes. Gardens score, but once placed they stay put — pick clearings the big powers won't fight over. The cult rewards curiosity and patience; convert your enemies' own momentum into your score.",
  "st.r.t": "Riverfolk Company", "st.r.d": "<b>Everyone's friend (for a price).</b> You play the economy. Guide other factions to hire your warriors and buy your services, then spend your funds to power your own actions. It's a balancing act: you need other players to do well enough to pay you, but not so well they run away with the game.",
  "st.d.t": "Underground Duchy", "st.d.d": "<b>Ministerial engine, tunnel mobility.</b> You sway ministers to unlock actions and tunnel through the board. Early expansion into clearings nobody expects gives you the reach; your sway/exile loop keeps you flexible. Guard your ministers — losing a swindled minister costs you tempo.",
  "st.c.t": "Corvid Conspiracy", "st.c.d": "<b>Bluffing and plots.</b> Your plots (face-down tokens) are the game: Bomb 💣, Snare 🪤, Extortion 🪙, Raid ⚔️. Score by revealing plots and forcing opponents to guess. Your edge is information and bluff; keep your hand close and your plots guarded.",
  "st.h.t": "Lord of the Hundreds", "st.h.d": "<b>The snowballing horde.</b> Your warbands (warrior groups) score for their board presence and your Lord token battles relentlessly. You're THE aggressor. Go big early. You peak mid-game; knock out engines before you fade, use the Lord to press.",
  "st.k.t": "Keepers in Iron", "st.k.d": "<b>Relic tempo.</b> Deer knights hunting lost Relics. Place Relic tokens, devote retainers to guard them, and score for wielded Relics. Keep Relic-holding clearings defended. If opponents dismantle your retainers, re-devote fast. Stay lean and score.",
  /* quirks */
  q1t: "Birds are wild — but NOT for crafting cost", q1d: "The most common beginner trap: a bird card counts as any suit for spending/matching, BUT when you craft it, the bird's own crafting cost is the only thing that matters. Birds make OTHER cards flexible.",
  q2t: "Rule is warriors + buildings — ties mean NOBODY rules", q2d: "Tokens and the Vagabond pawn never count toward rule. If two players tie for most pieces, NEITHER rules — which shuts down moves, crafts, and builds. Veterans tie up enemy clearings to \"deny rule.\"",
  q3t: "You score for buildings & tokens removed, NEVER warriors", q3d: "A 1-VP-per-building/token rule that never applies to warriors. Battles over pure warrior counts are usually wasteful — the opponent just reraises them from supply.",
  q4t: "The defender chooses WHICH pieces get hit", q4d: "After rolls, the defender picks which of their own pieces die (warriors first, then buildings/tokens). So a defender can always protect a precious building by sacrificing warriors.",
  q5t: "Ambush happens BEFORE the dice — and can be foiled", q5d: "Ambush deals 2 instant hits before combat rolls. But if the attacker ALSO plays a matching ambush they \"foil\" it — cancel the defender's (defender still discards theirs).",
  q6t: "Eyrie turmoil punishes bird cards", q6d: "On turmoil the Eyrie lose 1 VP PER bird card in their Decree (including Loyal Viziers). A Decree stuffed with birds gives explosive actions but a huge turmoil penalty.",
  q7t: "The Vagabond's pawn is NEVER removed", q7d: "You can't be killed off the board. Instead your resources are USED items — when you run out you must \"Rest\" (a whole turn) to refresh them. Your item economy IS your health bar.",
  q8t: "Buildings need slots — you can't build in a full clearing", q8d: "Each clearing has finite slots (white boxes); ruins fill slots until the Vagabond loots them. Overbuilding blocks future builds — denying a key clearing's slot is a real tactic.",
  q9t: "Deals are NON-BINDING — nothing is enforced", q9d: "You can promise anything. The only real alliance is the Vagabond's Coalition. Trust, betrayal, and table talk are fair game — veterans exploit this ruthlessly.",
  q10t: "Dominance wins ignore the score track", q10d: 'A dominance card (from 10+ VP) replaces your goal with "control 3 clearings of this suit" at the START of your Daylight. While active you can\'t score normally. Other players can STEAL an available dominance card from the map.',
  q11t: "Riverfolk funds & the mercenary rule", q11d: "The Riverfolk refill their Payments box automatically when empty. And the Vagabond can NEVER buy Riverfolk mercenaries. Subtle, thematic, and easily forgotten at the table.",
  q12t: "Lizard warriors are \"enlightened\" — killing them feeds the Cult", q12d: "Opponents removing a Lizard warrior converts it into an Acolyte on the Cult board instead of removing it — literally fueling their spells.",
  /* turn helper */
  h1t: "Birdsong — fuel the engine", h1d: "Recruit, craft, draw, sympathy, etc. (faction-specific)",
  h2t: "Daylight — plan your actions", h2d: "Craft / Move / Battle / Build — check rule & targets",
  h3t: "Score your VP", h3d: "Buildings, roosts, sympathy, quests, crafted items, removals.",
  h4t: "Draw / discard to hand limit", h4d: "Usually up to 5 cards at Evening.",
  h5t: "Check dominance / coalition", h5d: "Any alternative win conditions active?",
  h6t: "Pass clockwise", h6d: "Next player begins their Birdsong.",
  h7t: "Leader check", h7d: "Who's at the VP lead? Table reacts if needed.",
  h8t: "Someone at 30+? They win", h8d: "Otherwise continue. (Or dominance achieved at Daylight start.)",
  /* achievements */
  a1t: "First Steps", a1d: "Visit any section",
  a2t: "Light Reader", a2d: "Scroll to the bottom of the page",
  a3t: "Theme Switcher", a3d: "Change the theme",
  a4t: "Polyglot", a4d: "Switch the language",
  a5t: "Quiz Master", a5d: "Score 8/10 or higher on the Rules Quiz",
  a6t: "Dice Roller", a6d: "Roll the battle dice",
  a7t: "Cartographer", a7d: "Click 5+ clearings on the map",
  a8t: "Faction Finder", a8d: "Complete the Which Faction Are You? quiz",
  /* footer */
  fMeta: "Fan-Made · Educational · English & فارسی",
  fDisc: "This is an unofficial, fan-made teaching manual. ROOT is designed by Cole Wehrle, published by Leder Games, illustrated by Kyle Ferrin. The authoritative rules are in The Law of Root. Buy the game at ledergames.com. This manual exists for education and love of the craft.",
},
fa: {
  brand: "راهنمای روت", kWin: "شما جنگل را بیدار کردید.",
  nav1: "نمای کلی", nav2: "چطور بازی کنیم", nav3: "جناح‌ها", nav4: "استراتژی",
  nav5: "نکات عجیب", nav6: "گسترش‌ها", nav7: "نقشه نبرد", nav8: "واژه‌نامه", nav9: "ابزارها",
  hEy: "یک بازی جنگی نامتقارن جنگلی",
  hSub: "یک راهنمای پاپیکاتِ هواداری برای بازی جنگی جنگلی اثر کول ورله. هر قانون، هر جناح، هر نکته عجیب — و استراتژی‌هایی که میز را می‌برند.",
  hCta1: "▶ چطور بازی کنیم", hCta2: "★ جناح‌ها", hCta3: "🎯 ابزارها",
  hTag: "جلد اول",
  stat1: "جناح", stat2: "امتیاز پیروزی", stat3: "بازیکن", stat4: "گسترش",
  ovEy: "جلد اول · تصویر بزرگ",
  ovT: "جنگی در جنگل که هیچ دو بازیکنی بازی یکسانی نمی‌کنند.",
  ovR: "روت به ژانر کوچکی تعلق دارد: <b>بازی جنگی نامتقارن</b>. چهار (یا بیشتر) جناح دور یک میز می‌نشینند، هرکدام با موتور، شرط پیروزی و قوانین خودشان. فقط وقتی قطعات به هم می‌رسند برخورد می‌کنند.",
  ovL1: "طراح", ovL1v: "کول ورله · لِدِر گیمز · تصویرگری کایل فرین",
  ovL2: "بازیکن", ovL3: "زمان", ovL4: "سن",
  ovP1: 'جنگل یک نقشه مشترک از محوطه‌های متصل به مسیرهاست، هرکدام با یک خال (موش، خرگوش، روباه) و اسلات برای ساختمان. بازیکنی که بیشترین جنگجو + ساختمان در یک محوطه دارد <b>حاکم</b> است — و اینجاست که نبرد، ساخت، و تسلط رخ می‌دهد. چهار (یا بیشتر) جناح در یک جنگ سیاسی بهم‌ریخته برای «قدرت و حق» گرفتار شده‌اند.',
  ovP2: 'همه دنبال امتیاز پیروزی‌اند، اما هیچ دو جناحی شبیه هم امتیاز نمی‌گیرند — و شکست دادن رهبر فعلی معمولاً بازیکن دیگری را قوی‌تر می‌کند. برنده کسی است که یک فشار پایانی را در زمانی بزند که هیچ‌کس نمی‌تواند متوقفش کند. این یک بازی بی‌رحمانه از «دشمنِ دشمنِ من» است.',
  htEy: "فصل ۱", htT: "یک نوبت واقعاً چطور کار می‌کند.", htR: "هر جناح — حتی کاملاً متفاوت — روی یک اسکلت یکسان می‌چرخد: سه فاز در هر نوبت. تفاوت‌ها <b>داخل</b> این فازهاست.",
  ph1n: "فاز ۱", ph1t: "بردسانگ", ph1py: "BIR-DSONG", ph1d: "فاز موتور. جناح‌ها سوخت می‌گیرند: که‌ت‌ها چوب، اِیری‌ها فرمان، اتحاد همدلی، واگاباند آیتم.",
  ph2n: "فاز ۲", ph2t: "دی‌لایت", ph2py: "DAY-LITE", ph2d: "فاز اصلی عمل. ساخت، حرکت، بنا، سربازگیری، نبرد. هر چیزی که صفحه را عوض می‌کند اینجاست.",
  ph3n: "فاز ۳", ph3t: "ایونینگ", ph3py: "EEV-NING", ph3d: "پاکسازی و رشد. امتیاز بگیر، تا حد دست کارت بکش، برای نوبت بعد آماده شو.",
  htW1: "چطور می‌بری", htW1d: 'دو راه. <b>(۱) مسابقه به ۳۰ امتیاز</b> — لحظه‌ای که بازیکنی به ۳۰ برسد فوراً برنده می‌شود. <b>(۲) کارت‌های دومیننس</b>: چهار کارت ویژه، یکی برای هر خال. از ۱۰+ امتیاز، می‌توانی دومیننس را فعال کنی تا هدف خصوصی‌ات «کنترل ۳ محوطه از این خال» شود. اگر در شروع دی‌لایت به آن برسی حتی بدون ۳۰ امتیاز برنده می‌شوی. <i>(در ۲ نفره دومیننس حذف می‌شود.)</i>',
  htW2: "قوانین طلایی", htW2d: "<b>متن کارت &gt; قوانین.</b> «نمی‌تواند» مطلق است. توافقات بین بازیکنان الزام‌آور نیست. بازیکن نوبت فعلی اثرات هم‌زمان را حل می‌کند. تعداد دست علنی است. کارت‌ها رو به بالا می‌ماند. پُرت دورریختنی‌ها قابل جست‌وجوست.",
  cmEy: "فصل ۲", cmT: "اسکلت مشترکی که هر جناح استفاده می‌کند.", cmR: "اگر به این قوانین مسلط شوی ۸۰٪ بازی رمزگشایی می‌شود. ۲۰٪ بقیه برگه نکات عجیب جناح خودت است.",
  cm1t: "کارت‌ها و خال‌ها", cm1d: "هر کارت یک <b>خال</b> دارد: روباه 🦊، خرگوش 🐇، موش 🐭 یا پرنده 🐦. پرنده‌ها <b>وحشی</b> هستند. کارت‌ها هزینه ساخت دارند؛ با قطعات ساخت در محوطه‌های هم‌خال تطبیق بده تا آیتم و اثر بگیری. کارت‌های ویژه: ۵ <b>کمین</b> و ۴ <b>دومیننس</b>.",
  cm2t: "حکومت (کنترل)", cm2d: '<b>حاکم</b> یک محوطه بازیکنی است که بیشترین جنگجو + ساختمان را آن‌جا دارد. توکن‌ها و مهره واگاباند به حساب نمی‌آیند. <b>تساوی → هیچ‌کس حاکم نیست.</b> این حرکت، ساخت و بنا را می‌بندد. حرفه‌ای‌ها محوطه دشمن را تساوی می‌کنند تا «حکومت را سلب کنند».',
  cm3t: "حرکت", cm3d: "هر تعداد جنگجو را به محوطه مجاور ببر. باید <b>حاکم مبدأ، مقصد یا هر دو</b> باشی. محدودیت حرکت نیست. رودخانه‌ها فقط برای شرکت ریورفالک مسیر محسوب می‌شوند.",
  cm4t: "نبرد", cm4d: "محوطه‌ای را انتخاب کن که آن‌جا جنگجو و دشمن داری. دو تاس را بنداز: <b>مهاجم عدد بزرگ‌تر، مدافع عدد کوچک‌تر.</b> مدافع می‌تواند اول کمین بزند برای ۲ ضربه رایگان. <b>۱ امتیاز به ازای هر ساختمان/توکن دشمن</b> حذف‌شده (هرگز جنگجو).",
  cm5t: "ساخت", cm5d: "کارت‌های هم‌خال را خرج کن تا <b>قطعات ساخت</b> (کارگاه، لانه، باغ) را فعال کنی. <b>آیتم</b> (چکمه، شمشیر، چکش، مشعل) یا <b>اثر ماندگار</b> می‌دهد به‌علاوه امتیاز کارت.",
  cm6t: "امتیاز و VP", cm6d: "همه برای حذف ساختمان/توکن دشمن ۱ امتیاز می‌گیرند. <b>هر جناح موتور امتیازگیری مخصوص خودش</b> را دارد. موتورت را یاد بگیر، مسابقه را دنبال کن، فشار پایانی را بزن.",
  cm7t: "پرنده‌ها وحشی‌اند", cm7d: "هر وقت قانون کارت «از یک خال» بخواهد، پرنده جایگزین می‌شود. پرنده‌ها انعطاف‌پذیرترین و پررقابت‌ترین کارت‌های دک هستند — اغلب محرک آشوب اِیری.",
  cm8t: "مذاکره", cm8d: "حرف زدن رایگان و <b>غیرالزام‌آور</b> است. تهدید، وعده، اتحاد غیررسمی — اما تقریباً هیچ‌چیز اجباری نیست (فقط Coalition واگاباند). مذاکره یک مهارت اصلی است.",
  cm9t: "قطعات", cm9d: "قطعات هر جناح محدود است. <b>جنگجو</b> = قدرت نبرد؛ <b>ساختمان</b> = دائمی، امتیاز و عمل؛ <b>توکن</b> = یک‌بار مصرف یا شکننده. قطعه حذف‌شده به منبع برمی‌گردد.",
  faEy: "بازیگران", faT: "هر جناح یک بازی متفاوت است.", faR: "روی هر کارت بزن تا برگه آموزش کاملش باز شود.",
  fAll: "همه", fBase: "بازی اصلی", fExp: "گسترش‌ها", fSearch: "جستجوی جناح…",
  stEy: "فصل ۳", stT: "متاگیم را ببر، نه فقط صفحه را.", stR: "۵ قانون جهانی روت، بعد توصیه جناح‌به‌جناح.",
  stU: "۵ قانون جهانی روت",
  stUL: '<li>① <b>رهبر را تحت فشار نگه دار.</b> اگر کسی فرار کند در حالی که بقیه دعوا می‌کنند، او می‌برد.</li><li>② <b>ساعت هر جناح را بفهم.</b> بعضی (که‌ت، اِیری، صدها) زود منفجر می‌شوند؛ بعضی (اتحاد، مارمولک، نگهبانان) دیر.</li><li>③ <b>مذاکره کن، اما به هیچ‌چیز اعتماد نکن.</b> وعده بده، کمک بخواه — اما یادت باشد همه غیرالزامی است.</li><li>④ <b>جنگی را که نمی‌توانی ببری شروع نکن.</b> حذف جنگجو امتیاز ندارد. فقط جایی حمله کن که ساختمان/توکن حذف شود یا موتور دشمن بشکند.</li><li>⑤ <b>اول موتورت را محافظت کن، بعد امتیازت.</b> اوایل موتور بساز و قطعات کلیدی‌اش را دفاع کن. اواخر دقیق VP را حساب کن و پایان را تحمیل کن.</li>',
  quEy: "اپس‌وخوردهای قوانین", quT: "نکات عجیب، حالت‌های مرزی، تله‌های زمان‌بندی.", quR: 'حالت‌هایی که هر بازیکن جدید را می‌اندازد. لحظه‌های «آها، پس این قانون یعنی این».',
  exEy: "گسترش‌ها", exT: "چهار جعبه. جنگل بی‌نهایت.", exR: "هرکدام دو جناح، یک نقشه جدید، و دینامیک تازه اضافه می‌کند.",
  ex1t: "گسترش ریورفالک", ex1d: "شرکت <b>ریورفالک</b> (سمورهای بازرگان که خدمات خود را به دیگران می‌فروشند) و <b>فرقه مارمولک</b> (موتور تبدیل صبور) را اضافه می‌کند، به‌علاوه ۳ واگاباند جدید و <b>مارکیز مکانیکی</b> برای تک‌نفره.",
  ex1m1: "+۲ جناح", ex1m2: "+۳ واگاباند", ex1m3: "حالت تک‌نفره",
  ex2t: "گسترش آندرورلد", ex2d: "<b>دوکنشین زیرزمینی</b> (موش‌های وزیری که تونل می‌زنند و عوض می‌کنند) و <b>توطئه کوروید</b> (توکن‌های نقشه رو به پایین، بلوف) را اضافه می‌کند، به‌علاوه ۲ نقشه دوطرفه جدید.",
  ex2m1: "+۲ جناح", ex2m2: "+۲ نقشه",
  ex3t: "گسترش ماردِر", ex3d: "<b>ارباب صدها</b> (گراز جنگ‌سالار با دسته‌های برف‌گلوله‌ای) و <b>نگهبانان آهنین</b> (شوالیه‌های گوزن شکارچی یادگار) را اضافه می‌کند، به‌علاوه واگاباندهای بیشتر و سیستم <b>Hirelings</b>.",
  ex3m1: "+۲ جناح", ex3m2: "Hirelings",
  ex4t: "Clockwork و تک‌نفره", ex4d: "<b>Clockwork</b> تک‌نفره/مشارکتی در برابر اتوماتا را ممکن می‌کند. <b>Hirelings</b> مزدورهای نیمه‌مشارکتی برای بازی‌های ۲–۳ نفره که در غیر این صورت نازک می‌شوند.",
  ex4m1: "تک‌نفره/مشارکتی", ex4m2: "تعداد متغیر",
  mapEy: "صفحه بازی", mapT: "نقشه پاییزی.", mapR: "یک بازسازی دست‌ساز وفادار از نقشه استاندارد پاییز بازی اصلی: دوازده محوطه، سه خال، یک رودخانه، سه تکه جنگل، و قطعات شروع هر جناح. روی هر محوطه کلیک کن تا ببینی چه چیزی آنجاست.", mapR2: "روی هر محوطه روی نقشه کلیک کن تا خال، آیتم‌های شروع، و نکاتش را ببینی.", mapIdle: "برای بررسی روی محوطه کلیک کن.", mapSetup: "آماده‌سازی", mapS1: "مارکیز با کارخانه چوب‌بری، کارگاه و سربازخانه در سه محوطه پایین، به‌علاوه ۶ جنگجو و ۸ چوب شروع می‌کند.", mapS2: "اِیری با ۳ لانه، ۲۰ جنگجو و ۰ کارت شروع می‌کند. بازیکنان فرمان را در نوبت اولشان انتخاب می‌کنند.", mapS3: "اتحاد جنگل با ۰ جنگجو و ۱ همدلی شروع می‌کند، در یک محوطه تصادفی پنهان. در آماده‌سازی یک همدلی دوم می‌گیرند.", mapS4: "واگاباند در یک محوطه جنگلی تصادفی، روی صفحه، بدون آیتم اما با ۳ کارت کوئست در دست شروع می‌کند.", mapS5: "۳ محوطه تصادفی با خرابه شروع می‌کنند (فقط واگاباند می‌تواند غارتشان کند).",
  glEy: "زبان جنگل", glT: "واژه‌نامه اصطلاحات.", glR: "هر اصطلاحی که سر میز آموزش می‌پرسند.",
  glSearch: "یک کلمه بنویس… مثلاً کمین، فرمان، همدلی",
  tlEy: "ابزارها", tlT: "ابزارهای آموزش و بازی.", tlR: "پنج ابزار تعاملی: کوئیز قوانین، کوئیز شخصیت، چک‌لیست نوبت، تاس‌نورد نبرد، و سیستم دستاوردها.",
  tool1t: "کوئیز قوانین", tool1d: "۱۰ سوال روی قوانین اصلی با بازخورد فوری و امتیاز.", tool1b: "شروع کوئیز ←",
  tool2t: "«تو کدام جناح هستی؟»", tool2d: "به ۵ سوال احساسی جواب بده و جناحی را پیدا کن که شخصیتش شبیه توست.", tool2b: "بفهم ←",
  tool3t: "تاس‌نورد نبرد", tool3d: "دو تاس روت بنداز. عدد بزرگ‌تر = ضربه مهاجم، کوچک‌تر = ضربه مدافع. شامل کمین.", tool3b: "تاس بنداز ←",
  tool4t: "دستاوردها", tool4d: "با کاوش در راهنما دستاورد باز کن. روی بخش‌ها کلیک کن، کوئیز بده، تم عوض کن، و بیشتر.", tool4b: "همه ←",
  rulesQuizTitle: "🎓 کوئیز قوانین", rulesQuizSub: "۱۰ سوال، بازخورد فوری، امتیازت در آخر.",
  factionQuizTitle: "🦊 تو کدام جناح هستی؟", factionQuizSub: "صادقانه جواب بده. جواب غلط وجود ندارد.",
  diceTitle: "🎲 تاس‌نورد نبرد", diceSub: "دو تاس روت بنداز. نتیجه یک دور نبرد را ببین.",
  diceStart: "برای تاس انداختن روی تاس کلیک کن", rollBtn: "تاس!", ambushBtn: "+ کمین (۲ ضربه)",
  achTitle: "🏅 دستاوردها", achSub: "با کاوش در راهنما این‌ها را کسب کن.", achSub2: "باز شد.",
  helperTitle: "📋 چک‌لیست نوبت", helperSub: "هر قدم را با پیشروی گروهت تیک بزن. برای ریست رفرش کن.",
  next: "بعدی ←", retryQuiz: "دوباره",
  mClose: "بستن",
  "f.m.name": "مارکیز د که‌ت", "f.m.sub": "بازی اصلی · سازنده", "f.m.diff": "★★☆☆☆", "f.m.d": "اشغالگر صنعتی. با ساختن کارگاه، کارخانه چوب‌بری و سربازخانه امتیاز می‌گیرد، با اقتصاد چوب. در ابتدا کنترل زیادی دارد ولی شکننده و واکنشی است.",
  "f.m.loop1": "یک خوشه متراکم از ساختمان‌های هم‌نوع بساز — هرکدام که اضافه کنی امتیاز بیشتر می‌دهد.",
  "f.m.loop2": "چوب‌بری‌هایت را دفاع کن؛ زنجیره چوب را از دست بدهی موتور می‌خوابد.",
  "f.m.score": "با ساختن امتیاز بگیر: هر کارگاه/چوب‌بری/سربازخانه هرچه بیشتر بسازی ارزشش بیشتر است.",
  "f.m.q": "Field Hospitals: جنگجوهای از دست رفته می‌توانند بردسانگ بعد برگردند — سربازهای «مرده»ات زنده می‌شوند.",
  "f.e.name": "سلسله اِیری", "f.e.sub": "بازی اصلی · فرمان", "f.e.diff": "★★★☆☆", "f.e.d": "امپراتوری پرنده مغرور. هر نوبت کارت به فرمان اضافه می‌کند و باید اطاعت کند — برای امتیاز لانه می‌سازد. حرکت قوی، اما یک لغزش = آشوب و بازنشانی.",
  "f.e.loop1": "کارت به فرمان اضافه کن و هر ستون را بدون خطا اجرا کن.",
  "f.e.loop2": "لانه بساز؛ برای هر لانه‌ای که در ایونینگ حکومت می‌کنی امتیاز بگیر.",
  "f.e.score": "برای لانه‌های تحت حکومت در ایونینگ امتیاز بگیر؛ با رشد فرمان شتاب می‌گیری.",
  "f.e.q": "آشوب: به ازای هر کارت پرنده فرمان ۱ امتیاز از دست می‌دهی و ریست می‌شوی — ریست را برنامه‌ریزی کن.",
  "f.a.name": "اتحاد جنگل", "f.a.sub": "بازی اصلی · شورشی", "f.a.diff": "★★★☆☆", "f.a.d": "شورشیان چریکی. توکن همدلی پخش می‌کنند که آرام امتیاز می‌دهد، بعد «شورش» به پایگاه تبدیل می‌شود. شروع کند، بازگشت انفجاری.",
  "f.a.loop1": "توکن همدلی را آرام پخش کن برای امتیاز پیوسته.",
  "f.a.loop2": "حامی (کارت) جمع کن تا شورش را بسوزانی.",
  "f.a.score": "با پخش همدلی و شورش امتیاز بگیر؛ چریک‌ها پایگاه را مقاوم می‌کنند.",
  "f.a.q": "حمله به همدلی‌ات حامی می‌دهد — خوردن ضربه می‌تواند به نفعت باشد.",
  "f.v.name": "واگاباند", "f.v.sub": "بازی اصلی · ماجراجو", "f.v.diff": "★★☆☆☆", "f.v.d": "یک راکون تنها که بازی کوئست خودش را می‌کند. خرابه‌ها را غارت می‌کند، آیتم می‌سازد، می‌کشد و دوست می‌شود.",
  "f.v.loop1": "آیتم بساز و خرابه‌ها را غارت کن تا مسلح شوی.",
  "f.v.loop2": "کوئست را تمام کن برای امتیاز و آیتم اضافه.",
  "f.v.score": "با کوئست، ساخت و «کمک» به جناح‌های دیگر امتیاز بگیر.",
  "f.v.q": "مهره‌ات هرگز حذف نمی‌شود — وقتی آیتم تمام شود باید یک نوبت کامل Rest کنی.",
  "f.l.name": "فرقه مارمولک", "f.l.sub": "ریورفالک · تبدیل‌کننده", "f.l.diff": "★★★★☆", "f.l.d": "فرقه عجیب و صبور. جنگجوهایت را آکولیت می‌کند، باغ مقدس می‌سازد و از دور ریختن‌ها امتیاز می‌گیرد. آهسته، عجیب و به‌طور شگفت‌آور قوی.",
  "f.l.loop1": "قطعات دورریخته را به آکولیت تبدیل کن.",
  "f.l.loop2": "باغ در محوطه‌های تحت حکومتت بگذار و در ایونینگ امتیاز بگیر.",
  "f.l.score": "هر ایونینگ بر اساس خال باغ امتیاز بگیر؛ تبدیل‌ها هم امتیاز می‌دهند.",
  "f.l.q": "جنگجوهای «روشن‌شده»ات وقتی حذف شوند آکولیت می‌شوند — کشتنشان تو را تقویت می‌کند.",
  "f.r.name": "شرکت ریورفالک", "f.r.sub": "ریورفالک · بازرگان", "f.r.diff": "★★★★★", "f.r.d": "اصناف سمورها. کشیدن کارت، جنگجو و عمل مزدور را به بازیکنان دیگر می‌فروشند و با پول، پاسگاه تجاری و امتیاز می‌خرند.",
  "f.r.loop1": "خدمات را به دیگران برای پول بفروش.",
  "f.r.loop2": "پول را خرج پاسگاه تجاری کن که امتیاز می‌دهد.",
  "f.r.score": "از پاسگاه‌ها و ۱ امتیاز به ازای هر ۲ پول در هر بردسانگ.",
  "f.r.q": "واگاباند هرگز نمی‌تواند مزدور تو را بخرد — یک قانون ظریف و موضوعی.",
  "f.d.name": "دوکنشین زیرزمینی", "f.d.sub": "آندرورلد · سیاستمدار", "f.d.diff": "★★★☆☆", "f.d.d": "اشراف موش‌ها. همه‌جا تونل می‌زنند، وزیرها را عوض می‌کنند و موتور قوی می‌سازند.",
  "f.d.loop1": "وزیرها را عوض کن تا عمل مکرر بگیری.",
  "f.d.loop2": "از تونل در محوطه‌های متصل هرجا ظاهر شو.",
  "f.d.score": "با ساختن و عوض کردن وزیر امتیاز بگیر.",
  "f.d.q": "وزیرها محدودند؛ از دست دادن سرعت وزیر به موتورت آسیب می‌زند.",
  "f.c.name": "توطئه کوروید", "f.c.sub": "آندرورلد · بلوف‌زن", "f.c.diff": "★★★★☆", "f.c.d": "زاغ‌های شیطون. توکن نقشه رو به پایین (بمب، تله، اخاذی، حمله) می‌گذارند و وقتی دشمنان آن‌ها را فعال می‌کنند امتیاز می‌گیرند.",
  "f.c.loop1": "توکن نقشه رو به پایین بگذار (بمب، تله، اخاذی، حمله).",
  "f.c.loop2": "دشمنان باید ریسک کنند — برگردانند یا بمب‌ها منفجر شوند.",
  "f.c.score": "برای حل/حذف نقشه و پرداخت اخاذی امتیاز بگیر.",
  "f.c.q": "بلوف: یک توکن رو به پایین هر طور بخواهی خوانده می‌شود.",
  "f.h.name": "ارباب صدها", "f.h.sub": "ماردِر · جنگ‌سالار", "f.h.diff": "★★★☆☆", "f.h.d": "گراز جنگ‌سالار. دسته‌های عظیم که برای اندازه‌شان امتیاز می‌گیرند و توکن ارباب دارد. تهاجمی، برف‌گلوله‌ای و اگر کنترل نشود متوقف‌ناپذیر.",
  "f.h.loop1": "دسته‌های بزرگ میدان بده که برای اندازه‌شان امتیاز می‌گیرند.",
  "f.h.loop2": "توکن ارباب بی‌وقفه با دشمنان می‌جنگد.",
  "f.h.score": "برای اندازه دسته و حضور امتیاز بگیر.",
  "f.h.q": "در میانه بازی اوج می‌گیری — زود بزرگ برو قبل از اینکه دشمنان ثابت شوند.",
  "f.k.name": "نگهبانان آهنین", "f.k.sub": "ماردِر · شکارچی یادگار", "f.k.diff": "★★★★★", "f.k.d": "شوالیه‌های گوزن که یادگارهای گمشده را شکار می‌کنند. توکن یادگار می‌گذارند، محافظ اختصاص می‌دهند و برای هر یادگار امتیاز می‌گیرند.",
  "f.k.loop1": "توکن یادگار بگذار و محافظ برای نگهبانی‌شان اختصاص بده.",
  "f.k.loop2": "هر ایونینگ برای هر یادگاری که در دست داری امتیاز بگیر.",
  "f.k.score": "برای هر یادگار زیر محافظ در ایونینگ امتیاز بگیر.",
  "f.k.q": "قطعات محدود و سرعت بی‌رحمانه است — زیاد پیش رفتن گران تمام می‌شود.",
  "st.m.t": "مارکیز د که‌ت", "st.m.d": "<b>بلند بساز، زیاده‌روی نکن.</b> هرچه از یک ساختمان بیشتر داشته باشی، بیشتر امتیاز می‌دهد — پس ساختمان‌های هم‌نوع انباشته کن. چوب ذخیره کن، چوب‌بری‌هایت را دفاع کن، و یادت باشد Field Hospitals جنگجوهایت را برمی‌گرداند. هر کسی که در اوایل بخواهد محوطه‌هایت را بدزدد تنبیه کن، چون ریتم بازی تو همان است.",
  "st.e.t": "سلسله اِیری", "st.e.d": "<b>شتاب همه‌چیز است.</b> فرمان یک وعده است. دو سه نوبت جلوتر برنامه‌ریزی کن تا عمل‌های مورد نیاز قانونی بمانند. کارت‌های پرنده را به‌عنوان وایلد ترجیح بده، و ستون‌های پرخطر را پر نکن (Build جای خالی‌اش زود تمام می‌شود). قبول کن که یک <b>آشوب کنترل‌شده</b> گاهی هوشمندانه‌ترین حرکت است — چند VP از دست بده تا دستت را ریست کنی.",
  "st.a.t": "اتحاد جنگل", "st.a.d": "<b>اوایل شکننده، اواخر انفجاری.</b> تقریباً هیچ شروع می‌کنی و از توکن همدلی (امتیاز، منفور) و شورش‌ها رشد می‌کنی که همدلی را به پایگاه + انبوه جنگجوی چریک تبدیل می‌کند. صبور باش، کارت جمع کن، و در لحظه درست بزن.",
  "st.v.t": "واگاباند", "st.v.d": "<b>اقتصاد ماجراجویی.</b> تو شاه‌ساز میزی. آیتم بساز، کوئست انجام بده، خرابه غارت کن — و برای دیگر بازیکنان کار کن تا امتیاز بگیری. مراقب باش به چه کسی کمک می‌کنی: کمک به رهبر کمک به برد اوست. آیتم‌هایت قدرت توست، پس از زرادخانه ساخته‌شده‌ات نگهبانی کن و بدان چه وقت Hostile شو یا دوستانه بمان.",
  "st.l.t": "فرقه مارمولک", "st.l.d": "<b>صبر، تبدیل، باغ‌ها.</b> قطعات دورریخته دیگران را به آکولیت خودت تبدیل می‌کنی. باغ‌ها امتیاز می‌دهند، اما وقتی گذاشته شدند تکان نمی‌خورند — محوطه‌هایی را انتخاب کن که قدرت‌های بزرگ بر سرشان نمی‌جنگند. فرقه پاداش کنجکاوی و صبر است؛ شتاب دشمنانت را به امتیاز خودت تبدیل کن.",
  "st.r.t": "شرکت ریورفالک", "st.r.d": "<b>دوست همه (با قیمت).</b> تو اقتصاد را بازی می‌کنی. جناح‌ها را به سمت استخدام جنگجو و خرید خدماتت هدایت کن، بعد پولت را خرج قدرت عمل خودت کن. یک تعادل است: به دیگران نیاز داری به اندازه کافی خوب باشند که به تو پول بدهند، اما نه آنقدر خوب که از میدان ببرند.",
  "st.d.t": "دوکنشین زیرزمینی", "st.d.d": "<b>موتور وزیری، تحرک تونلی.</b> وزیرها را عوض می‌کنی تا عمل‌ها باز شوند و تونل می‌زنی در صفحه. گسترش زودهنگام به محوطه‌هایی که کسی انتظارش را ندارد به تو دسترسی می‌دهد؛ حلقه sway/exile انعطافت را حفظ می‌کند. از وزیرهایت نگهبانی کن — از دست دادن یک وزیر sway شده سرعتت را می‌گیرد.",
  "st.c.t": "توطئه کوروید", "st.c.d": "<b>بلوف و نقشه.</b> نقشه‌هایت (توکن‌های رو به پایین) خود بازی هستند: Bomb 💣, Snare 🪤, Extortion 🪙, Raid ⚔️. با آشکار کردن نقشه‌ها و مجبور کردن دشمنان به حدس زدن امتیاز بگیر. برتری‌ات اطلاعات و بلوف است؛ دستت را نزدیک و نقشه‌هایت را محافظت‌شده نگه دار.",
  "st.h.t": "ارباب صدها", "st.h.d": "<b>اردوگاه برف‌گلوله‌ای.</b> دسته‌هایت (گروه جنگجو) برای حضورشان در صفحه امتیاز می‌گیرند و توکن اربابت بی‌وقفه می‌جنگد. تو اصلی‌ترین مهاجمی. زود بزرگ شو. در میانه بازی اوج می‌گیری؛ قبل از افول موتورها را بکوب و با ارباب فشار بیاور.",
  "st.k.t": "نگهبانان آهنین", "st.k.d": "<b>ریتم یادگار.</b> شوالیه‌های گوزن شکارچی یادگارهای گمشده. توکن یادگار بگذار، محافظ اختصاص بده، دفاع کن — هر ایونینگ به ازای هر یادگاری که در دست داری امتیاز بگیر. محوطه‌های نگهدارنده یادگار را دفاع‌شده نگه دار. اگر دشمنان محافظ‌هایت را شکستند، سریع دوباره اختصاص بده. لاغر بمان و امتیاز بگیر.",
  q1t: "پرنده‌ها وحشی‌اند — اما نه برای هزینه ساخت", q1d: "رایج‌ترین تله مبتدی: کارت پرنده برای خرج/مطابقت هر خالی است، اما وقتی می‌سازی، تنها هزینه ساخت خود پرنده مهم است. پرنده‌ها کارت‌های دیگر را منعطف می‌کنند.",
  q2t: "حکومت جنگجو+ساختمان است — تساوی یعنی هیچ‌کس", q2d: "توکن‌ها و مهره واگاباند به حساب نمی‌آیند. اگر دو نفر به تعداد برابر برسند، هیچ‌کس حاکم نیست — که حرکت، ساخت و بنا را می‌بندد. حرفه‌ای‌ها محوطه دشمن را تساوی می‌کنند تا «حکومت را سلب کنند».",
  q3t: "برای حذف ساختمان/توکن امتیاز می‌گیری، هرگز جنگجو", q3d: "قانون ۱ امتیاز برای ساختمان/توکن هرگز شامل جنگجو نمی‌شود. جنگ‌های فقط-جنگجو معمولاً بیهوده‌اند.",
  q4t: "مدافع انتخاب می‌کند کدام قطعه بخورد", q4d: "بعد از تاس‌ها، مدافع انتخاب می‌کند کدام قطعاتش بروند (اول جنگجو). پس مدافع می‌تواند با فدا کردن جنگجو، ساختمان ارزشمندش را نجات دهد.",
  q5t: "کمین قبل از تاس است — و قابل خنثی‌شدن", q5d: "کمین قبل از نبرد ۲ ضربه فوری می‌دهد. اما اگر مهاجم هم کمین هم‌خال بزند «خنثی» می‌کند — اثر کمین مدافع لغو می‌شود.",
  q6t: "آشوب اِیری پرنده‌ها را جریمه می‌کند", q6d: "در آشوب اِیری به ازای هر کارت پرنده فرمان ۱ امتیاز از دست می‌دهد (شامل Loyal Vizier). فرمان پر از پرنده = عمل انفجاری ولی جریمه بزرگ.",
  q7t: "مهره واگاباند هرگز حذف نمی‌شود", q7d: "نمی‌توانی از صفحه حذف شوی. به جایش منابع‌ات آیتم‌های استفاده‌شده‌اند — وقتی تمام شوند باید Rest کنی (یک نوبت کامل). اقتصاد آیتم نوار سلامتی‌ات است.",
  q8t: "ساختمان به اسلات نیاز دارد — در محوطه پر نمی‌سازی", q8d: "هر محوطه اسلات محدود دارد (جعبه‌های سفید)؛ خرابه‌ها اسلات را پر می‌کنند تا واگاباند غارت کند. انکار اسلات کلیدی به که‌ت/اِیری/موش یک تاکتیک واقعی است.",
  q9t: "معاملات غیرالزامی‌اند — هیچ‌چیز اجرا نمی‌شود", q9d: "می‌توانی هر چیزی را وعده بدهی. تنها اتحاد واقعی Coalition واگاباند است. اعتماد، خیانت و صحبت سر میز بازی منصفانه است.",
  q10t: "پیروزی دومیننس مسیر امتیاز را نادیده می‌گیرد", q10d: 'کارت دومیننس (از ۱۰+ امتیاز) هدفت را به «کنترل ۳ محوطه از این خال» در شروع دی‌لایت تبدیل می‌کند. در حالی که فعال است عادی امتیاز نمی‌گیری. دیگران می‌توانند دومیننس در دسترس نقشه را با خرج کارت هم‌خال بدزدند.',
  q11t: "پول ریورفالک و قانون مزدور", q11d: "ریورفالک وقتی جعبه پرداختش خالی شود خودکار پر می‌کند. و واگاباند هرگز نمی‌تواند مزدور ریورفالک بخرد.",
  q12t: "جنگجوهای مارمولک «روشن‌شده‌اند» — کشتنشان فرقه را تقویت می‌کند", q12d: "حذف جنگجوی مارمولک آن را به آکولیت در صفحه فرقه تبدیل می‌کند — درست سوخت جادوهایشان.",
  h1t: "بردسانگ — موتور را سوخت بده", h1d: "سربازگیری، ساخت، کشیدن، همدلی و... (مخصوص جناح)",
  h2t: "دی‌لایت — عمل‌هایت را برنامه‌ریزی کن", h2d: "ساخت / حرکت / نبرد / بنا — حکومت و هدف‌ها را چک کن",
  h3t: "امتیاز بگیر", h3d: "ساختمان‌ها، لانه‌ها، همدلی، کوئست‌ها، آیتم‌های ساخته‌شده، حذف‌ها.",
  h4t: "بکش / تا حد دست دور بریز", h4d: "معمولاً تا ۵ کارت در ایونینگ.",
  h5t: "دومیننس / کوالیشن را چک کن", h5d: "آیا شرط برد جایگزین فعال است؟",
  h6t: "نوبت را ساعت‌گرد بده", h6d: "بازیکن بعدی بردسانگش را شروع می‌کند.",
  h7t: "چک رهبر", h7d: "کی در صدر VP است؟ میز واکنش نشان دهد.",
  h8t: "کسی به ۳۰+ رسید؟ او برد", h8d: "وگرنه ادامه. (یا دومیننس در شروع دی‌لایت به دست آمد.)",
  a1t: "قدم‌های اول", a1d: "از هر بخشی بازدید کن",
  a2t: "خواننده سبک", a2d: "به پایین صفحه اسکرول کن",
  a3t: "تغییردهنده تم", a3d: "تم را عوض کن",
  a4t: "چندزبانه", a4d: "زبان را عوض کن",
  a5t: "استاد کوئیز", a5d: "در کوئیز قوانین ۸/۱۰ یا بیشتر بگیر",
  a6t: "تاس‌نورد", a6d: "تاس‌های نبرد را بنداز",
  a7t: "نقشه‌کش", a7d: "روی ۵+ شش‌ضلعی در نقشه کلیک کن",
  a8t: "جناح‌یاب", a8d: "کوئیز «تو کدام جناح هستی؟» را کامل کن",
  fMeta: "هواداری · آموزشی · انگلیسی و فارسی",
  fDisc: "این یک راهنمای غیررسمی و هواداری است. روت طراحی کول ورله، نشر لِدِر گیمز، تصویرگری کایل فرین. قوانین معتبر در قانون روت است. بازی را از ledergames.com بخر. این راهنما برای آموزش و عشق به ساختن ساخته شده.",
}
};

/* ---------- I18N apply ---------- */
let currentLang = localStorage.getItem('rA.lang') || 'en';
function t(key){ const d=I18N[currentLang]||I18N.en; return (key in d)?d[key]:null; }
function L(key){ const v=t(key); return v!==null?v:''; }
function applyLang(){
  document.querySelectorAll('[data-i]').forEach(el=>{
    const v=t(el.getAttribute('data-i'));
    if(v!==null) el.innerHTML=v;
  });
  document.documentElement.lang=currentLang;
  document.body.lang=currentLang;
  document.getElementById('lang-en').classList.toggle('active', currentLang==='en');
  document.getElementById('lang-fa').classList.toggle('active', currentLang==='fa');
  renderFactions(); renderStrategies(); renderQuirks(); renderGlossary();
  renderFactionQuiz(); renderRulesQuiz(); renderHelper();
  unlockAchievement('a3'); // any click counts
}
function setLang(l){ currentLang=l; localStorage.setItem('rA.lang',l); applyLang(); }
document.querySelectorAll('.langswitch button').forEach(b=>b.addEventListener('click',()=>setLang(b.dataset.lang)));

/* ---------- THEME ---------- */
function applyTheme(t){
  document.documentElement.setAttribute('data-theme', t);
  localStorage.setItem('rA.theme', t);
  document.getElementById('theme-light').classList.toggle('active', t==='light');
  document.getElementById('theme-dark').classList.toggle('active', t==='dark');
}
function toggleTheme(){ applyTheme(document.documentElement.getAttribute('data-theme')==='dark'?'light':'dark'); unlockAchievement('a3'); }
document.getElementById('theme-light').addEventListener('click',()=>applyTheme('light'));
document.getElementById('theme-dark').addEventListener('click',()=>applyTheme('dark'));
(function initTheme(){
  const s=localStorage.getItem('rA.theme');
  if(s) applyTheme(s); else applyTheme('dark');
})();

/* ---------- (custom cursor removed — using native browser cursor) ---------- */

/* ---------- PARTICLE LAYER (floating leaves) ---------- */
(function particles(){
  const c=document.getElementById('particles');
  if(!c) return;
  const ctx=c.getContext('2d');
  function resize(){ c.width=window.innerWidth; c.height=window.innerHeight; }
  resize();
  window.addEventListener('resize',resize);
  const N=window.innerWidth<768?20:45;
  const items=[];
  for(let i=0;i<N;i++){
    const emoji=['🍂','🍃','🪶','✦'][Math.floor(Math.random()*4)];
    items.push({x:Math.random()*c.width,y:Math.random()*c.height,s:Math.random()*0.6+0.4,vx:Math.random()*0.4-0.2,vy:Math.random()*0.3+0.1,r:Math.random()*Math.PI*2,vr:Math.random()*0.02-0.01,em:emoji,a:Math.random()*0.6+0.2});
  }
  function color(){ return getComputedStyle(document.body).getPropertyValue('--ink').trim() || '#1a1410'; }
  function loop(){
    ctx.clearRect(0,0,c.width,c.height);
    const isDark=document.documentElement.getAttribute('data-theme')==='dark';
    ctx.fillStyle=isDark?'rgba(232,185,74,0.7)':'rgba(120,80,40,0.6)';
    for(const p of items){
      p.x+=p.vx; p.y+=p.vy; p.r+=p.vr;
      if(p.y>c.height+20){p.y=-20;p.x=Math.random()*c.width;}
      if(p.x<-20) p.x=c.width+20; if(p.x>c.width+20) p.x=-20;
      ctx.save();
      ctx.translate(p.x,p.y);
      ctx.rotate(p.r);
      ctx.globalAlpha=p.a;
      ctx.font=`${14*p.s}px serif`;
      ctx.fillText(p.em,0,0);
      ctx.restore();
    }
    requestAnimationFrame(loop);
  }
  loop();
})();

/* ---------- SCROLL REVEAL ---------- */
(function scrollReveal(){
  const obs=new IntersectionObserver(entries=>{
    entries.forEach(e=>{ if(e.isIntersecting){ e.target.classList.add('in'); obs.unobserve(e.target); } });
  },{threshold:0.12});
  document.querySelectorAll('.reveal, .reveal-stagger').forEach(el=>obs.observe(el));
})();

/* ---------- HERO WORD ANIMATION ---------- */
(function heroWords(){
  const words=document.querySelectorAll('.hero h1 .word');
  words.forEach((w,i)=>{
    setTimeout(()=>{ w.style.transition='all .8s cubic-bezier(.16,1,.3,1)'; w.style.opacity='1'; w.style.transform='translateY(0) rotate(0)'; }, 200+i*80);
  });
})();

/* ---------- FACTION GRID with papercut SVG art ---------- */
const FACTIONS = [
  {id:'m', exp:'base', emoji:'🐱', art:'cat'},
  {id:'e', exp:'base', emoji:'🦅', art:'eyrie'},
  {id:'a', exp:'base', emoji:'🐰', art:'alliance'},
  {id:'v', exp:'base', emoji:'🦝', art:'vagabond'},
  {id:'l', exp:'exp',  emoji:'🦎', art:'lizard'},
  {id:'r', exp:'exp',  emoji:'🦦', art:'riverfolk'},
  {id:'d', exp:'exp',  emoji:'🦔', art:'duchy'},
  {id:'c', exp:'exp',  emoji:'🐦‍⬛', art:'corvid'},
  {id:'h', exp:'exp',  emoji:'🐗', art:'hundreds'},
  {id:'k', exp:'exp',  emoji:'🦌', art:'keepers'},
];

const FACTION_ART = {
cat: '<g transform="translate(100,40)"><ellipse cx="0" cy="50" rx="55" ry="22" fill="currentColor" opacity=".25"/><path d="M-40 30 L-50 -5 L-30 0 L-15 -25 L0 0 L15 -25 L30 0 L50 -5 L40 30 Q0 50 -40 30 Z" fill="var(--ember)" stroke="var(--ink-2)" stroke-width="2"/><circle cx="-15" cy="5" r="3" fill="var(--ink-2)"/><circle cx="15" cy="5" r="3" fill="var(--ink-2)"/><path d="M-5 15 L0 22 L5 15" fill="var(--ember-2)"/><line x1="-40" y1="35" x2="-55" y2="40" stroke="var(--ink-2)" stroke-width="2"/><line x1="-30" y1="38" x2="-45" y2="45" stroke="var(--ink-2)" stroke-width="2"/><line x1="40" y1="35" x2="55" y2="40" stroke="var(--ink-2)" stroke-width="2"/><line x1="30" y1="38" x2="45" y2="45" stroke="var(--ink-2)" stroke-width="2"/><polygon points="-90,40 -70,30 -70,50" fill="var(--ink-2)"/><polygon points="90,40 70,30 70,50" fill="var(--ink-2)"/><rect x="-8" y="40" width="3" height="6" fill="var(--ink-2)"/></g>',
eyrie: '<g transform="translate(100,40)"><polygon points="0,-5 35,40 -35,40" fill="var(--ember)" stroke="var(--ink-2)" stroke-width="2"/><polygon points="0,-5 22,30 -22,30" fill="var(--ember-2)"/><polygon points="-12,8 12,8 0,32" fill="var(--paper)"/><circle cx="0" cy="20" r="2" fill="var(--ink-2)"/><rect x="-2" y="22" width="4" height="8" fill="var(--ember-2)"/><path d="M-25 40 Q0 50 25 40 L25 50 L-25 50 Z" fill="var(--ink-2)"/><line x1="-15" y1="40" x2="-15" y2="50" stroke="var(--paper-2)" stroke-width="1.5"/><line x1="0" y1="40" x2="0" y2="50" stroke="var(--paper-2)" stroke-width="1.5"/><line x1="15" y1="40" x2="15" y2="50" stroke="var(--paper-2)" stroke-width="1.5"/><path d="M-40 50 Q-50 60 -40 70" stroke="var(--ink-2)" stroke-width="2" fill="none"/><path d="M40 50 Q50 60 40 70" stroke="var(--ink-2)" stroke-width="2" fill="none"/></g>',
alliance: '<g transform="translate(100,40)"><path d="M-30 30 Q-30 -20 0 -30 Q30 -20 30 30 Q0 50 -30 30 Z" fill="var(--gold)" stroke="var(--ink-2)" stroke-width="2"/><circle cx="0" cy="0" r="5" fill="var(--ink-2)"/><path d="M0 -5 L0 -25 M-5 -10 L-20 -22 M5 -10 L20 -22" stroke="var(--ink-2)" stroke-width="2.5" stroke-linecap="round"/><path d="M0 5 L0 25 M-5 10 L-20 22 M5 10 L20 22" stroke="var(--ink-2)" stroke-width="2.5" stroke-linecap="round" opacity=".6"/><path d="M-30 30 Q-40 50 -30 65 M30 30 Q40 50 30 65" stroke="var(--ink-2)" stroke-width="2" fill="none"/></g>',
vagabond: '<g transform="translate(100,40)"><ellipse cx="0" cy="50" rx="50" ry="20" fill="var(--ink-2)" opacity=".2"/><ellipse cx="0" cy="20" rx="45" ry="30" fill="var(--ink-2)"/><ellipse cx="-30" cy="0" rx="20" ry="15" fill="var(--ink-2)"/><circle cx="-25" cy="-5" r="2.5" fill="var(--ember)"/><circle cx="-32" cy="-5" r="2.5" fill="var(--ember)"/><path d="M-45 -10 L-50 -25 L-40 -15" fill="var(--ink-2)"/><path d="M-15 -10 L-10 -25 L-20 -15" fill="var(--ink-2)"/><path d="M0 50 Q5 70 15 75" stroke="var(--ink-2)" stroke-width="3" fill="none"/><line x1="-45" y1="0" x2="-65" y2="-5" stroke="var(--ink-2)" stroke-width="2"/></g>',
lizard: '<g transform="translate(100,40)"><ellipse cx="0" cy="50" rx="55" ry="22" fill="currentColor" opacity=".2"/><path d="M-40 30 Q-50 -10 0 -25 Q50 -10 40 30 Q0 50 -40 30 Z" fill="var(--forest)" stroke="var(--ink-2)" stroke-width="2"/><path d="M-30 0 Q-35 -15 -25 -20 M30 0 Q35 -15 25 -20" stroke="var(--ink-2)" stroke-width="1.5" fill="none"/><circle cx="-10" cy="5" r="3" fill="var(--ember)"/><circle cx="10" cy="5" r="3" fill="var(--ember)"/><path d="M-5 15 L0 22 L5 15" fill="var(--ember-2)"/><line x1="-40" y1="30" x2="-55" y2="40" stroke="var(--ink-2)" stroke-width="2"/><line x1="40" y1="30" x2="55" y2="40" stroke="var(--ink-2)" stroke-width="2"/><line x1="-25" y1="35" x2="-30" y2="50" stroke="var(--ink-2)" stroke-width="2"/><line x1="25" y1="35" x2="30" y2="50" stroke="var(--ink-2)" stroke-width="2"/></g>',
riverfolk: '<g transform="translate(100,40)"><ellipse cx="0" cy="50" rx="50" ry="20" fill="currentColor" opacity=".2"/><ellipse cx="0" cy="20" rx="45" ry="28" fill="var(--forest-2)"/><ellipse cx="-20" cy="5" rx="15" ry="12" fill="var(--forest-2)"/><ellipse cx="20" cy="5" rx="15" ry="12" fill="var(--forest-2)"/><circle cx="-20" cy="2" r="2" fill="var(--ember)"/><circle cx="20" cy="2" r="2" fill="var(--ember)"/><circle cx="0" cy="15" r="3" fill="var(--gold)"/><path d="M-15 25 L-10 30 L-5 25 M5 25 L10 30 L15 25" stroke="var(--ink-2)" stroke-width="1.5" fill="none"/><line x1="-40" y1="30" x2="-50" y2="45" stroke="var(--ink-2)" stroke-width="2"/><line x1="40" y1="30" x2="50" y2="45" stroke="var(--ink-2)" stroke-width="2"/></g>',
duchy: '<g transform="translate(100,40)"><ellipse cx="0" cy="55" rx="50" ry="20" fill="currentColor" opacity=".2"/><circle cx="0" cy="20" r="35" fill="var(--ink-2)"/><ellipse cx="-30" cy="10" rx="15" ry="10" fill="var(--ink-2)"/><circle cx="-32" cy="8" r="2" fill="var(--ember)"/><circle cx="-28" cy="8" r="2" fill="var(--ember)"/><circle cx="0" cy="20" r="3" fill="var(--gold)"/><circle cx="15" cy="15" r="3" fill="var(--gold)"/><path d="M-20 35 L-15 50 M-5 40 L0 55 M10 40 L15 55 M25 35 L30 50" stroke="var(--ink-2)" stroke-width="2" fill="none"/></g>',
corvid: '<g transform="translate(100,40)"><ellipse cx="0" cy="50" rx="50" ry="20" fill="currentColor" opacity=".2"/><path d="M-30 30 Q-40 -15 0 -20 Q40 -15 30 30 Q0 45 -30 30 Z" fill="var(--ink-2)"/><circle cx="-12" cy="0" r="3" fill="var(--paper)"/><circle cx="12" cy="0" r="3" fill="var(--paper)"/><polygon points="-20,-8 -8,-3 -8,-15" fill="var(--ember)"/><polygon points="20,-8 8,-3 8,-15" fill="var(--ember)"/><path d="M-5 12 L0 18 L5 12" fill="var(--ember-2)"/><circle cx="0" cy="-25" r="3" fill="var(--gold)"/><line x1="0" y1="-22" x2="0" y2="-15" stroke="var(--gold)" stroke-width="1.5"/></g>',
hundreds: '<g transform="translate(100,40)"><ellipse cx="0" cy="55" rx="55" ry="22" fill="currentColor" opacity=".2"/><ellipse cx="0" cy="20" rx="50" ry="32" fill="var(--ink-2)"/><path d="M-20 -10 L-25 -25 L-12 -18 L-5 -28 L0 -15 L5 -28 L12 -18 L25 -25 L20 -10 Z" fill="var(--ink-2)"/><circle cx="-12" cy="10" r="3" fill="var(--ember)"/><circle cx="12" cy="10" r="3" fill="var(--ember)"/><circle cx="0" cy="20" r="2" fill="var(--ember)"/><path d="M-15 30 L-10 40 L-5 30 M5 30 L10 40 L15 30" stroke="var(--ember)" stroke-width="2" fill="none"/><line x1="-15" y1="45" x2="-15" y2="55" stroke="var(--ink-2)" stroke-width="2.5"/><line x1="0" y1="45" x2="0" y2="55" stroke="var(--ink-2)" stroke-width="2.5"/><line x1="15" y1="45" x2="15" y2="55" stroke="var(--ink-2)" stroke-width="2.5"/></g>',
keepers: '<g transform="translate(100,40)"><ellipse cx="0" cy="55" rx="50" ry="20" fill="currentColor" opacity=".2"/><ellipse cx="0" cy="20" rx="40" ry="32" fill="var(--ink-2)"/><path d="M-30 -15 L-15 -20 L-8 -10 L0 -22 L8 -10 L15 -20 L30 -15 L20 -5 Z" fill="var(--ink-2)"/><ellipse cx="-12" cy="5" rx="6" ry="4" fill="var(--ember)"/><ellipse cx="12" cy="5" rx="6" ry="4" fill="var(--ember)"/><circle cx="0" cy="15" r="2" fill="var(--gold)"/><path d="M-10 25 L0 32 L10 25" stroke="var(--gold)" stroke-width="2" fill="none"/><line x1="-30" y1="45" x2="-30" y2="60" stroke="var(--ink-2)" stroke-width="2.5"/><line x1="-15" y1="45" x2="-15" y2="60" stroke="var(--ink-2)" stroke-width="2.5"/><line x1="0" y1="45" x2="0" y2="60" stroke="var(--ink-2)" stroke-width="2.5"/><line x1="15" y1="45" x2="15" y2="60" stroke="var(--ink-2)" stroke-width="2.5"/><line x1="30" y1="45" x2="30" y2="60" stroke="var(--ink-2)" stroke-width="2.5"/></g>',
};

let factionFilter='all';
function renderFactions(){
  const grid=document.getElementById('factionGrid');
  if(!grid) return;
  const q=(document.getElementById('factionSearch').value||'').toLowerCase();
  grid.innerHTML=FACTIONS.map(f=>{
    const name=L('f.'+f.id+'.name'), sub=L('f.'+f.id+'.sub'), diff=L('f.'+f.id+'.diff');
    const show=(factionFilter==='all'||f.exp===factionFilter)&&(!q||name.toLowerCase().includes(q)||sub.toLowerCase().includes(q));
    return `<article class="card faction-card ${show?'':'hidden'}" data-id="${f.id}" style="color:transparent">
      <div class="fc-art">
        <span class="badge">${f.exp==='base'?'Base':'Exp.'}</span>
        <svg viewBox="0 0 400 400" xmlns="http://www.w3.org/2000/svg">${(typeof FACTION_ART_NEW!=='undefined'&&FACTION_ART_NEW[f.art])||(typeof FACTION_ART!=='undefined'&&FACTION_ART[f.art])||''}</svg>
      </div>
      <div class="fc-body">
        <h3>${f.emoji} ${name}</h3>
        <div class="tag">${sub}</div>
        <p style="font-size:.88rem">${L('f.'+f.id+'.d')}</p>
        <div class="diff">${diff.split('').map(c=>c==='★'?`<span class="star">★</span>`:`<span>${c}</span>`).join('')}</div>
      </div>
    </article>`;
  }).join('');
  // 3D tilt
  document.querySelectorAll('.faction-card').forEach(card=>{
    card.addEventListener('mousemove',e=>{
      const r=card.getBoundingClientRect();
      const x=(e.clientX-r.left)/r.width-.5;
      const y=(e.clientY-r.top)/r.height-.5;
      card.style.setProperty('--tilt', `${y*-6}deg`);
      card.style.transform=`perspective(800px) rotateX(${y*-6}deg) rotateY(${x*8}deg) translateY(-4px)`;
    });
    card.addEventListener('mouseleave',()=>{ card.style.transform=''; });
    card.addEventListener('click',()=>openModal(card.dataset.id));
  });
}
document.querySelectorAll('#factionFilters .chip').forEach(c=>c.addEventListener('click',()=>{
  factionFilter=c.dataset.filter;
  document.querySelectorAll('#factionFilters .chip').forEach(x=>x.classList.remove('active'));
  c.classList.add('active');
  renderFactions();
}));
document.getElementById('factionSearch').addEventListener('input',renderFactions);

/* ---------- MODAL ---------- */
function openModal(id){
  const f=FACTIONS.find(x=>x.id===id); if(!f) return;
  document.getElementById('mArt').innerHTML=`<svg viewBox="0 0 400 400" xmlns="http://www.w3.org/2000/svg" style="width:100%;height:100%">${(typeof FACTION_ART_NEW!=='undefined'&&FACTION_ART_NEW[f.art])||(typeof FACTION_ART!=='undefined'&&FACTION_ART[f.art])||''}</svg>`;
  document.getElementById('mTitle').textContent=L('f.'+id+'.name');
  document.getElementById('mSub').textContent=L('f.'+id+'.sub');
  document.getElementById('mDiff').textContent=L('f.'+id+'.diff');
  let h=`<p>${L('f.'+id+'.d')}</p>`;
  h+=`<h4>🔄 ${currentLang==='fa'?'حلقه بازی':'Play Loop'}</h4><ul><li>${L('f.'+id+'.loop1')}</li><li>${L('f.'+id+'.loop2')}</li></ul>`;
  h+=`<h4>🏆 ${currentLang==='fa'?'امتیاز':'Scoring'}</h4><p>${L('f.'+id+'.score')}</p>`;
  h+=`<h4>⚠️ ${currentLang==='fa'?'نکته عجیب':'Quirk'}</h4><p>${L('f.'+id+'.q')}</p>`;
  document.getElementById('mBody').innerHTML=h;
  document.getElementById('factionModal').classList.add('open');
  unlockAchievement('a1');
}
function closeModal(){ document.getElementById('factionModal').classList.remove('open'); }
document.getElementById('factionModal').addEventListener('click',e=>{ if(e.target.id==='factionModal') closeModal(); });

/* ---------- STRATEGY ACCORDION ---------- */
function renderStrategies(){
  const el=document.getElementById('stratAccordion');
  if(!el) return;
  const ids=['m','e','a','v','l','r','d','c','h','k'];
  el.innerHTML=ids.map(id=>
    `<div class="accordion"><button class="acc-head">
      <span class="ic">${FACTIONS.find(f=>f.id===id).emoji}</span>
      <span>${L('st.'+id+'.t')}</span>
      <span class="arr">▾</span>
    </button><div class="acc-body"><div class="inner">${L('st.'+id+'.d')}</div></div></div>`
  ).join('');
  bindAccordions();
}

/* ---------- QUIRKS ACCORDION ---------- */
function renderQuirks(){
  const el=document.getElementById('quirksAccordion');
  if(!el) return;
  const ics=['🐦','⚖️','🎯','🛡️','⚡','🦅','🦝','🏗️','🪙','🏆','🦦','🦎'];
  let h='';
  for(let i=1;i<=12;i++){
    h+=`<div class="accordion"><button class="acc-head">
      <span class="ic">${ics[i-1]}</span>
      <span>${L('q'+i+'t')}</span>
      <span class="arr">▾</span>
    </button><div class="acc-body"><div class="inner">${L('q'+i+'d')}</div></div></div>`;
  }
  el.innerHTML=h;
  bindAccordions();
}
function bindAccordions(){
  document.querySelectorAll('.accordion').forEach(a=>{
    const h=a.querySelector('.acc-head');
    if(h._b) return; h._b=true;
    h.addEventListener('click',()=>{
      a.classList.toggle('open');
      const b=a.querySelector('.acc-body');
      if(a.classList.contains('open')) b.style.maxHeight=b.scrollHeight+'px';
      else b.style.maxHeight='0';
    });
  });
}

/* ---------- GLOSSARY ---------- */
const GLOSS=[
{t:"Birdsong",fa:"بردسانگ",d:"The first phase of a turn, where factions build their engines (gain wood, add to the Decree, spread sympathy, refresh items).",fd:"فاز اول نوبت، جایی که جناح‌ها موتورشان را می‌سازند."},
{t:"Daylight",fa:"دی‌لایت",d:"The second phase — the main action phase where you craft, move, build, recruit, and battle.",fd:"فاز دوم — فاز اصلی عمل؛ ساخت، حرکت، بنا، سربازگیری و نبرد."},
{t:"Evening",fa:"ایونینگ",d:"The third phase — score points, draw cards to hand limit, and prepare for the next turn.",fd:"فاز سوم — امتیاز، کشیدن کارت تا حد دست، آماده شدن برای نوبت بعد."},
{t:"Suit",fa:"خال",d:"Each card's suit: fox, rabbit, mouse, or the wild bird.",fd:"خال هر کارت: روباه، خرگوش، موش یا پرنده وحشی."},
{t:"Bird",fa:"پرنده",d:"A suit that can be treated as any other suit. Wild and flexible.",fd:"خالی که می‌تواند به‌عنوان هر خال دیگر باشد."},
{t:"Ambush",fa:"کمین",d:"A special card played before battle to deal 2 hits — can be foiled by the attacker playing a matching ambush.",fd:"کارت ویژه قبل از نبرد که ۲ ضربه می‌دهد."},
{t:"Dominance",fa:"دومیننس",d:"A card (one per suit) that, from 10+ VP, lets you win by controlling 3 clearings of that suit instead of scoring 30.",fd:"کارتی که از ۱۰+ امتیاز به تو اجازه می‌دهد با کنترل ۳ محوطه از آن خال برنده شوی."},
{t:"Craft",fa:"ساخت",d:"Spend matching cards to activate crafting pieces and gain items or effects, plus VP.",fd:"خرج کارت هم‌خال برای فعال کردن قطعات ساخت و گرفتن آیتم/اثر + امتیاز."},
{t:"Rule",fa:"حکومت",d:"Control a clearing by having the most warriors + buildings there. Ties mean nobody rules.",fd:"کنترل محوطه با بیشترین جنگجو+ساختمان. تساوی یعنی هیچ‌کس حاکم نیست."},
{t:"Ruler",fa:"حاکم",d:"The player with the most warriors + buildings in a clearing (tokens and the Vagabond pawn excluded).",fd:"بازیکنی که بیشترین جنگجو+ساختمان را دارد."},
{t:"Warrior",fa:"جنگجو",d:"A faction's battle-strength piece. Removing warriors scores no VP.",fd:"قطعه قدرت نبرد. حذف جنگجو امتیاز ندارد."},
{t:"Building",fa:"ساختمان",d:"A permanent piece (workshop, roost, base...) that scores and acts. Removing one scores 1 VP.",fd:"قطعه دائمی که امتیاز و عمل دارد. حذفش ۱ امتیاز."},
{t:"Token",fa:"توکن",d:"A fragile one-shot piece (sympathy, plot, trade post). Removing one scores 1 VP.",fd:"قطعه شکننده یک‌بارمصرف."},
{t:"Decree",fa:"فرمان",d:"The Eyrie's growing list of required actions. Fail to fulfill one → turmoil.",fd:"فهرست رو به رشد عمل‌های اجباری اِیری. ناتوانی → آشوب."},
{t:"Turmoil",fa:"آشوب",d:"The Eyrie's collapse: lose VP per bird card, discard the Decree, switch leader.",fd:"فروپاشی اِیری: از دست دادن امتیاز، دور ریختن فرمان."},
{t:"Roost",fa:"لانه",d:"The Eyrie's building; they score VP for each roost they rule at Evening.",fd:"ساختمان اِیری؛ برای هر لانه تحت حکومت امتیاز می‌گیرند."},
{t:"Sympathy",fa:"همدلی",d:"The Woodland Alliance's token; spreads quietly for points and enables revolts.",fd:"توکن اتحاد جنگل؛ آرام برای امتیاز پخش می‌شود و شورش را ممکن می‌کند."},
{t:"Revolt",fa:"شورش",d:"The Alliance's act of converting sympathy into a base + guerrilla warriors — a big burst of points.",fd:"تبدیل همدلی به پایگاه + جنگجوی چریک."},
{t:"Coalition",fa:"کوالیشن",d:"The Vagabond's formal alliance — you win together if just one of you achieves the victory condition.",fd:"اتحاد رسمی واگاباند — اگر یکی از شما به شرط برد برسد هر دو می‌برید."},
{t:"Hostile",fa:"خصمانه",d:"When the Vagabond attacks a faction enough, they become Hostile — auto-battle forever after.",fd:"وقتی واگاباند زیاد به یک جناح حمله کند، خصمانه می‌شوند."},
{t:"Ruin",fa:"خرابه",d:"A slot filled at setup that only the Vagabond can loot for items (and to open slots).",fd:"اسلاتی که فقط واگاباند می‌تواند غارتش کند."},
{t:"Acolyte",fa:"آکولیت",d:"Lizard Cult resource gained when enemies' warriors would be removed near them; fuels conversion and gardens.",fd:"منبع فرقه مارمولک؛ وقتی جنگجوی دشمن در نزدیکی حذف شود."},
{t:"Garden",fa:"باغ",d:"The Lizard Cult's building that scores each Evening by suit.",fd:"ساختمان فرقه مارمولک که هر ایونینگ بر اساس خال امتیاز می‌دهد."},
{t:"Fund",fa:"پول",d:"The Riverfolk's currency (warriors) paid by other players for services and cards.",fd:"ارز ریورفالک که دیگران برای خدمات می‌پردازند."},
{t:"Trade Post",fa:"پاسگاه تجاری",d:"The Riverfolk's building/business that scores VP.",fd:"ساختمان ریورفالک که امتیاز می‌دهد."},
{t:"Plot",fa:"نقشه",d:"The Corvids' face-down token (Bomb, Snare, Extortion, Raid) that resolves when discovered or triggered.",fd:"توکن رو به پایین کوروید."},
{t:"Minister",fa:"وزیر",d:"An Underground Duchy official giving repeated actions; sway/dismiss to manage.",fd:"مقام دوکنشین زیرزمینی."},
{t:"Tunnel",fa:"تونل",d:"The Duchy's special movement — appears in any connected clearings.",fd:"حرکت ویژه دوکنشین."},
{t:"Rage",fa:"خشم",d:"The Lord of the Hundreds' escalating aggression resource that scales their powers.",fd:"منبع تهاجم در حال افزایش ارباب صدها."},
{t:"Relic",fa:"یادگار",d:"A Keepers in Iron token they place and defend; scores at Evening when wielded.",fd:"توکن نگهبانان آهنین."},
{t:"Retainer",fa:"محافظ",d:"A Keepers in Iron piece devoted to guarding a Relic.",fd:"قطعه نگهبانان آهنین که به نگه‌بانی یک یادگار اختصاص داده می‌شود."},
];
function renderGlossary(){
  const el=document.getElementById('glossList');
  if(!el) return;
  const q=(document.getElementById('glossInput').value||'').toLowerCase();
  const items=GLOSS.filter(g=>{
    if(!q) return true;
    const hay=(currentLang==='fa'?(g.fa+' '+g.fd):(g.t+' '+g.d)).toLowerCase();
    return hay.includes(q);
  });
  el.innerHTML=items.map(g=>{
    const term=currentLang==='fa'?g.fa:g.t;
    const def=currentLang==='fa'?g.fd:g.d;
    return `<div class="gterm"><div class="t">${term}</div><div class="d">${def}</div></div>`;
  }).join('');
}
document.getElementById('glossInput').addEventListener('input',renderGlossary);

/* ---------- RULES QUIZ ---------- */
const RULES_QUIZ=[
 {q:['What is the first phase of every turn?','اولین فاز هر نوبت چیست؟'],o:['Birdsong','Daylight','Evening','Dawn'],a:0},
 {q:['How many Victory Points to win by the score track?','برای بردن با مسیر امتیاز به چند امتیاز نیاز داری؟'],o:['25','30','40','50'],a:1},
 {q:['Who is the ruler of a clearing on a tie?','در تساوی، حاکم یک محوطه کیست؟'],o:['The defender','The attacker','The player with more warriors','Nobody'],a:3},
 {q:['In battle, who takes the HIGHER die roll?','در نبرد، چه کسی عدد بزرگ‌تر تاس را می‌گیرد؟'],o:['The defender','The attacker','The player who rolled','Both'],a:1},
 {q:['Removing WHAT scores 1 VP?','حذف چه چیزی ۱ امتیاز می‌دهد؟'],o:['Enemy warriors','Enemy buildings & tokens','Ruins','Forests'],a:1},
 {q:['What suit is considered wild?','کدام خال وحشی محسوب می‌شود؟'],o:['Fox','Rabbit','Bird','Mouse'],a:2},
 {q:['What happens when the Eyrie can\'t fulfill their Decree?','وقتی اِیری نتواند فرمانش را اجرا کند چه می‌شود؟'],o:['They lose all roosts','Turmoil','They win','They draw cards'],a:1},
 {q:['What is the Vagabond\'s special scoring action?','عمل امتیاز ویژه واگاباند چیست؟'],o:['Recruiting','Quests','Building sawmills','Spreading sympathy'],a:1},
 {q:['How many phases are in a turn?','چند فاز در یک نوبت وجود دارد؟'],o:['2','3','4','5'],a:1},
 {q:['Which can the Vagabond NEVER do?','واگاباند هرگز نمی‌تواند کدام را انجام دهد؟'],o:['Craft items','Explore ruins','Buy Riverfolk mercenaries','Complete quests'],a:2},
];
let rq={idx:0,score:0,done:false};
function renderRulesQuiz(){
  const cont=document.getElementById('rulesQuizContainer');
  const foot=document.getElementById('rulesQuizFoot');
  const sc=document.getElementById('rulesScore');
  const prog=document.getElementById('rulesProgress');
  const btn=document.getElementById('rulesNext');
  if(!cont) return;
  if(rq.done){
    const pct=Math.round(rq.score/RULES_QUIZ.length*100);
    const msg=pct>=80?(currentLang==='fa'?'عالی! تو استاد روت هستی.':"Excellent! You're a ROOT master."):pct>=50?(currentLang==='fa'?'خوبه! کمی تمرین کن.':'Good! A little more practice.'):(currentLang==='fa'?'ابتدای راهی. قوانین را دوباره بخوان!':'Every acorn starts small. Revisit the rules!');
    cont.innerHTML=`<div class="quiz-result"><div class="big">${pct}%</div><h3>${rq.score} / ${RULES_QUIZ.length}</h3><p>${msg}</p><button class="btn primary" onclick="resetRulesQuiz()">${L('retryQuiz')}</button></div>`;
    foot.style.display='none'; sc.textContent=rq.score+' / '+RULES_QUIZ.length; prog.style.width='100%';
    if(rq.score>=8) unlockAchievement('a5');
    return;
  }
  foot.style.display='flex';
  const q=RULES_QUIZ[rq.idx];
  const qt=Array.isArray(q.q)?(currentLang==='fa'?q.q[1]:q.q[0]):q.q;
  sc.textContent=rq.score+' / '+RULES_QUIZ.length;
  prog.style.width=(rq.idx/RULES_QUIZ.length*100)+'%';
  cont.innerHTML=`<div class="quiz-q"><h4>${rq.idx+1}. ${qt}</h4><div class="q-opts">${q.o.map((o,i)=>`<button class="q-opt" data-i="${i}">${o}</button>`).join('')}</div></div>`;
  cont.querySelectorAll('.q-opt').forEach(b=>b.addEventListener('click',()=>answerRules(+b.dataset.i)));
  btn.textContent=rq.idx===RULES_QUIZ.length-1?(currentLang==='fa'?'مشاهده نتیجه':'See Result'):L('next');
}
function answerRules(i){
  const q=RULES_QUIZ[rq.idx];
  document.querySelectorAll('#rulesQuizContainer .q-opt').forEach(b=>{
    b.disabled=true; const k=+b.dataset.i;
    if(k===q.a) b.classList.add('correct'); else if(k===i) b.classList.add('wrong');
  });
  if(i===q.a) rq.score++;
  renderRulesQuiz();
}
document.getElementById('rulesNext').addEventListener('click',()=>{
  if(rq.done) resetRulesQuiz();
  else { rq.idx++; if(rq.idx>=RULES_QUIZ.length) rq.done=true; renderRulesQuiz(); }
});
function resetRulesQuiz(){ rq={idx:0,score:0,done:false}; renderRulesQuiz(); }

/* ---------- FACTION QUIZ ---------- */
const FQ_Q=[
 {o:['Steady rules & order','Resource engines','Underdog comebacks','Freedom to roam'],w:['m','r','a','v']},
 {o:['Everyone tracks points fairly','A trade hub of deals','Plots behind every clearing','A lone path through the woods'],w:['m','r','c','v']},
 {o:['Hit back hard and take ground','Retreat & rebuild my engine','Mobilize my supporters','Stay elusive, strike elsewhere'],w:['h','e','a','v']},
 {o:['Industrial might','Noble tradition','Quiet rebellion','Roving adventure'],w:['m','e','a','v']},
 {o:['Short & brutal','Medium, build tall','Long, slow burn','Whatever fits my adventure'],w:['h','m','l','v']},
];
let fq={idx:0,tally:{}};
function renderFactionQuiz(){
  const cont=document.getElementById('fqContainer');
  if(!cont) return;
  if(fq.idx>=FQ_Q.length){
    const sorted=Object.entries(fq.tally).sort((a,b)=>b[1]-a[1]);
    const winId=sorted.length?sorted[0][0]:'v';
    const f=FACTIONS.find(x=>x.id===winId)||FACTIONS[3];
    cont.innerHTML=`<div class="quiz-result"><div style="font-size:4rem;margin-bottom:10px">${f.emoji}</div><h3 style="font-family:'Fraunces',serif;font-size:1.6rem;font-weight:700;margin-bottom:8px;color:var(--ember)">${L('f.'+f.id+'.name')}</h3><p style="color:var(--ink-2);max-width:520px;margin:0 auto">${L('f.'+f.id+'.d')}</p><button class="btn primary" style="margin-top:20px" onclick="resetFactionQuiz()">${currentLang==='fa'?'دوباره':'Again'}</button></div>`;
    unlockAchievement('a8');
    return;
  }
  const q=FQ_Q[fq.idx];
  const labels=currentLang==='fa'?['سوال ۱: چطور دوست داری برنده شوی؟','سوال ۲: میز بازی ایده‌آلت…','سوال ۳: وقتی بهت حمله می‌شود…','سوال ۴: کدام حس؟','سوال ۵: طول ایده‌آل بازی…']:['How do you like to win?','Your ideal game table is…','When someone attacks you…','Pick a vibe:','Your ideal game length:'];
  cont.innerHTML=`<div class="quiz-q"><h4>${fq.idx+1}. ${labels[fq.idx]}</h4><div class="q-opts">${q.o.map((o,i)=>`<button class="q-opt" data-i="${i}">${o}</button>`).join('')}</div></div>`;
  cont.querySelectorAll('.q-opt').forEach(b=>b.addEventListener('click',()=>{
    const w=FQ_Q[fq.idx].w[+b.dataset.i];
    fq.tally[w]=(fq.tally[w]||0)+3; fq.idx++; renderFactionQuiz();
  }));
}
function resetFactionQuiz(){ fq={idx:0,tally:{}}; renderFactionQuiz(); }

/* ---------- TURN HELPER ---------- */
function renderHelper(){
  const el=document.getElementById('helperSteps');
  if(!el) return;
  let h='';
  for(let i=1;i<=8;i++){
    h+=`<div class="helper-step"><div class="n">${i}</div><div class="txt"><b>${L('h'+i+'t')}</b><span>${L('h'+i+'d')}</span></div><input type="checkbox" class="chk" data-step="${i}"></div>`;
  }
  el.innerHTML=h;
  el.querySelectorAll('.chk').forEach(c=>c.addEventListener('change',updateHelperProgress));
  updateHelperProgress();
}
function updateHelperProgress(){
  const boxes=document.querySelectorAll('#helperSteps .chk');
  if(!boxes.length) return;
  const done=[...boxes].filter(b=>b.checked).length;
  document.getElementById('turnProgress').querySelector('div').style.width=(done/boxes.length*100)+'%';
}

/* ---------- DICE ROLLER ---------- */
const DICE_VALS=[0,0,0,0,3,0,0,2,0,0,0,1];
function dRoll(){ return DICE_VALS[Math.floor(Math.random()*12)]; }
const diceEl=document.getElementById('dice');
const diceResEl=document.getElementById('diceResult');
let ambushActive=false;
function rollDice(){
  if(!diceEl) return;
  diceEl.classList.add('rolling');
  setTimeout(()=>{
    const a=dRoll(), b=dRoll();
    const atk=Math.max(a,b), def=Math.min(a,b);
    const ambush=ambushActive?2:0;
    diceEl.textContent=`${atk}`;
    diceEl.classList.remove('rolling');
    const atkTotal=atk, defTotal=def-ambush;
    const winner=atkTotal>defTotal?(currentLang==='fa'?'مهاجم برنده':'Attacker wins'):atkTotal<defTotal?(currentLang==='fa'?'مدافع برنده':'Defender wins'):(currentLang==='fa'?'مساوی':'Tie');
    diceResEl.innerHTML=`<span class="atk">${currentLang==='fa'?'مهاجم':'Attacker'}: ${atk}</span> · <span class="def">${currentLang==='fa'?'مدافع':'Defender'}: ${def}${ambush?' ('+(currentLang==='fa'?'با کمین':'w/ ambush')+')':''}</span><br><b style="color:var(--ember)">${winner}</b>`;
    unlockAchievement('a6');
  },1200);
}
document.getElementById('rollBtn')?.addEventListener('click',()=>{ ambushActive=false; rollDice(); });
document.getElementById('ambushBtn')?.addEventListener('click',()=>{ ambushActive=true; rollDice(); });
diceEl?.addEventListener('click',()=>{ ambushActive=false; rollDice(); });

/* ---------- ROOT AUTUMN MAP (the real board) ---------- */
const CLEARING_DATA = {
  1: {suit:'fox',    emoji:'🦊', adj:[2,4,5], notes:{en:"A central fox clearing. Battles here are usually pivotal. Marquise sawmills work here, and Eyrie roosts are common targets.", fa:"یک محوطه روباه مرکزی. نبردها اینجا معمولاً تعیین‌کننده‌اند. کارخانه‌های چوب‌بری مارکیز اینجا کار می‌کنند و لانه‌های اِیری هدف‌های رایج‌اند."}},
  2: {suit:'rabbit', emoji:'🐇', adj:[1,3,5,6], notes:{en:"A quiet rabbit clearing. Birdsong Woods sits adjacent — the Eyrie often roost here.", fa:"یک محوطه خرگوش آرام. جنگل بردسانگ مجاور است — اِیری اغلب اینجا لانه می‌سازد."}},
  3: {suit:'river',  emoji:'〰️', adj:[2,6], notes:{en:"A river clearing — slow, dangerous to cross, home to the otters (Riverfolk expansion). Players must take an extra move to exit.", fa:"یک محوطه رودخانه — کُند، خطرناک برای عبور، خانه سمورها (گسترش ریورفالک). بازیکنان برای خروج باید یک حرکت اضافی انجام دهند."}},
  4: {suit:'mouse',  emoji:'🐭', adj:[1,5,7], notes:{en:"A mouse clearing near the center. Workshops craft here. Sympathy tokens often land here because the Alliance hides in mouse clearings.", fa:"یک محوطه موش نزدیک مرکز. کارگاه‌ها اینجا می‌سازند. توکن‌های همدلی اغلب اینجا می‌افتند چون اتحاد در محوطه‌های موش پنهان می‌شود."}},
  5: {suit:'fox',    emoji:'🦊', adj:[1,2,4,6,8], notes:{en:"The most-connected clearing on the map. A fox clearing deep in the woodland. Famous for being a battle nexus.", fa:"پر ارتباط‌ترین محوطه نقشه. یک محوطه روباه در اعماق جنگل. به خاطر نبردهای بی‌شمارش مشهور است."}},
  6: {suit:'rabbit', emoji:'🐇', adj:[2,3,5,8,9], notes:{en:"A rabbit clearing. The forest patch here slows attackers. A common Eyrie defender's location.", fa:"یک محوطه خرگوش. تکه جنگل اینجا مهاجمان را کُند می‌کند. مکان رایج مدافعان اِیری."}},
  7: {suit:'river',  emoji:'〰️', adj:[4,8,10], notes:{en:"A river clearing on the lower-left of the map. Slows battles and provides cover for whoever holds it.", fa:"یک محوطه رودخانه در پایین-چپ نقشه. نبردها را کُند می‌کند و پوشش کسی که آن را نگه دارد می‌دهد."}},
  8: {suit:'rabbit', emoji:'🐇', adj:[5,6,7,9,11], notes:{en:"A central rabbit clearing. The forest patch here is famous — it's where the Vagabond often starts in setup.", fa:"یک محوطه خرگوش مرکزی. تکه جنگل اینجا معروف است — واگاباند اغلب در شروع بازی اینجاست."}},
  9: {suit:'mouse',  emoji:'🐭', adj:[6,8,12], notes:{en:"A mouse clearing. Sympathy is often planted here. The Marquise's recruiter can score with mouse cards here.", fa:"یک محوطه موش. همدلی اغلب اینجا کاشته می‌شود. سربازخانه مارکیز با کارت‌های موش اینجا امتیاز می‌گیرد."}},
  10:{suit:'rabbit', emoji:'🐇', adj:[7,11], notes:{en:"A bottom-row rabbit clearing. The Marquise places a building here in setup, so it's the Cat's home turf.", fa:"یک محوطه خرگوش در ردیف پایین. مارکیز در شروع یک ساختمان اینجا می‌گذارد، پس خانه که‌ت است."}},
  11:{suit:'river',  emoji:'〰️', adj:[8,10,12], notes:{en:"A central-bottom river clearing. The Marquise workshop stands here at setup. The river protects the workshop from rush attacks.", fa:"یک محوطه رودخانه مرکز-پایین. کارگاه مارکیز در شروع اینجاست. رودخانه کارگاه را از حملات سریع محافظت می‌کند."}},
  12:{suit:'fox',    emoji:'🦊', adj:[9,11], notes:{en:"A fox clearing in the bottom-right. The Marquise recruiter starts here. Fox clearings are worth more points for the Cat's engine.", fa:"یک محوطه روباه در پایین-راست. سربازخانه مارکیز در شروع اینجاست. محوطه‌های روباه برای موتور که‌ت امتیاز بیشتری دارند."}},
};
function suitName(s){
  return s==='fox'?(currentLang==='fa'?'روباه':'Fox'):s==='rabbit'?(currentLang==='fa'?'خرگوش':'Rabbit'):s==='mouse'?(currentLang==='fa'?'موش':'Mouse'):s==='river'?(currentLang==='fa'?'رودخانه':'River'):'';
}
function renderRootBoard(){
  document.querySelectorAll('#rootBoard .hex-grp').forEach(g=>{
    g.style.cursor='pointer';
    g.addEventListener('click',()=>{
      const n=+g.dataset.clearing;
      const d=CLEARING_DATA[n]; if(!d) return;
      const el=document.getElementById('clearingDetail');
      const isFa=currentLang==='fa';
      const note=d.notes[isFa?'fa':'en'];
      const adj=d.adj.map(a=>`#${a} ${CLEARING_DATA[a].emoji} ${suitName(CLEARING_DATA[a].suit)}`).join(isFa?' · ':' · ');
      el.innerHTML=`
        <div class="cd-head">
          <span class="cd-emoji">${d.emoji}</span>
          <span class="cd-title">${isFa?`محوطه ${n}`:`Clearing ${n}`} · ${suitName(d.suit)}</span>
        </div>
        <p class="cd-note">${note}</p>
        <div class="cd-adj"><b>${isFa?'همسایه‌ها':'Adjacent'}:</b> ${adj}</div>
        <div class="cd-tip">${isFa?'نکته: این نقشه وفادارانه از نقشه پاییز اصلی بازسازی شده. شماره‌گذاری محوطه‌ها و الگوی خال‌ها از بازی الهام گرفته شده است.':'Tip: this map is a faithful hand-cut rendition of the base-game Autumn map. Clearing numbers and suit pattern are inspired by the real board.'}</div>
      `;
      el.classList.add('show');
      window._clickedClearings=window._clickedClearings||new Set();
      window._clickedClearings.add(n);
      if(window._clickedClearings.size>=5) unlockAchievement('a7');
    });
  });
}
renderRootBoard();

/* ---------- ACHIEVEMENTS ---------- */
const ACH=[
 {id:'a1',ic:'👣'},{id:'a2',ic:'📜'},{id:'a3',ic:'🌓'},{id:'a4',ic:'🈯'},{id:'a5',ic:'🏆'},{id:'a6',ic:'🎲'},{id:'a7',ic:'🗺'},{id:'a8',ic:'🦊'}
];
let unlocked=JSON.parse(localStorage.getItem('rA.ach')||'{}');
function unlockAchievement(id){
  if(unlocked[id]) return;
  unlocked[id]=Date.now();
  localStorage.setItem('rA.ach',JSON.stringify(unlocked));
  renderAchievements();
}
function renderAchievements(){
  const el=document.getElementById('achList');
  if(!el) return;
  const total=ACH.length;
  const got=Object.keys(unlocked).length;
  document.getElementById('achCount').textContent=got;
  document.getElementById('achTotal').textContent=total;
  el.innerHTML=ACH.map(a=>`<div class="achievement ${unlocked[a.id]?'unlocked':''}"><div class="aic">${a.ic}</div><div class="atxt"><b>${L(a.id+'t')}</b><span>${L(a.id+'d')}</span></div></div>`).join('');
}

/* ---------- KONAMI EASTER EGG ---------- */
const KONAMI=['ArrowUp','ArrowUp','ArrowDown','ArrowDown','ArrowLeft','ArrowRight','ArrowLeft','ArrowRight','b','a'];
let konamiIdx=0;
document.addEventListener('keydown',e=>{
  if(e.key===KONAMI[konamiIdx]){
    konamiIdx++;
    if(konamiIdx===KONAMI.length){
      konamiIdx=0;
      const b=document.getElementById('konami');
      b.classList.add('show');
      setTimeout(()=>b.classList.remove('show'),3500);
      // bonus achievement
      unlockAchievement('a2');
    }
  } else { konamiIdx=0; }
});

/* ---------- SCROLL achievement ---------- */
let scrollY=0;
window.addEventListener('scroll',()=>{
  if(window.scrollY>document.body.scrollHeight-window.innerHeight-50) unlockAchievement('a2');
},{passive:true});

/* ---------- INIT ---------- */
applyLang();
renderFactions();
renderStrategies();
renderQuirks();
renderGlossary();
renderRulesQuiz();
renderFactionQuiz();
renderHelper();
renderAchievements();
document.querySelectorAll('a[href^="#"]').forEach(a=>a.addEventListener('click',()=>setTimeout(()=>unlockAchievement('a1'),600)));

// section observer for "you are here" highlighting in nav
(function navHighlight(){
  const obs=new IntersectionObserver(entries=>{
    entries.forEach(e=>{
      const id=e.target.id;
      const link=document.querySelector(`.topbar nav a[href="#${id}"]`);
      if(link && e.isIntersecting){
        document.querySelectorAll('.topbar nav a').forEach(a=>a.classList.remove('active'));
        link.classList.add('active');
      }
    });
  },{rootMargin:'-40% 0px -55% 0px'});
  document.querySelectorAll('section[id]').forEach(s=>obs.observe(s));
})();
