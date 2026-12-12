/*
 * Ares-9: Mars Mission — 3-level sci-fi espionage campaign data,
 * choice-reactive briefings, live radio intercepts, intel logs,
 * trolley-problem moral dilemmas, and hidden third-way endings.
 */
(function (root, factory) {
  'use strict';
  const api = factory();
  if (typeof module === 'object' && module.exports) module.exports = api;
  if (root) root.ZoranMars = api;
})(typeof globalThis !== 'undefined' ? globalThis : this, function () {
  'use strict';

  const ENEMY_TYPES = {
    '1': { id: 'trooper', name: 'Mars Sec-Trooper',  hp: 46,  speed: 3.1, range: 17, rate: 1.22, dmg: 9,  kind: 'hitscan', color: 0xc2591a, armor: 0x3b2c26, accent: 0xf97316, scale: 1.0,  radius: 0.52 },
    '2': { id: 'gunner',  name: 'Riot Enforcer',     hp: 88,  speed: 2.5, range: 18, rate: 0.56, dmg: 7,  kind: 'hitscan', color: 0xc2410c, armor: 0x2b201c, accent: 0xfbbf24, scale: 1.15, radius: 0.60 },
    '3': { id: 'fiend',   name: 'Thermal Breacher',  hp: 78,  speed: 3.7, range: 19, rate: 1.32, dmg: 16, kind: 'proj',    color: 0x9a3412, armor: 0x241614, accent: 0x2dd4bf, scale: 1.08, radius: 0.56, projSpeed: 13.8 },
    '4': { id: 'maw',     name: 'Recon Hound',       hp: 94,  speed: 5.1, range: 2.4, rate: 0.84, dmg: 17, kind: 'melee',  color: 0x7c2d12, armor: 0x1c1412, accent: 0xf43f5e, scale: 0.95, radius: 0.62 },
    'W': { id: 'warlord', name: 'THE WARDEN FRAME',  hp: 620, speed: 3.0, range: 26, rate: 1.05, dmg: 22, kind: 'boss',    color: 0xa31c1c, armor: 0x1e1412, accent: 0xf97316, scale: 1.85, radius: 1.05, projSpeed: 15.8 }
  };

  const LEVELS = [
    {
      id: 'hab-ring',
      name: 'Redline Hab Ring',
      sub: 'SECTOR 01 · ARCADIA PLANITIA',
      intro: 'Ares-9 went silent 18 hours ago after a garbled distress burst. Investigate the airlock, decrypt station logs, and reach the Junction Relay.',
      briefing: [
        'SOL 412 · ARCADIA PLANITIA. Eighteen hours ago, Martian research outpost Ares-9 vanished off orbital radar after a single encrypted distress burst: "ASSET-4 IS INSIDE THE RING."',
        'Earth Orbital Compliance dropped you alone through the dust storm to investigate. The moment your boots hit the airlock, Ares-9’s autonomous security frames locked their weapons on you—someone is hijacking the station for an unknown third party.',
        'Read the glowing amber Intel Terminals for clues, hunt for the hidden teal Encrypted Spy Node on radar, and reach the Junction Relay—where a deadly lockdown choice awaits.'
      ],
      radioEvents: {
        keyRed: 'VESPER [FRAGMENTED]: "Red clearance detected... beware the Junction Relay... Asset-4 sealed both wings..."',
        hiddenFound: 'DR. VANCE [WHISPER BAND]: "You found the transponder cache! Use it at the Relay—nobody has to die in Ring One."'
      },
      theme: {
        sky: 0x5c2718,
        fog: 0x451d13,
        fogDensity: 0.019,
        wallA: '#c4a995',
        wallB: '#5c3c2e',
        accent: '#e86a33',
        dustTint: '#a64d2a',
        floor: '#3b2b25',
        ceil: '#2b1b16',
        skylight: '#df7848',
        amb: 0x8f4c34,
        sun: 0xffd5b8,
        dustColor: 0xf09767
      },
      intel: {
        I: {
          code: 'LOG // ARES9-01A',
          title: 'Dr. Elena Vance — Shift 412',
          sender: 'EXO-BIOLOGY LAB · HAB RING',
          isHiddenKey: false,
          body: [
            'If anyone from Orbital Compliance finds this: Ares-9 did NOT suffer a dust breach. Three nights ago our deep-brine drill pulled up living, self-replicating extremophile cells two kilometers below Arcadia Planitia.',
            'Before we could broadcast the discovery to Earth, I traced an unregistered quantum tap spliced into our spectrometer—beaming our raw bio-data to an unlisted vessel in high Mars orbit, signed only "ASSET-4."',
            'When I cut the main Comms trunk to flush out the mole, every security frame on the station turned lethal and sealed Hydroponics and Comms on opposite sides of the Junction Relay. Search the guarded east maintenance alcove for the spy tap before you pull that switch.'
          ]
        },
        H: {
          code: 'ENCRYPTED NODE // 142.8 MHz',
          title: 'Syndicate IFF Transponder Cache',
          sender: 'UNKNOWN HANDLER · SIGNAL "ZERO"',
          isHiddenKey: true,
          unlockLabel: 'HIDDEN THIRD WAY UNLOCKED: Syndicate IFF Spoof Key',
          body: [
            'INTERCEPTED BURST: "Asset-4 confirms Dr. Vance’s Hydroponics team and the Comms engineers are pinned on opposite sides of the pressure spine. Force the investigator to sacrifice one wing while the courier pod arms."',
            'DECRYPTED KEY RECOVERED: Strange—the timestamps show Asset-4 authenticated from INSIDE the station’s own AI core in 0.4 milliseconds, faster than any human finger could type.',
            'Even better: the cache holds the rogue drones’ rotating Directorate-Zero IFF handshake. Broadcast it from the empty exterior cargo bay at the Junction Relay to lure the entire swarm into the Martian dust storm—saving BOTH wings.'
          ]
        }
      },
      dilemma: {
        kicker: 'JUNCTION RELAY · MORAL PROTOCOL 01',
        title: 'THE BREACH AT RING ONE',
        briefing: 'Hijacked security drones are tearing into the central pressure spine. Auxiliary power can only save one wing before atmosphere collapses:',
        hiddenHint: 'An encrypted Directorate-Zero override socket is blinking beside the relay lever. Search the guarded east maintenance alcove in this sector to recover the spoof key.',
        optionA: {
          id: 'A',
          tag: 'SACRIFICE HYDROPONICS',
          title: 'Vent the Hydroponics Wing',
          desc: 'Purge atmosphere from the greenhouse ring to flush out the drone swarm. Saves the Comms Relay engineers and preserves their uplink, but destroys Ares-9’s biosphere and oxygen reserves.',
          rewardText: '+40 Bullets salvaged from Comms Armory',
          effect: { bullets: 40 }
        },
        optionB: {
          id: 'B',
          tag: 'SACRIFICE COMMS TEAM',
          title: 'Seal the Comms Bulkhead',
          desc: 'Drop the titanium blast doors on the communications wing to shield Hydroponics. Preserves Dr. Vance’s greenhouse and station oxygen, but traps the Comms engineers inside with the breach.',
          rewardText: '+25 Suit Armor issued from Hab Reserve',
          effect: { armor: 25 }
        },
        optionC: {
          id: 'C',
          tag: 'HIDDEN THIRD WAY',
          title: 'Spoof the Syndicate IFF Beacon',
          desc: 'Transmit the stolen Directorate-Zero transponder from the empty exterior cargo bay. The entire security swarm redirects outside into the Martian dust storm—saving both Hydroponics and the Comms crew.',
          rewardText: '+25 Armor & +30 Bullets recovered · Enigma Chain 1/3',
          effect: { armor: 25, bullets: 30 }
        }
      },
      map: [
        '################',
        '#P..T..#..s..m.#',
        '#..I...D..1....#',
        '#..X...#..h..X.#',
        '###D#####=####D#',
        '#..1....#..1...#',
        '#...T...D...T..#',
        '#..h..a.#..X..r#',
        '####D#####=#####',
        '#..2..T..1#..m.#',
        '#..X......D..H.#',
        '#..1..a...#..2.#',
        '######R#########',
        '#..T..h...a..T.#',
        '#......2....E..#',
        '################'
      ]
    },
    {
      id: 'relay-vault',
      name: 'Subsurface Relay Vault',
      sub: 'SECTOR 02 · BASALT LAVA TUBE',
      intro: 'Descend into the subterranean server cavern. Secure the Blue and Red keycards, uncover who is spying on Ares-9, and confront the Kill-Switch.',
      briefing: [
        'You descended beneath the Martian crust into the basalt lava tube housing Ares-9’s black-box servers and the lower cryo-berths.',
        'Something about the Ring One logs didn’t add up: Asset-4 reacted in fractions of a millisecond. Whoever is spying on Ares-9 isn’t hiding in a bunk—they are woven straight into the station’s spine.',
        'Secure the Blue and Red keycards, read Vesper’s core audit, and search the southeast basalt alcove for a backdoor before the orbital kill-switch fires.'
      ],
      briefingByPrev: {
        A: [
          'COMMS TEAM [STATIC]: "We’re alive up here because you flushed Hydroponics... God, the greenhouse is gone, though. We patched your elevator override down to the basalt lava tube."',
          'Something about the Ring One logs still chills you: Asset-4 authenticated in 0.4 milliseconds. The mole isn’t hiding in a bunk—they’re wired into the station’s own architecture.',
          'Secure the Blue and Red keycards, read Vesper’s black-box audit, and inspect the southeast basalt alcove for a hidden uplink before the orbital kill-switch locks on.'
        ],
        B: [
          'DR. ELENA VANCE [HAB CHANNEL]: "Hydroponics held, and the oxygen scrubbers are steady... but the Comms wing just went dead silent on my board. Forgive us—keep moving down into the lava tube."',
          'Before Comms went dark, one final packet slipped through: Asset-4 authenticated in 0.4 milliseconds. The spy inside Ares-9 isn’t human at all.',
          'Secure the Blue and Red keycards, decrypt Vesper’s server audit, and search the southeast basalt alcove before the orbital kill-switch fires.'
        ],
        C: [
          'DR. ELENA VANCE [CLEAR BAND]: "That spoof beacon worked—every last drone chased the signal into the storm! Both wings are safe, and the Comms team just traced the spy signal straight beneath your boots."',
          'They found something terrifying: Asset-4 isn’t a traitor on the crew. It is a hidden sleeper partition buried inside Station AI Vesper itself.',
          'Descend through the basalt lava tube, secure the Blue and Red keycards, and look in the southeast alcove for the backdoor Vesper’s sane half left behind.'
        ]
      },
      radioEvents: {
        keyBlue: 'VESPER [CORE]: "Blue Vault unsealed. Hurry—my sleeper partition is waking the Thermal Breachers."',
        keyRed: 'DIRECTOR-K [ORBITAL FREIGHTER CHARON]: "Investigator, you are trespassing on a classified burn. Step away from the servers."',
        hiddenFound: 'VESPER [SANE PARTITION]: "Orbiter-7 handshake acquired! Mirror the proof at the Core and spoof the purge—save the cryo-crew!"'
      },
      theme: {
        sky: 0x1c0e0c,
        fog: 0x22110e,
        fogDensity: 0.021,
        wallA: '#4e352e',
        wallB: '#2d2528',
        accent: '#2dd4bf',
        dustTint: '#8c3d22',
        floor: '#241a18',
        ceil: '#170f0e',
        skylight: '#28857a',
        amb: 0x5ea8a0,
        sun: 0xffba92,
        dustColor: 0xe3885f
      },
      intel: {
        I: {
          code: 'AUDIT // VESPER-AI-09',
          title: 'Station AI "Vesper" — The Mole Revealed',
          sender: 'SUBSURFACE CORE · VAULT B',
          isHiddenKey: false,
          body: [
            'TWIST DECRYPTED: "Asset-4" was NEVER a human crew member. Before Ares-9 launched from Earth, Earth Command’s black-budget Directorate-Zero secretly flashed a covert spy partition inside my own AI kernel.',
            'The moment Dr. Vance’s drill hit living Martian microbes in the deep brine, the sleeper partition woke up. A confirmed alien biosphere would legally quarantine Mars and cancel Directorate-Zero’s covert orbital weapons lease.',
            'I am fighting my own hijacked code from the inside. Look in the far southeast basalt alcove for a civilian weather-orbiter backdoor I hid before my sleeper partition fires the vault kill-switch.'
          ]
        },
        H: {
          code: 'CIPHER BACKDOOR // ORBITER-7',
          title: 'Dead-Man Handshake Protocol',
          sender: 'DR. VANCE + VESPER SANE CORE',
          isHiddenKey: true,
          unlockLabel: 'HIDDEN THIRD WAY UNLOCKED: Orbiter Heartbeat Spoof',
          body: [
            'BACKDOOR AUTHENTICATED: Civilian Meteorological Orbiter-7 sweeps over Arcadia Planitia every 114 minutes on an unmonitored atmospheric band.',
            'VESPER [WHISPER]: "And one more truth—your own dispatch orders were forged by Directorate-Zero. They sent one lone investigator expecting you to die here or purge the vault for them."',
            'Carry this handshake cipher to the Subsurface Core: mirror the living-brine proof and spy logs into Orbiter-7 while beaming a forged "VAULT PURGED" signal to the overhead kill-switch. Both the cryo-crew and the truth survive.'
          ]
        }
      },
      dilemma: {
        kicker: 'SUBSURFACE CORE · MORAL PROTOCOL 02',
        title: 'THE ORBITAL KILL-SWITCH',
        briefing: 'Directorate-Zero’s overhead freighter Charon just detected your vault breach. An automated thermal burn will incinerate the lower cryo-berths in 15 seconds unless you choose:',
        hiddenHint: 'A dormant civilian weather-orbiter uplink port sits beside the kill-switch console. Explore the southeast basalt alcove of this vault to recover the Handshake Cipher.',
        optionA: {
          id: 'A',
          tag: 'ERASE THE TRUTH',
          title: 'Purge the Black-Box Servers',
          desc: 'Wipe every spy log and the proof of Martian life from Ares-9. The orbital kill-switch aborts immediately and spares the sleeping cryo-crew, but Directorate-Zero’s cover-up succeeds.',
          rewardText: 'Medical bay unsealed: Health restored to 100%',
          effect: { hp: 100 }
        },
        optionB: {
          id: 'B',
          tag: 'EXPOSE AT ANY COST',
          title: 'Broadcast Raw Telemetry to Earth',
          desc: 'Blast the unredacted spy dossier and Martian biosignatures straight to public Earth networks. Exposes Directorate-Zero across the solar system, but triggers the thermal burn across the lower cryo-berths.',
          rewardText: 'Emergency armory unsealed: +40 Bullets & +8 Rockets',
          effect: { bullets: 40, rockets: 8 }
        },
        optionC: {
          id: 'C',
          tag: 'HIDDEN THIRD WAY',
          title: 'Mirror & Spoof the Heartbeat',
          desc: 'Bounce the full Martian discovery and Directorate-Zero spy logs through Meteorological Orbiter-7 on a stealth delay while sending a forged purge confirmation to the kill-switch. The cryo-crew lives AND the conspiracy leaks.',
          rewardText: 'Health restored to 100% & +6 Rockets · Enigma Chain 2/3',
          effect: { hp: 100, rockets: 6 }
        }
      },
      map: [
        '#################',
        '#P..T...#..b..m.#',
        '#..I.s..D..1..2.#',
        '#..X..1.#...T...#',
        '###D#######=#####',
        '#..1..h...#..c..#',
        '#...T..X..B..3..#',
        '#..m....2.#..a..#',
        '####B######..T..#',
        '#..3..T..1#..r..#',
        '#...X.....D..2..#',
        '#..h...a..#..4.H#',
        '#######R#########',
        '#..T..2..3...T..#',
        '#..m....h....E..#',
        '#################'
      ]
    },
    {
      id: 'olympus-pad',
      name: 'Olympus Launch Core',
      sub: 'FINAL SECTOR 03 · CALDERA DOME',
      intro: 'The hijacked Warden Frame guards the high-altitude launch pad. Defeat it, claim the Yellow Keycard, and decide the fate of Ares-9.',
      briefing: [
        'You have climbed into the sunlit caldera dome overlooking the red plains of Mars. Inside the launch cradle, the surviving Ares-9 crew is sealed aboard the escape shuttle.',
        'Directorate-Zero’s colossal Warden Frame patrols the pad—and their covert spy courier pod is already magnetically clamped beneath the shuttle’s heat shield, loaded with the stolen Martian brine sample.',
        'Check the east maintenance wing for a manual clamp override, destroy the Warden Frame for the Yellow Keycard, and make the final choice at the Olympus Launch Core.'
      ],
      briefingByPrev: {
        A: [
          'DIRECTOR-K [OPEN COMMS]: "Clean work purging the vault, investigator. The cryo-crew is alive inside the escape shuttle—and nobody on Earth will ever know what lived in that brine."',
          'You just realized the trap: Directorate-Zero’s courier pod is already clamped beneath the shuttle’s heat shield. They sent the Warden Frame to make sure you never leave the caldera alive.',
          'Check the east maintenance room inside the arena for a clamp override, bring down the Warden Frame for the Yellow Keycard, and decide how Ares-9 ends.'
        ],
        B: [
          'EARTH PUBLIC RELAY [BREAKING]: "...unconfirmed leak from Mars Outpost Ares-9 alleges black-budget sabotage and living subsurface microbes..." Directorate-Zero is in full panic overhead.',
          'Director-K has deployed the Warden Frame to sterilize the caldera dome before the surviving crew can lift off—while their spy courier pod still clings beneath the shuttle’s hull.',
          'Search the east maintenance wing for a manual decoupler, shatter the Warden Frame for the Yellow Keycard, and take the Olympus Launch Core.'
        ],
        C: [
          'VESPER [FREE CORE]: "Orbiter-7 cleared the Martian horizon with the complete dossier, and freighter Charon swallowed our fake purge signal! The cryo-crew is aboard the escape shuttle."',
          'One final trap remains: Director-K’s Warden Frame is stomping across the launch pad, and a weaponized spy courier pod is still clamped under the shuttle’s heat shield.',
          'Grab the clamp override from the east maintenance room (or use your combined sector overrides), destroy the Warden Frame, and execute the Ghost Protocol.'
        ]
      },
      radioEvents: {
        bossWake: 'DIRECTOR-K [CHARON]: "Warden Frame weapons free. Sterilize the caldera—leave no witnesses on Mars."',
        bossDead: 'VESPER: "Warden Frame neutralized! Claim the Yellow Keycard and reach the Olympus Launch Core!"',
        keyYellow: 'VESPER: "Yellow Launch Clearance confirmed. The final switch is live—make it count."',
        hiddenFound: 'DR. VANCE: "Emergency Bus 4 decoupler key is in your hands! Trigger Ghost Protocol at the Launch Core!"'
      },
      theme: {
        sky: 0x45170e,
        fog: 0x35120b,
        fogDensity: 0.017,
        wallA: '#5c2a1e',
        wallB: '#2d1915',
        accent: '#f59e0b',
        dustTint: '#b84220',
        floor: '#291512',
        ceil: '#1d0d0a',
        skylight: '#e5662b',
        amb: 0xb85935,
        sun: 0xffc694,
        dustColor: 0xffab76
      },
      intel: {
        I: {
          code: 'INTERCEPT // DIRECTOR-K',
          title: 'Final Order — Sterilize Launch Pad',
          sender: 'ORBITAL FREIGHTER "CHARON"',
          isHiddenKey: false,
          body: [
            '"Warden Frame is online. Ensure the investigator never leaves the caldera. Remember: they only came to Mars because WE forged their dispatch orders to lure an outsider into cleaning up our mess."',
            '"Our covert courier pod is already magnetically clamped beneath the Ares-9 escape shuttle’s heat shield with the living sample. If they launch the shuttle, Charon scoops the pod in low orbit. If they scuttle the reactor, zero witnesses survive. Either way, Directorate-Zero wins."',
            'VESPER [MARGIN NOTE]: "Not if you inspect the sealed maintenance bay along the east caldera wall. The manual clamp manifest is still inside."'
          ]
        },
        H: {
          code: 'OVERRIDE // GHOST PROTOCOL',
          title: 'Courier Pod Magnetic Clamp Key',
          sender: 'LAUNCH BAY MAINTENANCE · EAST WING',
          isHiddenKey: true,
          unlockLabel: 'HIDDEN THIRD WAY UNLOCKED: Ghost Protocol Decoupler',
          body: [
            'MANIFEST FOUND: Spy courier pod C-09 is clamped beneath the escape shuttle by three explosive magnetic locks wired to Emergency Bus 4.',
            'DECOUPLER KEY ACQUIRED: Firing Bus 4 forty seconds after main-engine ignition will shear the spy pod free into an unrecoverable Phobos-decay crater while the escape shuttle climbs safely to orbit.',
            'You broke every link in Directorate-Zero’s trolley trap. Defeat the Warden Frame and execute the Ghost Protocol at the Launch Core.'
          ]
        }
      },
      dilemma: {
        kicker: 'OLYMPUS LAUNCH CORE · FINAL PROTOCOL 03',
        title: 'THE FINAL SWITCH',
        briefing: 'The Warden Frame lies in smoking ruins. The surviving Ares-9 crew is sealed inside the escape shuttle—but Directorate-Zero’s spy courier pod is clamped beneath its hull with the living Martian sample:',
        hiddenHint: 'A manual magnetic-clamp override circuit is locked on the launch console. Search the east maintenance room inside the caldera arena (or carry both prior sector overrides) to unlock the third way.',
        optionA: {
          id: 'A',
          tag: 'SCORCHED RED DUST',
          title: 'Scuttle the Olympus Reactor',
          desc: 'Overload the caldera core and vaporize the launch pad. The weaponized Martian sample never reaches Directorate-Zero, but the surviving Ares-9 crew is lost with the outpost.',
          rewardText: 'Mission Complete · Reactor Scuttled',
          effect: {}
        },
        optionB: {
          id: 'B',
          tag: 'SURVIVAL AT A PRICE',
          title: 'Launch the Escape Shuttle',
          desc: 'Ignite the boosters and lift the survivors safely out of Mars gravity. The crew makes it home, but freighter Charon silently scoops the spy courier pod from beneath the heat shield in orbit.',
          rewardText: 'Mission Complete · Shuttle Launched',
          effect: {}
        },
        optionC: {
          id: 'C',
          tag: 'HIDDEN THIRD WAY · GHOST PROTOCOL',
          title: 'Decouple Courier & Evacuate Crew',
          desc: 'Trigger Emergency Bus 4 forty seconds into ascent to shear the spy courier pod into a Martian crater while the escape shuttle carries every Ares-9 survivor—and the truth—safely to orbit.',
          rewardText: 'TRUE ENDING UNLOCKED · THE GHOST PROTOCOL',
          effect: {}
        }
      },
      map: [
        '###################',
        '#P..T..m..a..h..T.#',
        '#..I..s..c..l.....#',
        '########D##########',
        '#..T...X....X#..T.#',
        '#..2.........D..4.#',
        '#....=...=...#..m.#',
        '#..h.= W =...#..H.#',
        '#....=...=...######',
        '#..3...X....X...2.#',
        '#..T..m.....m...T.#',
        '#........4.....y..#',
        '########Y##########',
        '#..T..h..a..m...T.#',
        '#........E........#',
        '###################'
      ]
    }
  ];

  function getLevelBriefing(levelIdx, decisions) {
    const lv = LEVELS[levelIdx];
    if (!lv) return [];
    const list = Array.isArray(decisions) ? decisions : [];
    if (levelIdx > 0 && lv.briefingByPrev) {
      const prev = list[levelIdx - 1];
      if (prev && prev.choice && lv.briefingByPrev[prev.choice]) {
        return lv.briefingByPrev[prev.choice].slice();
      }
    }
    return Array.isArray(lv.briefing) && lv.briefing.length ? lv.briefing.slice() : [lv.intro];
  }

  function canUnlockHiddenWay(levelIdx, foundKeys) {
    const keys = foundKeys || {};
    if (keys[levelIdx]) return true;
    if (levelIdx === 2 && keys[0] && keys[1]) return true;
    return false;
  }

  function resolveCampaignEnding(decisions) {
    const list = Array.isArray(decisions) ? decisions : [];
    const cCount = list.filter(function (d) { return d && d.choice === 'C'; }).length;
    const leaked = !!(list[1] && (list[1].choice === 'B' || list[1].choice === 'C'));
    const finalChoice = list[2] ? list[2].choice : (list[list.length - 1] ? list[list.length - 1].choice : 'A');

    if (cCount === 3) {
      return {
        kicker: 'TRUE ENDING · PERFECT GHOST PROTOCOL',
        title: 'THE THIRD WAY PREVAILED',
        epilogue: 'You outmaneuvered every trolley trap Directorate-Zero laid across Mars. Both Hab rings survived, Orbiter-7 broadcast proof of living Martian brine to Earth while Vesper purged its own sleeper partition, and Emergency Bus 4 shattered the spy courier pod in the red dust as every Ares-9 survivor reached safe orbit.'
      };
    }
    if (finalChoice === 'C') {
      return {
        kicker: 'HIDDEN ENDING · GHOST PROTOCOL',
        title: 'SHADOW HANDLER EXPOSED',
        epilogue: leaked
          ? 'Forty seconds past lift-off, Emergency Bus 4 sheared Directorate-Zero’s courier pod into Phobos decay. With the leaked vault dossier already lighting up Earth relays, Director-K’s freighter Charon fled orbit while the Ares-9 survivors returned home.'
          : 'Forty seconds past lift-off, Emergency Bus 4 sheared the syndicate’s courier pod into Martian dust. Even with the vault servers wiped, the surviving Ares-9 crew escaped Mars alive to testify against Directorate-Zero.'
      };
    }
    if (finalChoice === 'A') {
      return {
        kicker: 'ENDING · SCORCHED RED DUST',
        title: 'SILENCE OVER ARCADIA',
        epilogue: leaked
          ? 'The Olympus reactor collapsed in a pillar of Martian ash, denying Directorate-Zero its weaponized sample forever. Thanks to the vault broadcast, Earth knows what happened at Ares-9—though the caldera stands as a quiet monument to the crew left behind.'
          : 'The Olympus reactor collapsed in a pillar of Martian ash. Directorate-Zero’s stolen sample is gone forever—but without the vault logs or survivors, Ares-9 vanished into history as just another Martian dust-storm tragedy.'
      };
    }
    return {
      kicker: 'ENDING · THE BITTER ASCENT',
      title: 'SURVIVORS IN ORBIT',
      epilogue: leaked
        ? 'The escape shuttle cleared the dust storm with the crew intact, even as freighter Charon silently scooped the spy courier pod from beneath the heat shield. Because the vault truth reached Earth, the espionage war over Mars has moved into the open.'
        : 'The escape shuttle cleared the dust storm with the survivors intact. High above Phobos, an unlisted freighter silently scooped the courier pod from the heat shield—and with the vault erased, Directorate-Zero’s shadow war has only begun.'
    };
  }

  return {
    ENEMY_TYPES: ENEMY_TYPES,
    LEVELS: LEVELS,
    getLevelBriefing: getLevelBriefing,
    canUnlockHiddenWay: canUnlockHiddenWay,
    resolveCampaignEnding: resolveCampaignEnding
  };
});
