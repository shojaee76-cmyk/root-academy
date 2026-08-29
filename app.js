/* =====================================================================
   Root Academy — app logic
   EN + FA i18n, dark/light theme, factions, quizzes, glossary, helper
   ===================================================================== */

/* ---------- I18N dictionary ---------- */
const I18N = {
en:{
  brand:"Root Academy", brandTag:"Woodland Guide",
  navOverview:"Overview", navHow:"How to Play", navMech:"Core Mechanics",
  navFactions:"Factions", navStrat:"Strategies", navQuirks:"Quirks & Rules",
  navExp:"Expansions", navGloss:"Glossary", navTools:"Tools",
  heroEyebrow:"The Definitive Fan Teaching Guide",
  heroTitle:"Learn <em>ROOT</em>, the Woodland Game of Might &amp; Right",
  heroSub:"An asymmetric wargame where very different factions fight for control of the woodland — and win in very different ways. This academy teaches you everything: the rules, the quirks, the strategies, and the weird corner cases.",
  heroCta1:"▶ How to Play", heroCta2:"Explore Factions", heroCta3:"🎯 Interactive Tools",
  statPlayers:"Players", statTime:"Minutes", statVp:"Victory Points", statFactions:"Factions", statYear:"Released",
  ovEyebrow:"The Big Picture", ovTitle:"What is ROOT? What Makes It Special?",
  ovSub:"ROOT (by Cole Wehrle, published by Leder Games) belongs to a genre called the “asymmetric” wargame: every player plays by a completely different rulebook. Imagine four games happening at once on one board — they only collide when pieces meet.",
  ovP1:"<b>The premise.</b> The woodland is a shared map of clearings linked by paths, split into suits (fox, rabbit, mouse) and ruled by whoever has the most warriors + buildings there. Four factions are locked in a messy, political war of “might and right”:",
  ovList1:"<li><b>The Marquise de Cat</b> — the industrial occupier, cutting timber and building factories to exploit the forest.</li><li><b>The Eyrie Dynasties</b> — the proud, decaying bird empire trying to restore its old rule.</li><li><b>The Woodland Alliance</b> — a grassroots rebel movement of woodland creatures seeking revolution.</li><li><b>The Vagabond</b> — a lone wanderer (a trash panda!) who plays a quest-driven adventure game of his own.</li>",
  ovP2:"<b>Why it's brilliant.</b> Everyone chases victory points, but no two factions score the same way — and the catch is that defeating the current leader usually also empowers another player. It's a ruthless game of “the enemy of my enemy,” where table politics, deal-making, and reading the clock matter as much as tactics. Games are won by whoever can time a finishing push when nobody else can stop them.",
  ovP3:"<b>The golden rule of ROOT teaching:</b> don't memorize every rule for every faction. Learn the <i>shared skeleton</i> (turn phases, battle, move, rule, victory) + your own faction's one page. An instructor teaches the universal rules first, then hands everyone their own “sheet.”",
  ovCard1T:"Who is ROOT for?", ovCard1D:"ROOT is NOT a light game, but it also isn't brutally heavy. It's the perfect “step up” for people who've played a few medium games. Each faction is simple alone; the complexity comes from them colliding. Great for 3–4 players, one of the best 4-player strategy games ever made.",
  ovCard2T:"The vibe", ovCard2D:"Whimsical woodland storybox on the surface (cute anthropomorphic critters), but underneath a tense, mean, negotiation-heavy war game. Think “communal sympathy movements vs. corporate deforestation,” where cute art hides real knife-fights.",
  ovCard3T:"Why it stays fresh", ovCard3D:"The board changes every game: starting factions, which clearings they occupy, which cards come out. Four expansions add 8 more factions, so no two games ever feel the same. Every match is a different puzzle.",
  ovCard4T:"Recommended player counts", ovCard4D:"<b>4 players</b> = smoothest (Marquise + Eyrie + Alliance + Vagabond). <b>3 players</b> = tighter, more brutal. <b>2 players</b> = use Clockwork/Hirelings or it gets thin. <b>5–6</b> = possible with expansions but chaotic and long.",
  htEyebrow:"The Turn Clock", htTitle:"How a Turn Works",
  htSub:"Every faction — no matter how different — runs on the same skeleton: three phases per turn, then the next player goes clockwise. The differences live INSIDE these phases.",
  ph1t:"Birdsong", ph1d:"The “engine” phase. Factions fuel up here: the Cats craft and gain wood, the Eyrie add cards to their Decree, the Alliance spread sympathy, the Vagabond refresh items.",
  ph2t:"Daylight", ph2d:"The main action phase — where you score and scheme. Craft cards, move warriors, build, recruit, battle. Everything that changes the board happens here.",
  ph3t:"Evening", ph3d:"Cleanup & growth. Score points (many factions), draw cards up to hand limit, and prepare for next turn. Then pass to the next player.",
  htWinT:"☑️ How you WIN",
  htWinD:"Two ways. (1) <b>Race to 30 victory points</b> — the moment any player hits 30, they instantly win. (2) <b>Dominance cards</b>: four special cards, one per suit. From 10+ VP, a player may activate a dominance card to switch their private goal to “control 3 clearings of this suit.” Achieve it at the start of your Daylight and you win even without 30 points. (2P games remove dominance cards.)",
  htSetupT:"🛠️ Game setup in one breath",
  su1t:"Assign factions & order", su1d:"Pick who plays what, then set starting player + seating randomly. Standard 4P: Marquise, then Eyrie, then Alliance, then Vagabond.",
  su2t:"Score markers at 0", su2d:"Everyone starts at zero on the 30-track.",
  su3t:"Draw hands", su3d:"Shuffle the deck (only 2P: remove the 4 dominance cards). Each player draws 3 cards.",
  su4t:"Place ruins", su4d:"Four clearings marked “R” get a ruin token (only the Vagabond can loot them).",
  su5t:"Faction setup", su5d:"In order, each player follows their own board's setup — the Cats claim the center, the Eyrie build roosts, the Alliance place sympathy, the Vagabond starts in a forest.",
  su6t:"Leave the deck “forest” side up", su6d:"For the first game the deck sits face down with the forest side up. The deck is a shared resource, not individual.",
  cmEyebrow:"The Shared Skeleton", cmTitle:"Core Mechanics Everyone Uses", cmSub:"These rules apply to every faction. Master them and 80% of the game clicks.",
  cm1t:"Cards & Suits", cm1d:"Every card has a <b>suit</b>: fox 🦊, rabbit 🐇, mouse 🐭, or bird 🐦. <b>Birds are wild</b>. Cards also have a <b>crafting cost</b>; match it with crafting pieces of that suit to craft items & effects. Special cards: 5 <b>Ambush</b> and 4 <b>Dominance</b>.",
  cm2t:"Rule (Control)", cm2d:"The <b>ruler</b> of a clearing is the player with the most warriors + buildings there. Tokens and the Vagabond pawn don't count. Ties → nobody rules. Rule matters for move, craft, build, and several faction powers.",
  cm3t:"Move", cm3d:"Move any warriors to an adjacent clearing. You must <b>rule the origin, destination, or both</b>. No movement limits — a piece can move multiple times in one turn. The Vagabond moves by “trekking” with items.",
  cm4t:"Battle", cm4d:"Choose a clearing where you have warriors and an enemy. Roll the two custom dice: <b>attacker takes the higher roll, defender the lower</b>. Defender may play an <b>Ambush</b> first to deal 2 free hits. Score <b>1 VP per enemy building or token</b> removed.",
  cm5t:"Craft", cm5d:"Spend matching cards to activate <b>crafting pieces</b> (workshops, roosts, gardens...) in clearings. Gains <b>items</b> (boots 🥾, swords ⚔️, hammers, torches...) or <b>persistent effects</b>, and scores VP on the card.",
  cm6t:"Scoring & VP", cm6d:"Everyone gets 1 VP for removing an enemy building/token and VP from crafting. On top, <b>each faction has its own unique scoring engine</b>. Learn YOUR engine; track the race; remember rule-ties block control.",
  cm7t:"Negotiation", cm7d:"Talk is free and <b>non-binding</b>. You can threaten, promise, and ally informally — but almost nothing is enforced (only the Vagabond's formal Coalition). Deal-making is a core skill.",
  cm8t:"Bird cards are wild", cm8d:"Whenever a rule asks for cards “of a suit,” a bird can stand in for fox, rabbit, or mouse. Birds are the most flexible, fought-over cards in the deck.",
  cm9t:"The pieces", cm9d:"Limited pieces per faction. <b>Warriors</b> = battle strength; <b>Buildings</b> = permanent, score & act; <b>Tokens</b> = one-shot or fragile. Removed pieces return to your supply. Run out of warriors? You can't field more.",
  cmTip:"Remember the quirky scoring quirk: you only score <b>1</b> VP for removing an enemy building or token — never for removing warriors. That makes warriors cheap to lose but painful to lack.",
  faEyebrow:"The Cast", faTitle:"The Factions", faSub:"Each faction is its own game. Tap a card to open its full teach-sheet: identity, how it scores, its loop, and its quirks.",
  fAll:"All", fBase:"Base Game", fExp:"Expansions", fSearch:"Search factions…",
  pBase:"Base Game", pExp:"Riverfolk Exp.", pExp2:"Underworld Exp.", pExp3:"Marauder Exp.",
  "fc.marquise.name":"Marquise de Cat", "fc.marquise.tag":"Builder", "fc.marquise.d":"The industrial occupier. Score points by building workshops, sawmills and recruiters, driven by a wood economy. Early board dominance, but brittle and reactive.", "fc.marquise.diff":"Difficulty: ★★",
  "fc.eyrie.name":"Eyrie Dynasties", "fc.eyrie.tag":"Decree Engine", "fc.eyrie.d":"Proud bird empire. Commit cards to a growing Decree each turn and MUST obey it — build roosts for points. Powerful momentum, but one slip = turmoil and a reset.", "fc.eyrie.diff":"Difficulty: ★★★",
  "fc.alliance.name":"Woodland Alliance", "fc.alliance.tag":"Rebellion", "fc.alliance.d":"Guerrilla rebels. Spread sympathy tokens that quietly score points, then “revolt” into bases to spawn guerrilla warriors. Slow burn, explosive comeback.", "fc.alliance.diff":"Difficulty: ★★★",
  "fc.vagabond.name":"Vagabond", "fc.vagabond.tag":"Adventurer", "fc.vagabond.d":"A lone trash panda playing his own quest game. Explores ruins, crafts items, slays and befriends. Single pawn, sword & boot economy, and the Coalition power.", "fc.vagabond.diff":"Difficulty: ★★",
  "fc.lizard.name":"Lizard Cult", "fc.lizard.tag":"Converter", "fc.lizard.d":"Weird, patient cult. Turn your warriors into acolytes, build sacred gardens, and score from discards and converted clearings. Slow, strange, surprisingly strong.", "fc.lizard.diff":"Difficulty: ★★★★",
  "fc.riverfolk.name":"Riverfolk Company", "fc.riverfolk.tag":"Merchant", "fc.riverfolk.d":"The otter merchant guild. Sells card draws, warriors, and mercenary actions to OTHER players for funds, then turns funds into trade posts and victory points.", "fc.riverfolk.diff":"Difficulty: ★★★★★",
  "fc.duchy.name":"Underground Duchy", "fc.duchy.tag":"Politicians", "fc.duchy.d":"The mole royals. Tunnel everywhere underground, sway and dismiss ministers for actions, and build a powerful engine. Flexible but needs careful minister management.", "fc.duchy.diff":"Difficulty: ★★★",
  "fc.corvid.name":"Corvid Conspiracy", "fc.corvid.tag":"Bluffers", "fc.corvid.d":"Prankster magpies. Place face-down plot tokens (bombs, snares, extortions, raids) and score when opponents trigger or flip them. Bluffing and chaos queens.", "fc.corvid.diff":"Difficulty: ★★★★",
  "fc.hundreds.name":"Lord of the Hundreds", "fc.hundreds.tag":"Warlord", "fc.hundreds.d":"The boar warlord. Fields massive warbands that score for their size, with a personal Lord token. Aggressive, snowbally, and unstoppable if unchecked.", "fc.hundreds.diff":"Difficulty: ★★★",
  "fc.keepers.name":"Keepers in Iron", "fc.keepers.tag":"Relic Hunters", "fc.keepers.d":"Deer knights hunting lost Relics. Place Relic tokens, devote retainers to guard them, and score for wielded Relics. Brilliant and demanding, with a harsh recall tempo.", "fc.keepers.diff":"Difficulty: ★★★★★",
  mClose:"Close",
  stEyebrow:"Winning the War", stTitle:"Strategy Guide", stSub:"The meta-principles first, then faction-by-faction advice. Tap to expand each.",
  stGlobalT:"🌍 The 5 Universal Rules of ROOT",
  stGlobalL:"<li><b>Keep the leader honest.</b> If someone runs away while everyone squabbles, they win. Police the leader — but smartly, because hurting the leader usually also benefits from the chaos.</li><li><b>Understand each faction's clock.</b> Some (Cats, Eyrie, Hundreds) explode early; others (Alliance, Lizard, Keepers) ramp late. Know who is “peaking” and when to strike.</li><li><b>Negotiate, but trust nothing.</b> Offer help, ask for help, promise — but remember it's all non-binding. Trust earns leverage; naivety loses games.</li><li><b>Don't fight wars you can't win.</b> Removing warriors scores nothing. Only attack where removing buildings/tokens scores or breaks an engine. Spiteful battles lose games.</li><li><b>Protect your engine, then your points.</b> Early: build your scoring engine and defend its key pieces. Late: calculate exact VP and force the ending. Win in one turn if you can.</li>",
  "s.marquise.t":"Marquise de Cat — “Build tall, don't overextend”", "s.marquise.d":"<p>Score by <b>building</b>: workshops, sawmills, and recruiters all grant VP the more you build them. Fuel everything with wood.</p><ul style='margin-top:8px'><li>Engine: build a dense, defended cluster early — it generates wood, points, and warriors.</li><li>Overwork: spend a matching card to gain extra wood in a clearing. Don't let wood droughts stall you.</li><li>Weakness: you start with the most stuff = the biggest target. Fortify your sawmills; lose the wood chain and the engine dies.</li><li>Tip: you score big hitting 2–4 buildings in one turn via the tracks. Plan the finishing build.</li></ul>",
  "s.eyrie.t":"Eyrie Dynasties — “Momentum is everything”", "s.eyrie.d":"<p>Each turn add cards to four Decree columns (Recruit, Move, Build, Battle) and <b>must</b> fully obey them. Score VP for every roost you rule at Evening. Fail → <b>turmoil</b>: lose 1 VP per bird card, discard the Decree, switch leader.</p><ul style='margin-top:8px'><li>Engine: a growing Decree = a growing action engine + points. Build roosts early for the VP stream.</li><li>Flex: put bird cards in the strictest columns (Build &amp; Battle) first — they never lock you into a suit.</li><li>Don't over-commit: adding a suited Move card when enemies could vacate that suit = guaranteed turmoil. Add just 1 bird per turn early to stay safe.</li><li>Leaders matter: Despot, Commander, Builder — pick for your plan.</li><li>Quirk: on turmoil your roosts stay but your Decree resets. The whole game is delaying that reset until you've built an insurmountable lead.</li></ul>",
  "s.alliance.t":"Woodland Alliance — “Fragile early, explosive late”", "s.alliance.d":"<p>Start with almost nothing and grow through <b>sympathy tokens</b> (score VP, make you hated) and <b>revolts</b> that turn sympathy into bases + a swarm of guerrilla warriors.</p><ul style='margin-top:8px'><li>Engine: spread sympathy for slow steady points, then revolt in a defended clearing to threaten a big area.</li><li>Guerrilla: your warriors are hard to remove and you battle on preferable terms.</li><li>A base lets you keep recruiting. Lose your bases and you're crippled — defend them.</li><li>Quirk: you're frustrating early because opponents rarely waste actions hitting sympathy. Use that to scale quietly.</li><li>Tip: time your revolt to convert several sympathy tokens at once for a huge VP burst and plant a base where it forces defense.</li></ul>",
  "s.vagabond.t":"Vagabond — “Adventure economy”", "s.vagabond.d":"<p>A lone pawn who does everything through <b>items</b>: boots (move), swords (battle), items for quests and crafting. Gain items by exploring ruins, questing, and crafting.</p><ul style='margin-top:8px'><li>Engine: get items quickly (explore ruins!), then match item actions to VP opportunities. Quests are your richest source.</li><li>Stay nimble: strike the leader then slip away.</li><li>Relations: go <b>Hostile</b> to auto-battle one faction (great late), or use the <b>Coalition</b> to ally and win together.</li><li>Quirk: your pawn is never removed. When items run out you must Rest. Items ARE your health bar.</li><li>Tip: every turn should quietly advance quests or score. “Helping” factions racks up big VP.</li></ul>",
  "s.lizard.t":"Lizard Cult — “Patience, conversion, gardens”", "s.lizard.d":"<p>Score by <b>gardens</b> (score each Evening by suit) and converting enemies into acolytes. Your warriors are “enlightened” — when opponents would remove them, they join you as Acolytes.</p><ul style='margin-top:8px'><li>Engine: place gardens matching ruling suits, score at Evening; use acolytes to convert and build more gardens.</li><li>Quirk: your warriors can't move normally — you discard cards for suits and use Acolytes instead.</li><li>Leverage discards: any time ANYONE discards a card matching your suit, you benefit. Encourage chaos.</li><li>Tip: opponents often leave you alone while they dogpile the obvious leader — you quietly grind garden VP. Be the quiet winner.</li></ul>",
  "s.riverfolk.t":"Riverfolk Company — “Everyone's friend (for a price)”", "s.riverfolk.d":"<p>No loyalty — you <b>sell services</b> (card draws, warriors, mercenary attacks) to other players for <b>funds</b>, then spend funds to buy trade posts (each scoring VP) and actions.</p><ul style='margin-top:8px'><li>Engine: set prices on service tracks; opponents pay you to help. Turn funds into trade posts for points.</li><li>Score 1 VP per 2 funds each Birdsong; trade posts give steady VP.</li><li>Be indispensable — make your services so useful opponents keep paying. But your real goal is your own points.</li><li>Quirk: you're the most “meta” faction. Newer players may refuse to buy from you, starving you — adapt and make deals irresistible.</li></ul>",
  "s.duchy.t":"Underground Duchy — “Ministerial engine, tunnel mobility”", "s.duchy.d":"<p>The moles <b>sway</b> ministers (each giving repeated actions), <b>tunnel</b> to any connected clearing, and build a rich engine. Score via buildings and swaying.</p><ul style='margin-top:8px'><li>Engine: sway the right ministers to multiply actions; dismiss others for one-shot bursts.</li><li>Mobility: tunnels let you surge anywhere — a control faction that can punish anyone anywhere.</li><li>Quirk: your buildings need defended clearings; lost swaying tempo hurts. Manage ministers like a hand of politicking.</li><li>Tip: you score by building — do it early and often, use tunnels to threaten the leader's undefended flanks.</li></ul>",
  "s.corvid.t":"Corvid Conspiracy — “Bluffing and plots”", "s.corvid.d":"<p>Your plots (face-down tokens) are the game: Bomb 💣, Snare 🪤, Extortion 🪙, Raid ⚔️. Score when opponents are forced to flip/discover them.</p><ul style='margin-top:8px'><li>Engine: place plots to threaten key clearings; opponents must gamble on flipping (risk) or leaving them (bombs go off).</li><li>Bluff: a face-down plot reads whatever you want. Use dread to extract concessions and detours.</li><li>Quirk: score for plots being resolved/removed and for extortion. Guard your plot density.</li><li>Tip: multiply presence — scattered plots, active pressure, never let them guess your real bomb.</li></ul>",
  "s.hundreds.t":"Lord of the Hundreds — “The snowballing horde”", "s.hundreds.d":"<p>The boar warlord. Your <b>warbands</b> (warrior groups) score for board presence and your <b>Lord</b> token battles relentlessly. You're THE aggressor.</p><ul style='margin-top:8px'><li>Engine: rage — grow warbands and keep them fighting; your themed decrees scale with rage.</li><li>Quirk: warband placement is driven by themed suit decrees — balance mechanical strength with the compulsion.</li><li>Tip: go big early. You peak mid-game; knock out engines before you fade, use the Lord to press.</li></ul>",
  "s.keepers.t":"Keepers in Iron — “Relic tempo”", "s.keepers.d":"<p>Deer knights hunting lost Relics. Place Relic tokens, devote <b>retainers</b> to guard them, and score for each Relic you wield at Evening.</p><ul style='margin-top:8px'><li>Engine: plant Relics, devote retainers, defend them — each Evening scores per Relic under a retainer.</li><li>Quirk: pieces are limited and tempo is brutal if you over-reach; you must “recall” and re-devote. Balance scoring with survivability.</li><li>Tip: keep Relic-holding clearings defended. If opponents dismantle your retainers, re-devote fast. Stay lean and score.</li></ul>",
  quEyebrow:"Rules Gremlins", quTitle:"Quirks, Weird Rules & Timing Traps", quSub:"The corner cases that trip up every new player (and some veterans). The “oh, THAT's what that rule means” moments.",
  q1t:"Birds are wild — but NOT for crafting cost", q1d:"The most common beginner trap: a bird card counts as any suit for spending/matching, BUT when you craft it, the bird's own crafting cost is the only thing that matters. Birds make OTHER cards flexible; the bird card's own cost must be paid in its printed suits.",
  q2t:"Rule is warriors + buildings — ties mean NOBODY rules", q2d:"Tokens and the Vagabond pawn never count toward rule. If two players tie for most pieces, NEITHER rules — which shuts down moves, crafts, and builds. Veterans tie up enemy clearings to “deny rule.”",
  q3t:"You score for buildings & tokens removed, NEVER warriors", q3d:"A 1-VP-per-building/token rule that never applies to warriors. Battles over pure warrior counts are usually wasteful — the opponent just reraises them from supply.",
  q4t:"The defender chooses WHICH pieces get hit", q4d:"After rolls, the defender picks which of their own pieces die (warriors first, then buildings/tokens). So a defender can always protect a precious building by sacrificing warriors. Killing the thing you want often takes multiple hits.",
  q5t:"Ambush happens BEFORE the dice — and can be foiled", q5d:"Ambush deals 2 instant hits before combat rolls. But if the attacker ALSO plays a matching ambush they “foil” it — cancel the defender's (defender still discards theirs). Big combat leverage; watch for the 2 bird ambushes.",
  q6t:"Eyrie turmoil punishes bird cards", q6d:"On turmoil the Eyrie lose 1 VP PER bird card in their Decree (including Loyal Viziers). A Decree stuffed with birds gives explosive actions but a huge turmoil penalty. Be careful what you decree.",
  q7t:"The Vagabond's pawn is NEVER removed", q7d:"You can't be killed off the board. Instead your resources are USED items — when you run out you must “Rest” (a whole turn) to refresh them. Your item economy IS your health bar.",
  q8t:"Buildings need slots — you can't build in a full clearing", q8d:"Each clearing has finite slots (white boxes); ruins fill slots until the Vagabond loots them. Overbuilding blocks future builds — denying a key clearing's slot is a real tactic. Watch the slot economy.",
  q9t:"Deals are NON-BINDING — nothing is enforced", q9d:"You can promise anything. The only real alliance is the Vagabond's Coalition. Trust, betrayal, and table talk are fair game — veterans exploit this ruthlessly. Keep your word if you want future leverage.",
  q10t:"Dominance wins ignore the score track", q10d:"A dominance card (from 10+ VP) replaces your goal with “control 3 clearings of this suit” at the START of your Daylight. While active you can't score normally. Other players can STEAL an available dominance card from the map by spending a matching card. Timing and protection are everything.",
  q11t:"Riverfolk funds & the mercenary rule", q11d:"The Riverfolk refill their Payments box automatically when empty. And the Vagabond can NEVER buy Riverfolk mercenaries. Subtle, thematic, and easily forgotten at the table.",
  q12t:"Lizard warriors are “enlightened” — killing them feeds the Cult", q12d:"Opponents removing a Lizard warrior converts it into an Acolyte on the Cult board instead of removing it — literally fueling their spells. Chip the Cult by denying their gardens, never by wearing down their warriors.",
  exEyebrow:"Growing the Woodland", exTitle:"Expansions & the Full Cast", exSub:"ROOT's four expansions add more factions, Vagabonds, maps, and modes. Here's the roadmap.",
  ex1d:"Adds the <b>Riverfolk Company</b> (merchant otters) and the <b>Lizard Cult</b> (conversion), plus 3 new Vagabonds and the first <b>Mechanical Marquise</b> automa for solo/co-op play.",
  ex1m1:"+2 Factions", ex1m2:"+3 Vagabonds", ex1m3:"Solo Mode",
  ex2d:"Adds the <b>Underground Duchy</b> (ministerial moles) and the <b>Corvid Conspiracy</b> (bluffing magpies), plus 2 new double-sided maps (mountain & lake).",
  ex2m1:"+2 Factions", ex2m2:"+2 Maps",
  ex3d:"Adds the <b>Lord of the Hundreds</b> (boar warlord) and the <b>Keepers in Iron</b> (relic-hunting deer), more Vagabonds, and the <b>Hirelings</b> system for variable player counts.",
  ex3m1:"+2 Factions", ex3m2:"Hirelings",
  ex4d:"<b>Clockwork Expansion</b> lets you play solo/co-op against automa opponents. <b>Hirelings</b> (Marauder) add semi-cooperative mercenary pieces for better 2–3 player games.",
  ex4m1:"Solo / Co-op", ex4m2:"Variable Count",
  exTip:"<b>Suggested buy order (most players agree):</b> Base game → Marauder (best 2–3p fix) → Riverfolk (Lizard Cult + solo) → Underworld (maps + Corvids/Duchy). But many buy by whichever faction theme they love most. All are excellent.",
  glEyebrow:"Speak Woodland", glTitle:"Glossary of Terms", glSub:"Search or scroll. Every term a teaching table gets asked.", glSearch:"Type a word… e.g. ambush, decree, sympathy",
  tlEyebrow:"Interactive", tlTitle:"Teaching & Play Tools", tlSub:"Three helpers you can use while you teach or play. Refresh to restart them.",
  tool1t:"Rules Quiz", tool1d:"Test yourself (or your students) on the core rules. 8 questions, instant feedback + a score.", tool1b:"Start Quiz →",
  tool2t:"“Which Faction Are You?” Quiz", tool2d:"Answer 5 gut-feeling questions and find the faction whose personality matches yours.", tool2b:"Find Out →",
  rulesQuizTitle:"🎓 Rules Quiz", next:"Next →", retryQuiz:"Try Again",
  factionQuizTitle:"🦊 Which Faction Are You?", factionQuizSub:"Answer honestly. There are no wrong answers — only woodland personalities.",
  fqTitle:["How do you like to win games?","Your perfect game table looks like…","When someone attacks you, you…","Pick a vibe you relate to most:","Your ideal game length is…"],
  helperTitle:"📋 Turn Helper Checklist", helperSub:"Tick off each step as your group works through a turn. Refresh to reset.", helperReset:"↺ Reset",
  h1t:"Birdsong — fuel the engine", h1d:"Recruit, craft, draw, sympathy, etc. (faction-specific)",
  h2t:"Daylight — plan your actions", h2d:"Craft / Move / Battle / Build — check rule & targets",
  h3t:"Score your VP", h3d:"Buildings, roosts, sympathy, quests, crafted items, removals.",
  h4t:"Draw / discard to hand limit", h4d:"Usually up to 5 cards at Evening.",
  h5t:"Check dominance / coalition", h5d:"Any alternative win conditions active?",
  h6t:"Pass clockwise", h6d:"Next player begins their Birdsong.",
  h7t:"Leader check", h7d:"Who's at the VP lead? Table reacts if needed.",
  h8t:"Someone at 30+? They win", h8d:"Otherwise continue. (Or dominance achieved at Daylight start.)",
  apEyebrow:"Housekeeping", apTitle:"Sources, Credits & the Fine Print",
  apP1:"This is an unofficial, fan-made teaching resource. ROOT is designed by <b>Cole Wehrle</b>, published by <b>Leder Games</b>, illustrated by <b>Kyle Ferrin</b>. The authoritative rules are in <b>The Law of Root</b>. Full rules reference: root.livingrules.io and BoardGameGeek.",
  apP2:"Buy the game & support the creators at ledergames.com. This site is a study aid, not a replacement for the real rulebook or components.",
  apP3:"<b>Sources:</b> The Law of Root (root.livingrules.io), BoardGameGeek, Leder Games official site. Faction summaries written for teaching clarity.",
  footBrand:"Root Academy", footSub:"— a fan teaching guide to ROOT.",
  footDisc:"Not affiliated with, or endorsed by, Leder Games. ROOT, its factions, and artwork are © their respective owners. Built for education and fandom.",
  ph1en:"Phase 1", ph2en:"Phase 2", ph3en:"Phase 3",
  ex1t:"The Riverfolk Expansion", ex2t:"The Underworld Expansion", ex3t:"The Marauder Expansion", ex4t:"Clockwork & Solo Play",
  "fm.marq.l1":"Dense, defended cluster early — it generates wood, points, and warriors.",
  "fm.marq.l2":"Build matching buildings so their VP tracks stack higher each turn.",
  "fm.marq.l3":"Protect the wood chain at all costs; lose it and the engine stalls.",
  "fm.marq.score":"Score by building: each workshop/sawmill/recruiter is worth more the more you build.",
  "fm.marq.q":"Field Hospitals: losing warriors can return them next Birdsong — your 'dead' troops resurrect.",
  "fm.eyr.l1":"Add cards to the Decree and obey every column left-to-right without fail.",
  "fm.eyr.l2":"Build roosts; score VP for each roost you rule at Evening.",
  "fm.eyr.l3":"Keep the Decree legal — one unmet card triggers turmoil.",
  "fm.eyr.score":"Score roosts you rule at Evening; momentum snowballs as the Decree grows.",
  "fm.eyr.q":"Turmoil: lose 1 VP per bird card in your Decree, then reset — plan the reset.",
  "fm.all.l1":"Spread sympathy tokens quietly for steady points.",
  "fm.all.l2":"Gather supporters (cards) to fuel revolts.",
  "fm.all.l3":"Revolt in a defended clearing to drop a base and spawn guerrillas.",
  "fm.all.score":"Score by spreading sympathy and revolting; guerrilla warriors make bases stand.",
  "fm.all.q":"Attacks on your sympathy give you supporters — getting hit can help you.",
  "fm.vag.l1":"Craft items and explore ruins to arm yourself.",
  "fm.vag.l2":"Complete quests for VP and extra items.",
  "fm.vag.l3":"Decide: stay friendly (Coalition) or go Hostile against a faction.",
  "fm.vag.score":"Score quests, crafting, and 'helping' other factions.",
  "fm.vag.q":"Your pawn is never removed — when items run out you must Rest a whole turn.",
  "fm.liz.l1":"Convert discarded pieces into acolytes on your board.",
  "fm.liz.l2":"Place gardens in clearings you rule and score them at Evening.",
  "fm.liz.l3":"Use acolytes to convert and push your garden engine.",
  "fm.liz.score":"Score gardens each Evening by suit; conversions also yield points.",
  "fm.liz.q":"Your 'enlightened' warriors become acolytes when removed — killing them fuels you.",
  "fm.riv.l1":"Sell services (cards, warriors, actions) to other players for funds.",
  "fm.riv.l2":"Spend funds to establish trade posts that score VP.",
  "fm.riv.l3":"Score 1 VP per 2 funds each Birdsong; balance selling vs. self-investment.",
  "fm.riv.score":"Score from trade posts and from funds on hand each Birdsong.",
  "fm.riv.q":"The Vagabond can never buy your mercenaries — a subtle table quirk.",
  "fm.duc.l1":"Sway ministers to gain repeated actions.",
  "fm.duc.l2":"Use tunnels to emerge in connected clearings anywhere.",
  "fm.duc.l3":"Build and expand; balance ministers with dismissals for bursts.",
  "fm.duc.score":"Score by building and by swaying ministers.",
  "fm.duc.q":"Ministers are limited; losing swaying tempo to exile hurts your engine.",
  "fm.cor.l1":"Place face-down plot tokens (Bomb, Snare, Extortion, Raid).",
  "fm.cor.l2":"Opponents must gamble — flip or risk the bombs going off.",
  "fm.cor.l3":"Score when plots resolve or are removed, and from extortion.",
  "fm.cor.score":"Score for resolving/removing plots and for Extortion payouts.",
  "fm.cor.q":"Bluffing is the game — a face-down plot reads however you want it to.",
  "fm.hun.l1":"Field large warbands that score for their size.",
  "fm.hun.l2":"Your Lord token battles relentlessly against enemies.",
  "fm.hun.l3":"Grow rage to scale your themed decrees and aggression.",
  "fm.hun.score":"Score for warband size and board presence; aggressive and snowbally.",
  "fm.hun.q":"You peak mid-game — go big early before opponents stabilize.",
  "fm.kee.l1":"Place Relic tokens and devote retainers to guard them.",
  "fm.kee.l2":"Score each Evening for every Relic you currently wield.",
  "fm.kee.l3":"Recall and re-devote retainers as opponents dismantle your guard.",
  "fm.kee.score":"Score for each Relic under a retainer at Evening.",
  "fm.kee.q":"Pieces are limited and tempo is brutal — over-extending costs you dearly."
},
fa:{
  brand:"آکادمی روت", brandTag:"راهنمای جنگل",
  navOverview:"نمای کلی", navHow:"چطور بازی کنیم", navMech:"مکانیک‌های اصلی",
  navFactions:"جناح‌ها", navStrat:"استراتژی", navQuirks:"نکات و قوانین",
  navExp:"گسترش‌ها", navGloss:"واژه‌نامه", navTools:"ابزارها",
  heroEyebrow:"راهنمای آموزشی جامع هواداری",
  heroTitle:"<em>روت</em> را یاد بگیر؛ بازی قدرت و عدالت جنگل",
  heroSub:"یک بازی جنگی نامتقارن که جناح‌های کاملاً متفاوت برای کنترل جنگل می‌جنگند و هرکدام به شکلی متفاوت برنده می‌شوند. این آکادمی همه‌چیز را به تو یاد می‌دهد: قوانین، نکات ریز، استراتژی‌ها و حالت‌های عجیب.",
  heroCta1:"▶ چطور بازی کنیم", heroCta2:"جناح‌ها را ببین", heroCta3:"🎯 ابزارهای تعاملی",
  statPlayers:"نفر", statTime:"دقیقه", statVp:"امتیاز پیروزی", statFactions:"جناح", statYear:"سال انتشار",
  ovEyebrow:"تصویر بزرگ", ovTitle:"روت چیست؟ چه چیزی آن را خاص می‌کند؟",
  ovSub:"روت (ساخته کول ورله، نشر لدر گیمز) به ژانر بازی‌های جنگی «نامتقارن» تعلق دارد: هر بازیکن با قوانین کاملاً متفاوتی بازی می‌کند. تصور کن چهار بازی هم‌زمان روی یک صفحه انجام شود — و فقط وقتی قطعات به هم برسند برخورد می‌کنند.",
  ovP1:"<b>داستان.</b> جنگل یک نقشه مشترک از محوطه‌های متصل به مسیرهاست، به خال‌ها (روباه، خرگوش، موش) تقسیم شده و هر کسی که بیشترین جنگجو + ساختمان را آن‌جا دارد بر آن حکومت می‌کند. چهار جناح در یک جنگ سیاسی و بهم‌ریخته برای «قدرت و حق» گرفتار شده‌اند:",
  ovList1:"<li><b>مارکیز د که‌ت</b> — اشغالگر صنعتی که درخت‌ها را می‌بُرد و کارخانه می‌سازد.</li><li><b>سلسله اِیری</b> — امپراتوری پرنده‌های مغرور که می‌خواهد حکومت قدیمی‌اش را برگرداند.</li><li><b>اتحاد جنگل</b> — جنبش شورشی مردمی موجودات جنگل برای انقلاب.</li><li><b>واگاباند</b> — یک رهگذر تنها (راکون!) که بازی ماجراجویی خودش را انجام می‌دهد.</li>",
  ovP2:"<b>چرا فوق‌العاده است؟</b> همه دنبال امتیاز پیروزی‌اند، اما هیچ دو جناحی شبیه هم امتیاز نمی‌گیرند — و نکته این است که شکست دادن رهبر فعلی معمولاً بازیکن دیگری را قوی‌تر می‌کند. این یک بازی بی‌رحمانه از «دشمنِ دشمنِ من» است که سیاست میز، معامله و خواندن ساعت بازی به اندازه تاکتیک مهم است.",
  ovP3:"<b>قانون طلاییِ آموزش روت:</b> سعی نکن همه قوانین همه جناح‌ها را حفظ کنی. اسکلت مشترک (فازهای نوبت، نبرد، حرکت، حکومت، پیروزی) + یک صفحه جناح خودت را یاد بگیر. مربی اول قوانین عمومی را درس می‌دهد، بعد به هرکس «برگه» خودش را می‌دهد.",
  ovCard1T:"روت برای چه کسی است؟", ovCard1D:"روت بازی سبکی نیست، اما خیلی سنگین هم نیست. «گام بعدی» عالی برای کسانی است که چند بازی متوسط زده‌اند. هر جناح به تنهایی ساده است؛ پیچیدگی از برخورد آن‌هاست. برای ۳–۴ نفر عالی است.",
  ovCard2T:"حال و هوا", ovCard2D:"ظاهراً یک جعبه داستانی لطیف جنگلی، اما در باطن یک بازی جنگی پرتنش و پر از مذاکره. فکر کن «جنبش‌های همدلی جمعی علیه قطع جنگل»؛ هنر بامزه پشتش چاقوی واقعی دارد.",
  ovCard3T:"چرا همیشه تازه می‌ماند", ovCard3D:"صفحه در هر بازی عوض می‌شود: جناح‌های شروع‌کننده، محوطه‌ها و کارت‌ها. چهار گسترش هم ۸ جناح دیگر اضافه می‌کنند، پس هیچ دو بازی‌ای شبیه هم نیست.",
  ovCard4T:"تعداد بازیکن پیشنهادی", ovCard4D:"<b>۴ نفر</b> = بهترین تجربه. <b>۳ نفر</b> = فشرده‌تر و بی‌رحمانه‌تر. <b>۲ نفر</b> = با Clockwork/Hirelings یا نازک می‌شود. <b>۵–۶ نفر</b> = با گسترش‌ها ممکن ولی شلوغ.",
  htEyebrow:"ساعت نوبت", htTitle:"یک نوبت چطور کار می‌کند",
  htSub:"هر جناح — حتی کاملاً متفاوت — روی یک اسکلت یکسان می‌چرخد: سه فاز در هر نوبت، بعد نوبت به بازیکن بعدی می‌رسد. تفاوت‌ها داخل این فازهاست.",
  ph1t:"بردسانگ", ph1d:"فاز «موتور». جناح‌ها اینجا سوخت می‌گیرند: که‌ت‌ها چوب، اِیری‌ها فرمان، اتحاد همدلی، واگاباند آیتم‌ها.",
  ph2t:"دی‌لایت", ph2d:"فاز اصلی عمل — جایی که امتیاز می‌گیری و نقشه می‌کشی. کارت می‌سازی، جنگجو می‌بری، می‌سازی، سرباز می‌گیری، می‌جنگی. هر چیزی که صفحه را عوض می‌کند اینجاست.",
  ph3t:"ایونینگ", ph3d:"پاکسازی و رشد. امتیاز بگیر (خیلی از جناح‌ها)، تا حد دست کارت بکش و برای نوبت بعد آماده شو. بعد نوبت به بعدی.",
  htWinT:"☑️ چطور برنده می‌شوی",
  htWinD:"دو راه. (۱) <b>مسابقه به ۳۰ امتیاز پیروزی</b> — لحظه‌ای که هر بازیکنی به ۳۰ برسد، فوراً برنده می‌شود. (۲) <b>کارت‌های دومیننس</b>: چهار کارت ویژه، یکی برای هر خال. از ۱۰+ امتیاز، بازیکن می‌تواند دومیننس را فعال کند تا هدفش «کنترل ۳ محوطه از این خال» شود. اگر در شروع دی‌لایت به آن برسد حتی بدون ۳۰ امتیاز برنده می‌شود. (در بازی ۲ نفره دومیننس حذف می‌شود.)",
  htSetupT:"🛠️ راه‌اندازی بازی در یک نفس",
  su1t:"جناح و ترتیب را تعیین کن", su1d:"انتخاب کنید چه کسی چه جناحی باشد، بعد شروع‌کننده و نشستن را تصادفی کنید. استاندارد ۴P: مارکیز، اِیری، اتحاد، واگاباند.",
  su2t:"نشانگر امتیاز روی صفر", su2d:"همه از صفر در مسیر ۳۰ شروع می‌کنند.",
  su3t:"دست بکش", su3d:"دک را بزن (فقط ۲P: ۴ کارت دومیننس را حذف کن). هر بازیکن ۳ کارت می‌کشد.",
  su4t:"خرابه‌ها را بگذار", su4d:"چهار محوطه با علامت «R» توکن خرابه می‌گیرند (فقط واگاباند می‌تواند غارتشان کند).",
  su5t:"راه‌اندازی جناح", su5d:"به ترتیب، هر بازیکن طبق صفحه‌ی جناح خودش راه‌اندازی می‌کند — که‌ت‌ها مرکز را، اِیری‌ها لانه‌ها، اتحاد همدلی، واگاباند در جنگل.",
  su6t:"دک را با رویه «جنگل» بگذار", su6d:"برای اولین بازی دک رو به پایین و با رویه جنگل گذاشته می‌شود. دک منبع مشترک است نه شخصی.",
  cmEyebrow:"اسکلت مشترک", cmTitle:"مکانیک‌های اصلی که همه استفاده می‌کنند", cmSub:"این قوانین برای هر جناحی اعمال می‌شود. به این‌ها مسلط شو و ۸۰٪ بازی رمزگشایی می‌شود.",
  cm1t:"کارت‌ها و خال‌ها", cm1d:"هر کارت یک <b>خال</b> دارد: روباه 🦊، خرگوش 🐇، موش 🐭 یا پرنده 🐦. <b>پرنده‌ها وحشی‌اند</b>. کارت‌ها <b>هزینه ساخت</b> هم دارند؛ با قطعات ساختِ همان خال مطابقت بده تا آیتم بسازی. کارت‌های ویژه: ۵ <b>کمین</b> و ۴ <b>دومیننس</b>.",
  cm2t:"حکومت (کنترل)", cm2d:"<b>حاکم</b> یک محوطه بازیکنی است که بیشترین جنگجو + ساختمان را آن‌جا دارد. توکن‌ها و مهره واگاباند به حساب نمی‌آیند. تساوی → هیچ‌کس حاکم نیست. حکومت برای حرکت، ساخت، و چند قدرت جناحی مهم است.",
  cm3t:"حرکت", cm3d:"هر تعداد جنگجو را به محوطه مجاور ببر. باید <b>حاکم مبدأ، مقصد یا هر دو</b> باشی. محدودیت حرکت نیست — یک قطعه می‌تواند چند بار در یک نوبت حرکت کند.",
  cm4t:"نبرد", cm4d:"محوطه‌ای را انتخاب کن که آن‌جا جنگجو و دشمن داری. دو تاس را بنداز: <b>مهاجم عدد بزرگ‌تر، مدافع عدد کوچک‌تر</b>. مدافع می‌تواند اول یک <b>کمین</b> بزند تا ۲ ضربه رایگان بدهد. با حذف هر <b>ساختمان یا توکن دشمن</b> ۱ امتیاز می‌گیری.",
  cm5t:"ساخت (کرافت)", cm5d:"کارت‌های هم‌خال را خرج کن تا <b>قطعات ساخت</b> (کارگاه، لانه، باغ...) را فعال کنی. <b>آیتم</b> (چکمه 🥾، شمشیر ⚔️...) یا <b>اثر ماندگار</b> می‌دهد و امتیاز کارت را می‌گیری.",
  cm6t:"امتیاز و VP", cm6d:"همه برای حذف ساختمان/توکن دشمن ۱ امتیاز و برای ساخت می‌گیرند. علاوه بر آن <b>هر جناح موتور امتیازگیری مخصوص خودش</b> را دارد. موتور خودت را یاد بگیر.",
  cm7t:"مذاکره", cm7d:"حرف زدن رایگان و <b>غیرالزام‌آور</b> است. می‌توانی تهدید، وعده و اتحاد غیررسمی کنی — اما تقریباً هیچ‌چیز اجباری نیست (فقط Coalition واگاباند). مذاکره یک مهارت اصلی است.",
  cm8t:"کارت پرنده وحشی است", cm8d:"هر وقت قانون کارت «از یک خال» بخواهد، پرنده می‌تواند جای روباه، خرگوش یا موش باشد. پرنده‌ها انعطاف‌پذیرترین و پررقابت‌ترین کارت‌های دک هستند.",
  cm9t:"قطعات", cm9d:"قطعات هر جناح محدود است. <b>جنگجو</b> = قدرت نبرد؛ <b>ساختمان</b> = دائمی، امتیاز و عمل؛ <b>توکن</b> = یک‌بار مصرف یا شکننده. قطعه حذف‌شده به منبع برمی‌گردد.",
  cmTip:"نکته عجیب امتیاز: برای حذف ساختمان/توکن دشمن فقط <b>۱</b> امتیاز می‌گیری — هرگز برای جنگجو. پس جنگجو از دست دادن ارزان است ولی نبودنش دردناک.",
  faEyebrow:"بازیگران", faTitle:"جناح‌ها", faSub:"هر جناح بازی خودش است. روی کارت بزن تا برگه کامل آموزشش باز شود.",
  fAll:"همه", fBase:"بازی اصلی", fExp:"گسترش‌ها", fSearch:"جستجوی جناح…",
  pBase:"بازی اصلی", pExp:"گسترش ریورفالک", pExp2:"گسترش آندرورلد", pExp3:"گسترش ماردِر",
  "fc.marquise.name":"مارکیز د که‌ت", "fc.marquise.tag":"سازنده", "fc.marquise.d":"اشغالگر صنعتی. با ساختن کارگاه، کارخانه چوب‌بری و سربازخانه امتیاز می‌گیرد، با اقتصاد چوب. در ابتدا کنترل زیادی دارد ولی شکننده و واکنشی است.", "fc.marquise.diff":"سختی: ★★",
  "fc.eyrie.name":"سلسله اِیری", "fc.eyrie.tag":"موتور فرمان", "fc.eyrie.d":"امپراتوری پرنده مغرور. هر نوبت کارت به فرمان اضافه می‌کند و باید اطاعت کند — برای امتیاز لانه می‌سازد. حرکت قوی، اما یک لغزش = آشوب و بازنشانی.", "fc.eyrie.diff":"سختی: ★★★",
  "fc.alliance.name":"اتحاد جنگل", "fc.alliance.tag":"شورش", "fc.alliance.d":"شورشیان چریکی. توکن همدلی پخش می‌کنند که آرام امتیاز می‌دهد، بعد «شورش» به پایگاه تبدیل می‌شود. شروع کند، بازگشت انفجاری.", "fc.alliance.diff":"سختی: ★★★",
  "fc.vagabond.name":"واگاباند", "fc.vagabond.tag":"ماجراجو", "fc.vagabond.d":"یک راکون تنها که بازی کوئست خودش را می‌کند. خرابه‌ها را غارت می‌کند، آیتم می‌سازد، می‌کشد و دوست می‌شود. یک مهره، اقتصاد شمشیر و چکمه، و قدرت Coalition.", "fc.vagabond.diff":"سختی: ★★",
  "fc.lizard.name":"فرقه مارمولک", "fc.lizard.tag":"تبدیل‌کننده", "fc.lizard.d":"فرقه عجیب و صبور. جنگجوهایت را آکولیت می‌کند، باغ مقدس می‌سازد و از دور ریختن‌ها امتیاز می‌گیرد. آهسته، عجیب و به‌طور شگفت‌آور قوی.", "fc.lizard.diff":"سختی: ★★★★",
  "fc.riverfolk.name":"شرکت ریورفالک", "fc.riverfolk.tag":"بازرگان", "fc.riverfolk.d":"اصناف سمورها. کشیدن کارت، جنگجو و عمل مزدور را به بازیکنان دیگر می‌فروشد و با پول، پاسگاه تجاری و امتیاز می‌خرد.", "fc.riverfolk.diff":"سختی: ★★★★★",
  "fc.duchy.name":"دوکنشین زیرزمین", "fc.duchy.tag":"سیاستمدار", "fc.duchy.d":"اشراف موش‌ها. همه‌جا تونل می‌زنند، وزیرها را عوض می‌کنند و موتور قوی می‌سازند. منعطف اما نیازمند مدیریت دقیق وزیرها.", "fc.duchy.diff":"سختی: ★★★",
  "fc.corvid.name":"توطئه کوروید", "fc.corvid.tag":"بلوف‌زن", "fc.corvid.d":"زاغ‌های شیطون. توکن نقشه رو به پایین (بمب، تله، اخاذی، حمله) می‌گذارند و وقتی دشمنان آن‌ها را فعال می‌کنند امتیاز می‌گیرند. ملکه بلوف و هرج‌ومرج.", "fc.corvid.diff":"سختی: ★★★★",
  "fc.hundreds.name":"ارباب صدها", "fc.hundreds.tag":"جنگ سالار", "fc.hundreds.d":"گراز جنگ سالار. دسته‌های عظیم که برای اندازه‌شان امتیاز می‌گیرند و توکن ارباب دارد. تهاجمی، برف‌گلوله‌ای و اگر کنترل نشود متوقف‌ناپذیر.", "fc.hundreds.diff":"سختی: ★★★",
  "fc.keepers.name":"نگهبانان آهنین", "fc.keepers.tag":"شکارچی یادگار", "fc.keepers.d":"شوالیه‌های گوزن که یادگارهای گمشده را شکار می‌کنند. توکن یادگار می‌گذارند، محافظ اختصاص می‌دهند و برای هر یادگار امتیاز می‌گیرند.", "fc.keepers.diff":"سختی: ★★★★★",
  mClose:"بستن",
  stEyebrow:"بردن جنگ", stTitle:"راهنمای استراتژی", stSub:"اول اصول جهانی، بعد توصیه جناح‌به‌جناح. برای باز شدن روی هر کدام بزن.",
  stGlobalT:"🌍 ۵ قانون جهانی روت",
  stGlobalL:"<li><b>رهبر را تحت فشار نگه دار.</b> اگر کسی فرار کند در حالی که بقیه دعوا می‌کنند، او می‌برد. رهبر را مهار کن — اما هوشمندانه.</li><li><b>ساعت هر جناح را بفهم.</b> بعضی (که‌ت، اِیری، صدها) زود منفجر می‌شوند؛ بعضی (اتحاد، مارمولک، نگهبانان) دیر. بدان چه کسی «اوج» می‌گیرد و چه وقت بزنی.</li><li><b>مذاکره کن، اما به هیچ‌چیز اعتماد نکن.</b> وعده بده، کمک بخواه — اما یادت باشد همه غیرالزامی است.</li><li><b>جنگی را که نمی‌توانی ببری شروع نکن.</b> حذف جنگجو امتیاز ندارد. فقط جایی حمله کن که ساختمان/توکن حذف شود یا موتور دشمن بشکند.</li><li><b>اول موتورت را محافظت کن، بعد امتیازت.</b> اوایل موتور بساز و قطعات کلیدی‌اش را دفاع کن. اواخر دقیق VP را حساب کن و پایان را تحمیل کن.</li>",
  "s.marquise.t":"مارکیز د که‌ت — «بلند بساز، زیاده‌روی نکن»", "s.marquise.d":"<p>با <b>ساختن</b> امتیاز بگیر: کارگاه، کارخانه چوب‌بری و سربازخانه هرچه بیشتر بسازی امتیاز بیشتری می‌دهند. همه‌چیز را با چوب تغذیه کن.</p><ul style='margin-top:8px'><li>موتور: یک خوشه متراکم و دفاع‌شده بساز — چوب، امتیاز و جنگجو می‌دهد.</li><li>Overwork: یک کارت هم‌خال خرج کن تا چوب اضافه بگیری. نگذار خشکسالی چوب تو را متوقف کند.</li><li>ضعف: با بیشترین قطعه شروع می‌کنی = بزرگ‌ترین هدف. کارخانه‌های چوب‌بری را مستحکم کن.</li><li>نکته: با ریل‌ها در یک نوبت ۲–۴ ساختمان بزن. ساخت پایانی را برنامه‌ریزی کن.</li></ul>",
  "s.eyrie.t":"سلسله اِیری — «شتاب همه‌چیز است»", "s.eyrie.d":"<p>هر نوبت کارت به چهار ستون فرمان (سربازگیری، حرکت، ساخت، نبرد) اضافه کن و <b>باید</b> همه را اجرا کنی. برای هر لانه‌ای که در ایونینگ حکومت می‌کنی امتیاز بگیر. شکست → <b>آشوب</b>.</p><ul style='margin-top:8px'><li>موتور: فرمانِ در حال رشد = موتور عمل + امتیاز. زود لانه بساز.</li><li>انعطاف: کارت پرنده را در سخت‌ترین ستون‌ها (ساخت و نبرد) بگذار.</li><li>زیاد تعهد نده: یک کارت خال‌دار حرکت وقتی دشمن می‌تواند آن خال را خالی کند = آشوب تضمینی.</li><li>رهبرها مهم‌اند: دسپات، کامندر، بیلدر — برای برنامه‌ات انتخاب کن.</li><li>نکته: در آشوب لانه‌ها می‌مانند ولی فرمان بازنشانی می‌شود. کل بازی تأخیر این بازنشانی است.</li></ul>",
  "s.alliance.t":"اتحاد جنگل — «اوایل شکننده، اواخر انفجاری»", "s.alliance.d":"<p>با تقریباً هیچ شروع کن و از <b>توکن همدلی</b> (امتیاز) و <b>شورش</b> به پایگاه + انبوه جنگجوي چریک رشد کن.</p><ul style='margin-top:8px'><li>موتور: همدلی پخش کن برای امتیاز آرام، بعد در یک محوطه دفاع‌شده شورش کن.</li><li>چریک: جنگجوهایت سخت حذف می‌شوند و در شرایط بهتر می‌جنگی.</li><li>پایگاه به سربازگیری ادامه می‌دهد. پایگاه‌ها را از دست نده — دفاعشان کن.</li><li>نکته: اوایل دشمنان به ندرت برای زدن همدلی عمل هدر می‌دهند. از این برای رشد آرام استفاده کن.</li></ul>",
  "s.vagabond.t":"واگاباند — «اقتصاد ماجراجویی»", "s.vagabond.d":"<p>یک مهره تنها که همه‌چیز را با <b>آیتم‌ها</b> انجام می‌دهد: چکمه (حرکت)، شمشیر (نبرد) و... با غارت خرابه‌ها، کوئست و ساخت آیتم بگیر.</p><ul style='margin-top:8px'><li>موتور: سریع آیتم بگیر (خرابه‌ها را غارت کن!) و بعد با امتیاز تطبیق بده. کوئست‌ها ثروتمندترین منبع‌اند.</li><li>چابک بمان: به رهبر بزن بعد پا به فرار بگذار.</li><li>روابط: <b>Hostile</b> شو تا با یک جناح خودکار بجنگی، یا <b>Coalition</b> برای برد مشترک.</li><li>نکته: مهره‌ات هرگز حذف نمی‌شود. وقتی آیتم تمام شود باید Rest کنی. آیتم‌ها نوار سلامتی‌ات هستند.</li></ul>",
  "s.lizard.t":"فرقه مارمولک — «صبر، تبدیل، باغ‌ها»", "s.lizard.d":"<p>با <b>باغ‌ها</b> (هر ایونینگ بر اساس خال) و تبدیل دشمنان به آکولیت امتیاز بگیر. جنگجو‌هایت «روشن‌شده»اند — وقتی دشمن می‌خواهد حذفشان کند، آکولیت می‌شوند.</p><ul style='margin-top:8px'><li>موتور: باغ در خالِ حاکم بگذار، ایونینگ امتیاز بگیر؛ با آکولیت تبدیل و باغ بساز.</li><li>نکته: جنگجو‌هایت عادی حرکت نمی‌کنند — کارت برای خال دور می‌ریزی و آکولیت استفاده می‌کنی.</li><li>از دور ریختن‌ها بهره ببر: هر وقت کسی کارت هم‌خال تو را دور می‌ریزد نفعی برایت دارد.</li><li>نکته: دشمنان اغلب تو را رها می‌کنند تا رهبر را کتک بزنند — تو آرام امتیاز باغ می‌گیری.</li></ul>",
  "s.riverfolk.t":"شرکت ریورفالک — «دوست همه (با یک قیمت)»", "s.riverfolk.d":"<p>وفاداری نداری — <b>خدمات</b> (کشیدن کارت، جنگجو، عمل مزدور) را به دیگران برای <b>پول</b> می‌فروشی، بعد پول را خرج پاسگاه تجاری (امتیاز) و عمل می‌کنی.</p><ul style='margin-top:8px'><li>موتور: قیمت خدمات را تنظیم کن؛ حریفان برای کمک به تو پول می‌دهند. پول را به پاسگاه و امتیاز تبدیل کن.</li><li>هر بردسانگ ۱ امتیاز به ازای هر ۲ پول بگیر.</li><li>غیرقابل‌جایگزین باش — خدمات‌ات را آن‌قدر مفید کن که بخرند. اما هدف واقعی‌ات امتیاز خودت است.</li><li>نکته: «متا»ترین جناح هستی. بازیکن جدید ممکن است از تو نخرد و تو را گرسنه کند — سازگار شو.</li></ul>",
  "s.duchy.t":"دوکنشین زیرزمین — «موتور وزیرها، تحرک تونل»", "s.duchy.d":"<p>موش‌ها وزیرها را <b>عوض می‌کنند</b> (هرکدام عمل مکرر می‌دهد)، همه‌جا <b>تونل</b> می‌زنند و موتور قوی می‌سازند. با ساختمان و عوض کردن وزیر امتیاز بگیر.</p><ul style='margin-top:8px'><li>موتور: وزیر درست را عوض کن تا عمل‌ها چند برابر شود.</li><li>تحرک: تونل به هر نقطه — جناحی کنترلی که هرجا را می‌تواند تنبیه کند.</li><li>نکته: ساختمان‌ها به محوطه دفاع‌شده نیاز دارند؛ از دست دادن سرعت وزیرها درد دارد.</li><li>نکته: با ساختن امتیاز بگیر — زود و زیاد، با تونل جناح‌های بدون دفاع رهبر را تهدید کن.</li></ul>",
  "s.corvid.t":"توطئه کوروید — «بلوف و نقشه»", "s.corvid.d":"<p>نقشه‌هایت (توکن رو به پایین) بازی هستند: بمب 💣، تله 🪤، اخاذی 🪙، حمله ⚔️. وقتی دشمنان مجبور می‌شوند برگردانندشان امتیاز بگیر.</p><ul style='margin-top:8px'><li>موتور: نقشه برای تهدید محوطه‌های کلیدی؛ دشمنان باید ریسک برگرداندن را بپذیرند.</li><li>بلوف: یک توکن رو به پایین هر چه تو بخواهی خوانده می‌شود. از ترس امتیاز بگیر.</li><li>نکته: برای حل/حذف نقشه و اخاذی امتیاز بگیر. تراکم نقشه را حفظ کن.</li><li>نکته: حضور را زیاد کن — نقشه پراکنده، فشار فعال، بگذار هیچ‌کس بمب واقعی‌ات را حدس نزند.</li></ul>",
  "s.hundreds.t":"ارباب صدها — «هورد برف‌گلوله‌ای»", "s.hundreds.d":"<p>گراز جنگ سالار. <b>دسته‌های</b> (گروه جنگجو) برای حضور امتیاز می‌گیرند و توکن <b>ارباب</b> بی‌وقفه می‌جنگد. تو تهاجمی‌ترین هستی.</p><ul style='margin-top:8px'><li>موتور: خشم — دسته‌ها را بزرگ کن و بجنگان؛ فرمان‌های تماتیک با خشم مقیاس می‌شوند.</li><li>نکته: زود بزرگ برو. در میانه‌بازی اوج می‌گیری؛ قبل از افول موتورها را بکوب و با ارباب فشار بیاور.</li></ul>",
  "s.keepers.t":"نگهبانان آهنین — «سرعت یادگار»", "s.keepers.d":"<p>شوالیه‌های گوزن که یادگارهای گمشده را شکار می‌کنند. توکن یادگار بگذار، <b>محافظ</b> اختصاص بده و برای هر یادگاری که در ایونینگ داری امتیاز بگیر.</p><ul style='margin-top:8px'><li>موتور: یادگار بگذار، محافظ بده، دفاع کن — هر ایونینگ به ازای هر یادگار زیر محافظ امتیاز بگیر.</li><li>نکته: قطعات محدود و سرعت بی‌رحمانه است؛ باید «بازخوانی» و دوباره اختصاص دهی.</li><li>نکته: محوطه‌های یادگار را دفاع‌شده نگه دار. اگر محافظ‌ها شکستند، سریع دوباره اختصاص بده.</li></ul>",
  quEyebrow:"اپس‌وخوردهای قوانین", quTitle:"نکات عجیب و تله‌های زمان‌بندی", quSub:"حالت‌های مرزی که هر بازیکن جدید (و بعضی قدیمی‌ها) را می‌اندازد. لحظه‌های «آها، پس این قانون یعنی این».",
  q1t:"پرنده‌ها وحشی‌اند — اما نه برای هزینه ساخت", q1d:"رایج‌ترین تله مبتدی: کارت پرنده برای خرج/مطابقت هر خالی است، اما وقتی می‌سازی، تنها هزینه ساخت خود پرنده مهم است. پرنده‌ها کارت‌های دیگر را منعطف می‌کنند.",
  q2t:"حکومت جنگجو+ساختمان است — تساوی یعنی هیچ‌کس", q2d:"توکن‌ها و مهره واگاباند به حساب نمی‌آیند. اگر دو نفر به تعداد برابر برسند، هیچ‌کس حاکم نیست — که حرکت، ساخت و ساخت‌وساز را می‌بندد. حرفه‌ای‌ها محوطه دشمن را تساوی می‌کنند تا «حکومت را سلب کنند».",
  q3t:"برای حذف ساختمان/توکن امتیاز می‌گیری، هرگز جنگجو", q3d:"قانون ۱ امتیاز برای ساختمان/توکن هرگز شامل جنگجو نمی‌شود. جنگ‌های فقط-جنگجو معمولاً بیهوده‌اند.",
  q4t:"مدافع انتخاب می‌کند کدام قطعه بخورد", q4d:"بعد از تاس‌ها، مدافع انتخاب می‌کند کدام قطعاتش بروند (اول جنگجو). پس مدافع می‌تواند با فدا کردن جنگجو، ساختمان ارزشمندش را نجات دهد.",
  q5t:"کمین قبل از تاس است — و قابل خنثی‌شدن", q5d:"کمین قبل از نبرد ۲ ضربه فوری می‌دهد. اما اگر مهاجم هم کمین هم‌خال بزند «خنثی» می‌کند — اثر کمین مدافع لغو می‌شود (مدافع همچنان کارتش را دور می‌ریزد).",
  q6t:"آشوب اِیری پرنده‌ها را جریمه می‌کند", q6d:"در آشوب اِیری به ازای هر کارت پرنده فرمان ۱ امتیاز از دست می‌دهد (شامل Loyal Vizier). فرمان پر از پرنده = عمل انفجاری ولی جریمه بزرگ. مواظب باش چه فرمانی می‌دهی.",
  q7t:"مهره واگاباند هرگز حذف نمی‌شود", q7d:"نمی‌توانی از صفحه حذف شوی. به جایش منابع‌ات آیتم‌های استفاده‌شده‌اند — وقتی تمام شوند باید Rest کنی (یک نوبت کامل). اقتصاد آیتم نوار سلامتی‌ات است.",
  q8t:"ساختمان به اسلات نیاز دارد — در محوطه پر نمی‌سازی", q8d:"هر محوطه اسلات محدود دارد (جعبه‌های سفید)؛ خرابه‌ها اسلات را پر می‌کنند تا واگاباند غارت کند. انکار اسلات کلیدی به که‌ت/اِیری/موش یک تاکتیک واقعی است.",
  q9t:"معاملات غیرالزامی‌اند — هیچ‌چیز اجرا نمی‌شود", q9d:"می‌توانی هر چیزی را وعده بدهی. تنها اتحاد واقعی Coalition واگاباند است. اعتماد، خیانت و صحبت سر میز بازی منصفانه است. به قولت وفا کن تا در آینده نفوذ داشته باشی.",
  q10t:"پیروزی دومیننس مسیر امتیاز را نادیده می‌گیرد", q10d:"کارت دومیننس (از ۱۰+ امتیاز) هدفت را به «کنترل ۳ محوطه از این خال» در شروع دی‌لایت تبدیل می‌کند. در حالی که فعال است عادی امتیاز نمی‌گیری. دیگران می‌توانند دومیننس در دسترس نقشه را با خرج کارت هم‌خال بدزدند.",
  q11t:"پول ریورفالک و قانون مزدور", q11d:"ریورفالک وقتی جعبه پرداختش خالی شود خودکار پر می‌کند. و واگاباند هرگز نمی‌تواند مزدور ریورفالک بخرد. ظریف، موضوعی و به راحتی فراموش می‌شود.",
  q12t:"جنگجوهای مارمولک «روشن‌شده‌اند» — کشتنشان فرقه را تقویت می‌کند", q12d:"حذف جنگجوی مارمولک آن را به آکولیت در صفحه فرقه تبدیل می‌کند به‌جای حذف — درست سوخت جادوهایشان. با انکار باغ‌هاشان به فرقه ضربه بزن، نه با از بین بردن جنگجو.",
  exEyebrow:"رشد جنگل", exTitle:"گسترش‌ها و فهرست کامل", exSub:"چهار گسترش روت جناح، واگاباند، نقشه و حالت جدید اضافه می‌کند.",
  ex1d:"<b>شرکت ریورفالک</b> (سمورهای بازرگان) و <b>فرقه مارمولک</b> (تبدیل) را اضافه می‌کند، به‌علاوه ۳ واگاباند جدید و اولین <b>Mechanical Marquise</b> برای تکنفره/مشارکتی.",
  ex1m1:"+۲ جناح", ex1m2:"+۳ واگاباند", ex1m3:"حالت تک‌نفره",
  ex2d:"<b>دوکنشین زیرزمین</b> (موش‌های سیاسی) و <b>توطئه کوروید</b> (زاغ‌های بلوف‌زن) را اضافه می‌کند، به‌علاوه ۲ نقشه دوطرفه جدید (کوهستان و دریاچه).",
  ex2m1:"+۲ جناح", ex2m2:"+۲ نقشه",
  ex3d:"<b>ارباب صدها</b> (گراز جنگ‌سالار) و <b>نگهبانان آهنین</b> (گوزن‌های شکارچی یادگار)، واگاباندهای بیشتر و سیستم <b>Hirelings</b> برای تعداد بازیکن متغیر را اضافه می‌کند.",
  ex3m1:"+۲ جناح", ex3m2:"Hirelings",
  ex4d:"<b>Clockwork</b> تکنفره/مشارکتی در برابر اتوماتا را ممکن می‌کند. <b>Hirelings</b> مزدورهای نیمه‌مشارکتی برای بازی‌های بهتر ۲–۳ نفره اضافه می‌کند.",
  ex4m1:"تک‌نفره / مشارکتی", ex4m2:"تعداد متغیر",
  exTip:"<b>ترتیب خرید پیشنهادی:</b> بازی اصلی ← ماردِر (بهترین اصلاح ۲–۳P) ← ریورفالک (مارمولک + تک‌نفره) ← آندرورلد (نقشه + کوروید/موش). اما خیلی‌ها بر اساس جناحی که دوست دارند می‌خرند. همه عالی‌اند.",
  glEyebrow:"زبان جنگل را حرف بزن", glTitle:"واژه‌نامه اصطلاحات", glSub:"جستجو یا پیمایش. هر اصطلاحی که سر میز آموزش می‌پرسند.", glSearch:"یک کلمه بنویس… مثلاً کمین، فرمان، همدلی",
  tlEyebrow:"تعاملی", tlTitle:"ابزارهای آموزش و بازی", tlSub:"سه ابزار برای موقع آموزش یا بازی. برای شروع دوباره رفرش کن.",
  tool1t:"کوئیز قوانین", tool1d:"خودت (یا شاگردهایت) را روی قوانین اصلی امتحان کن. ۸ سوال، بازخورد فوری + امتیاز.", tool1b:"شروع کوئیز ←",
  tool2t:"«تو کدام جناح هستی؟» کوئیز", tool2d:"به ۵ سوال احساسی جواب بده و جناحی را پیدا کن که شخصیتش شبیه توست.", tool2b:"بفهم ←",
  rulesQuizTitle:"🎓 کوئیز قوانین", next:"بعدی ←", retryQuiz:"دوباره",
  factionQuizTitle:"🦊 تو کدام جناح هستی؟", factionQuizSub:"صادقانه جواب بده. جواب غلط وجود ندارد — فقط شخصیت‌های جنگلی.",
  fqTitle:["چطور دوست داری برنده شوی؟","میز بازی ایده‌آل تو…","وقتی کسی بهت حمله می‌کند، تو…","یک حال‌وهوا که بیشتر بهش مربوطی را انتخاب کن:","طول بازی ایده‌آل تو…"],
  helperTitle:"📋 چک‌لیست کمکی نوبت", helperSub:"هر قدم را با پیشروی گروهت تیک بزن. برای ریست رفرش کن.", helperReset:"↺ ریست",
  h1t:"بردسانگ — موتور را سوخت بده", h1d:"سربازگیری، ساخت، کشیدن، همدلی و... (مخصوص جناح)",
  h2t:"دی‌لایت — عمل‌هایت را برنامه‌ریزی کن", h2d:"ساخت / حرکت / نبرد / بنا — حکومت و هدف‌ها را چک کن",
  h3t:"امتیاز بگیر", h3d:"ساختمان‌ها، لانه‌ها، همدلی، کوئست‌ها، آیتم‌های ساخته‌شده، حذف‌ها.",
  h4t:"بکش / تا حد دست دور بریز", h4d:"معمولاً تا ۵ کارت در ایونینگ.",
  h5t:"دومیننس / کوالیشن را چک کن", h5d:"آیا شرط برد جایگزین فعال است؟",
  h6t:"نوبت را ساعت‌گرد بده", h6d:"بازیکن بعدی بردسانگش را شروع می‌کند.",
  h7t:"چک رهبر", h7d:"کی در صدر VP است؟ میز واکنش نشان دهد.",
  h8t:"کسی به ۳۰+ رسید؟ او برد", h8d:"وگرنه ادامه. (یا دومیننس در شروع دی‌لایت به دست آمد.)",
  apEyebrow:"خانه‌داری", apTitle:"منابع، اعتبار و ریزه‌کاری",
  apP1:"این یک منبع آموزشی غیررسمی هواداری است. روت طراحی <b>کول ورله</b>، نشر <b>لدر گیمز</b>، تصویرگری <b>کایل فرین</b>. قوانین معتبر در <b>قانون روت</b> است. مرجع کامل: root.livingrules.io و BoardGameGeek.",
  apP2:"بازی را بخر و از سازندگان در ledergames.com حمایت کن. این سایت کمک‌آموزشی است نه جایگزینی برای کتاب قوانین واقعی.",
  apP3:"<b>منابع:</b> قانون روت (root.livingrules.io)، BoardGameGeek، سایت رسمی لدر گیمز. خلاصه جناح‌ها برای وضوح آموزشی نوشته شده.",
  footBrand:"آکادمی روت", footSub:"— راهنمای آموزشی هواداری روت.",
  footDisc:"وابسته به لدر گیمز نیست و توسط آن تأیید نشده. روت، جناح‌ها و آثار هنری متعلق به صاحبانشان است. ساخته‌شده برای آموزش و هواداری.",
  ph1en:"فاز ۱", ph2en:"فاز ۲", ph3en:"فاز ۳",
  ex1t:"گسترش ریورفالک", ex2t:"گسترش آندرورلد", ex3t:"گسترش ماردِر", ex4t:"Clockwork و تک‌نفره",
  "fm.marq.l1":"یک خوشه متراکم و دفاع‌شده بساز — چوب، امتیاز و جنگجو می‌دهد.",
  "fm.marq.l2":"ساختمان هم‌نوع بساز تا مسیر امتیازشان هر نوبت بالاتر برود.",
  "fm.marq.l3":"به هر قیمت زنجیره چوب را حفظ کن؛ از دست رفتنش موتور را می‌خواباند.",
  "fm.marq.score":"با ساختن امتیاز بگیر: هر کارگاه/چوب‌بری/سربازخانه هرچه بیشتر بسازی ارزشش بیشتر است.",
  "fm.marq.q":"Field Hospitals: جنگجوهای از دست رفته موقع بردسانگ برمی‌گردند — سربازهای «مرده»ات زنده می‌شوند.",
  "fm.eyr.l1":"کارت به فرمان اضافه کن و هر ستون را از چپ به راست بدون خطا اجرا کن.",
  "fm.eyr.l2":"لانه بساز؛ برای هر لانه‌ای که در ایونینگ حکومت می‌کنی امتیاز بگیر.",
  "fm.eyr.l3":"فرمان را قانونی نگه دار — یک کارت انجام‌نشده آشوب را می‌آورد.",
  "fm.eyr.score":"برای لانه‌های تحت حکومت در ایونینگ امتیاز بگیر؛ با رشد فرمان شتاب می‌گیری.",
  "fm.eyr.q":"آشوب: به ازای هر کارت پرنده فرمان ۱ امتیاز از دست می‌دهی و ریست می‌شوی — ریست را برنامه‌ریزی کن.",
  "fm.all.l1":"توکن همدلی را آرام پخش کن برای امتیاز پیوسته.",
  "fm.all.l2":"حامی (کارت) جمع کن تا شورش را بسوزانی.",
  "fm.all.l3":"در محوطه دفاع‌شده شورش کن تا پایگاه بگذاری و چریک بزایی.",
  "fm.all.score":"با پخش همدلی و شورش امتیاز بگیر؛ چریک‌ها پایگاه را مقاوم می‌کنند.",
  "fm.all.q":"حمله به همدلی‌ات حامی می‌دهد — خوردن ضربه می‌تواند به نفعت باشد.",
  "fm.vag.l1":"آیتم بساز و خرابه‌ها را غارت کن تا مسلح شوی.",
  "fm.vag.l2":"کوئست را تمام کن برای امتیاز و آیتم اضافه.",
  "fm.vag.l3":"تصمیم بگیر: دوست بمان (Coalition) یا با یک جناح Hostile شو.",
  "fm.vag.score":"با کوئست، ساخت و «کمک» به جناح‌های دیگر امتیاز بگیر.",
  "fm.vag.q":"مهره‌ات هرگز حذف نمی‌شود — وقتی آیتم تمام شود باید یک نوبت کامل Rest کنی.",
  "fm.liz.l1":"قطعات دورریخته را به آکولیت تبدیل کن.",
  "fm.liz.l2":"باغ در محوطه‌های تحت حکومتت بگذار و در ایونینگ امتیاز بگیر.",
  "fm.liz.l3":"با آکولیت تبدیل کن و موتور باغت را جلو ببر.",
  "fm.liz.score":"هر ایونینگ بر اساس خال باغ امتیاز بگیر؛ تبدیل‌ها هم امتیاز می‌دهند.",
  "fm.liz.q":"جنگجوهای «روشن‌شده»ات وقتی حذف شوند آکولیت می‌شوند — کشتنشان تو را تقویت می‌کند.",
  "fm.riv.l1":"خدمات (کارت، جنگجو، عمل) را به دیگران برای پول بفروش.",
  "fm.riv.l2":"پول را خرج پاسگاه تجاری کن که امتیاز می‌دهد.",
  "fm.riv.l3":"هر بردسانگ به ازای هر ۲ پول ۱ امتیاز بگیر؛ فروش را با سرمایه‌گذاری خودت متعادل کن.",
  "fm.riv.score":"از پاسگاه‌ها و از پول در دست هر بردسانگ امتیاز بگیر.",
  "fm.riv.q":"واگاباند هرگز نمی‌تواند مزدور تو را بخرد — یک نکته ظریف.",
  "fm.duc.l1":"وزیرها را عوض کن تا عمل مکرر بگیری.",
  "fm.duc.l2":"از تونل در محوطه‌های متصل هرجا ظاهر شو.",
  "fm.duc.l3":"بساز و گسترش بده؛ وزیرها را با اخراج برای انفجار متعادل کن.",
  "fm.duc.score":"با ساختن و عوض کردن وزیر امتیاز بگیر.",
  "fm.duc.q":"وزیرها محدودند؛ از دست دادن سرعت وزیر به موتورت آسیب می‌زند.",
  "fm.cor.l1":"توکن نقشه رو به پایین بگذار (بمب، تله، اخاذی، حمله).",
  "fm.cor.l2":"دشمنان باید ریسک کنند — برگردانند یا بمب‌ها منفجر شوند.",
  "fm.cor.l3":"وقتی نقشه حل یا حذف شود و از اخاذی امتیاز بگیر.",
  "fm.cor.score":"برای حل/حذف نقشه و پرداخت اخاذی امتیاز بگیر.",
  "fm.cor.q":"بلوف بازی است — توکن رو به پایین هر طور بخواهی خوانده می‌شود.",
  "fm.hun.l1":"دسته‌های بزرگ میدان بده که برای اندازه‌شان امتیاز می‌گیرند.",
  "fm.hun.l2":"توکن ارباب بی‌وقفه با دشمنان می‌جنگد.",
  "fm.hun.l3":"خشم را زیاد کن تا فرمان‌های تماتیک و تهاجمت مقیاس شود.",
  "fm.hun.score":"برای اندازه دسته و حضور امتیاز بگیر؛ تهاجمی و برف‌گلوله‌ای.",
  "fm.hun.q":"در میانه بازی اوج می‌گیری — زود بزرگ برو قبل از اینکه دشمنان ثابت شوند.",
  "fm.kee.l1":"توکن یادگار بگذار و محافظ برای نگهبانی‌شان اختصاص بده.",
  "fm.kee.l2":"هر ایونینگ برای هر یادگاری که در دست داری امتیاز بگیر.",
  "fm.kee.l3":"وقتی دشمنان محافظتت را می‌شکنند، بازخوانی و دوباره اختصاص بده.",
  "fm.kee.score":"برای هر یادگار زیر محافظ در ایونینگ امتیاز بگیر.",
  "fm.kee.q":"قطعات محدود و سرعت بی‌رحمانه است — زیاد پیش رفتن گران تمام می‌شود."
}
};

