/* ═══════════════════════════════════════
   YONO777HUB — data.js  (Shared Game Data)
   Real-money casino/crash/slot game review platform.

   Every entry below describes the ACTUAL real-money gambling game it
   names (slot / crash / table / arcade), not a fictional story. Ratings
   and PEGI-style age labels are intentionally NOT fabricated: this file
   carries only what could be verified, and marks everything else
   `verified: false` rather than guessing. See composeDescription().
═══════════════════════════════════════ */

const BASE = '/Movie poster/';

function toSlug(n) {
  return n.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '');
}
function getPosterBySlug(slug) {
  return ALL_POSTERS.find(p => toSlug(p.name) === slug) || null;
}
function getRecommendations(poster, limit) {
  if (!poster) return [];
  const cat = poster.categories[0];
  return ALL_POSTERS.filter(p => p.name !== poster.name && p.categories.includes(cat)).slice(0, limit || 6);
}

/* Uniform, honest content classification — every title in this catalogue
   is a real-money gambling product, so there is no genre-based PEGI
   label to assign (the old per-genre PEGI 7/16/18 scheme was fabricated
   and has been removed). */
const CONTENT_RATING = {
  label: '18+ — Real-Money Gambling',
  note: 'This is a real-money casino/crash/slot game, not a children’s game. Available only where online gambling is legal and to players who meet the legal gambling age in their jurisdiction. Please play responsibly — see our Responsible Gaming page.',
};

const GAME_TYPE_LABEL = {
  slot: 'Slot',
  crash: 'Crash / Multiplier Game',
  table: 'Table Game',
  arcade: 'Arcade Game',
  unknown: 'Game',
};

/* Builds an honest description from a poster's verified (or explicitly
   unverified) facts. This is the single source of truth for review-page
   body copy — both the static builder (build-game-pages.js) and the
   client-side renderer (game.js) call this instead of each keeping
   their own copy, specifically to avoid the kind of drift that caused
   earlier bugs in this codebase. */
function composeDescription(poster) {
  const typeLabel = GAME_TYPE_LABEL[poster.gameType] || GAME_TYPE_LABEL.unknown;
  let out = poster.mechanics || `A real-money online ${typeLabel.toLowerCase()}.`;
  if (poster.verified) {
    const bits = [];
    if (poster.provider) bits.push(`Provider: ${poster.provider}`);
    if (poster.rtp) bits.push(`RTP: ${poster.rtp}`);
    if (poster.volatility) bits.push(`Volatility: ${poster.volatility}`);
    if (poster.maxWin) bits.push(`Max win: ${poster.maxWin}`);
    if (bits.length) out += ' ' + bits.join(' · ') + '.';
    out += ' These figures come from third-party aggregators rather than the operator directly, can be configured differently by individual casinos, and may not match what you see in-game — always check your casino’s own game information panel before playing.';
  } else {
    out += ` We could not independently verify this title's exact provider or published RTP/volatility figures from any reliable source. Treat any specific numbers you see for "${poster.name}" elsewhere with caution, and check your casino's own in-game information panel before playing.`;
  }
  return out;
}

/* ── Master game catalogue ──
   gameType: slot | crash | table | arcade | unknown
   verified: true only when a specific published game was confidently
   matched via independent research; false means the title could not be
   tied to one confirmed real product, so rtp/volatility/maxWin are left
   null rather than guessed. */
