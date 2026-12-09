export const GUESTS = ["Jean-Luc","Arielle","Maryse","Nika","Laurent","Elo d'amour","Coco que j'aime","Emeline la goat","Quentin","Manu","Julien","Samu","Val","Louis","Marine","Baptiste","Thomas"];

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
  {id:"boissons", title:"Boissons", sub:"Choisis le nombre de bouteilles que tu apportes. Les bouteilles se partagent entre plusieurs personnes.", items:[
    {id:"b-eau-pet", label:"Eau pétillante", max:4, bottles:true},
    {id:"b-eau-plate", label:"Eau plate", max:6, bottles:true},
    {id:"b-coca", label:"Coca (zéro / sans caféine)", max:2, bottles:true},
    {id:"b-kidibul", label:"Kidibul", max:2, bottles:true},
    {id:"b-soda", label:"Soda (Sprite, Fanta…)", max:2, bottles:true},
    {id:"b-jus", label:"Jus de fruit", max:2, bottles:true},
    {id:"b-vin-blanc", label:"Vin blanc", max:6, bottles:true},
    {id:"b-vin-rouge", label:"Vin rouge", max:5, bottles:true},
    {id:"b-mousseux", label:"Mousseux", max:6, bottles:true},
    {id:"b-aperol", label:"Apérol", max:3, bottles:true},
  ]},
];