/* ---------- GLOSSARY (bilingual objects) ---------- */
const GLOSS = [
 {t:"Birdsong",fa:"بردسانگ", d:"The first phase of a turn, where factions build their engines (gain wood, add to the Decree, spread sympathy, refresh items).",fd:"فاز اول نوبت، جایی که جناح‌ها موتورشان را می‌سازند (چوب، فرمان، همدلی، آیتم)."},
 {t:"Daylight",fa:"دی‌لایت", d:"The second phase — the main action phase where you craft, move, build, recruit, and battle.",fd:"فاز دوم — فاز اصلی عمل؛ ساخت، حرکت، بنا، سربازگیری و نبرد."},
 {t:"Evening",fa:"ایونینگ", d:"The third phase — score points, draw cards to hand limit, and prepare for the next turn.",fd:"فاز سوم — امتیاز، کشیدن کارت تا حد دست، آماده شدن برای نوبت بعد."},
 {t:"Suit",fa:"خال", d:"Each card's suit: fox, rabbit, mouse, or the wild bird.",fd:"خال هر کارت: روباه، خرگوش، موش یا پرنده وحشی."},
 {t:"Bird",fa:"پرنده", d:"A suit that can be treated as any other suit. Wild and flexible.",fd:"خالی که می‌تواند به‌عنوان هر خال دیگر باشد. وحشی و منعطف."},
 {t:"Ambush",fa:"کمین", d:"A special card played before battle to deal 2 hits — can be foiled by the attacker playing a matching ambush.",fd:"کارت ویژه قبل از نبرد که ۲ ضربه می‌دهد — با کمین هم‌خال مهاجم قابل خنثی‌شدن است."},
 {t:"Dominance",fa:"دومیننس", d:"A card (one per suit) that, from 10+ VP, lets you win by controlling 3 clearings of that suit instead of scoring 30.",fd:"کارتی که از ۱۰+ امتیاز به تو اجازه می‌دهد با کنترل ۳ محوطه از آن خال برنده شوی."},
 {t:"Craft",fa:"ساخت (کرافت)", d:"Spend matching cards to activate crafting pieces (workshops, roosts, gardens) and gain items or effects, plus VP.",fd:"خرج کارت هم‌خال برای فعال کردن قطعات ساخت و گرفتن آیتم/اثر + امتیاز."},
 {t:"Item",fa:"آیتم", d:"Crafted good the Vagabond uses: boots (move), swords (battle), hammers, torches, teas, coins, bags, crossbows.",fd:"کالای ساخته‌شده که واگاباند استفاده می‌کند: چکمه، شمشیر، چکش و..."},
 {t:"Rule",fa:"حکومت", d:"Control a clearing by having the most warriors + buildings there. Ties mean nobody rules.",fd:"کنترل محوطه با بیشترین جنگجو+ساختمان. تساوی یعنی هیچ‌کس حاکم نیست."},
 {t:"Ruler",fa:"حاکم", d:"The player with the most warriors + buildings in a clearing (tokens and the Vagabond pawn excluded).",fd:"بازیکنی که بیشترین جنگجو+ساختمان را دارد (بدون توکن و مهره واگاباند)."},
 {t:"Warrior",fa:"جنگجو", d:"A faction's battle-strength piece. Removing warriors scores no VP.",fd:"قطعه قدرت نبرد. حذف جنگجو امتیاز ندارد."},
 {t:"Building",fa:"ساختمان", d:"A permanent piece (workshop, roost, base...) that scores and acts. Removing one scores 1 VP.",fd:"قطعه دائمی (کارگاه، لانه، پایگاه...) که امتیاز و عمل دارد. حذفش ۱ امتیاز."},
 {t:"Token",fa:"توکن", d:"A fragile one-shot piece (sympathy, plot, trade post). Removing one scores 1 VP.",fd:"قطعه شکننده یک‌بارمصرف (همدلی، نقشه، پاسگاه). حذفش ۱ امتیاز."},
 {t:"Decree",fa:"فرمان", d:"The Eyrie's growing list of required actions. Fail to fulfill one → turmoil.",fd:"فهرست رو به رشد عمل‌های اجباری اِیری. ناتوانی → آشوب."},
 {t:"Turmoil",fa:"آشوب", d:"The Eyrie's collapse: lose VP per bird card, discard the Decree, switch leader.",fd:"فروپاشی اِیری: از دست دادن امتیاز، دور ریختن فرمان، عوض کردن رهبر."},
 {t:"Roost",fa:"لانه", d:"The Eyrie's building; they score VP for each roost they rule at Evening.",fd:"ساختمان اِیری؛ برای هر لانه‌ای که در ایونینگ حکومت می‌کنند امتیاز می‌گیرند."},
 {t:"Sympathy",fa:"همدلی", d:"The Woodland Alliance's token; spreads quietly for points and enables revolts.",fd:"توکن اتحاد جنگل؛ آرام برای امتیاز پخش می‌شود و شورش را ممکن می‌کند."},
 {t:"Revolt",fa:"شورش", d:"The Alliance's act of converting sympathy into a base + guerrilla warriors — a big burst of points.",fd:"تبدیل همدلی به پایگاه + جنگجوی چریک — انفجار بزرگ امتیاز."},
 {t:"Base",fa:"پایگاه", d:"The Alliance's building that lets them keep recruiting.",fd:"ساختمان اتحاد که اجازه سربازگیری مداوم می‌دهد."},
 {t:"Supporter",fa:"حامی", d:"Cards the Alliance holds to fuel spreading sympathy and revolting.",fd:"کارت‌هایی که اتحاد برای پخش همدلی و شورش نگه می‌دارد."},
 {t:"Guerrilla",fa:"چریک", d:"The Alliance's warrior trait — hard to remove and fights on favorable terms.",fd:"ویژگی جنگجوی اتحاد — سخت حذف می‌شود و در شرایط بهتر می‌جنگد."},
 {t:"Vagabond",fa:"واگاباند", d:"A lone pawn who acts through items; explores ruins, quests, and can ally (Coalition) or oppose (Hostile).",fd:"مهره تنها که با آیتم عمل می‌کند؛ غارت خرابه، کوئست، اتحاد (Coalition) یا مخالفت (Hostile)."},
 {t:"Coalition",fa:"کوالیشن", d:"The Vagabond's formal alliance — you win together if just one of you achieves the victory condition.",fd:"اتحاد رسمی واگاباند — اگر یکی از شما به شرط برد برسد هر دو می‌برید."},
 {t:"Hostile",fa:"خصمانه", d:"When the Vagabond attacks a faction enough, they become Hostile — auto-battle forever after.",fd:"وقتی واگاباند زیاد به یک جناح حمله کند، خصمانه می‌شوند — از بعد خودکار نبرد."},
 {t:"Ruin",fa:"خرابه", d:"A slot filled at setup that only the Vagabond can loot for items (and to open slots).",fd:"اسلاتی که در شروع پر است و فقط واگاباند می‌تواند برای آیتم غارت کند."},
 {t:"Quest",fa:"کوئست", d:"A Vagabond scoring action — fulfill a task for a faction to gain VP and items.",fd:"عمل امتیاز واگاباند — انجام وظیفه برای یک جناح تا VP و آیتم بگیری."},
 {t:"Acolyte",fa:"آکولیت", d:"Lizard Cult resource gained when enemies' warriors would be removed near them; fuels conversion and gardens.",fd:"منبع فرقه مارمولک؛ وقتی جنگجوی دشمن در نزدیکی حذف شود به دست می‌آید."},
 {t:"Garden",fa:"باغ", d:"The Lizard Cult's building that scores each Evening by suit.",fd:"ساختمان فرقه مارمولک که هر ایونینگ بر اساس خال امتیاز می‌دهد."},
 {t:"Fund",fa:"پول", d:"The Riverfolk's currency (warriors) paid by other players for services and cards.",fd:"ارز ریورفالک (جنگجو) که دیگران برای خدمات و کارت می‌پردازند."},
 {t:"Trade Post",fa:"پاسگاه تجاری", d:"The Riverfolk's building/business that scores VP.",fd:"ساختمان/کسب‌وکار ریورفالک که امتیاز می‌دهد."},
 {t:"Riverfolk",fa:"ریورفالک", d:"The merchant faction that sells cards/warriors/actions to other players.",fd:"جناح بازرگان که کارت/جنگجو/عمل به دیگران می‌فروشد."},
 {t:"Plot",fa:"نقشه", d:"The Corvids' face-down token (Bomb, Snare, Extortion, Raid) that resolves when discovered or triggered.",fd:"توکن رو به پایین کوروید که وقتی کشف/فعال شود حل می‌شود."},
 {t:"Bomb",fa:"بمب", d:"A Corvid plot that explodes to destroy everything in a clearing when flipped.",fd:"نقشه کوروید که وقتی برگردد همه‌چیز محوطه را نابود می‌کند."},
 {t:"Minister",fa:"وزیر", d:"An Underground Duchy official giving repeated actions; sway/dismiss to manage.",fd:"مقام دوکنشین زیرزمین که عمل مکرر می‌دهد؛ برای مدیریت عوض/اخراج کن."},
 {t:"Sway",fa:"عوض کردن وزیر", d:"The Duchy's action of gaining a minister and their repeated action.",fd:"عمل دوکنشین برای به دست آوردن وزیر و عمل مکررش."},
 {t:"Tunnel",fa:"تونل", d:"The Duchy's special movement — appears in any connected clearings.",fd:"حرکت ویژه دوکنشین — در هر محوطه متصل ظاهر می‌شود."},
 {t:"Rage",fa:"خشم", d:"The Lord of the Hundreds' escalating aggression resource that scales their powers.",fd:"منبع تهاجم در حال افزایش ارباب صدها که قدرت‌ها را مقیاس می‌کند."},
 {t:"Warband",fa:"دسته", d:"A Lord of the Hundreds' group of warriors that scores for its size.",fd:"گروه جنگجوی ارباب صدها که برای اندازه‌اش امتیاز می‌گیرد."},
 {t:"Relic",fa:"یادگار", d:"A Keepers in Iron token they place and defend; scores at Evening when wielded.",fd:"توکن نگهبانان آهنین که می‌گذارند و دفاع می‌کنند؛ در ایونینگ امتیاز می‌دهد."},
 {t:"Retainer",fa:"محافظ", d:"A Keepers in Iron piece devoted to guarding a Relic.",fd:"قطعه نگهبانان آهنین که به نگه‌بانی یک یادگار اختصاص داده می‌شود."}
];

