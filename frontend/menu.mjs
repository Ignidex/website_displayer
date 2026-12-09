export const GUESTS = ["Jean-Luc","Arielle","Maryse","Nika","Laurent","Elo d'amour","Coco que j'aimme","Emeline la goat","Quentin","Manu","Julien","Samu","Val","Louis","Marine","Baptiste"];

// max: nombre de personnes max pour l'élément (0 = illimité). note: demande une précision.
export const MENU = [
  {id:"apero", title:"Apéro", sub:"Je fais un apéro, lequel ?", items:[
    {id:"mousse-truite", label:"Mousse de truite", max:1},
    {id:"verrines-saumon", label:"Verrines saumon", max:1},
    {id:"verrines-boeuf", label:"Verrines bœuf asia", max:1},
    {id:"saucisson-truffe", label:"Saucisson truffe", max:1},
    {id:"chips-enfants", label:"Chips pour enfants", max:1},
    {id:"petit-pain-viande", label:"Petit pain viande", max:1},
    {id:"guacamole", label:"Guacamole", max:1},
    {id:"apero-autre", label:"Autre apéro", max:0, note:"Quel apéro ?"},
  ]},
  {id:"entree", title:"Entrées – je m'en occupe", sub:"Je m'occupe d'une entrée", items:[
    {id:"e-huitres", label:"Huîtres", max:1},
    {id:"e-saumon", label:"Saumon", max:1},
    {id:"e-foie-gras", label:"Foie gras", max:1},
  ]},
  {id:"mange", title:"Entrées – je réserve", sub:"Je mange quoi en entrée ? (pour savoir les quantités)", items:[
    {id:"m-huitres", label:"Huîtres", max:0},
    {id:"m-saumon", label:"Saumon", max:0},
    {id:"m-foie-gras", label:"Foie gras", max:0},
  ]},
  {id:"plats", title:"Plats", sub:"Je fais un plat pour 4 personnes, lequel ?", items:[
    {id:"p-legumes", label:"Plat de légumes", max:4, mixte:true},
    {id:"p-feculents", label:"Plat de féculents", max:2, mixte:true},
    {id:"p-viande-poisson", label:"Plat de viande ou poisson", max:4, mixte:true},
  ]},
  {id:"fromages", title:"Fromages", sub:"Je m'occupe des fromages", items:[
    {id:"f-fromages", label:"8 fromages différents", max:1},
    {id:"f-pain-gris", label:"1 pain gris", max:1},
    {id:"f-pain-blanc", label:"1 pain blanc", max:1},
  ]},
  {id:"desserts", title:"Desserts", sub:"Je fais un de ces desserts, lequel ?", items:[
    {id:"d-pave-bruges", label:"Pavé de Bruges", max:1},
    {id:"d-brownie", label:"Brownie", max:1},
    {id:"d-cheesecake", label:"Cheesecake", max:1},
    {id:"d-mousse-choco", label:"Mousse chocolat", max:1},
    {id:"d-autre", label:"Autre dessert", max:0, note:"Quel dessert ?"},
  ]},
  {id:"boissons", title:"Boissons", sub:"Je prends quelques boissons", items:[
    {id:"b-eau-pet", label:"4 bouteilles d'eau pétillante", max:1},
    {id:"b-eau-plate", label:"6 bouteilles d'eau plate", max:1},
    {id:"b-coca", label:"2 bouteilles de coca (zéro / sans caféine)", max:1},
    {id:"b-kidibul", label:"2 bouteilles de Kidibul", max:1},
    {id:"b-soda", label:"2 bouteilles de soda (Sprite, Fanta…)", max:1},
    {id:"b-jus", label:"2 bouteilles de jus de fruit", max:1},
    {id:"b-vin-blanc", label:"6 bouteilles de vin blanc", max:1},
    {id:"b-vin-rouge", label:"5 bouteilles de vin rouge", max:1},
    {id:"b-mousseux", label:"6 bouteilles de mousseux", max:1},
    {id:"b-aperol", label:"3 bouteilles d'Apérol", max:1},
  ]},
];