const ALL_POSTERS = [
  { name: 'Agent Paws', file: 'Agent Paws.webp', categories: ['trending','lifestyle'], tags: ['Slot','Provider Unconfirmed'], gameType: 'slot', verified: false, provider: null, rtp: null, volatility: null, maxWin: null, mechanics: 'A real-money slot. No published game under this exact title could be confirmed; by name convention it is likely an animal/pet-themed reel slot.' },
  { name: 'Archer I', file: 'Archer I.webp', categories: ['trending','action'], tags: ['Unconfirmed','Provider Unconfirmed'], gameType: 'unknown', verified: false, provider: null, rtp: null, volatility: null, maxWin: null, mechanics: 'No real published game or series titled "Archer I" could be confirmed via independent research; likely a generic archery/shooting-themed title.' },
  { name: 'Archer II', file: 'Archer II.webp', categories: ['action'], tags: ['Unconfirmed','Provider Unconfirmed'], gameType: 'unknown', verified: false, provider: null, rtp: null, volatility: null, maxWin: null, mechanics: 'No real published game titled "Archer II" could be confirmed; presumed part of the same unverified archery-themed series as Archer I.' },
  { name: 'Archer III', file: 'Archer III.webp', categories: ['action'], tags: ['Unconfirmed','Provider Unconfirmed'], gameType: 'unknown', verified: false, provider: null, rtp: null, volatility: null, maxWin: null, mechanics: 'No real published game titled "Archer III" could be confirmed; presumed part of the same unverified archery-themed series as Archer I.' },
  { name: 'Aviator', file: 'Aviator.webp', categories: ['trending','sports'], tags: ['Crash Game','Spribe'], gameType: 'crash', verified: true, provider: 'Spribe', rtp: '~97%', volatility: 'High', maxWin: null, mechanics: 'A multiplier/crash betting game: a plane icon climbs a rising multiplier from 1.00x, and players must cash out before it "flies away" (crashes) to win their stake times the multiplier at cash-out. Uses provably-fair RNG.' },
  { name: 'Bomb', file: 'Bomb.webp', categories: ['mystery','action'], tags: ['Unconfirmed','Provider Unconfirmed'], gameType: 'unknown', verified: false, provider: null, rtp: null, volatility: null, maxWin: null, mechanics: 'No specific real game titled exactly "Bomb" could be confirmed. It is not the same game as JILI’s "Bombing Fishing," a different, unrelated title.' },
  { name: 'Bone Fortune', file: 'Bone Fortune.webp', categories: ['mystery','fantasy'], tags: ['Slot','TaDa Gaming'], gameType: 'slot', verified: true, provider: 'TaDa Gaming', rtp: null, volatility: 'Low-Medium', maxWin: '2,000x', mechanics: 'A 5x3, 20-payline slot by TaDa Gaming. Its official RTP is not publicly disclosed; live operator-reported figures have varied widely and should not be treated as a fixed number.' },
  { name: 'Cat Temple', file: 'Cat Temple.webp', categories: ['trending','fantasy'], tags: ['Slot','ELK Studios'], gameType: 'slot', verified: true, provider: 'ELK Studios', rtp: '94%', volatility: 'Medium-High', maxWin: '10,000x', mechanics: 'Likely matches ELK Studios’ "Catemple" (title variant). A cat/temple-themed video slot.' },
  { name: 'Charging Bull', file: 'Charging Bull.webp', categories: ['sports','action'], tags: ['Slot','Provider Unconfirmed'], gameType: 'slot', verified: false, provider: null, rtp: null, volatility: null, maxWin: null, mechanics: 'No exact match found. Possibly confused with similarly-themed bull slots such as "Charge Buffalo" or "Blazing Bull," but neither is confirmed as the same game.' },
  { name: 'CrashX', file: 'CrashX.webp', categories: ['trending','sports'], tags: ['Crash Game','Turbo Games'], gameType: 'crash', verified: true, provider: 'Turbo Games', rtp: '95%', volatility: null, maxWin: null, mechanics: 'A multiplier/crash betting game ("Crash X") where players cash out of a rising multiplier before it crashes to realize winnings.' },
  { name: 'Cursed Crypt', file: 'Cursed Crypt.webp', categories: ['mystery'], tags: ['Slot','Hacksaw Gaming'], gameType: 'slot', verified: true, provider: 'Hacksaw Gaming', rtp: '96.22% (base; operator variants as low as 88.38%)', volatility: 'Medium-High', maxWin: '10,000x', mechanics: 'A dungeon/crypt-themed slot using a "cursed reels" mechanic layered over standard spinning reels.' },
  { name: 'Darkness', file: 'Darkness.webp', categories: ['mystery'], tags: ['Slot','Print Studios'], gameType: 'slot', verified: true, provider: 'Print Studios', rtp: '96.14%', volatility: 'High', maxWin: '20,000x', mechanics: 'An adventure-themed slot on a 5-reel, 4-row grid with 26 fixed paylines.' },
  { name: 'Domino', file: 'Domino.webp', categories: ['trending','sports'], tags: ['Table Game','Provider Unconfirmed'], gameType: 'table', verified: false, provider: null, rtp: null, volatility: null, maxWin: null, mechanics: 'No real published casino game titled exactly "Domino" with a confirmed provider could be found. Distinct from "Higgs Domino Island," an unrelated social-casino app.' },
  { name: 'Doomsday Rampage', file: 'Doomsday Rampage.webp', categories: ['action','mystery'], tags: ['Slot','PG Soft'], gameType: 'slot', verified: true, provider: 'PG Soft', rtp: '96.75% (sources vary: 96.5% / 96.2% / 95.03%)', volatility: null, maxWin: '5,000x', mechanics: 'A 5-reel, 1-row video slot (launched April 2025) with a three-level multiplier wheel bonus applying multipliers up to 100x to wins.' },
  { name: 'Double Nuggets', file: 'Double Nuggets.webp', categories: ['lifestyle'], tags: ['Slot','Provider Unconfirmed'], gameType: 'slot', verified: false, provider: null, rtp: null, volatility: null, maxWin: null, mechanics: 'No specific published game by this exact title could be confirmed; likely a gold-nugget/prospecting-themed reel slot, a common theme used by multiple studios.' },
  { name: 'Dragon Hatch', file: 'Dragon Hatch.webp', categories: ['trending','fantasy'], tags: ['Slot','PG Soft'], gameType: 'slot', verified: true, provider: 'PG Soft', rtp: '96.83% (one aggregator shows a lower, conflicting figure)', volatility: 'Medium', maxWin: '15,000x (one source lists a conflicting 2,027x)', mechanics: 'A 5-reel dragon-egg-themed slot where egg symbols "hatch" into higher-value dragon symbols via a cascading/upgrade mechanic, with free-spin bonus rounds. Not to be confused with the separate sequel "Dragon Hatch 2."' },
  { name: 'Dragon vs Tiger', file: 'Dragon vs Tiger.webp', categories: ['action','fantasy'], tags: ['Table Game','Multiple Providers'], gameType: 'table', verified: true, provider: null, rtp: null, volatility: null, maxWin: null, mechanics: 'A traditional Asian card-betting game, not a single-provider slot: one card is dealt to a "Dragon" spot and one to a "Tiger" spot, and players bet on which card ranks higher, on a Tie, or on side bets. Offered by many live-casino and RNG providers rather than being one fixed title.' },
  { name: 'Fearless Officer', file: 'Fearless Officer.webp', categories: ['action'], tags: ['Slot','Provider Unconfirmed'], gameType: 'slot', verified: false, provider: null, rtp: null, volatility: null, maxWin: null, mechanics: 'No published game found under this exact title; by name convention likely a police/law-enforcement-themed slot.' },
  { name: 'Flaming Mustang', file: 'Flaming Mustang.webp', categories: ['action','sports'], tags: ['Slot','Provider Unconfirmed'], gameType: 'slot', verified: false, provider: null, rtp: null, volatility: null, maxWin: null, mechanics: 'No published game found under this exact title; by name convention likely a wild-horse/western-themed reel slot. Not to be confused with the differently-named "Mustang Money."' },
  { name: 'Franken', file: 'Franken.webp', categories: ['mystery'], tags: ['Slot','Provider Unconfirmed'], gameType: 'slot', verified: false, provider: null, rtp: null, volatility: null, maxWin: null, mechanics: 'No published game found under this exact title; by name convention likely a Frankenstein/horror-themed slot.' },
  { name: 'Fruits', file: 'Fruits.webp', categories: ['lifestyle'], tags: ['Slot','Provider Unconfirmed'], gameType: 'slot', verified: false, provider: null, rtp: null, volatility: null, maxWin: null, mechanics: '"Fruits" is a generic classic-slot theme used by many studios (e.g. Habanero’s "Hot Hot Fruit," Playtech’s "Funky Fruits"); no single game under this exact name could be verified.' },
  { name: 'Gates of Gatotkaca', file: 'Gates of Gatotkaca.webp', categories: ['trending','fantasy'], tags: ['Slot','Pragmatic Play'], gameType: 'slot', verified: true, provider: 'Pragmatic Play', rtp: '96.5% (one source gives a conflicting 94%)', volatility: 'High', maxWin: '5,000x (a separate "Super Scatter" variant lists 50,000x — do not conflate)', mechanics: 'A 6-reel, 20-payline tumbling-symbol slot themed on the Indonesian wayang hero Gatotkaca, part of the same game family as Pragmatic Play’s Gates of Olympus.' },
  { name: 'Gates of Olympus', file: 'Gates of Olympus.webp', categories: ['trending','fantasy'], tags: ['Slot','Pragmatic Play'], gameType: 'slot', verified: true, provider: 'Pragmatic Play', rtp: '96%–96.55% depending on source', volatility: 'High', maxWin: '5,000x (one source claims a conflicting 10,000x)', mechanics: 'A 6x5 tumbling-reel Greek-mythology slot (Zeus theme) that pays via scatter-symbol clusters rather than fixed paylines, with multiplier symbols that combine during free spins. Distinct from the separate variant "Gates of Olympus 1000."' },
  { name: 'Gem Saviour', file: 'Gem Saviour.webp', categories: ['fantasy','action'], tags: ['Slot','PG Soft'], gameType: 'slot', verified: true, provider: 'PG Soft', rtp: '96.82% for the base title; related titles differ', volatility: 'Not rated for the base title', maxWin: 'Not listed for the base title', mechanics: 'Part of PG Soft’s gem-themed slot family; related entries ("Gem Saviour Sword," "Gem Saviour Conquest") use sword/cat symbols to trigger bonus wheel or cluster-pay mechanics.' },
  { name: 'Gemstones Gold', file: 'Gemstones Gold.webp', categories: ['fantasy'], tags: ['Slot','Provider Unconfirmed'], gameType: 'slot', verified: false, provider: null, rtp: null, volatility: null, maxWin: null, mechanics: 'Sources conflict on both provider and RTP for this title, so neither can be confirmed. Sources do broadly agree it is a 5x3, 25-payline gem/jewel-themed slot.' },
  { name: 'Go Go Fishing', file: 'Go Go Fishing.webp', categories: ['sports','lifestyle'], tags: ['Arcade','Provider Unconfirmed'], gameType: 'arcade', verified: false, provider: null, rtp: null, volatility: null, maxWin: null, mechanics: 'No published game found under this exact title. Likely in the fishing-arcade genre family (shoot-the-fish games with cash multipliers per creature), but no specific match could be confirmed.' },
  { name: 'Golden Mirage', file: 'Golden Mirage.webp', categories: ['fantasy','mystery'], tags: ['Slot','Provider Unconfirmed'], gameType: 'slot', verified: false, provider: null, rtp: null, volatility: null, maxWin: null, mechanics: 'No published game found under this exact title. Similarly-named games exist from other studios (e.g. "Midnight Mirage") but none matches this title.' },
  { name: 'Gorgeous Cleopatra', file: 'Gorgeous Cleopatra.webp', categories: ['trending','fantasy'], tags: ['Slot','Provider Unconfirmed'], gameType: 'slot', verified: false, provider: null, rtp: null, volatility: null, maxWin: null, mechanics: 'No published game found under this exact title. Egyptian-queen themed slots are offered by many studios, but none matches this specific name with a confirmed RTP.' },
  { name: 'Hip Hop Panda', file: 'Hip Hop Panda.webp', categories: ['trending','lifestyle'], tags: ['Slot','PG Soft'], gameType: 'slot', verified: true, provider: 'PG Soft', rtp: '95.75%', volatility: 'Medium', maxWin: '572x (one other source cites a conflicting cash-figure claim)', mechanics: 'A panda/hip-hop themed video slot with 30 paylines, a Bonus Multiplier Reel, a Bomb feature, and a free-spins round with multipliers up to 50x.' },
  { name: 'Horse Race', file: 'Horse Race.webp', categories: ['sports'], tags: ['Virtual Sports','Multiple Providers'], gameType: 'unknown', verified: false, provider: null, rtp: null, volatility: null, maxWin: null, mechanics: 'No single game titled exactly "Horse Race" was confirmed. Virtual horse-racing betting products exist from several providers, but none matches this exact title.' },
  { name: 'Huge Hit Rainbow', file: 'Huge Hit Rainbow.webp', categories: ['lifestyle'], tags: ['Slot','Provider Unconfirmed'], gameType: 'slot', verified: false, provider: null, rtp: null, volatility: null, maxWin: null, mechanics: 'No exact title match found; by name convention likely a rainbow/luck-themed slot.' },
  { name: 'Idol Rush', file: 'Idol Rush.webp', categories: ['lifestyle'], tags: ['Slot','Provider Unconfirmed'], gameType: 'slot', verified: false, provider: null, rtp: null, volatility: null, maxWin: null, mechanics: 'No matching game found under this exact name; by naming convention possibly an idol/performer-themed slot.' },
  { name: 'Infected Zone', file: 'Infected Zone.webp', categories: ['mystery','action'], tags: ['Slot','Provider Unconfirmed'], gameType: 'slot', verified: false, provider: null, rtp: null, volatility: null, maxWin: null, mechanics: 'No matching game found under this exact title; by name convention likely a zombie/infection-themed slot.' },
  { name: 'Jade Empress', file: 'Jade Empress.webp', categories: ['fantasy'], tags: ['Slot','Provider Unconfirmed'], gameType: 'slot', verified: false, provider: null, rtp: null, volatility: null, maxWin: null, mechanics: 'No exact match for "Jade Empress." A similarly-named but distinct game, "Jade Emperor" by Ainsworth, exists but is not the same title.' },
  { name: 'JetX', file: 'JetX.webp', categories: ['sports','action'], tags: ['Crash Game','SmartSoft Gaming'], gameType: 'crash', verified: true, provider: 'SmartSoft Gaming', rtp: '~97% (operator-configurable range 96.2%–98.9%)', volatility: 'High', maxWin: '25,000x', mechanics: 'A multiplayer crash/multiplier game where a plane’s multiplier climbs from 1x and players must cash out before it crashes; bets are lost if not cashed out before the random crash point.' },
  { name: 'Jurassic Kingdom', file: 'Jurassic Kingdom.webp', categories: ['trending','action'], tags: ['Slot','PG Soft'], gameType: 'slot', verified: true, provider: 'PG Soft', rtp: '96.72% (single-source figure, not independently cross-confirmed)', volatility: 'Medium', maxWin: '6,684x', mechanics: 'A dinosaur-themed slot on a 6-reel, 6-row grid with up to 46,656 paylines, using cascading reels, wilds-on-the-way, and free spins with increasing multipliers.' },
  { name: 'King Kangaroo', file: 'King Kangaroo.webp', categories: ['action','sports'], tags: ['Slot','Provider Unconfirmed'], gameType: 'slot', verified: false, provider: null, rtp: null, volatility: null, maxWin: null, mechanics: 'No exact match for "King Kangaroo." A reverse-order title, "Kangaroo King" by Stakelogic, is a close naming match but not confirmed to be the same game.' },
  { name: 'Lamp', file: 'Lamp.webp', categories: ['mystery','fantasy'], tags: ['Slot','Provider Unconfirmed'], gameType: 'slot', verified: false, provider: null, rtp: null, volatility: null, maxWin: null, mechanics: 'No exact match for a game simply titled "Lamp." Several unrelated genie/lamp-themed slots exist from other studios, but none matches this single-word title.' },
  { name: 'Limbo Rider', file: 'Limbo Rider.webp', categories: ['mystery','action'], tags: ['Crash Game','Turbo Games'], gameType: 'crash', verified: true, provider: 'Turbo Games', rtp: '95% (below-average per reviewer commentary)', volatility: 'High', maxWin: '1,000x', mechanics: 'A retrowave-themed crash-style instant game using Provably Fair technology, where players cash out before the multiplier crashes. Not to be confused with the separate game "Limbo Crash" by Galaxsys.' },
  { name: 'Lucky Jaguar', file: 'Lucky Jaguar.webp', categories: ['action','sports'], tags: ['Slot','Provider Unconfirmed'], gameType: 'slot', verified: false, provider: null, rtp: null, volatility: null, maxWin: null, mechanics: 'Low-quality affiliate sources attribute a "Lucky Jaguar" slot to JILI, but conflicting details across sources mean this is not treated as confirmed.' },
  { name: 'Money Mania', file: 'Money Mania.webp', categories: ['lifestyle'], tags: ['Slot','Provider Unconfirmed'], gameType: 'slot', verified: false, provider: null, rtp: null, volatility: null, maxWin: null, mechanics: 'No confirmed match among real-money online casino providers. A differently-categorized land-based IGT cabinet shares this name but is not the same product.' },
  { name: 'Mummy', file: 'Mummy.webp', categories: ['mystery'], tags: ['Slot','Provider Unconfirmed'], gameType: 'slot', verified: false, provider: null, rtp: null, volatility: null, maxWin: null, mechanics: 'No game titled exactly "Mummy" was confirmed. The closest match, Pragmatic Play’s "Mummy’s Jewels," is a different, differently-named title.' },
  { name: 'Mythic Deep', file: 'Mythic Deep.webp', categories: ['fantasy','mystery'], tags: ['Slot','Provider Unconfirmed'], gameType: 'slot', verified: false, provider: null, rtp: null, volatility: null, maxWin: null, mechanics: 'No published game titled exactly "Mythic Deep" could be found; by name convention likely a deep-sea/underwater-themed slot.' },
  { name: 'Nightfall Hunting', file: 'Nightfall Hunting.webp', categories: ['mystery','action'], tags: ['Slot','TaDa Gaming'], gameType: 'slot', verified: true, provider: 'TaDa Gaming', rtp: '97%', volatility: 'Medium-High', maxWin: '10,000x', mechanics: 'A night-hunting themed video slot. Not to be confused with the unrelated "Nightfall" slot by Push Gaming.' },
  { name: 'Oh My Girls', file: 'Oh My Girls.webp', categories: ['lifestyle'], tags: ['Slot','Provider Unconfirmed'], gameType: 'slot', verified: false, provider: null, rtp: null, volatility: null, maxWin: null, mechanics: 'No matching real-money slot titled "Oh My Girls" was found under major providers searched.' },
  { name: 'Onslaught', file: 'Onslaught.webp', categories: ['action'], tags: ['Slot','Provider Unconfirmed'], gameType: 'slot', verified: false, provider: null, rtp: null, volatility: null, maxWin: null, mechanics: 'No slot titled exactly "Onslaught" was confirmed. The similarly-named "Brute Force: Alien Onslaught" by Nolimit City is a different title.' },
  { name: 'Penalty Shootout', file: 'Penalty Shootout.webp', categories: ['sports'], tags: ['Virtual Sports','Multiple Providers'], gameType: 'arcade', verified: true, provider: 'Multiple (Pragmatic Play, NSoft, Evoplay each publish a similarly-named title)', rtp: null, volatility: null, maxWin: null, mechanics: '"Penalty Shootout" is a virtual-sports/instant-win betting format rather than one slot: for example, Pragmatic Play’s "Penalty Shootout Live!" runs a new shootout on a timer with bets taken between rounds; mechanics and RTP vary by provider version.' },
  { name: 'Poseidon', file: 'Poseidon.webp', categories: ['trending','fantasy'], tags: ['Slot','Provider Unconfirmed'], gameType: 'slot', verified: false, provider: null, rtp: null, volatility: null, maxWin: null, mechanics: 'Multiple unrelated real games use "Poseidon" in the title from different studios; a plain "Poseidon" cannot be confidently attributed to any one of them.' },
  { name: 'Power of the Kraken', file: 'Power of the Kraken.webp', categories: ['trending','fantasy','action'], tags: ['Slot','Provider Unconfirmed'], gameType: 'slot', verified: false, provider: null, rtp: null, volatility: null, maxWin: null, mechanics: 'No reliable provider or stats could be confirmed for a game titled "Power of the Kraken"; low-quality affiliate sites cite unsourced figures that should not be trusted.' },
  { name: 'Rave Party', file: 'Rave Party.webp', categories: ['lifestyle'], tags: ['Slot','PG Soft'], gameType: 'slot', verified: true, provider: 'PG Soft', rtp: '96.73%', volatility: 'Medium', maxWin: '5,000x (bonus round caps near 4,699x–5,000x)', mechanics: 'Matches PG Soft’s "Rave Party Fever": a 7x7 cluster-pays slot where activation symbols add cascading-round modifiers until a non-winning spin or the win cap is hit.' },
  { name: 'Realm of Honor', file: 'Realm of Honor.webp', categories: ['action','fantasy'], tags: ['Slot','Provider Unconfirmed'], gameType: 'slot', verified: false, provider: null, rtp: null, volatility: null, maxWin: null, mechanics: 'No published game titled "Realm of Honor" could be located under any major provider searched.' },
  { name: 'Rising Medusa', file: 'Rising Medusa.webp', categories: ['mystery','fantasy'], tags: ['Slot','Provider Unconfirmed'], gameType: 'slot', verified: false, provider: null, rtp: null, volatility: null, maxWin: null, mechanics: 'No exact match for "Rising Medusa." Similarly-themed games exist (e.g. "Arena of Gods — Rise of Medusa" by Rabcat) but none matches this title exactly.' },
  { name: 'Spark of Genius', file: 'Spark of Genius.webp', categories: ['lifestyle','sports'], tags: ['Slot',"Play'n GO"], gameType: 'slot', verified: true, provider: "Play'n GO", rtp: '96.30% (operator-configurable: 84.30% / 87.30% / 91.30% / 94.30% / 96.30%)', volatility: 'Very High', maxWin: '10,000x', mechanics: "A grid slot built around Play'n GO’s \"Fuseways\" mechanic, where symbols fuse together to expand the ways-to-win on each spin." },
  { name: 'The Pride Lands', file: 'The Pride Lands.webp', categories: ['trending','action'], tags: ['Slot','Provider Unconfirmed'], gameType: 'slot', verified: false, provider: null, rtp: null, volatility: null, maxWin: null, mechanics: 'No exact match for "The Pride Lands." The closest comparable title, Booming Games’ "Wild Pride," is not confirmed as the same game.' },
  { name: 'Tower', file: 'Tower.webp', categories: ['mystery','action'], tags: ['Crash Game','Provider Unconfirmed'], gameType: 'crash', verified: false, provider: null, rtp: null, volatility: null, maxWin: null, mechanics: '"Tower" strongly matches the tower/ladder-style crash-game genre (e.g. SmartSoft Gaming’s "Tower X," Turbo Games’ "Towers"), but no exact-name match with confirmed stats for a game called simply "Tower" was found.' },
  { name: 'Yakuza Honor', file: 'Yakuza Honor.webp', categories: ['action'], tags: ['Slot','PG Soft'], gameType: 'slot', verified: true, provider: 'PG Soft', rtp: '96.75% (other aggregators give conflicting figures of 96.08%–96.23%)', volatility: 'High', maxWin: '2,500x', mechanics: 'A Japanese yakuza/crime-honor themed video slot from PG Soft with high variance.' },
];