/* =====================================================================
   Root Academy — implementation
   i18n apply, theme, language, factions, glossary, quizzes, helper
   ===================================================================== */

/* ---------- i18n apply ---------- */
let currentLang = localStorage.getItem('rA.lang') || 'en';
function t(key){
  const dict = I18N[currentLang] || I18N.en;
  return (key in dict) ? dict[key] : null;
}
function applyLangUI(){
  document.querySelectorAll('[data-i]').forEach(el=>{
    const key = el.getAttribute('data-i');
    const val = t(key);
    if(val !== null) el.innerHTML = val;
  });
  document.documentElement.lang = currentLang;
  document.body.lang = currentLang;
  document.getElementById('lang-en').classList.toggle('active', currentLang==='en');
  document.getElementById('lang-fa').classList.toggle('active', currentLang==='fa');
  renderFactions();
  renderStrategies();
  renderQuirks();
  renderGlossary();
  renderFactionQuiz();
  renderQuizUI();
  renderHelperUI();
}
function setLang(l){ currentLang = l; localStorage.setItem('rA.lang', l); applyLangUI(); }
function L(key){ const v = t(key); return v!==null ? v : ''; }
function LR(key){ // raw (may be array)
  const dict = I18N[currentLang] || I18N.en;
  return (key in dict) ? dict[key] : null;
}
document.querySelectorAll('.langswitch button').forEach(b=>{
  b.addEventListener('click', ()=>setLang(b.dataset.lang));
});

