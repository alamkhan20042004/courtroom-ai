export default [
  {
    "title": "The Last Login",
    "claim": "Ali was the last person in Lab 04. His backpack must have held the missing laptop.",
    "witnesses": [
      {
        "name": "Rafi · Guard",
        "facts": [
          "I saw a full backpack. I never saw what was inside it.",
          "No. I left the corridor at 20:48 to answer a call and returned at 20:55.",
          "Ali went through the exit at 20:45. The silver laptop was still open on the desk."
        ]
      },
      {
        "name": "Hina · Technician",
        "facts": [
          "B-17 is a shared maintenance badge. It opened the door at 20:52. I cannot identify its holder.",
          "Both systems use the same clock. I checked them that morning.",
          "The motion alert brought me in at 20:55. The laptop was gone."
        ]
      }
    ],
    "exhibits": [
      [
        "Backpack photo",
        "A closed, full backpack. Contents unknown."
      ],
      [
        "Exit still · 20:45",
        "Ali crosses the exit. The silver laptop remains on the desk."
      ],
      [
        "Badge log · 20:52",
        "Maintenance pass B-17 opens Lab 04."
      ],
      [
        "Guard’s call · 20:48",
        "Rafi turns away to take a call."
      ]
    ],
    "closings": [
      "The guard took a call, so he must be the thief.",
      "Ali had a class that day, so he could not have taken it.",
      "The laptop was still there at Ali’s exit. Another badge opened the door later."
    ],
    "proof": [
      1,
      2
    ],
    "best": 2
  },
  {
    "title": "The Midnight Ruby",
    "claim": "Sara replaced the ruby with a replica after entering at 21:14. The alarm at 21:18 proves it.",
    "witnesses": [
      {
        "name": "Noor · Guard",
        "facts": [
          "At 21:14. I checked her ID at the only entrance. The gallery had been sealed since 21:10.",
          "No. She was holding a ledger beside it. I only saw the red stone through the glass.",
          "I heard it at 21:18. You would have to ask the conservator about its timer."
        ]
      },
      {
        "name": "Zain · Conservator",
        "facts": [
          "The original weighs 84 g. The exhibition replica weighs 31 g. The sensor excludes the stand.",
          "The only weight change was at 21:06. The reading stayed at 31 g all evening.",
          "No. It waits twelve minutes after a sustained weight change. Both clocks were synchronized."
        ]
      }
    ],
    "exhibits": [
      [
        "Display sensor · 21:06",
        "The only change recorded was from 84 g to 31 g."
      ],
      [
        "Alarm record · 21:18",
        "The siren sounded four minutes after Sara arrived."
      ],
      [
        "Gallery photograph",
        "Sara stands near a red pendant and holds a ledger."
      ],
      [
        "Entry register · 21:14",
        "Sara’s first entry was eight minutes after the weight changed."
      ]
    ],
    "closings": [
      "The weight matched the replica before Sara entered. The delayed alarm explains the apparent timing.",
      "A red stone is visible, so it must be the original.",
      "The guard knows the door code, so the guard made the swap."
    ],
    "proof": [
      0,
      3
    ],
    "best": 0
  }
]