/* ── Platform FAQ (shown on every game page) ──
   Rewritten to stop implying the companion app lets you play these
   real-money games directly — it does not; see /download. */
const PLATFORM_FAQS = [
  {
    q: 'What is Yono777Hub?',
    a: 'Yono777Hub is an independent editorial review platform covering 56+ real-money casino, slot, and crash games, grouped into themed collections. We publish what we can verify about each game—provider, RTP, volatility, mechanics—and clearly mark anything we could not independently confirm.',
  },
  {
    q: 'Does the Yono777Hub app let you play these games?',
    a: "No. The Yono777Hub companion app mirrors the same editorial reviews published on this website — it has no real-money deposit, withdrawal, or wagering functionality of any kind. To actually play any reviewed game, you would need to go to a licensed operator that offers it, in a jurisdiction where that's legal for you.",
  },
  {
    q: 'Is Yono777Hub itself a gambling or betting service?',
    a: 'No. Yono777Hub is an editorial review and information site. We do not accept deposits, process wagers, or operate any gambling product ourselves.',
  },
  {
    q: 'How often does Yono777Hub add new reviews?',
    a: 'We add and update reviews as we complete our research on each title. Pages show when they were last updated.',
  },
  {
    q: 'Is the Yono777Hub APK safe to download?',
    a: 'Download it only from yono777hub.com/download/, where you will also find the exact file size, a SHA-256 checksum to verify your download, and step-by-step install instructions. The app itself has no real-money features — see the question above.',
  },
];