/* ---------- theme ---------- */
function applyTheme(theme){
  document.documentElement.setAttribute('data-theme', theme);
  localStorage.setItem('rA.theme', theme);
  const btn = document.getElementById('themeBtn');
  if(btn) btn.textContent = theme==='dark' ? '🌙' : '☀️';
}
function toggleTheme(){
  const cur = document.documentElement.getAttribute('data-theme')==='dark' ? 'light' : 'dark';
  applyTheme(cur);
}
document.getElementById('themeBtn').addEventListener('click', toggleTheme);
(function initTheme(){
  const saved = localStorage.getItem('rA.theme');
  if(saved) applyTheme(saved);
  else if(window.matchMedia && window.matchMedia('(prefers-color-scheme: light)').matches) applyTheme('light');
  else applyTheme('dark');
})();

/* ---------- FACTION data ---------- */
const FACTIONS = [
  {id:'marquise', exp:'base', emoji:'🐱', pKey:'pBase'},
  {id:'eyrie',     exp:'base', emoji:'🦅', pKey:'pBase'},
  {id:'alliance',  exp:'base', emoji:'🐰', pKey:'pBase'},
  {id:'vagabond',  exp:'base', emoji:'🦝', pKey:'pBase'},
  {id:'lizard',    exp:'exp',  emoji:'🦎', pKey:'pExp'},
  {id:'riverfolk', exp:'exp',  emoji:'🦦', pKey:'pExp'},
  {id:'duchy',     exp:'exp',  emoji:'🦔', pKey:'pExp2'},
  {id:'corvid',    exp:'exp',  emoji:'🐦‍⬛', pKey:'pExp2'},
  {id:'hundreds',  exp:'exp',  emoji:'🐗', pKey:'pExp3'},
  {id:'keepers',   exp:'exp',  emoji:'🦌', pKey:'pExp3'},
];
const MODAL_EXTRA = {
  marquise:{loop:['fm.marq.l1','fm.marq.l2','fm.marq.l3'], score:'fm.marq.score', quirk:'fm.marq.q'},
  eyrie:{loop:['fm.eyr.l1','fm.eyr.l2','fm.eyr.l3'], score:'fm.eyr.score', quirk:'fm.eyr.q'},
  alliance:{loop:['fm.all.l1','fm.all.l2','fm.all.l3'], score:'fm.all.score', quirk:'fm.all.q'},
  vagabond:{loop:['fm.vag.l1','fm.vag.l2','fm.vag.l3'], score:'fm.vag.score', quirk:'fm.vag.q'},
  lizard:{loop:['fm.liz.l1','fm.liz.l2','fm.liz.l3'], score:'fm.liz.score', quirk:'fm.liz.q'},
  riverfolk:{loop:['fm.riv.l1','fm.riv.l2','fm.riv.l3'], score:'fm.riv.score', quirk:'fm.riv.q'},
  duchy:{loop:['fm.duc.l1','fm.duc.l2','fm.duc.l3'], score:'fm.duc.score', quirk:'fm.duc.q'},
  corvid:{loop:['fm.cor.l1','fm.cor.l2','fm.cor.l3'], score:'fm.cor.score', quirk:'fm.cor.q'},
  hundreds:{loop:['fm.hun.l1','fm.hun.l2','fm.hun.l3'], score:'fm.hun.score', quirk:'fm.hun.q'},
  keepers:{loop:['fm.kee.l1','fm.kee.l2','fm.kee.l3'], score:'fm.kee.score', quirk:'fm.kee.q'},
};

