/* ============================================================
   TOUT CE QUI CHANGE D'UN BAPTÊME À L'AUTRE EST ICI.
   Modifiez le texte entre guillemets, enregistrez, rechargez la page.
   ============================================================ */
window.INVITATION = {
  // true = affiche « Exemple de démonstration » et des invités fictifs.
  // Mettez false pour un vrai client.
  demo: true,

  // true = la cérémonie est toujours « dans 3 jours » : la maquette ne périme jamais.
  // Mettez false pour un vrai client : les dates ci-dessous sont alors utilisées.
  dateAuto: true,
  // Année-mois-jourTheure (heure de Ouagadougou)
  debut: "2027-01-09T07:30:00Z",
  fin: "2027-01-09T15:00:00Z",
  naissance: "2027-01-03",
  // LE SECRET : avant cette heure, le prénom n'apparaît nulle part sur la page.
  // Après, il se brode tout seul. Prévoyez une marge si l'imam a du retard.
  annonce: "2027-01-09T09:00:00Z",

  // Attention : une personne qui sait lire le code peut trouver le prénom ici.
  // Pour un secret total, laissez "" et écrivez-le le jour du baptême.
  prenom: "Aminata",
  // Le prénom en arabe : faites-le vérifier par la famille. Vide = masqué.
  prenomArabe: "أمينة",
  noms: "Aminata Ouédraogo",
  parents: "Mariam et Issouf",
  ville: "Ouagadougou",

  // Ce que la page affiche tant que le prénom est secret
  secret: {
    titre: "Notre fille",
    ouverture: "une petite fille est née. Bientôt, vous saurez son prénom.",
    question: "Son prénom est encore un secret",
    texte: "Seuls ses parents le connaissent. L'imam le dira devant vous tous, le matin du baptême.",
    message: "de votre fille",
    agenda: "de la fille de Mariam et Issouf",
    pour: "elle"
  },
  // Ce que la page dit après l'annonce
  ouvertureApres: "elle a un prénom.",
  motApres: "Alhamdoulillah, notre fille a un prénom. Merci à ceux qui sont venus l'entendre et prier pour elle.",

  salut: "Assalamou alaykoum",
  mot: "Notre fille est née, alhamdoulillah. Le septième jour, l'imam dira son prénom devant tous ceux qui l'aiment. Venez l'entendre avec nous et prier pour elle.",

  // Vide = pas de photo. Sans photo du bébé, une étoile brodée prend sa place :
  // certaines familles préfèrent ne pas montrer l'enfant.
  photos: { bebe: "images/bebe.webp", homonyme: "images/mamie.webp" },
  descriptions: {
    bebe: "Le bébé endormi dans son lange, posé dans un croissant de lune brodé",
    homonyme: "Sa grand-mère, en foulard et tenue brodée"
  },

  // La personne dont l'enfant porte le prénom. Mettez homonyme: null s'il n'y en a pas.
  homonyme: {
    titre: "Elle porte le prénom de sa grand-mère",
    texte: "Yaaba Aminata a élevé sept enfants et vendu les meilleurs beignets de Tampouy. Quand elle a pris la petite dans ses bras, elle n'a rien dit. Elle a souri.",
    sens: "Aminata vient de l'arabe Amina : celle en qui l'on a confiance."
  },

  tenue: "Venez en bazin ou en pagne, de la couleur que vous aimez.",

  // recherche : ce que Google Maps doit chercher. Vide = pas de bouton Itinéraire.
  // contact : la personne qui guide les invités. Demandez-lui son accord, son
  //   numéro sera visible par tous. Effacez la ligne s'il n'y a personne.
  programme: [
    { heure: "7 h 30", titre: "L'accueil", lieu: "Cour familiale, Patte d'Oie", detail: "Café, bouillie de mil et dattes. Les places à l'ombre sont pour les aînés.",
      recherche: "Patte d'Oie, Ouagadougou",
      contact: { nom: "Rasmané", accueil: "vous attend au goudron", numero: "+226 00 00 00 31" } },
    { heure: "8 h", titre: "Le prénom", lieu: "Même cour, sous la bâche", detail: "L'imam annonce le prénom et fait les douas pour l'enfant et ses parents." },
    { heure: "9 h", titre: "L'aqîqa", lieu: "Même cour", detail: "Le mouton est sacrifié. Une part est donnée aux voisins et à ceux qui en ont besoin." },
    { heure: "13 h", titre: "Le repas", lieu: "Chez sa grand-mère, Tampouy", detail: "Après la prière de Zohr : riz gras au mouton, dèguè et zoom-koom bien frais.",
      recherche: "Tampouy, Ouagadougou",
      contact: { nom: "Safiatou", accueil: "vous guide jusqu'à la cour", numero: "+226 00 00 00 32" } }
  ],

  lieu: {
    nom: "La cour des Ouédraogo",
    adresse: "Quartier Patte d'Oie, Ouagadougou",
    repere: "Le portail vert, en face de la boutique d'Ali. La bâche se voit depuis le goudron.",
    recherche: "Patte d'Oie, Ouagadougou"
  },

  // lien : lien de paiement donné par le client (facultatif, commence par https://)
  cadeau: {
    titre: "Vos douas d'abord",
    texte: "Elles valent tous les cadeaux. Si vous êtes loin et que vous voulez participer, voici les numéros des parents. Vérifiez le nom avant de valider l'envoi.",
    comptes: [
      { service: "Orange Money", numero: "+226 00 00 00 33", titulaire: "Mariam Ouédraogo", lien: "" },
      { service: "Moov Money", numero: "+226 00 00 00 34", titulaire: "Issouf Ouédraogo", lien: "" }
    ]
  },

  // Numéro WhatsApp qui reçoit les réponses, sans + ni espace : "22670123456".
  // Vide = WhatsApp demande à qui envoyer (pratique pour la démonstration).
  whatsapp: "",

  // Votre signature en bas de page (nom ou agence). Vide = ligne masquée.
  signature: { texte: "", whatsapp: "" },

  // LISTE EN LIGNE (voir liste-en-ligne/GUIDE.txt). Vides = démonstration.
  listeEnLigne: "",
  tableau: "",

  // Code de la liste de démonstration : ce n'est pas une vraie protection.
  codeListe: "1234"
};