/* ── Category FAQs — rewritten to describe real thematic groupings of
   real-money games, not fictional genre/movie framing. ── */
const CATEGORY_FAQS = {
  fantasy: [
    { q: 'What does the Fantasy collection on Yono777Hub cover?', a: 'Fantasy-themed real-money slots — games built around mythology, magic, and legendary creatures (Greek, Norse, Egyptian, Indonesian wayang and other traditions). The theme is cosmetic artwork on top of standard slot mechanics, not a narrative game.' },
    { q: 'Are the RTP and volatility figures on these pages official?', a: 'Where we show RTP, volatility, or max-win figures, they come from third-party aggregators, not always the operator directly, and individual casinos can configure different RTPs for the same game. We flag titles we could not verify at all rather than guessing a number.' },
    { q: 'How does Yono777Hub review fantasy-themed slots?', a: 'We try to confirm the real provider, published RTP/volatility, and core mechanic (paylines, cascading reels, bonus features) for each title via independent research, and we say clearly when we could not confirm a title—rather than inventing plausible-sounding details.' },
  ],
  action: [
    { q: 'What does the Action collection on Yono777Hub cover?', a: 'Action and combat-themed real-money slots and crash games. As with our other collections, the theme is artwork and branding layered on standard slot or crash mechanics.' },
    { q: 'Are these real-money games?', a: 'Yes. Every title in this collection is a real-money casino, slot, or crash product offered by licensed operators — not a story-driven video game.' },
    { q: 'What provider information does Yono777Hub include?', a: 'Where we could independently confirm it, we name the game studio/provider (e.g. PG Soft, Pragmatic Play, Spribe) and cite published RTP/volatility. Where we could not confirm a specific match, we say so rather than attributing a game to a provider we are not sure made it.' },
  ],
  sports: [
    { q: 'What does the Sports collection on Yono777Hub cover?', a: 'Sports-themed real-money games — including virtual-sports betting formats (e.g. penalty shootouts, horse racing) and sports-themed slots. These are gambling products, not sports simulations.' },
    { q: 'Is Yono777Hub affiliated with any sports league or athlete?', a: 'No. Any sports branding or theming in these games belongs to the game studio or operator, not to Yono777Hub, and implies no endorsement by any real athlete, team, or league.' },
    { q: 'How does Yono777Hub verify sports-themed game details?', a: 'We research each title’s real provider and published odds/RTP information where it exists publicly, and clearly mark titles where we could not confirm a specific match to a real product.' },
  ],
  mystery: [
    { q: 'What does the Mystery collection on Yono777Hub cover?', a: 'Horror and mystery-themed real-money slots and crash games — artwork and branding on top of standard gambling mechanics, not narrative horror games.' },
    { q: 'Do these games have any real narrative content?', a: 'No. Unlike narrative video games, these are gambling products: the "mystery" or "horror" theming is visual and thematic branding around a slot reel or crash multiplier, not a story with plot or characters.' },
    { q: 'How intense is the theming in the Mystery collection?', a: 'Thematic intensity (horror imagery, dark themes) varies by title, but none of it affects the underlying gambling mechanic or odds. This is cosmetic branding, not content that changes how the game plays.' },
  ],
  lifestyle: [
    { q: 'What does the Lifestyle collection on Yono777Hub cover?', a: 'Lighter-themed real-money slots — music, comedy, food, and everyday-life imagery used as branding on standard slot mechanics.' },
    { q: 'Are Lifestyle-collection games any different mechanically from other collections?', a: 'No. The "Lifestyle" label describes the visual theme only; the underlying game mechanics (reels, paylines, RTP) work the same way as any other slot, and are gambling products regardless of theme.' },
    { q: 'Why review games with playful or lighthearted branding?', a: 'Because they are still real-money gambling products that readers may encounter and want accurate information about — provider, RTP, and volatility matter the same way regardless of how a game is themed.' },
  ],
};

/* ── Build FAQ list for a given game ──
   Per-game custom FAQs (GAME_FAQS) have been removed entirely: the
   previous version invented extensive fictional lore per title, which
   cannot be responsibly repaired game-by-game at this scale. Every game
   page now uses the honest category FAQ set plus the platform FAQs. */
function getGameFaqs(poster) {
  const cat     = poster.categories[0] || 'fantasy';
  const catFaqs = CATEGORY_FAQS[cat] || CATEGORY_FAQS.fantasy;
  return [...catFaqs, ...PLATFORM_FAQS];
}