/* ---------- FACTION GRID ---------- */
let factionFilter='all';
function renderFactions(){
  const grid = document.getElementById('factionGrid');
  if(!grid) return;
  const q = (document.getElementById('factionSearch').value||'').toLowerCase();
  grid.innerHTML = FACTIONS.map(f=>{
    const name=L('fc.'+f.id+'.name'), tag=L('fc.'+f.id+'.tag'), d=L('fc.'+f.id+'.d'), diff=L('fc.'+f.id+'.diff');
    const pLabel = L(f.pKey);
    const show = (factionFilter==='all'||f.exp===factionFilter) &&
      (!q || name.toLowerCase().includes(q) || tag.toLowerCase().includes(q));
    return `<article class="card faction-card ${show?'':'hidden'}" data-id="${f.id}" onclick="openModal('${f.id}')">
      <div class="fc-top"><div class="fc-emoji">${f.emoji}</div><div><div style="font-weight:800">${name}</div><div style="color:var(--fg-3);font-size:.82rem">${tag}</div></div></div>
      <p>${d}</p>
      <div class="fc-tags"><span class="pill ${f.exp==='base'?'base':'exp'}">${pLabel}</span><span class="pill score">${diff}</span></div>
    </article>`;
  }).join('');
}
document.querySelectorAll('#factionFilters .chip').forEach(c=>{
  c.addEventListener('click', ()=>{
    factionFilter=c.dataset.filter;
    document.querySelectorAll('#factionFilters .chip').forEach(x=>x.classList.remove('active'));
    c.classList.add('active');
    renderFactions();
  });
});
document.getElementById('factionSearch').addEventListener('input', renderFactions);

