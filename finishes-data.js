'use strict';

// Coordinates are traced against the source image in pixels, before resizing.
// Different perspectives of a model share zone IDs, never image coordinates.
const furnitureFinishes = {
  'CI-SA-01': {
    zones: { chair: 'Fauteuil', ottoman: 'Pouf avant' },
    views: [{
      src: 'images/salon-photo-01.webp', width: 736, height: 1104,
      masks: {
        chair: 'M3 612 C10 587 31 581 56 582 C110 579 148 608 177 630 C190 639 189 667 177 685 C162 704 121 712 86 711 C62 711 41 706 24 698 C10 690 4 667 2 650 Z',
        ottoman: 'M85 819 C85 784 119 767 157 758 C198 748 242 750 274 771 C304 788 308 811 306 846 C306 878 283 902 247 916 C209 930 157 927 120 911 C93 899 83 879 84 849 Z'
      }
    }]
  },
  'CI-CH-01': {
    zones: { headboard: 'Tête de lit' },
    views: [{
      src: 'images/chambre-photo-01.webp', width: 735, height: 900,
      masks: {
        headboard: 'M0 340 Q7 331 17 332 L56 331 Q70 327 81 332 Q92 328 109 328 L123 328 Q131 327 139 329 Q155 324 174 325 Q179 327 185 325 Q204 320 218 324 Q227 326 227 340 L229 412 L224 409 L215 383 L209 382 Q182 388 151 388 L87 394 L76 398 L70 395 L61 398 L0 410 Z'
      }
    }]
  },
  "CI-SU-01": {
    "zones": {
      "console": "Façades du meuble bas"
    },
    "zoneMaterials": {
      "console": "wood"
    },
    "views": [
      {
        "src": "images/sur-mesure-photo-01.webp",
        "width": 1025,
        "height": 1534,
        "masks": {
          "console": "M180 725 L331 679 L329 817 L180 955 Z"
        }
      }
    ]
  },
  "CI-SU-02": {
    "zones": {
      "wardrobe": "Panneau latéral du dressing"
    },
    "zoneMaterials": {
      "wardrobe": "wood"
    },
    "views": [
      {
        "src": "images/sur-mesure-photo-02.webp",
        "width": 1080,
        "height": 1350,
        "masks": {
          "wardrobe": "M177 164 L338 164 L338 1128 L177 1128 Z"
        }
      }
    ]
  }
};
