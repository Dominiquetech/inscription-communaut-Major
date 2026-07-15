export interface VilleCommune {
  ville: string;
  commune: string;
}

export const VILLES_COMMUNES: VilleCommune[] = [
  // District autonome d'Abidjan
  { ville: "Abidjan", commune: "Abobo" },
  { ville: "Abidjan", commune: "Adjamé" },
  { ville: "Abidjan", commune: "Anyama" },
  { ville: "Abidjan", commune: "Attécoubé" },
  { ville: "Abidjan", commune: "Bingerville" },
  { ville: "Abidjan", commune: "Cocody" },
  { ville: "Abidjan", commune: "Koumassi" },
  { ville: "Abidjan", commune: "Marcory" },
  { ville: "Abidjan", commune: "Plateau" },
  { ville: "Abidjan", commune: "Port-Bouët" },
  { ville: "Abidjan", commune: "Treichville" },
  { ville: "Abidjan", commune: "Yopougon" },

  // District autonome de Yamoussoukro
  { ville: "Yamoussoukro", commune: "Yamoussoukro" },

  // Bouaké
  { ville: "Bouaké", commune: "Bouaké Centre" },
  { ville: "Bouaké", commune: "Bouaké Nord-Est" },
  { ville: "Bouaké", commune: "Bouaké Sud-Ouest" },

  // Autres grandes villes
  { ville: "Aboisso", commune: "Aboisso" },
  { ville: "Abengourou", commune: "Abengourou" },
  { ville: "Adiaké", commune: "Adiaké" },
  { ville: "Agboville", commune: "Agboville" },
  { ville: "Bondoukou", commune: "Bondoukou" },
  { ville: "Boundiali", commune: "Boundiali" },
  { ville: "Bouna", commune: "Bouna" },
  { ville: "Dabou", commune: "Dabou" },
  { ville: "Daloa", commune: "Daloa" },
  { ville: "Danané", commune: "Danané" },
  { ville: "Daoukro", commune: "Daoukro" },
  { ville: "Ferkessédougou", commune: "Ferkessédougou" },
  { ville: "Gagnoa", commune: "Gagnoa" },
  { ville: "Grand-Bassam", commune: "Grand-Bassam" },
  { ville: "Guiglo", commune: "Guiglo" },
  { ville: "Issia", commune: "Issia" },
  { ville: "Korhogo", commune: "Korhogo" },
  { ville: "Lakota", commune: "Lakota" },
  { ville: "Man", commune: "Man" },
  { ville: "Odienné", commune: "Odienné" },
  { ville: "San-Pédro", commune: "San-Pédro" },
  { ville: "Séguéla", commune: "Séguéla" },
  { ville: "Soubré", commune: "Soubré" },
  { ville: "Tabou", commune: "Tabou" },
  { ville: "Tiassalé", commune: "Tiassalé" },
  { ville: "Toumodi", commune: "Toumodi" },
];

// Valeur spéciale utilisée dans le <select> pour déclencher la saisie libre
export const AUTRE_VILLE = "__AUTRE__";