/* ---------- MODAL ---------- */
function openModal(id){
  const f = FACTIONS.find(x=>x.id===id);
  if(!f) return;
  const ex = MODAL_EXTRA[id]||{};
  document.getElementById('mEmoji').textContent = f.emoji;
  document.getElementById('mTitle').textContent = L('fc.'+id+'.name');
  document.getElementById('mSub').textContent = L('fc.'+id+'.tag')+' · '+L(f.pKey)+' · '+L('fc.'+id+'.diff');
  let h = `<p style="font-size:1.05rem">${L('fc.'+id+'.d')}</p>`;
  if(ex.loop){
    h += `<h4>🔄 ${currentLang==='fa'?'حلقه بازی':'Play Loop'}</h4><ul>`+
      ex.loop.map(k=>`<li>${L(k)}</li>`).join('')+`</ul>`;
  }
  if(ex.score) h += `<h4>🏆 ${currentLang==='fa'?'امتیاز':'Scoring'}</h4><p>${L(ex.score)}</p>`;
  if(ex.quirk) h += `<h4>⚠️ ${currentLang==='fa'?'نکته عجیب':'Quirk'}</h4><p>${L(ex.quirk)}</p>`;
  document.getElementById('mBody').innerHTML = h;
  document.getElementById('factionModal').classList.add('open');
}
function closeModal(){ document.getElementById('factionModal').classList.remove('open'); }
document.getElementById('factionModal').addEventListener('click', e=>{
  if(e.target.id==='factionModal') closeModal();
});

