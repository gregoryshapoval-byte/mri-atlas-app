export const orbitsGroups=[
  {"direct":true,"icon":"orbit-nav","urls":["orbit-navigator.html"]},
  {
    "direct": true,
    "icon": "orbit-nav",
    "urls": [
      "orbits-optic.html?tab254=navigator"
    ]
  },
  {
    "direct": true,
    "icon": "orbit-normal",
    "urls": [
      "orbits-anatomy.html"
    ]
  },
  {
    "title": "Зрительные нервы и оболочки",
    "description": "Зрительный путь, невриты, демиелинизация, периневрит и менингиома",
    "icon": "nerve-group",
    "urls": [
      "optic-pathway.html?topic=nerve",
      "optic-pathway.html?topic=optic-neuritis",
      "orbits-optic.html?focus254=optic-neuritis",
      "orbits-optic.html?focus254=ms-pattern",
      "orbits-optic.html?focus254=mog-pattern",
      "orbits-optic.html?focus254=aqp4-pattern",
      "orbits-optic.html?focus254=sheath"
    ]
  },
  {
    "title": "Мышцы и воспалительные заболевания",
    "description": "Тиреоидная офтальмопатия, миозит, IgG4 и инфекция",
    "icon": "infl-group",
    "urls": [
      "orbit-muscles.html?topic=normal",
      "orbit-muscles.html?topic=ted",
      "orbit-inflammation.html?topic=cellulitis",
      "orbit-inflammation.html?topic=idiopathic",
      "orbits-optic.html?focus254=ted",
      "orbits-optic.html?focus254=myositis",
      "orbits-optic.html?focus254=igg4",
      "orbits-optic.html?focus254=cellulitis"
    ]
  },
  {
    "title": "Объёмные образования",
    "description": "Опухоли и опухолеподобные образования",
    "icon": "mass-group",
    "urls": [
      "orbit-tumors.html?topic=lymphoma",
      "orbit-tumors.html?topic=glioma",
      "orbit-tumors.html?topic=schwannoma",
      "orbits-optic.html?focus254=lymphoma"
    ]
  },
  {
    "title": "Сосудистая патология и мальформации",
    "description": "Медленный/быстрый кровоток, тромбозы и сосудистые опухоли",
    "icon": "cvm",
    "urls": [
      "orbit-vascular.html?topic=cvm",
      "orbit-vascular.html?topic=avm",
      "orbit-vascular.html?topic=sov-thrombosis",
      "orbits-optic.html?focus254=cvm"
    ]
  },
  {
    "title": "Слёзный аппарат",
    "description": "Железа, мешок и носослёзный проток",
    "icon": "lacrimal",
    "urls": [
      "orbit-lacrimal.html?topic=dacryoadenitis",
      "orbit-lacrimal.html?topic=dacryocystocele",
      "orbits-optic.html?focus254=lacrimal"
    ]
  },
  {
    "title": "Глазное яблоко и детская патология",
    "description": "Внутриглазные опухоли, отслойки, детская лейкокория и аномалии",
    "icon": "orbit-normal",
    "urls": [
      "orbit-globe.html?topic=retinoblastoma",
      "orbit-globe.html?topic=melanoma",
      "orbit-globe.html?topic=coloboma"
    ]
  },
  {"direct":true,"icon":"nerve-group","urls":["orbit-apex.html?topic=localization"]},
  {"direct":true,"icon":"orbit-normal","urls":["orbit-protocol.html"]},
  {
    "direct": true,
    "icon": "orbit-ct",
    "urls": [
      "head-ct.html?series=cor-bone"
    ]
  }
];
export const orbitsIcons={
  "orbits-header": [
    "#71c9ed",
    "<path d=\"M4 24Q24 3 44 24Q24 45 4 24Z\"/><circle cx=\"24\" cy=\"24\" r=\"9\"/><circle cx=\"24\" cy=\"24\" r=\"3\"/>"
  ],
  "orbit-normal": [
    "#7db7ff",
    "<circle cx=\"18\" cy=\"22\" r=\"11\"/><path d=\"M28 24L42 34M18 11v22M7 22h22\"/>"
  ],
  "orbit-nav": [
    "#64d9c4",
    "<circle cx=\"22\" cy=\"22\" r=\"13\"/><path d=\"m15 29 5-10 10-4-5 10zM32 32l9 9\"/>"
  ],
  "optic": [
    "#ffe34b",
    "<circle cx=\"12\" cy=\"19\" r=\"7\"/><path d=\"m19 20 9 4 12 12M25 23l4 2\" stroke-width=\"4\"/>"
  ],
  "ms": [
    "#c4a7f7",
    "<path d=\"M7 12q16 5 34 24M20 19l6 5\" stroke-width=\"5\"/>"
  ],
  "mog": [
    "#dfb5fa",
    "<path d=\"M6 14l18 13 18-13M24 27v12\"/><circle cx=\"10\" cy=\"14\" r=\"5\"/><circle cx=\"38\" cy=\"14\" r=\"5\"/>"
  ],
  "aqp4": [
    "#b6aeff",
    "<path d=\"m7 8 17 20 17-20M24 28l-9 12m9-12 9 12\"/><circle cx=\"24\" cy=\"28\" r=\"5\"/>"
  ],
  "sheath": [
    "#ffd1a0",
    "<circle cx=\"24\" cy=\"24\" r=\"15\"/><circle cx=\"24\" cy=\"24\" r=\"7\"/><path d=\"M24 9v7\"/>"
  ],
  "ted": [
    "#f6be81",
    "<circle cx=\"24\" cy=\"24\" r=\"9\"/><path d=\"M8 24h6m20 0h6M24 8v6m0 20v6\" stroke-width=\"5\"/>"
  ],
  "myositis": [
    "#ff9c8a",
    "<path d=\"M6 30Q15 10 32 16L42 20Q29 38 6 30Z\"/><path d=\"m14 26 18-5\"/>"
  ],
  "igg4": [
    "#ef97cf",
    "<ellipse cx=\"12\" cy=\"15\" rx=\"7\" ry=\"5\"/><ellipse cx=\"36\" cy=\"15\" rx=\"7\" ry=\"5\"/><path d=\"M12 22v16m24-16v16\"/>"
  ],
  "lymphoma": [
    "#e8a9ef",
    "<circle cx=\"20\" cy=\"21\" r=\"10\"/><circle cx=\"30\" cy=\"27\" r=\"10\"/><path d=\"M17 23h15\"/>"
  ],
  "cvm": [
    "#abaafa",
    "<circle cx=\"16\" cy=\"18\" r=\"8\"/><circle cx=\"30\" cy=\"18\" r=\"8\"/><circle cx=\"23\" cy=\"31\" r=\"8\"/>"
  ],
  "lacrimal": [
    "#80d6e2",
    "<path d=\"M24 6Q8 19 8 29a16 16 0 0 0 32 0Q40 19 24 6Z\"/><path d=\"M16 30q2 7 8 7\"/>"
  ],
  "cellulitis": [
    "#f3a3a3",
    "<circle cx=\"24\" cy=\"24\" r=\"11\" stroke-dasharray=\"3 3\"/><path d=\"M24 5v8m0 22v8M5 24h8m22 0h8\"/>"
  ],
  "orbit-ct": [
    "#a7d8b8",
    "<path d=\"M8 13l16-4 16 4v18l-16 9-16-9z\"/><circle cx=\"24\" cy=\"24\" r=\"8\"/>"
  ],
  "nerve-group": [
    "#f5df80",
    "<path d=\"M7 9l17 19L41 9M24 28v13\"/><circle cx=\"24\" cy=\"28\" r=\"4\"/>"
  ],
  "infl-group": [
    "#e9b57a",
    "<path d=\"M8 24Q24 7 40 24Q24 41 8 24Z\"/><path d=\"m24 12 3 9 9 3-9 3-3 9-3-9-9-3 9-3Z\"/>"
  ],
  "mass-group": [
    "#cf9bff",
    "<circle cx=\"24\" cy=\"24\" r=\"17\"/><circle cx=\"28\" cy=\"21\" r=\"8\"/>"
  ]
};
export const orbitsSectionIcons=new Map([
  ["orbit-navigator.html","orbit-nav"],["orbit-apex.html?topic=localization","nerve-group"],["orbit-protocol.html","orbit-normal"],
  ["orbit-lacrimal.html?topic=dacryoadenitis", "lacrimal"],
  ["orbit-lacrimal.html?topic=dacryocystocele", "lacrimal"],
  ["orbit-globe.html?topic=retinoblastoma", "orbit-normal"],
  ["orbit-globe.html?topic=melanoma", "orbit-normal"],
  ["orbit-globe.html?topic=coloboma", "orbit-normal"],

  ["orbit-vascular.html?topic=cvm","cvm"],
  ["orbit-vascular.html?topic=avm","cvm"],
  ["orbit-vascular.html?topic=sov-thrombosis","cvm"],

  ["orbit-tumors.html?topic=lymphoma","lymphoma"],
  ["orbit-tumors.html?topic=glioma","optic"],
  ["orbit-tumors.html?topic=schwannoma","mass-group"],
  ["orbit-muscles.html?topic=normal","orbit-normal"],
  ["orbit-muscles.html?topic=ted","ted"],
  ["orbit-inflammation.html?topic=cellulitis","cellulitis"],
  ["orbit-inflammation.html?topic=idiopathic","igg4"],
  ["optic-pathway.html?topic=nerve","nerve-group"],
  ["optic-pathway.html?topic=optic-neuritis","optic"],
  [
    "orbits-anatomy.html",
    "orbit-normal"
  ],
  [
    "orbits-optic.html?tab254=navigator",
    "orbit-nav"
  ],
  [
    "orbits-optic.html?focus254=optic-neuritis",
    "optic"
  ],
  [
    "orbits-optic.html?focus254=ms-pattern",
    "ms"
  ],
  [
    "orbits-optic.html?focus254=mog-pattern",
    "mog"
  ],
  [
    "orbits-optic.html?focus254=aqp4-pattern",
    "aqp4"
  ],
  [
    "orbits-optic.html?focus254=sheath",
    "sheath"
  ],
  [
    "orbits-optic.html?focus254=ted",
    "ted"
  ],
  [
    "orbits-optic.html?focus254=myositis",
    "myositis"
  ],
  [
    "orbits-optic.html?focus254=igg4",
    "igg4"
  ],
  [
    "orbits-optic.html?focus254=lymphoma",
    "lymphoma"
  ],
  [
    "orbits-optic.html?focus254=cvm",
    "cvm"
  ],
  [
    "orbits-optic.html?focus254=lacrimal",
    "lacrimal"
  ],
  [
    "orbits-optic.html?focus254=cellulitis",
    "cellulitis"
  ],
  [
    "head-ct.html?series=cor-bone",
    "orbit-ct"
  ]
]);