/* ---------- STRATEGY accordion ---------- */
function renderStrategies(){
  const el = document.getElementById('stratAccordion');
  if(!el) return;
  const ids = ['marquise','eyrie','alliance','vagabond','lizard','riverfolk','duchy','corvid','hundreds','keepers'];
  el.innerHTML = ids.map(id=>
    `<div class="accordion"><button class="acc-head"><span style="font-size:1.3rem">${FACTIONS.find(f=>f.id===id).emoji}</span><span>${L('s.'+id+'.t')}</span><span class="arr">▾</span></button>
     <div class="acc-body"><div class="inner">${L('s.'+id+'.d')}</div></div></div>`).join('');
  bindAccordions();
}

/* ---------- QUIRKS accordion ---------- */
function renderQuirks(){
  const el = document.getElementById('quirksAccordion');
  if(!el) return;
  const icons=['🐦','⚖️','🎯','🛡️','⚡','🦅','🦝','🏗️','🪙','🏆','🦦','🦎'];
  let h='';
  for(let i=1;i<=12;i++){
    h += `<div class="accordion"><button class="acc-head"><span class="q-ic">${icons[i-1]}</span><span>${L('q'+i+'t')}</span><span class="arr">▾</span></button>
     <div class="acc-body"><div class="inner">${L('q'+i+'d')}</div></div></div>`;
  }
  el.innerHTML = h;
  bindAccordions();
}
function bindAccordions(){
  document.querySelectorAll('.accordion').forEach(a=>{
    const head = a.querySelector('.acc-head');
    if(head && head._bound) return;
    if(head) head._bound=true;
    if(!head) return;
    head.addEventListener('click', ()=>{
      a.classList.toggle('open');
      const body = a.querySelector('.acc-body');
      if(a.classList.contains('open')) body.style.maxHeight = body.scrollHeight+'px';
      else body.style.maxHeight = '0';
    });
  });
}

/* ---------- GLOSSARY ---------- */
function renderGlossary(){
  const el = document.getElementById('glossList');
  if(!el) return;
  const q = (document.getElementById('glossInput').value||'').toLowerCase();
  const items = GLOSS.filter(g=>{
    if(!q) return true;
    const hay = (currentLang==='fa'? (g.fa+' '+g.fd) : (g.t+' '+g.d)).toLowerCase();
    return hay.includes(q);
  });
  el.innerHTML = items.map(g=>{
    const term = currentLang==='fa' ? g.fa : g.t;
    const def = currentLang==='fa' ? g.fd : g.d;
    return `<div class="gterm"><div class="t">${term}</div><div class="d">${def}</div></div>`;
  }).join('');
}
document.getElementById('glossInput').addEventListener('input', renderGlossary);

/* ---------- RULES QUIZ ---------- */
const RULES_QUIZ = [
 {q:['What is the first phase of every turn?','اولین فاز هر نوبت چیست؟'], o:['Birdsong','Daylight','Evening','Dawn'], a:0},
 {q:['How many Victory Points to win by the score track?','برای بردن با مسیر امتیاز به چند امتیاز نیاز داری؟'], o:['25','30','40','50'], a:1},
 {q:['Who is the ruler of a clearing on a tie?','در تساوی، حاکم یک محوطه کیست؟'], o:['The defender','The attacker','The player with more warriors','Nobody'], a:3},
 {q:['In battle, who takes the HIGHER die roll?','در نبرد، چه کسی عدد بزرگ‌تر تاس را می‌گیرد؟'], o:['The defender','The attacker','The player who rolled','Both'], a:1},
 {q:['Removing WHAT scores 1 VP?','حذف چه چیزی ۱ امتیاز می‌دهد؟'], o:['Enemy warriors','Enemy buildings & tokens','Ruins','Forests'], a:1},
 {q:['What suit is considered wild?','کدام خال وحشی محسوب می‌شود؟'], o:['Fox','Rabbit','Bird','Mouse'], a:2},
 {q:['What happens when the Eyrie can\'t fulfill their Decree?','وقتی اِیری نتواند فرمانش را اجرا کند چه می‌شود؟'], o:['They lose all roosts','Turmoil','They win','They draw cards'], a:1},
 {q:['What is the Vagabond\'s special scoring action?','عمل امتیاز ویژه واگاباند چیست؟'], o:['Recruiting','Quests','Building sawmills','Spreading sympathy'], a:1},
];
let rulesState = {idx:0, score:0, done:false};
function renderQuizUI(){
  const sc = document.getElementById('rulesScore');
  const foot = document.getElementById('rulesQuizFoot');
  const cont = document.getElementById('rulesQuizContainer');
  const prog = document.getElementById('rulesProgress');
  const btn = document.getElementById('rulesNext');
  if(!cont) return;
  if(rulesState.done){
    const pct = Math.round(rulesState.score/RULES_QUIZ.length*100);
    let msg = pct>=80 ? (currentLang==='fa'?'عالی! تو استاد روت هستی.':'Excellent! You\'re a ROOT master.')
             : pct>=50 ? (currentLang==='fa'? 'خوبه! کمی تمرین کن.':'Good! A little more practice.')
             : (currentLang==='fa'?'ابتدای راهی. قوانین را دوباره بخوان!':'Every acorn starts small. Revisit the rules!');
    cont.innerHTML = `<div class="quiz-result" style="display:block">
      <div class="big">${pct}%</div><h3>${rulesState.score} / ${RULES_QUIZ.length}</h3>
      <p>${msg}</p>
      <button class="btn primary" onclick="resetRulesQuiz()">${L('retryQuiz')}</button></div>`;
    foot.style.display='none';
    sc.textContent = rulesState.score+' / '+RULES_QUIZ.length;
    prog.style.width='100%';
    return;
  }
  foot.style.display='flex';
  const q = RULES_QUIZ[rulesState.idx];
  sc.textContent = rulesState.score+' / '+RULES_QUIZ.length;
  prog.style.width=(rulesState.idx/RULES_QUIZ.length*100)+'%';
  const questionText = Array.isArray(q.q) ? (currentLang==='fa'?q.q[1]:q.q[0]) : q.q;
  cont.innerHTML = `<div class="quiz-q active"><h3>${questionText}</h3>
    <div class="q-opts">${q.o.map((opt,i)=>
      `<button class="q-opt" data-i="${i}" onclick="answerRules(${i})">${opt}</button>`).join('')}</div></div>`;
  btn.textContent = rulesState.idx===RULES_QUIZ.length-1 ? (currentLang==='fa'?'مشاهده نتیجه':'See Result') : L('next');
}
function answerRules(i){
  const q = RULES_QUIZ[rulesState.idx];
  document.querySelectorAll('#rulesQuizContainer .q-opt').forEach(b=>{
    b.disabled=true;
    const k=+b.dataset.i;
    if(k===q.a) b.classList.add('correct');
    else if(k===i) b.classList.add('wrong');
  });
  if(i===q.a) rulesState.score++;
  renderQuizUI();
}
document.getElementById('rulesNext').addEventListener('click', ()=>{
  if(rulesState.done) resetRulesQuiz();
  else { rulesState.idx++; if(rulesState.idx>=RULES_QUIZ.length) rulesState.done=true; renderQuizUI(); }
});
function resetRulesQuiz(){ rulesState={idx:0,score:0,done:false}; renderQuizUI(); }

/* ---------- FACTION QUIZ ---------- */
const FQ_Q = [
 {o:['Steady rules & order','Resource engines','Underdog comebacks','Freedom to roam'], w:['marquise','riverfolk','alliance','vagabond']},
 {o:['Everyone tracks points fairly','A trade hub of deals','Plots behind every clearing','A lone path through the woods'], w:['marquise','riverfolk','corvid','vagabond']},
 {o:['Hit back hard and take ground','Retreat & rebuild my engine','Mobilize my supporters','Stay elusive, strike elsewhere'], w:['hundreds','eyrie','alliance','vagabond']},
 {o:['Industrial might','Noble tradition','Quiet rebellion','Roving adventure'], w:['marquise','eyrie','alliance','vagabond']},
 {o:['Short & brutal','Medium, build tall','Long, slow burn','Whatever fits my adventure'], w:['hundreds','marquise','lizard','vagabond']},
];
let fqState={idx:0, tally:{}};
function renderFactionQuiz(){
  const cont=document.getElementById('fqContainer');
  if(!cont) return;
  if(fqState.idx>=FQ_Q.length){
    const sorted=Object.entries(fqState.tally).sort((a,b)=>b[1]-a[1]);
    const winnerId = sorted.length? sorted[0][0] : 'vagabond';
    const f=FACTIONS.find(x=>x.id===winnerId)||FACTIONS[3];
    cont.innerHTML=`<div class="fq-result" style="display:block">
      <div class="repo">${f.emoji}</div>
      <h3>${L('fc.'+f.id+'.name')}</h3><p>${L('fc.'+f.id+'.d')}</p>
      <button class="btn primary" style="margin-top:20px" onclick="resetFactionQuiz()">${currentLang==='fa'?'دوباره':'Again'}</button></div>`;
    return;
  }
  const q=FQ_Q[fqState.idx];
  const qtext = RA('fqTitle') && Array.isArray(RA('fqTitle')) ? (currentLang==='fa'?RA('fqTitle')[fqState.idx]:RA('fqTitle')[fqState.idx]) : ('Question '+(fqState.idx+1));
  cont.innerHTML=`<div class="fq-q active"><h3>${currentLang==='fa'?'سوال':'Q'} ${fqState.idx+1}: ${qtext}</h3>
    <div class="q-opts">${q.o.map((opt,i)=>
      `<button class="q-opt" onclick="answerFQ(${i})">${opt}</button>`).join('')}</div></div>`;
}
function RA(key){ // array raw
  const dict = I18N[currentLang] || I18N.en;
  return (key in dict)? dict[key] : null;
}
function answerFQ(i){
  const w=FQ_Q[fqState.idx].w;
  const id = i < w.length ? w[i] : 'vagabond';
  fqState.tally[id]=(fqState.tally[id]||0)+3;
  // also credit a runner-up more lightly
  fqState.idx++;
  renderFactionQuiz();
}
function resetFactionQuiz(){ fqState={idx:0,tally:{}}; renderFactionQuiz(); }

/* ---------- TURN HELPER ---------- */
function renderHelperUI(){
  const el=document.getElementById('helperSteps');
  if(!el) return;
  let h='';
  for(let i=1;i<=8;i++){
    h += `<div class="step"><div class="n">${i}</div><div class="txt"><b>${L('h'+i+'t')}</b><span>${L('h'+i+'d')}</span></div>
      <input type="checkbox" class="chk" data-step="${i}" onchange="updateHelper()"></div>`;
  }
  el.innerHTML=h;
  updateHelper();
}
function updateHelper(){
  const boxes=document.querySelectorAll('#helperSteps .chk');
  const done=[...boxes].filter(b=>b.checked).length;
  document.getElementById('helperFill').style.width=(done/boxes.length*100)+'%';
  document.getElementById('helperLabel').textContent=done+' / '+boxes.length;
}
function resetHelper(){
  document.querySelectorAll('#helperSteps .chk').forEach(b=>b.checked=false);
  updateHelper();
}

/* ---------- init ---------- */
applyLangUI();
renderStrategies();
renderQuirks();
renderGlossary();
renderFactions();
renderQuizUI();
renderFactionQuiz();
renderHelperUI();
