// Datos principales del hotel. Cambia estos valores por la información real.
const hotelConfig = {
  whatsappNumber: "59177526512",
  phoneNumber: "59177526512",
  googleMapsBackpackersUrl:
    "https://maps.app.goo.gl/FrknwrwRMvrbyeVb7",
  googleMapsCoworkingUrl:
    "https://maps.google.com/?q=Nexus%20Hotel%20coworking%20Copacabana%20Bolivia",
  googleMapsPlazaUrl:
    "https://maps.google.com/?q=Plaza%202%20de%20Febrero%20Copacabana%20Bolivia",
  googleMapsCalvarioUrl:
    "https://maps.google.com/?q=Cerro%20Calvario%20Copacabana%20Bolivia",
  googleMapsChaniUrl:
    "https://maps.google.com/?q=Playa%20Blanca%20de%20Chani%20Copacabana%20Bolivia",
  wifiPasswords: [
    { key: "coworking", label: "Coworking", password: "nexuscopacabana" },
    { key: "backpackers", label: "Backpackers", password: "mirasol2025" },
  ],
  whatsappMessage: "Hola, soy huésped del hotel. Necesito ayuda de recepción.",
  earlyBreakfastMessage:
    "Hola, soy huésped del hotel. Quisiera avisar que necesito desayunar temprano. ¿Podrían ayudarme con las opciones disponibles?",
  laundryMessage:
    "Hola, soy huésped del hotel. Quisiera solicitar el servicio de lavandería. ¿Podrían indicarme horarios y costo?",
  tourMessage:
    "Hola, soy huésped del hotel. Quisiera comprar un ticket para el tour Isla del Sol e Isla de la Luna. ¿Podrían indicarme disponibilidad, ruta y forma de pago?",
  privateTaxiMessage:
    "Hola, soy huésped del hotel. Quisiera solicitar un taxi privado. ¿Podrían ayudarme con disponibilidad y precio?",
  luggageMessage:
    "Hola, soy huésped del hotel. Quisiera solicitar el servicio gratuito de guardaequipaje. ¿Podrían ayudarme a coordinarlo?",
};

const languageStorageKey = "nexusGuestGuideLanguage";

const languageOptions = {
  es: { label: "Español", htmlLang: "es" },
  en: { label: "English", htmlLang: "en" },
  fr: { label: "Français", htmlLang: "fr" },
  pt: { label: "Português", htmlLang: "pt" },
};

let activeLanguageCode = "es";

const pageTranslations = {
  en: {
    hero: ["Digital guest guide", "Welcome to Copacabana, Bolivia", "Change language"],
    menu: [
      "Welcome", "WhatsApp Reception", "Location", "Emergencies", "Inside the hotel",
      "Stay information", "Hours", "Breakfast", "Services", "Laundry", "Hotel rules",
      "Extra", "Experiences and sales", "Transport", "Restaurants", "What to do in Copacabana",
      "Support", "Additional help", "Luggage storage", "Frequently asked questions",
    ],
    common: {
      back: "Back to main menu",
      openLocation: "Open location",
      whatsapp: "Open WhatsApp",
      call: "Call",
      contact: "Contact",
    },
    welcome: ["Welcome", "We are happy to host you", "This guide gathers the essential information for a comfortable stay: reception contact, WiFi details, hours, services, local recommendations, and emergency help."],
    reception: ["Contact", "WhatsApp Reception", "Write to us for room assistance, local information, service coordination, or to let us know if you will arrive late."],
    wifi: ["Connection", "WiFi", "Select your hotel and tap the password to copy it.", "Password", "Copy password", "WiFi password copied", "Available WiFi passwords"],
    location: ["Arrival", "Location", "We have two hotels in Copacabana. Check your reservation name before opening the route to arrive at the correct location.", "Use this option if your reservation says Backpackers. Open the exact route before leaving.", "Use this option if your reservation is for the coworking hotel."],
    emergency: ["Urgent", "Emergencies", "Police", "Medical center", "Reception"],
    schedule: ["Stay", "Hours", "Check-in", "Check-out", "Breakfast", "Reception"],
    breakfast: {
      head: ["Morning", "Breakfast", "Breakfast is served every day from 8:00 a.m. to 10:00 a.m. It is self-service, so you can serve yourself during the scheduled hours."],
      cards: [
        ["Includes", ["Coffee, tea, and coca tea", "Juice and seasonal fruit", "Fresh bread, jam, and butter"]],
        ["Early departure", "If you need breakfast before the regular hours, let us know the day before so we can check available options."],
        ["Additional menu", "We also offer extra breakfast and drink options at an additional cost. You can ask for the menu by WhatsApp."],
      ],
      button: "Request early breakfast",
    },
    services: ["Hotel", "Services", ["Hot shower", "Parking", "Common areas", "Printer", "Laundry", "Luggage storage", "Pool table", "Television", "Coworking area"]],
    rules: ["Coexistence", "Hotel rules", ["Keep noise low during rest hours.", "Do not smoke inside rooms or indoor areas.", "Return the key to reception at check-out.", "Report any damage or issue so we can help immediately.", "Take care of your belongings; reception can guide you about luggage storage."]],
    checkout: ["Departure", "Check-out", "Limit time", "Key", "Return at reception", "Late check-out", "Subject to availability"],
    tours: {
      head: ["Experiences", "Sun Island and Moon Island", "Visit two of the most important destinations on Lake Titicaca. Boats leave daily from Copacabana port at 9:00 a.m."],
      cards: [
        ["Recommended route", "Copacabana -> Moon Island -> Sun Island north sector -> Floating Islands -> Copacabana. The most complete experience: Temple of the Virgins, northern archaeological sites, and Floating Islands."],
        ["Other available routes", ["Moon Island + Sun Island south sector + Floating Islands.", "Sun Island north sector + Floating Islands.", "Sun Island south sector, shorter and budget-friendly option."]],
        ["Price and payment", "<strong>From 80 Bs per person.</strong><br>You can also pay by card. Ask about availability by WhatsApp."],
      ],
      button: "Buy ticket",
    },
    transport: {
      head: ["Mobility", "Transport", "Getting to and from Copacabana is simple. These are the main options for continuing your trip."],
      cards: [
        ["Buses to La Paz", "<strong>Tourist bus:</strong> departure 1:00 p.m., approx. 60 Bs per person.<br><strong>Local bus:</strong> departures from 6:00 a.m. to 6:00 p.m., every 30 min., 40 to 50 Bs."],
        ["Buses to Peru", "Daily departures to Puno at 1:00 p.m. and 6:00 p.m.<br>We recommend buying tickets in advance to secure availability."],
        ["Taxis", "Available in main squares and streets. Within the center: approx. 15 Bs per vehicle.<br>For destinations outside the center, confirm the price before starting the trip."],
        ["Recommendations", ["Buy tickets in advance on weekends, holidays, and high season.", "Arrive at the bus stop at least 15 minutes before departure.", "Reception can help you organize transport or reservations."]],
      ],
      button: "Request private taxi",
    },
    restaurants: {
      head: ["Food", "Restaurants and gastronomy", "Copacabana has options for different tastes and budgets. These are the two main areas to eat well during your stay."],
      cards: [
        ["6 de Agosto Avenue", "Tourist area with restaurants, cafes, agencies, souvenirs, and shops. A good option if you want variety, a nice atmosphere, and international options.<br><strong>Dishes from 35 Bs per person.</strong>"],
        ["Main Market", "Local option for homemade Bolivian food at a better price. Ideal if you want a more authentic and budget-friendly experience.<br><strong>Dishes from 15 Bs per person.</strong>"],
        ["Our recommendation", ["For variety and a tourist atmosphere: 6 de Agosto Avenue.", "For homemade food and savings: around the Main Market."]],
      ],
    },
    copacabana: [
      "City", "What to do in Copacabana",
      ["Basilica and main square", "A classic walk through downtown Copacabana: 2 de Febrero Main Square, Basilica of Our Lady of Copacabana, Candle Chapel, and Popular Market. Ideal for local culture, souvenirs, and photos.", "View square location"],
      ["Calvary Hill", "One of Copacabana's most iconic viewpoints. The climb follows the Stations of the Cross and takes 30 to 45 minutes. Best at sunrise or sunset for lake and city views.", "View Calvary location"],
      ["Chani White Beach", "A quiet beach a few kilometers from Copacabana, perfect for resting by Lake Titicaca, swimming, walking, picnicking, and taking photos. Bring sunscreen, a hat, and water.", "View White Beach location"],
    ],
    laundry: {
      head: ["Help", "Laundry", "Wash and dry service so you can continue your trip with clean clothes. We can coordinate pickup and delivery from reception."],
      cards: [["Price", "<strong>15 Bs per kilogram</strong>, includes washing and drying."], ["Estimated time", "Approximate delivery in <strong>3 to 6 hours</strong>, depending on daily demand."], ["Recommendation", "For same-day delivery, request the service during the morning."]],
      button: "Request laundry",
    },
    luggage: {
      head: ["Help", "Free luggage storage", "If you arrive before check-in or want to keep enjoying Copacabana after check-out, you can leave your luggage with us at no extra cost."],
      cards: [["Free for guests", "No additional cost for all our guests."], ["Available", "Before check-in and after check-out at any of our hotels."], ["How to request it", "Let reception know or contact us by WhatsApp to coordinate it."]],
      button: "Request luggage storage",
    },
    faq: {
      head: ["Questions", "Frequently asked questions"],
      items: [
        ["Is tap water drinkable?", "No. We recommend bottled water. You can request it at reception or buy it in nearby shops."],
        ["Is there hot water?", "Yes. All rooms have hot water. If it does not work properly, let us know by WhatsApp or at reception."],
        ["Is WiFi free?", "Yes. Access is free for all guests. The password is in the WiFi section."],
        ["What are check-in and check-out times?", "Check-in starts at 12:00 p.m. and check-out is until 11:00 a.m. For early check-in or late check-out, ask about availability."],
        ["Can I leave my luggage?", "Yes. Luggage storage is free before check-in and after check-out."],
        ["Is breakfast included?", "It depends on your reservation. If included, it is served from 8:00 a.m. to 10:00 a.m."],
        ["Do you offer laundry?", "Yes. Washing and drying costs 15 Bs/kg, with estimated delivery in 3 to 6 hours depending on demand."],
        ["How can I request a taxi?", "There are taxis in the main squares. We can also help you request one from reception."],
        ["Where can I book tours?", "You can book by WhatsApp, at reception, or buy directly at the dock."],
        ["Do you accept card payments?", "Yes. We accept card and cash payments."],
        ["Is smoking allowed?", "Smoking is not allowed inside the rooms. Please use only permitted areas."],
        ["Are there quiet hours?", "Yes. For everyone's rest, keep noise to a minimum from 10:00 p.m. to 7:00 a.m."],
        ["Are there 220V outlets?", "Yes. Bolivia uses 220V. If you need an adapter, ask at reception."],
        ["Are pets allowed?", "Yes. Pets are allowed."],
        ["Do you have parking and a shared kitchen?", "Yes. We have free parking and a shared kitchen for guests."],
        ["Need help?", "Write to us by WhatsApp or come to reception. We will be happy to help."],
      ],
    },
    footer: "For personalized help, contact reception.",
    messages: {
      help: "Hello, I am a hotel guest. I need help from reception.",
      earlyBreakfast: "Hello, I am a hotel guest. I would like to request early breakfast. Could you help me with the available options?",
      laundry: "Hello, I am a hotel guest. I would like to request laundry service. Could you tell me the hours and cost?",
      tour: "Hello, I am a hotel guest. I would like to buy a ticket for the Sun Island and Moon Island tour. Could you tell me availability, route, and payment options?",
      privateTaxi: "Hello, I am a hotel guest. I would like to request a private taxi. Could you help me with availability and price?",
      luggage: "Hello, I am a hotel guest. I would like to request free luggage storage. Could you help me coordinate it?",
    },
  },
};

pageTranslations.fr = {
  ...pageTranslations.en,
  hero: ["Guide numérique pour les clients", "Bienvenue à Copacabana, Bolivie", "Changer de langue"],
  menu: [
    "Bienvenue", "WhatsApp Réception", "Emplacement", "Urgences", "Dans l'hôtel",
    "Informations du séjour", "Horaires", "Petit-déjeuner", "Services", "Blanchisserie", "Règles de l'hôtel",
    "Extra", "Expériences et ventes", "Transport", "Restaurants", "Que faire à Copacabana",
    "Aide", "Aide supplémentaire", "Consigne bagages", "Questions fréquentes",
  ],
  common: { back: "Retour au menu principal", openLocation: "Ouvrir l'emplacement", whatsapp: "Ouvrir WhatsApp", call: "Appeler", contact: "Contacter" },
  welcome: ["Bienvenue", "Nous sommes heureux de vous recevoir", "Ce guide rassemble les informations essentielles pour un séjour confortable : contact de la réception, WiFi, horaires, services, recommandations locales et aide en cas d'urgence."],
  reception: ["Contact", "WhatsApp Réception", "Écrivez-nous pour demander de l'aide avec votre chambre, des informations locales, coordonner des services ou prévenir d'une arrivée tardive."],
    wifi: ["Connexion", "WiFi", "Selectionnez votre hotel et touchez le mot de passe pour le copier.", "Mot de passe", "Copier le mot de passe", "Mot de passe WiFi copie", "Mots de passe WiFi disponibles"],
  location: ["Arrivée", "Emplacement", "Nous avons deux hôtels à Copacabana. Vérifiez le nom de votre réservation avant d'ouvrir l'itinéraire.", "Utilisez cette option si votre réservation indique Backpackers.", "Utilisez cette option si votre réservation correspond à l'hôtel coworking."],
  emergency: { label: "Urgent", title: "Urgences", police: "Police", medical: "Centre médical", reception: "Réception", contact: "Contacter" },
  schedule: { label: "Séjour", title: "Horaires", checkIn: "Check-in", checkOut: "Check-out", breakfast: "Petit-déjeuner", reception: "Réception" },
  breakfast: {
    head: ["Matin", "Petit-déjeuner", "Le petit-déjeuner est servi tous les jours de 8h00 à 10h00. Il est en libre-service pendant l'horaire établi."],
    cards: [["Comprend", ["Café, thé et maté de coca", "Jus et fruit de saison", "Pain frais, confiture et beurre"]], ["Départ matinal", "Si vous avez besoin de petit-déjeuner plus tôt, prévenez-nous la veille pour vérifier les options disponibles."], ["Menu supplémentaire", "Nous proposons aussi des options de petit-déjeuner et boissons avec coût supplémentaire. Demandez le menu par WhatsApp."]],
    earlyButton: "Demander un petit-déjeuner tôt",
  },
  services: { label: "Hôtel", title: "Services", items: ["Douche chaude", "Parking", "Espaces communs", "Imprimante", "Blanchisserie", "Consigne bagages", "Table de billard", "Télévision", "Espace coworking"] },
  rules: { label: "Vie commune", title: "Règles de l'hôtel", items: ["Gardez le volume bas pendant les heures de repos.", "Ne fumez pas dans les chambres ni dans les espaces intérieurs.", "Remettez la clé à la réception au check-out.", "Signalez tout dommage ou problème pour que nous puissions vous aider.", "Prenez soin de vos objets personnels; la réception peut vous orienter sur la consigne bagages."] },
  checkout: { label: "Départ", title: "Check-out", limit: "Heure limite", key: "Clé", keyValue: "Remettre à la réception", late: "Départ tardif", lateValue: "Selon disponibilité" },
  footer: "Pour une aide personnalisée, contactez la réception.",
  messages: {
    help: "Bonjour, je suis client de l'hôtel. J'ai besoin d'aide de la réception.",
    earlyBreakfast: "Bonjour, je suis client de l'hôtel. Je voudrais demander un petit-déjeuner tôt. Pouvez-vous m'indiquer les options disponibles ?",
    laundry: "Bonjour, je suis client de l'hôtel. Je voudrais demander le service de blanchisserie. Pouvez-vous m'indiquer les horaires et le coût ?",
    tour: "Bonjour, je suis client de l'hôtel. Je voudrais acheter un billet pour l'excursion Isla del Sol et Isla de la Luna. Pouvez-vous m'indiquer la disponibilité, l'itinéraire et le mode de paiement ?",
    privateTaxi: "Bonjour, je suis client de l'hôtel. Je voudrais demander un taxi privé. Pouvez-vous m'aider avec la disponibilité et le prix ?",
    luggage: "Bonjour, je suis client de l'hôtel. Je voudrais demander la consigne gratuite pour mes bagages. Pouvez-vous m'aider à l'organiser ?",
  },
};

pageTranslations.pt = {
  ...pageTranslations.en,
  hero: ["Guia digital para hóspedes", "Bem-vindo a Copacabana, Bolívia", "Mudar idioma"],
  menu: [
    "Bem-vindo", "WhatsApp Recepção", "Localização", "Emergências", "Dentro do hotel",
    "Informações da estadia", "Horários", "Café da manhã", "Serviços", "Lavanderia", "Regras do hotel",
    "Extra", "Experiências e vendas", "Transporte", "Restaurantes", "O que fazer em Copacabana",
    "Suporte", "Ajuda adicional", "Guarda-volumes", "Perguntas frequentes",
  ],
  common: { back: "Voltar ao menu principal", openLocation: "Abrir localização", whatsapp: "Abrir WhatsApp", call: "Ligar", contact: "Contatar" },
  welcome: ["Boas-vindas", "Estamos felizes em receber você", "Este guia reúne as informações essenciais para uma estadia confortável: contato da recepção, WiFi, horários, serviços, recomendações locais e ajuda em caso de emergência."],
  reception: ["Contato", "WhatsApp Recepção", "Escreva para pedir ajuda com seu quarto, informações locais, coordenar serviços ou avisar se chegará tarde."],
  wifi: ["Conexao", "WiFi", "Selecione seu hotel e toque na senha para copia-la.", "Senha", "Copiar senha", "Senha do WiFi copiada", "Senhas WiFi disponiveis"],
  location: ["Chegada", "Localização", "Temos dois hotéis em Copacabana. Confira o nome da sua reserva antes de abrir a rota correta.", "Use esta opção se sua reserva indicar Backpackers.", "Use esta opção se sua reserva for do hotel coworking."],
  emergency: { label: "Urgente", title: "Emergências", police: "Polícia", medical: "Centro médico", reception: "Recepção", contact: "Contatar" },
  schedule: { label: "Estadia", title: "Horários", checkIn: "Check-in", checkOut: "Check-out", breakfast: "Café da manhã", reception: "Recepção" },
  breakfast: {
    head: ["Manhã", "Café da manhã", "O café da manhã é servido todos os dias das 8:00 às 10:00. É self-service durante o horário estabelecido."],
    cards: [["Inclui", ["Café, chá e mate de coca", "Suco e fruta da estação", "Pão fresco, geleia e manteiga"]], ["Saída cedo", "Se precisar tomar café antes do horário normal, avise no dia anterior para verificarmos as opções disponíveis."], ["Menu adicional", "Também temos opções extras de café da manhã e bebidas com custo adicional. Peça o menu pelo WhatsApp."]],
    earlyButton: "Avisar café da manhã cedo",
  },
  services: { label: "Hotel", title: "Serviços", items: ["Chuveiro quente", "Estacionamento", "Áreas comuns", "Impressora", "Lavanderia", "Guarda-volumes", "Mesa de bilhar", "Televisão", "Área de coworking"] },
  rules: { label: "Convivência", title: "Regras do hotel", items: ["Mantenha o volume baixo durante as horas de descanso.", "Não fume nos quartos nem nas áreas internas.", "Entregue a chave na recepção no check-out.", "Informe qualquer dano ou problema para ajudarmos imediatamente.", "Cuide dos seus objetos pessoais; a recepção pode orientar sobre guarda-volumes."] },
  checkout: { label: "Saída", title: "Check-out", limit: "Horário limite", key: "Chave", keyValue: "Entregar na recepção", late: "Saída tardia", lateValue: "Sujeita à disponibilidade" },
  footer: "Para ajuda personalizada, fale com a recepção.",
  messages: {
    help: "Olá, sou hóspede do hotel. Preciso de ajuda da recepção.",
    earlyBreakfast: "Olá, sou hóspede do hotel. Gostaria de avisar que preciso tomar café da manhã mais cedo. Poderiam me ajudar com as opções disponíveis?",
    laundry: "Olá, sou hóspede do hotel. Gostaria de solicitar o serviço de lavanderia. Poderiam informar horários e custo?",
    tour: "Olá, sou hóspede do hotel. Gostaria de comprar um ticket para o passeio Isla del Sol e Isla de la Luna. Poderiam informar disponibilidade, rota e forma de pagamento?",
    privateTaxi: "Olá, sou hóspede do hotel. Gostaria de solicitar um táxi privado. Poderiam me ajudar com disponibilidade e preço?",
    luggage: "Olá, sou hóspede do hotel. Gostaria de solicitar o serviço gratuito de guarda-volumes. Poderiam me ajudar a coordenar?",
  },
};

Object.assign(pageTranslations.fr, {
  tours: {
    label: "Expériences",
    title: "Isla del Sol et Isla de la Luna",
    head: ["Expériences", "Isla del Sol et Isla de la Luna", "Visitez deux des destinations les plus importantes du lac Titicaca. Les bateaux partent tous les jours du port de Copacabana à 9h00."],
    cards: [
      ["Itinéraire recommandé", "Copacabana -> Isla de la Luna -> secteur nord de l'Isla del Sol -> Îles flottantes -> Copacabana. L'expérience la plus complète : Temple des Vierges, sites archéologiques du nord et Îles flottantes."],
      ["Autres itinéraires", ["Isla de la Luna + secteur sud de l'Isla del Sol + Îles flottantes.", "Secteur nord de l'Isla del Sol + Îles flottantes.", "Secteur sud de l'Isla del Sol, option courte et économique."]],
      ["Prix et paiement", "<strong>À partir de 80 Bs par personne.</strong><br>Vous pouvez aussi payer par carte. Consultez la disponibilité par WhatsApp."],
    ],
    button: "Acheter un billet",
  },
  transport: {
    head: ["Mobilité", "Transport", "Se déplacer depuis et vers Copacabana est simple. Voici les principales options pour continuer votre voyage."],
    cards: [
      ["Bus vers La Paz", "<strong>Bus touristique :</strong> départ 13h00, env. 60 Bs par personne.<br><strong>Bus local :</strong> départs de 6h00 à 18h00, toutes les 30 min., 40 à 50 Bs."],
      ["Bus vers le Pérou", "Départs quotidiens vers Puno à 13h00 et 18h00.<br>Nous recommandons d'acheter les billets à l'avance."],
      ["Taxis", "Disponibles sur les places et rues principales. Dans le centre : env. 15 Bs par véhicule.<br>Pour les destinations hors centre, confirmez le prix avant le trajet."],
      ["Recommandations", ["Achetez vos billets à l'avance les week-ends, jours fériés et en haute saison.", "Arrivez à l'arrêt au moins 15 minutes avant le départ.", "La réception peut vous aider à organiser le transport."]],
    ],
    button: "Demander un taxi privé",
  },
  restaurants: {
    head: ["Cuisine", "Restaurants et gastronomie", "Copacabana offre des options pour différents goûts et budgets. Voici les deux principales zones pour bien manger."],
    cards: [
      ["Avenue 6 de Agosto", "Zone touristique avec restaurants, cafés, agences, souvenirs et commerces. Bonne option pour la variété et l'ambiance.<br><strong>Plats à partir de 35 Bs par personne.</strong>"],
      ["Marché principal", "Option locale pour goûter une cuisine bolivienne maison à meilleur prix.<br><strong>Plats à partir de 15 Bs par personne.</strong>"],
      ["Notre recommandation", ["Pour la variété et l'ambiance touristique : Avenue 6 de Agosto.", "Pour une cuisine maison économique : autour du Marché principal."]],
    ],
  },
  copacabana: [
    "Ville", "Que faire à Copacabana",
    ["Basilique et place principale", "Promenade classique dans le centre : Plaza 2 de Febrero, Basilique de Notre-Dame de Copacabana, Chapelle des Bougies et Marché populaire.", "Voir l'emplacement de la place"],
    ["Cerro Calvario", "L'un des miradors les plus emblématiques. La montée suit les stations du chemin de croix et dure 30 à 45 minutes.", "Voir l'emplacement du Calvario"],
    ["Playa Blanca de Chani", "Plage tranquille près de Copacabana, idéale pour se reposer, nager, marcher, pique-niquer et prendre des photos.", "Voir l'emplacement de Playa Blanca"],
  ],
  laundry: {
    head: ["Aide", "Blanchisserie", "Service de lavage et séchage pour continuer votre voyage avec des vêtements propres."],
    cards: [["Prix", "<strong>15 Bs par kilogramme</strong>, lavage et séchage inclus."], ["Temps estimé", "Livraison approximative en <strong>3 à 6 heures</strong>, selon la demande."], ["Recommandation", "Pour une livraison le jour même, demandez le service le matin."]],
    button: "Demander la blanchisserie",
  },
  luggage: {
    head: ["Aide", "Consigne bagages gratuite", "Si vous arrivez avant le check-in ou voulez profiter de Copacabana après le check-out, vous pouvez laisser vos bagages gratuitement."],
    cards: [["Gratuit pour les clients", "Service sans coût supplémentaire."], ["Disponible", "Avant le check-in et après le check-out dans nos hôtels."], ["Comment demander", "Prévenez la réception ou contactez-nous par WhatsApp."]],
    button: "Demander la consigne",
  },
  faq: {
    head: ["Questions", "Questions fréquentes"],
    items: [
      ["L'eau du robinet est-elle potable ?", "Non. Nous recommandons l'eau en bouteille."],
      ["Y a-t-il de l'eau chaude ?", "Oui. Si elle ne fonctionne pas, prévenez-nous par WhatsApp ou à la réception."],
      ["Le WiFi est-il gratuit ?", "Oui. Le mot de passe se trouve dans la section WiFi."],
      ["Quels sont les horaires de check-in et check-out ?", "Check-in dès 12h00 et check-out jusqu'à 11h00."],
      ["Puis-je laisser mes bagages ?", "Oui, la consigne est gratuite avant le check-in et après le check-out."],
      ["Le petit-déjeuner est-il inclus ?", "Cela dépend de votre réservation. S'il est inclus, il est servi de 8h00 à 10h00."],
      ["Proposez-vous la blanchisserie ?", "Oui, lavage et séchage pour 15 Bs/kg."],
      ["Comment demander un taxi ?", "Vous pouvez en trouver sur les places principales ou demander de l'aide à la réception."],
      ["Où réserver les excursions ?", "Par WhatsApp, à la réception ou directement au quai."],
      ["Acceptez-vous les cartes ?", "Oui, nous acceptons carte et espèces."],
      ["Peut-on fumer ?", "Pas dans les chambres. Utilisez uniquement les zones autorisées."],
      ["Y a-t-il des heures de silence ?", "Oui, de 22h00 à 7h00."],
      ["Y a-t-il du 220V ?", "Oui. Demandez un adaptateur à la réception si nécessaire."],
      ["Les animaux sont-ils admis ?", "Oui."],
      ["Y a-t-il parking et cuisine partagée ?", "Oui, parking gratuit et cuisine partagée."],
      ["Besoin d'aide ?", "Écrivez-nous par WhatsApp ou venez à la réception."],
    ],
  },
});

Object.assign(pageTranslations.pt, {
  tours: {
    head: ["Experiências", "Isla del Sol e Isla de la Luna", "Visite dois dos destinos mais importantes do Lago Titicaca. Os barcos saem diariamente do porto de Copacabana às 09:00."],
    cards: [
      ["Rota recomendada", "Copacabana -> Isla de la Luna -> setor norte da Isla del Sol -> Ilhas Flutuantes -> Copacabana. A experiência mais completa: Templo das Virgens, sítios arqueológicos do norte e Ilhas Flutuantes."],
      ["Outras rotas disponíveis", ["Isla de la Luna + setor sul da Isla del Sol + Ilhas Flutuantes.", "Setor norte da Isla del Sol + Ilhas Flutuantes.", "Setor sul da Isla del Sol, opção curta e econômica."]],
      ["Preço e pagamento", "<strong>A partir de 80 Bs por pessoa.</strong><br>Também é possível pagar com cartão. Consulte disponibilidade pelo WhatsApp."],
    ],
    button: "Comprar ticket",
  },
  transport: {
    head: ["Mobilidade", "Transporte", "Mover-se desde e para Copacabana é simples. Estas são as principais opções para continuar sua viagem."],
    cards: [
      ["Ônibus para La Paz", "<strong>Ônibus turístico:</strong> saída 13:00, aprox. 60 Bs por pessoa.<br><strong>Ônibus local:</strong> saídas das 6:00 às 18:00, a cada 30 min., 40 a 50 Bs."],
      ["Ônibus para o Peru", "Saídas diárias para Puno às 13:00 e 18:00.<br>Recomendamos comprar os bilhetes com antecedência."],
      ["Táxis", "Disponíveis nas praças e ruas principais. No centro: aprox. 15 Bs por veículo.<br>Para destinos fora do centro, confirme o preço antes da viagem."],
      ["Recomendações", ["Compre bilhetes com antecedência em fins de semana, feriados e alta temporada.", "Chegue ao ponto pelo menos 15 minutos antes.", "A recepção pode ajudar a organizar transporte."]],
    ],
    button: "Pedir táxi privado",
  },
  restaurants: {
    head: ["Comida", "Restaurantes e gastronomia", "Copacabana tem opções para diferentes gostos e orçamentos. Estas são as duas principais zonas para comer bem."],
    cards: [
      ["Avenida 6 de Agosto", "Zona turística com restaurantes, cafés, agências, souvenirs e lojas. Boa opção para variedade e ambiente agradável.<br><strong>Pratos a partir de 35 Bs por pessoa.</strong>"],
      ["Mercado Principal", "Opção local para provar comida boliviana caseira a melhor preço.<br><strong>Pratos a partir de 15 Bs por pessoa.</strong>"],
      ["Nossa recomendação", ["Para variedade e ambiente turístico: Avenida 6 de Agosto.", "Para comida caseira e economia: arredores do Mercado Principal."]],
    ],
  },
  copacabana: [
    "Cidade", "O que fazer em Copacabana",
    ["Basílica e praça principal", "Caminhada clássica pelo centro: Praça 2 de Febrero, Basílica de Nossa Senhora de Copacabana, Capela das Velas e Mercado Popular.", "Ver localização da praça"],
    ["Cerro Calvario", "Um dos mirantes mais emblemáticos. A subida passa pelas estações da Via Sacra e leva de 30 a 45 minutos.", "Ver localização do Calvario"],
    ["Playa Blanca de Chani", "Praia tranquila perto de Copacabana, ideal para descansar, nadar, caminhar, fazer piquenique e tirar fotos.", "Ver localização de Playa Blanca"],
  ],
  laundry: {
    head: ["Ajuda", "Lavanderia", "Serviço de lavagem e secagem para continuar sua viagem com roupa limpa."],
    cards: [["Preço", "<strong>15 Bs por quilograma</strong>, inclui lavagem e secagem."], ["Tempo estimado", "Entrega aproximada em <strong>3 a 6 horas</strong>, conforme a demanda."], ["Recomendação", "Para entrega no mesmo dia, solicite pela manhã."]],
    button: "Solicitar lavanderia",
  },
  luggage: {
    head: ["Ajuda", "Guarda-volumes gratuito", "Se chegar antes do check-in ou quiser aproveitar Copacabana após o check-out, pode deixar sua bagagem sem custo adicional."],
    cards: [["Grátis para hóspedes", "Serviço sem custo adicional."], ["Disponível", "Antes do check-in e depois do check-out em nossos hotéis."], ["Como solicitar", "Avise a recepção ou fale conosco pelo WhatsApp."]],
    button: "Solicitar guarda-volumes",
  },
  faq: {
    head: ["Dúvidas", "Perguntas frequentes"],
    items: [
      ["A água da torneira é potável?", "Não. Recomendamos água engarrafada."],
      ["Há água quente?", "Sim. Se não funcionar, avise pelo WhatsApp ou na recepção."],
      ["O WiFi é gratuito?", "Sim. A senha está na seção WiFi."],
      ["Quais são os horários de check-in e check-out?", "Check-in a partir das 12:00 e check-out até 11:00."],
      ["Posso deixar minha bagagem?", "Sim, o guarda-volumes é gratuito antes do check-in e depois do check-out."],
      ["O café da manhã está incluído?", "Depende da reserva. Se incluído, é servido das 8:00 às 10:00."],
      ["Oferecem lavanderia?", "Sim, lavagem e secagem por 15 Bs/kg."],
      ["Como peço um táxi?", "Há táxis nas praças principais ou podemos ajudar na recepção."],
      ["Onde reservar tours?", "Pelo WhatsApp, na recepção ou diretamente no cais."],
      ["Aceitam cartão?", "Sim, aceitamos cartão e dinheiro."],
      ["É permitido fumar?", "Não nos quartos. Use apenas áreas permitidas."],
      ["Há horário de silêncio?", "Sim, das 22:00 às 7:00."],
      ["Há tomadas de 220V?", "Sim. Peça adaptador na recepção se precisar."],
      ["Aceitam mascotas?", "Sim."],
      ["Há estacionamento e cozinha compartilhada?", "Sim, estacionamento gratuito e cozinha compartilhada."],
      ["Precisa de ajuda?", "Escreva pelo WhatsApp ou venha à recepção."],
    ],
  },
});

const translationComplements = {
  es: {
    meta: "Guia digital para huespedes de Nexus Guest Guide en Copacabana, Bolivia.",
    gateTitle: "Selecciona tu idioma",
    gateSubtitle: "Guia digital para huespedes",
    hero: ["Guia digital para huespedes", "Bienvenido a Copacabana, Bolivia", "Cambiar idioma"],
    menu: [
      "Bienvenido", "WhatsApp Recepcion", "WiFi", "Ubicacion", "Emergencias",
      "Dentro del hotel", "Informacion de estadia", "Horarios", "Desayuno", "Servicios", "Lavanderia", "Reglas del hotel", "Check-out",
      "Extra", "Experiencias y ventas", "Tours", "Transporte", "Restaurantes", "Que hacer en Copacabana",
      "Soporte", "Ayuda adicional", "Guardaequipaje", "Preguntas frecuentes",
    ],
    common: {
      back: "Volver a la botonera",
      openLocation: "Abrir ubicacion",
      whatsapp: "Abrir WhatsApp",
      call: "Llamar",
      contact: "Contactar",
      floatingWhatsapp: "Contactar por WhatsApp",
    },
    welcome: ["Bienvenida", "Estamos felices de recibirte", "Esta guia reune la informacion esencial para que tu estadia sea comoda: contacto directo con recepcion, datos de WiFi, horarios, servicios, recomendaciones locales y apoyo en caso de emergencia."],
    reception: {
      label: "Contacto",
      title: "WhatsApp Recepcion",
      text: "Escribenos para pedir ayuda con tu habitacion, solicitar informacion local, coordinar servicios o avisar si llegaras tarde.",
      whatsapp: "Abrir WhatsApp",
      call: "Llamar",
    },
    wifi: ["Conexion", "WiFi", "Selecciona tu hotel y toca la contrasena para copiarla.", "Contrasena", "Copiar contrasena", "Contrasena WiFi copiada", "Contrasenas WiFi disponibles"],
    location: {
      label: "Llegada",
      title: "Ubicacion",
      text: "Tenemos dos hoteles en Copacabana. Revisa bien el nombre de tu reserva antes de abrir la ruta para llegar a la ubicacion correcta.",
      backpackers: "Opcion ideal si tu reserva indica Backpackers. Abre la ruta exacta antes de salir.",
      coworking: "Usa esta opcion si tu reserva corresponde al hotel coworking.",
      open: "Abrir ubicacion",
    },
    emergency: {
      label: "Urgente",
      title: "Emergencias",
      police: "Policia",
      medical: "Centro medico",
      reception: "Recepcion",
      contact: "Contactar",
    },
    schedule: {
      label: "Estadia",
      title: "Horarios",
      checkIn: "Check-in",
      checkOut: "Check-out",
      breakfast: "Desayuno",
      reception: "Recepcion",
    },
    breakfast: {
      head: ["Manana", "Desayuno", "El desayuno se sirve todos los dias de 08:00 a 10:00 a.m. Es de autoservicio y puedes servirte libremente durante el horario establecido."],
      cards: [
        ["Incluye", ["Cafe, te y mate de coca", "Jugo y fruta de temporada", "Pan fresco, mermelada y mantequilla"]],
        ["Salida temprana", "Si necesitas desayunar antes del horario habitual, avisanos el dia anterior para revisar las opciones disponibles."],
        ["Menu adicional", "Tambien contamos con opciones de desayuno y bebidas adicionales con costo extra. Puedes consultar el menu por WhatsApp."],
      ],
      earlyButton: "Avisar desayuno temprano",
    },
    services: {
      label: "Hotel",
      title: "Servicios",
      items: ["Ducha caliente", "Parqueo", "Areas comunes", "Impresora", "Lavanderia", "Guardaequipaje", "Mesa de billar", "Television", "Area de coworking"],
    },
    rules: {
      label: "Convivencia",
      title: "Reglas del hotel",
      items: ["Manten bajo el volumen durante las horas de descanso.", "No fumes dentro de las habitaciones ni areas interiores.", "Entrega la llave en recepcion al hacer check-out.", "Informa cualquier dano o inconveniente para ayudarte de inmediato.", "Cuida tus objetos personales; recepcion puede orientarte sobre guardaequipaje."],
    },
    checkout: {
      label: "Salida",
      title: "Check-out",
      limit: "Hora limite",
      key: "Llave",
      keyValue: "Entregar en recepcion",
      late: "Salida tardia",
      lateValue: "Sujeta a disponibilidad",
    },
    tours: {
      head: ["Experiencias", "Isla del Sol e Isla de la Luna", "Visita dos de los destinos mas importantes del Lago Titicaca. Las embarcaciones salen diariamente desde el puerto de Copacabana a las 09:00 a.m."],
      cards: [
        ["Ruta recomendada", "Copacabana -> Isla de la Luna -> Isla del Sol sector norte -> Islas Flotantes -> Copacabana. La experiencia mas completa: Templo de las Virgenes, sitios arqueologicos del norte e Islas Flotantes."],
        ["Otras rutas disponibles", ["Isla de la Luna + Isla del Sol sector sur + Islas Flotantes.", "Isla del Sol sector norte + Islas Flotantes.", "Isla del Sol sector sur, opcion corta y economica."]],
        ["Precio y pago", "<strong>Desde 80 Bs por persona.</strong><br>Tambien puedes pagar con tarjeta. Consulta disponibilidad por WhatsApp."],
      ],
      button: "Comprar ticket",
    },
    transport: {
      head: ["Movilidad", "Transporte", "Moverse desde y hacia Copacabana es sencillo. Estas son las opciones principales para continuar tu viaje."],
      cards: [
        ["Buses a La Paz", "<strong>Bus turistico:</strong> salida 1:00 p.m., aprox. 60 Bs por persona.<br><strong>Bus local:</strong> salidas de 6:00 a.m. a 6:00 p.m., cada 30 min., 40 a 50 Bs."],
        ["Buses a Peru", "Salidas diarias hacia Puno a la 1:00 p.m. y 6:00 p.m.<br>Recomendamos comprar boletos con anticipacion para asegurar disponibilidad."],
        ["Taxis", "Disponibles en plazas y calles principales. Dentro del centro: aprox. 15 Bs por vehiculo.<br>Para destinos fuera del centro, confirma el precio antes de iniciar el viaje."],
        ["Recomendaciones", ["Compra boletos antes en fines de semana, feriados y temporada alta.", "Llega a la parada al menos 15 minutos antes de la salida.", "Recepcion puede ayudarte a organizar transporte o reservas."]],
      ],
      button: "Pedir taxi privado",
    },
    restaurants: {
      head: ["Comida", "Restaurantes y gastronomia", "Copacabana tiene opciones para distintos gustos y presupuestos. Estas son las dos zonas principales para comer bien durante tu estadia."],
      cards: [
        ["Avenida 6 de Agosto", "Zona turistica con restaurantes, cafeterias, agencias, souvenirs y comercios. Buena opcion si buscas variedad, ambiente agradable y opciones internacionales.<br><strong>Platos desde 35 Bs por persona.</strong>"],
        ["Mercado Principal", "Opcion local para probar comida boliviana casera a mejor precio. Ideal si quieres una experiencia mas autentica y economica.<br><strong>Platos desde 15 Bs por persona.</strong>"],
        ["Nuestra recomendacion", ["Para variedad y ambiente turistico: Avenida 6 de Agosto.", "Para comida casera y ahorrar: alrededores del Mercado Principal."]],
      ],
    },
    copacabana: [
      "Ciudad", "Que hacer en Copacabana",
      ["Basilica y plaza principal", "Caminata clasica por el centro de Copacabana: Plaza Principal 2 de Febrero, Basilica de Nuestra Senora de Copacabana, Capilla de las Velas y Mercado Popular. Ideal para conocer la cultura local, comprar recuerdos y tomar buenas fotos.", "Ver ubicacion de la plaza"],
      ["Calvario", "Uno de los miradores mas emblematicos de Copacabana. El ascenso pasa por las estaciones del Via Crucis y toma entre 30 y 45 minutos. Recomendado al amanecer o atardecer por sus vistas al lago y la ciudad.", "Ver ubicacion del Calvario"],
      ["Playa Blanca de Chani", "Playa tranquila a pocos kilometros de Copacabana, perfecta para descansar junto al Lago Titicaca, nadar, caminar, hacer picnic y tomar fotografias. Lleva protector solar, sombrero y agua.", "Ver ubicacion de Playa Blanca"],
    ],
    laundry: {
      head: ["Ayuda", "Lavanderia", "Servicio de lavado y secado para que puedas continuar tu viaje con ropa limpia y lista. Podemos coordinar la recoleccion y entrega desde recepcion."],
      cards: [["Precio", "<strong>15 Bs por kilogramo</strong>, incluye lavado y secado."], ["Tiempo estimado", "Entrega aproximada de <strong>3 a 6 horas</strong>, segun la demanda del dia."], ["Recomendacion", "Para entrega el mismo dia, solicita el servicio durante la manana."]],
      button: "Solicitar lavanderia",
    },
    luggage: {
      head: ["Ayuda", "Guardaequipaje gratuito", "Si llegas antes del check-in o quieres seguir disfrutando Copacabana despues del check-out, puedes dejar tu equipaje con nosotros sin costo adicional."],
      cards: [["Gratis para huespedes", "Servicio sin costo adicional para todos nuestros huespedes."], ["Disponible", "Antes del check-in y despues del check-out en cualquiera de nuestros hoteles."], ["Como solicitarlo", "Avisanos en recepcion o contactanos por WhatsApp para coordinarlo."]],
      button: "Solicitar guardaequipaje",
    },
    faq: {
      head: ["Dudas", "Preguntas frecuentes"],
      items: [
        ["El agua del grifo es potable?", "No. Recomendamos consumir agua embotellada. Puedes solicitarla en recepcion o comprarla en tiendas cercanas."],
        ["Hay agua caliente?", "Si. Todas las habitaciones cuentan con agua caliente. Si no funciona correctamente, avisanos por WhatsApp o en recepcion."],
        ["El WiFi es gratuito?", "Si. El acceso es gratuito para todos los huespedes. La contrasena esta en la seccion WiFi."],
        ["Cual es el horario de check-in y check-out?", "Check-in desde las 12:00 p.m. y check-out hasta las 11:00 a.m. Para ingreso temprano o salida tardia, consulta disponibilidad."],
        ["Puedo dejar mi equipaje?", "Si. El guardaequipaje es gratuito antes del check-in y despues del check-out."],
        ["El desayuno esta incluido?", "Depende de tu reserva. Si esta incluido, se sirve de 8:00 a.m. a 10:00 a.m."],
        ["Ofrecen lavanderia?", "Si. Lavado y secado por 15 Bs/kg, con entrega estimada de 3 a 6 horas segun demanda."],
        ["Como puedo pedir un taxi?", "Hay taxis en las plazas principales. Tambien podemos ayudarte a solicitar uno desde recepcion."],
        ["Donde puedo reservar tours?", "Puedes reservar por WhatsApp, en recepcion o comprar directamente en el muelle."],
        ["Aceptan pagos con tarjeta?", "Si. Aceptamos pagos con tarjeta y tambien en efectivo."],
        ["Esta permitido fumar?", "No esta permitido fumar dentro de las habitaciones. Usa solamente las areas permitidas."],
        ["Hay horario de silencio?", "Si. Para el descanso de todos, manten el ruido al minimo entre 10:00 p.m. y 7:00 a.m."],
        ["Hay enchufes de 220V?", "Si. En Bolivia la corriente es 220V. Si necesitas adaptador, consulta en recepcion."],
        ["Se admiten mascotas?", "Si. Se admiten mascotas."],
        ["Tienen parqueo y cocina compartida?", "Si. Tenemos parqueo gratuito y cocina compartida para nuestros huespedes."],
        ["Necesitas ayuda?", "Escribenos por WhatsApp o acercate a recepcion. Estaremos encantados de ayudarte."],
      ],
    },
    footer: "Para ayuda personalizada, comunicate con recepcion.",
    messages: {
      help: "Hola, soy huesped del hotel. Necesito ayuda de recepcion.",
      earlyBreakfast: "Hola, soy huesped del hotel. Quisiera avisar que necesito desayunar temprano. Podrian ayudarme con las opciones disponibles?",
      laundry: "Hola, soy huesped del hotel. Quisiera solicitar el servicio de lavanderia. Podrian indicarme horarios y costo?",
      tour: "Hola, soy huesped del hotel. Quisiera comprar un ticket para el tour Isla del Sol e Isla de la Luna. Podrian indicarme disponibilidad, ruta y forma de pago?",
      privateTaxi: "Hola, soy huesped del hotel. Quisiera solicitar un taxi privado. Podrian ayudarme con disponibilidad y precio?",
      luggage: "Hola, soy huesped del hotel. Quisiera solicitar el servicio gratuito de guardaequipaje. Podrian ayudarme a coordinarlo?",
    },
  },
  en: {
    meta: "Digital guest guide for Nexus hotels in Copacabana, Bolivia.",
    gateTitle: "Choose your language",
    gateSubtitle: "Digital guest guide",
    menu: [
      "Welcome", "WhatsApp Reception", "WiFi", "Location", "Emergencies",
      "Inside the hotel", "Stay information", "Hours", "Breakfast", "Services", "Laundry", "Hotel rules", "Check-out",
      "Extra", "Experiences and sales", "Tours", "Transport", "Restaurants", "What to do in Copacabana",
      "Support", "Additional help", "Luggage storage", "Frequently asked questions",
    ],
    common: {
      back: "Back to main menu",
      openLocation: "Open location",
      whatsapp: "Open WhatsApp",
      call: "Call",
      contact: "Contact",
      floatingWhatsapp: "Contact us on WhatsApp",
    },
    reception: {
      label: "Contact",
      title: "WhatsApp Reception",
      text: "Write to us for room assistance, local information, service coordination, or to let us know if you will arrive late.",
      whatsapp: "Open WhatsApp",
      call: "Call",
    },
    wifi: ["Connection", "WiFi", "Select your hotel and tap the password to copy it.", "Password", "Copy password", "WiFi password copied", "Available WiFi passwords"],
    location: {
      label: "Arrival",
      title: "Location",
      text: "We have two hotels in Copacabana. Check your reservation name before opening the route to arrive at the correct location.",
      backpackers: "Use this option if your reservation says Backpackers. Open the exact route before leaving.",
      coworking: "Use this option if your reservation is for the coworking hotel.",
      open: "Open location",
    },
    emergency: {
      label: "Urgent",
      title: "Emergencies",
      police: "Police",
      medical: "Medical center",
      reception: "Reception",
      contact: "Contact",
    },
    schedule: {
      label: "Stay",
      title: "Hours",
      checkIn: "Check-in",
      checkOut: "Check-out",
      breakfast: "Breakfast",
      reception: "Reception",
    },
    breakfast: {
      head: ["Morning", "Breakfast", "Breakfast is served every day from 8:00 a.m. to 10:00 a.m. It is self-service, so you can serve yourself during the scheduled hours."],
      cards: [
        ["Includes", ["Coffee, tea, and coca tea", "Juice and seasonal fruit", "Fresh bread, jam, and butter"]],
        ["Early departure", "If you need breakfast before the regular hours, let us know the day before so we can check available options."],
        ["Additional menu", "We also offer extra breakfast and drink options at an additional cost. You can ask for the menu by WhatsApp."],
      ],
      earlyButton: "Request early breakfast",
    },
    services: {
      label: "Hotel",
      title: "Services",
      items: ["Hot shower", "Parking", "Common areas", "Printer", "Laundry", "Luggage storage", "Pool table", "Television", "Coworking area"],
    },
    rules: {
      label: "Coexistence",
      title: "Hotel rules",
      items: ["Keep noise low during rest hours.", "Do not smoke inside rooms or indoor areas.", "Return the key to reception at check-out.", "Report any damage or issue so we can help immediately.", "Take care of your belongings; reception can guide you about luggage storage."],
    },
    checkout: {
      label: "Departure",
      title: "Check-out",
      limit: "Limit time",
      key: "Key",
      keyValue: "Return at reception",
      late: "Late check-out",
      lateValue: "Subject to availability",
    },
    tours: {
      head: ["Experiences", "Sun Island and Moon Island", "Visit two of the most important destinations on Lake Titicaca. Boats leave daily from Copacabana port at 9:00 a.m."],
      cards: [
        ["Recommended route", "Copacabana -> Moon Island -> Sun Island north sector -> Floating Islands -> Copacabana. The most complete experience: Temple of the Virgins, northern archaeological sites, and Floating Islands."],
        ["Other available routes", ["Moon Island + Sun Island south sector + Floating Islands.", "Sun Island north sector + Floating Islands.", "Sun Island south sector, shorter and budget-friendly option."]],
        ["Price and payment", "<strong>From 80 Bs per person.</strong><br>You can also pay by card. Ask about availability by WhatsApp."],
      ],
      button: "Buy ticket",
    },
    copacabana: [
      "City", "What to do in Copacabana",
      ["Basilica and main square", "A classic walk through downtown Copacabana: 2 de Febrero Main Square, Basilica of Our Lady of Copacabana, Candle Chapel, and Popular Market. Ideal for local culture, souvenirs, and photos.", "View square location"],
      ["Calvary Hill", "One of Copacabana's most iconic viewpoints. The climb follows the Stations of the Cross and takes 30 to 45 minutes. Best at sunrise or sunset for lake and city views.", "View Calvary location"],
      ["Chani White Beach", "A quiet beach a few kilometers from Copacabana, perfect for resting by Lake Titicaca, swimming, walking, picnicking, and taking photos. Bring sunscreen, a hat, and water.", "View White Beach location"],
    ],
  },
  fr: {
    meta: "Guide numerique pour les clients des hotels Nexus a Copacabana, Bolivie.",
    gateTitle: "Choisissez votre langue",
    gateSubtitle: "Guide numerique pour les clients",
    menu: [
      "Bienvenue", "WhatsApp reception", "WiFi", "Emplacement", "Urgences",
      "Dans l'hotel", "Informations du sejour", "Horaires", "Petit-dejeuner", "Prestations", "Blanchisserie", "Regles de l'hotel", "Check-out",
      "Extra", "Experiences et ventes", "Excursions", "Transport", "Restaurants", "Que faire a Copacabana",
      "Aide", "Aide supplementaire", "Consigne bagages", "Questions frequentes",
    ],
    common: {
      back: "Retour au menu principal",
      openLocation: "Ouvrir l'emplacement",
      whatsapp: "Ouvrir WhatsApp",
      call: "Appeler",
      contact: "Contacter",
      floatingWhatsapp: "Nous contacter sur WhatsApp",
    },
    reception: {
      label: "Contact",
      title: "WhatsApp reception",
      text: "Ecrivez-nous pour demander de l'aide avec votre chambre, obtenir des informations locales, coordonner un service ou prevenir d'une arrivee tardive.",
      whatsapp: "Ouvrir WhatsApp",
      call: "Appeler",
    },
    wifi: ["Connexion", "WiFi", "Selectionnez votre hotel et touchez le mot de passe pour le copier.", "Mot de passe", "Copier le mot de passe", "Mot de passe WiFi copie", "Mots de passe WiFi disponibles"],
    location: {
      label: "Arrivee",
      title: "Emplacement",
      text: "Nous avons deux hotels a Copacabana. Verifiez le nom de votre reservation avant d'ouvrir l'itineraire correct.",
      backpackers: "Utilisez cette option si votre reservation indique Backpackers. Ouvrez l'itineraire exact avant de partir.",
      coworking: "Utilisez cette option si votre reservation correspond a l'hotel coworking.",
      open: "Ouvrir l'emplacement",
    },
    tours: {
      head: ["Experiences", "Ile du Soleil et Ile de la Lune", "Visitez deux des destinations les plus importantes du lac Titicaca. Les bateaux partent tous les jours du port de Copacabana a 9h00."],
      cards: [
        ["Itineraire recommande", "Copacabana -> Ile de la Lune -> secteur nord de l'Ile du Soleil -> Iles flottantes -> Copacabana. L'experience la plus complete : Temple des Vierges, sites archeologiques du nord et Iles flottantes."],
        ["Autres itineraires", ["Ile de la Lune + secteur sud de l'Ile du Soleil + Iles flottantes.", "Secteur nord de l'Ile du Soleil + Iles flottantes.", "Secteur sud de l'Ile du Soleil, option courte et economique."]],
        ["Prix et paiement", "<strong>A partir de 80 Bs par personne.</strong><br>Vous pouvez aussi payer par carte. Consultez la disponibilite par WhatsApp."],
      ],
      button: "Acheter un billet",
    },
    services: {
      label: "Hotel",
      title: "Prestations",
      items: ["Douche chaude", "Parking", "Espaces communs", "Imprimante", "Blanchisserie", "Consigne bagages", "Table de billard", "Television", "Espace coworking"],
    },
    copacabana: [
      "Ville", "Que faire a Copacabana",
      ["Basilique et place principale", "Promenade classique dans le centre : place principale 2 de Febrero, Basilique Notre-Dame de Copacabana, Chapelle des Bougies et marche populaire. Ideal pour la culture locale, les souvenirs et les photos.", "Voir l'emplacement de la place"],
      ["Colline du Calvaire", "L'un des points de vue les plus emblematiques de Copacabana. La montee suit les stations du chemin de croix et dure 30 a 45 minutes. Ideal au lever ou au coucher du soleil.", "Voir l'emplacement du Calvaire"],
      ["Plage Blanche de Chani", "Plage tranquille pres de Copacabana, ideale pour se reposer au bord du lac Titicaca, nager, marcher, pique-niquer et prendre des photos. Apportez de l'eau, un chapeau et de la creme solaire.", "Voir l'emplacement de la Plage Blanche"],
    ],
  },
  pt: {
    meta: "Guia digital para hospedes dos hoteis Nexus em Copacabana, Bolivia.",
    gateTitle: "Escolha seu idioma",
    gateSubtitle: "Guia digital para hospedes",
    menu: [
      "Bem-vindo", "WhatsApp da recepcao", "WiFi", "Localizacao", "Emergencias",
      "Dentro do hotel", "Informacoes da estadia", "Horarios", "Cafe da manha", "Servicos", "Lavanderia", "Regras do hotel", "Check-out",
      "Extra", "Experiencias e vendas", "Passeios", "Transporte", "Restaurantes", "O que fazer em Copacabana",
      "Suporte", "Ajuda adicional", "Guarda-volumes", "Perguntas frequentes",
    ],
    common: {
      back: "Voltar ao menu principal",
      openLocation: "Abrir localizacao",
      whatsapp: "Abrir WhatsApp",
      call: "Ligar",
      contact: "Contatar",
      floatingWhatsapp: "Entrar em contato pelo WhatsApp",
    },
    reception: {
      label: "Contato",
      title: "WhatsApp da recepcao",
      text: "Escreva para pedir ajuda com seu quarto, receber informacoes locais, coordenar servicos ou avisar se vai chegar tarde.",
      whatsapp: "Abrir WhatsApp",
      call: "Ligar",
    },
    wifi: ["Conexao", "WiFi", "Selecione seu hotel e toque na senha para copia-la.", "Senha", "Copiar senha", "Senha do WiFi copiada", "Senhas WiFi disponiveis"],
    location: {
      label: "Chegada",
      title: "Localizacao",
      text: "Temos dois hoteis em Copacabana. Confira o nome da sua reserva antes de abrir a rota correta.",
      backpackers: "Use esta opcao se sua reserva indicar Backpackers. Abra a rota exata antes de sair.",
      coworking: "Use esta opcao se sua reserva for do hotel coworking.",
      open: "Abrir localizacao",
    },
    tours: {
      head: ["Experiencias", "Ilha do Sol e Ilha da Lua", "Visite dois dos destinos mais importantes do Lago Titicaca. Os barcos saem diariamente do porto de Copacabana as 09:00."],
      cards: [
        ["Rota recomendada", "Copacabana -> Ilha da Lua -> setor norte da Ilha do Sol -> Ilhas Flutuantes -> Copacabana. A experiencia mais completa: Templo das Virgens, sitios arqueologicos do norte e Ilhas Flutuantes."],
        ["Outras rotas disponiveis", ["Ilha da Lua + setor sul da Ilha do Sol + Ilhas Flutuantes.", "Setor norte da Ilha do Sol + Ilhas Flutuantes.", "Setor sul da Ilha do Sol, opcao curta e economica."]],
        ["Preco e pagamento", "<strong>A partir de 80 Bs por pessoa.</strong><br>Tambem e possivel pagar com cartao. Consulte disponibilidade pelo WhatsApp."],
      ],
      button: "Comprar bilhete",
    },
    copacabana: [
      "Cidade", "O que fazer em Copacabana",
      ["Basilica e praca principal", "Caminhada classica pelo centro: praca principal 2 de Febrero, Basilica de Nossa Senhora de Copacabana, Capela das Velas e Mercado Popular. Ideal para cultura local, lembrancas e fotos.", "Ver localizacao da praca"],
      ["Morro do Calvario", "Um dos mirantes mais emblematicos de Copacabana. A subida passa pelas estacoes da Via Sacra e leva de 30 a 45 minutos. Recomendado ao amanhecer ou ao entardecer.", "Ver localizacao do Calvario"],
      ["Praia Branca de Chani", "Praia tranquila perto de Copacabana, ideal para descansar junto ao Lago Titicaca, nadar, caminhar, fazer piquenique e tirar fotos. Leve agua, chapeu e protetor solar.", "Ver localizacao da Praia Branca"],
    ],
    faq: {
      head: ["Duvidas", "Perguntas frequentes"],
      items: [
        ["A agua da torneira e potavel?", "Nao. Recomendamos agua engarrafada. Voce pode pedir na recepcao ou comprar em lojas proximas."],
        ["Ha agua quente?", "Sim. Todos os quartos tem agua quente. Se nao funcionar corretamente, avise pelo WhatsApp ou na recepcao."],
        ["O WiFi e gratuito?", "Sim. O acesso e gratuito para todos os hospedes. A senha esta na secao WiFi."],
        ["Quais sao os horarios de check-in e check-out?", "Check-in a partir das 12:00 e check-out ate 11:00. Para entrada antecipada ou saida tardia, consulte disponibilidade."],
        ["Posso deixar minha bagagem?", "Sim. O guarda-volumes e gratuito antes do check-in e depois do check-out."],
        ["O cafe da manha esta incluido?", "Depende da sua reserva. Se estiver incluido, e servido das 8:00 as 10:00."],
        ["Oferecem lavanderia?", "Sim. Lavagem e secagem por 15 Bs/kg, com entrega estimada de 3 a 6 horas conforme a demanda."],
        ["Como posso pedir um taxi?", "Ha taxis nas pracas principais. Tambem podemos ajudar voce a solicitar um pela recepcao."],
        ["Onde posso reservar passeios?", "Pelo WhatsApp, na recepcao ou diretamente no cais."],
        ["Aceitam pagamento com cartao?", "Sim. Aceitamos cartao e dinheiro."],
        ["E permitido fumar?", "Nao e permitido fumar dentro dos quartos. Use somente as areas permitidas."],
        ["Ha horario de silencio?", "Sim. Para o descanso de todos, mantenha o ruido ao minimo entre 22:00 e 7:00."],
        ["Ha tomadas de 220V?", "Sim. Na Bolivia a voltagem e 220V. Se precisar de adaptador, consulte a recepcao."],
        ["Aceitam animais de estimacao?", "Sim. Animais de estimacao sao permitidos."],
        ["Tem estacionamento e cozinha compartilhada?", "Sim. Temos estacionamento gratuito e cozinha compartilhada para hospedes."],
        ["Precisa de ajuda?", "Escreva pelo WhatsApp ou venha a recepcao. Teremos prazer em ajudar."],
      ],
    },
  },
};

Object.entries(translationComplements).forEach(([languageCode, copy]) => {
  pageTranslations[languageCode] = {
    ...(pageTranslations[languageCode] || {}),
    ...copy,
  };
});


const elements = {
  languageGate: document.querySelector("#languageGate"),
  guideShell: document.querySelector("#top"),
  changeLanguage: document.querySelector("#changeLanguage"),
  whatsappReception: document.querySelector("#whatsappReception"),
  earlyBreakfastWhatsapp: document.querySelector("#earlyBreakfastWhatsapp"),
  laundryWhatsapp: document.querySelector("#laundryWhatsapp"),
  tourWhatsapp: document.querySelector("#tourWhatsapp"),
  privateTaxiWhatsapp: document.querySelector("#privateTaxiWhatsapp"),
  luggageWhatsapp: document.querySelector("#luggageWhatsapp"),
  floatingWhatsapp: document.querySelector("#floatingWhatsapp"),
  callReception: document.querySelector("#callReception"),
  emergencyReception: document.querySelector("#emergencyReception"),
  mapsBackpackersLink: document.querySelector("#mapsBackpackersLink"),
  mapsCoworkingLink: document.querySelector("#mapsCoworkingLink"),
  mapsPlazaLink: document.querySelector("#mapsPlazaLink"),
  mapsCalvarioLink: document.querySelector("#mapsCalvarioLink"),
  mapsChaniLink: document.querySelector("#mapsChaniLink"),
  wifiNetworks: document.querySelector("#wifiNetworks"),
  copyToast: document.querySelector("#copyToast"),
};

function setText(selector, text) {
  const element = document.querySelector(selector);

  if (element && text !== undefined) {
    element.textContent = text;
  }
}

function setHtml(selector, html) {
  const element = document.querySelector(selector);

  if (element && html !== undefined) {
    element.innerHTML = html;
  }
}

function setControlText(selector, text) {
  const element = document.querySelector(selector);

  if (!element || text === undefined) {
    return;
  }

  const icon = element.querySelector("i");
  element.textContent = "";

  if (icon) {
    element.appendChild(icon);
    element.appendChild(document.createTextNode(" "));
  }

  element.appendChild(document.createTextNode(text));
}

function renderDetailCards(selector, cards) {
  const container = document.querySelector(selector);

  if (!container || !cards) {
    return;
  }

  container.innerHTML = cards
    .map(([title, content]) => {
      const body = Array.isArray(content)
        ? `<ul class="compact-list">${content.map((item) => `<li>${item}</li>`).join("")}</ul>`
        : `<p>${content}</p>`;

      return `<div class="service-detail"><h3>${title}</h3>${body}</div>`;
    })
    .join("");
}

function renderFeatureList(selector, items, iconClasses) {
  const list = document.querySelector(selector);

  if (!list || !items) {
    return;
  }

  list.innerHTML = items
    .map((item, index) => `<li><i class="${iconClasses[index]}" aria-hidden="true"></i>${item}</li>`)
    .join("");
}

function renderPlainList(selector, items) {
  const list = document.querySelector(selector);

  if (!list || !items) {
    return;
  }

  list.innerHTML = items.map((item) => `<li>${item}</li>`).join("");
}

function renderFaq(items) {
  const list = document.querySelector("#faq .faq-list");

  if (!list || !items) {
    return;
  }

  list.innerHTML = items
    .map(([question, answer]) => `<div class="faq-item"><h3>${question}</h3><p>${answer}</p></div>`)
    .join("");
}

function applyTranslations(languageCode) {
  const copy = pageTranslations[languageCode];

  if (!copy) {
    return;
  }

  document.querySelector("meta[name='description']")?.setAttribute("content", copy.meta);
  setText("#languageGateTitle", copy.gateTitle);
  setText(".language-card__brand > p:last-child", copy.gateSubtitle);
  setText(".hero__content .eyebrow", copy.hero[0]);
  setText(".hero__subtitle", copy.hero[1]);
  setControlText("#changeLanguage", copy.hero[2]);

  const menuBindings = [
    [".action-group--primary .section-label", copy.menu[0]],
    ['[data-scroll-target="reception"] span', copy.menu[1]],
    ['[data-scroll-target="wifi"] span', copy.menu[2]],
    ['[data-scroll-target="location"] span', copy.menu[3]],
    ['[data-scroll-target="emergency"] span', copy.menu[4]],
    [".action-group:nth-of-type(2) .section-label", copy.menu[5]],
    [".action-group:nth-of-type(2) h2", copy.menu[6]],
    ['[data-scroll-target="schedule"] span', copy.menu[7]],
    ['[data-scroll-target="breakfast"] span', copy.menu[8]],
    ['[data-scroll-target="services"] span', copy.menu[9]],
    ['[data-scroll-target="laundry"] span', copy.menu[10]],
    ['[data-scroll-target="rules"] span', copy.menu[11]],
    ['[data-scroll-target="checkout"] span', copy.menu[12]],
    [".action-group:nth-of-type(3) .section-label", copy.menu[13]],
    [".action-group:nth-of-type(3) h2", copy.menu[14]],
    ['[data-scroll-target="tours"] span', copy.menu[15]],
    ['[data-scroll-target="transport"] span', copy.menu[16]],
    ['[data-scroll-target="restaurants"] span', copy.menu[17]],
    ['[data-scroll-target="copacabana"] span', copy.menu[18]],
    [".action-group:nth-of-type(4) .section-label", copy.menu[19]],
    [".action-group:nth-of-type(4) h2", copy.menu[20]],
    ['[data-scroll-target="luggage"] span', copy.menu[21]],
    ['[data-scroll-target="faq"] span', copy.menu[22]],
  ];

  menuBindings.forEach(([selector, text]) => setText(selector, text));
  document.querySelectorAll(".return-menu").forEach((button) => {
    const icon = button.querySelector("i");
    button.textContent = "";
    if (icon) {
      button.appendChild(icon);
      button.appendChild(document.createTextNode(" "));
    }
    button.appendChild(document.createTextNode(copy.common.back));
  });

  setText(".welcome-card .section-label", copy.welcome[0]);
  setText(".welcome-card h2", copy.welcome[1]);
  setText(".welcome-card > p", copy.welcome[2]);

  setText("#reception .section-label", copy.reception.label);
  setText("#reception h2", copy.reception.title);
  setText("#reception .card-copy", copy.reception.text);
  setControlText("#whatsappReception", copy.reception.whatsapp);
  setControlText("#callReception", copy.reception.call);

  setText("#wifi .section-label", copy.wifi[0]);
  setText("#wifi h2", copy.wifi[1]);
  setText("#wifi .card-copy", copy.wifi[2]);
  setText("#copyToast", copy.wifi[5]);
  elements.wifiNetworks?.setAttribute("aria-label", copy.wifi[6]);

  setText("#location .section-label", copy.location.label);
  setText("#location h2", copy.location.title);
  setText("#location .card-copy", copy.location.text);
  setText("#location .location-option:nth-child(1) p", copy.location.backpackers);
  setText("#location .location-option:nth-child(2) p", copy.location.coworking);
  setControlText("#mapsBackpackersLink", copy.location.open);
  setControlText("#mapsCoworkingLink", copy.location.open);

  setText("#emergency .section-label", copy.emergency.label);
  setText("#emergency h2", copy.emergency.title);
  setText("#emergency .emergency-grid a:nth-child(1) span", copy.emergency.police);
  setText("#emergency .emergency-grid a:nth-child(2) span", copy.emergency.medical);
  setText("#emergency .emergency-grid a:nth-child(3) span", copy.emergency.reception);
  setText("#emergency .emergency-grid a:nth-child(3) strong", copy.emergency.contact);

  setText("#schedule .section-label", copy.schedule.label);
  setText("#schedule h2", copy.schedule.title);
  ["checkIn", "checkOut", "breakfast", "reception"].forEach((key, index) => {
    setText(`#schedule .data-list div:nth-child(${index + 1}) span`, copy.schedule[key]);
  });

  setText("#breakfast .section-label", copy.breakfast.head[0]);
  setText("#breakfast h2", copy.breakfast.head[1]);
  setText("#breakfast .card-copy", copy.breakfast.head[2]);
  renderDetailCards("#breakfast .breakfast-details", copy.breakfast.cards);
  document.querySelectorAll("#breakfast .service-detail").forEach((card) => {
    card.classList.replace("service-detail", "breakfast-detail");
  });
  setControlText("#earlyBreakfastWhatsapp", copy.breakfast.earlyButton);

  setText("#services .section-label", copy.services.label);
  setText("#services h2", copy.services.title);
  renderFeatureList("#services .feature-list", copy.services.items, [
    "fa-solid fa-shower",
    "fa-solid fa-square-parking",
    "fa-solid fa-couch",
    "fa-solid fa-print",
    "fa-solid fa-shirt",
    "fa-solid fa-suitcase-rolling",
    "fa-solid fa-table-cells-large",
    "fa-solid fa-tv",
    "fa-solid fa-laptop",
  ]);

  setText("#rules .section-label", copy.rules.label);
  setText("#rules h2", copy.rules.title);
  renderPlainList("#rules .rule-list", copy.rules.items);

  setText("#checkout .section-label", copy.checkout.label);
  setText("#checkout h2", copy.checkout.title);
  setText("#checkout .data-list div:nth-child(1) span", copy.checkout.limit);
  setText("#checkout .data-list div:nth-child(2) span", copy.checkout.key);
  setText("#checkout .data-list div:nth-child(2) strong", copy.checkout.keyValue);
  setText("#checkout .data-list div:nth-child(3) span", copy.checkout.late);
  setText("#checkout .data-list div:nth-child(3) strong", copy.checkout.lateValue);

  setText("#tours .section-label", copy.tours.head[0]);
  setText("#tours h2", copy.tours.head[1]);
  setText("#tours .card-copy", copy.tours.head[2]);
  renderDetailCards("#tours .service-details", copy.tours.cards);
  setControlText("#tourWhatsapp", copy.tours.button);

  setText("#transport .section-label", copy.transport.head[0]);
  setText("#transport h2", copy.transport.head[1]);
  setText("#transport .card-copy", copy.transport.head[2]);
  renderDetailCards("#transport .service-details", copy.transport.cards);
  setControlText("#privateTaxiWhatsapp", copy.transport.button);

  setText("#restaurants .section-label", copy.restaurants.head[0]);
  setText("#restaurants h2", copy.restaurants.head[1]);
  setText("#restaurants .card-copy", copy.restaurants.head[2]);
  renderDetailCards("#restaurants .service-details", copy.restaurants.cards);

  setText("#copacabana .section-label", copy.copacabana[0]);
  setText("#copacabana h2", copy.copacabana[1]);
  [3, 4, 5].forEach((childIndex, itemIndex) => {
    const item = copy.copacabana[itemIndex + 2];
    setText(`#copacabana .stacked-items div:nth-child(${itemIndex + 1}) h3`, item[0]);
    setText(`#copacabana .stacked-items div:nth-child(${itemIndex + 1}) p`, item[1]);
  });
  setControlText("#mapsPlazaLink", copy.copacabana[2][2]);
  setControlText("#mapsCalvarioLink", copy.copacabana[3][2]);
  setControlText("#mapsChaniLink", copy.copacabana[4][2]);

  setText("#laundry .section-label", copy.laundry.head[0]);
  setText("#laundry h2", copy.laundry.head[1]);
  setText("#laundry .card-copy", copy.laundry.head[2]);
  renderDetailCards("#laundry .service-details", copy.laundry.cards);
  setControlText("#laundryWhatsapp", copy.laundry.button);

  setText("#luggage .section-label", copy.luggage.head[0]);
  setText("#luggage h2", copy.luggage.head[1]);
  setText("#luggage .card-copy", copy.luggage.head[2]);
  renderDetailCards("#luggage .service-details", copy.luggage.cards);
  setControlText("#luggageWhatsapp", copy.luggage.button);

  setText("#faq .section-label", copy.faq.head[0]);
  setText("#faq h2", copy.faq.head[1]);
  renderFaq(copy.faq.items);

  setText(".site-footer p:nth-child(2)", copy.footer);
  elements.floatingWhatsapp?.setAttribute("aria-label", copy.common.floatingWhatsapp);
}

function getSavedLanguage() {
  try {
    const savedLanguage = localStorage.getItem(languageStorageKey);
    return languageOptions[savedLanguage] ? savedLanguage : null;
  } catch (error) {
    return null;
  }
}

function showLanguageGate() {
  elements.languageGate?.classList.remove("is-hidden");
  elements.guideShell?.classList.add("is-hidden");
}

function showGuide() {
  elements.languageGate?.classList.add("is-hidden");
  elements.guideShell?.classList.remove("is-hidden");
}

function setLanguage(languageCode) {
  const language = languageOptions[languageCode];

  if (!language) {
    return;
  }

  activeLanguageCode = languageCode;

  try {
    localStorage.setItem(languageStorageKey, languageCode);
  } catch (error) {
    // Si el navegador bloquea localStorage, la seleccion funciona solo en la sesion actual.
  }

  document.documentElement.lang = language.htmlLang;

  applyTranslations(languageCode);
  showGuide();
  applyConfig();
}

function setupLanguageGate() {
  document.querySelectorAll("[data-language]").forEach((button) => {
    button.addEventListener("click", () => {
      setLanguage(button.dataset.language);
    });
  });

  elements.changeLanguage?.addEventListener("click", () => {
    showLanguageGate();
    elements.languageGate?.scrollIntoView({ behavior: "smooth", block: "start" });
  });

  const savedLanguage = getSavedLanguage();

  if (savedLanguage) {
    setLanguage(savedLanguage);
  } else {
    document.documentElement.lang = "es";
    showLanguageGate();
  }
}

function buildWhatsappUrl(number, message) {
  const cleanNumber = number.replace(/\D/g, "");
  return `https://wa.me/${cleanNumber}?text=${encodeURIComponent(message)}`;
}

function applyConfig() {
  const localizedMessages = pageTranslations[activeLanguageCode]?.messages;
  const whatsappUrl = buildWhatsappUrl(
    hotelConfig.whatsappNumber,
    localizedMessages?.help || hotelConfig.whatsappMessage,
  );

  elements.whatsappReception.href = whatsappUrl;
  elements.earlyBreakfastWhatsapp.href = buildWhatsappUrl(
    hotelConfig.whatsappNumber,
    localizedMessages?.earlyBreakfast || hotelConfig.earlyBreakfastMessage,
  );
  elements.laundryWhatsapp.href = buildWhatsappUrl(
    hotelConfig.whatsappNumber,
    localizedMessages?.laundry || hotelConfig.laundryMessage,
  );
  elements.tourWhatsapp.href = buildWhatsappUrl(
    hotelConfig.whatsappNumber,
    localizedMessages?.tour || hotelConfig.tourMessage,
  );
  elements.privateTaxiWhatsapp.href = buildWhatsappUrl(
    hotelConfig.whatsappNumber,
    localizedMessages?.privateTaxi || hotelConfig.privateTaxiMessage,
  );
  elements.luggageWhatsapp.href = buildWhatsappUrl(
    hotelConfig.whatsappNumber,
    localizedMessages?.luggage || hotelConfig.luggageMessage,
  );
  elements.floatingWhatsapp.href = whatsappUrl;
  elements.emergencyReception.href = whatsappUrl;
  elements.callReception.href = `tel:${hotelConfig.phoneNumber.replace(/\s/g, "")}`;
  elements.mapsBackpackersLink.href = hotelConfig.googleMapsBackpackersUrl;
  elements.mapsCoworkingLink.href = hotelConfig.googleMapsCoworkingUrl;
  elements.mapsPlazaLink.href = hotelConfig.googleMapsPlazaUrl;
  elements.mapsCalvarioLink.href = hotelConfig.googleMapsCalvarioUrl;
  elements.mapsChaniLink.href = hotelConfig.googleMapsChaniUrl;
  elements.wifiNetworks.innerHTML = hotelConfig.wifiPasswords
    .map((item) => `
      <button class="wifi-network-item" type="button" data-wifi-password="${item.password}">
        <span>${item.label}</span>
        <strong>${item.password}</strong>
        <i class="fa-regular fa-copy" aria-hidden="true"></i>
      </button>
    `)
    .join("");
}

function showToast() {
  elements.copyToast.classList.add("is-visible");
  window.setTimeout(() => {
    elements.copyToast.classList.remove("is-visible");
  }, 2400);
}

async function copyTextToClipboard(text) {
  try {
    await navigator.clipboard.writeText(text);
    showToast();
  } catch (error) {
    // Respaldo para navegadores antiguos o contextos sin permisos de clipboard.
    const temporaryInput = document.createElement("textarea");
    temporaryInput.value = text;
    temporaryInput.setAttribute("readonly", "");
    temporaryInput.style.position = "absolute";
    temporaryInput.style.left = "-9999px";
    document.body.appendChild(temporaryInput);
    temporaryInput.select();
    document.execCommand("copy");
    document.body.removeChild(temporaryInput);
    showToast();
  }
}

function setupWifiCopy() {
  elements.wifiNetworks?.addEventListener("click", (event) => {
    const passwordButton = event.target.closest("[data-wifi-password]");

    if (!passwordButton) {
      return;
    }

    copyTextToClipboard(passwordButton.dataset.wifiPassword);
  });
}

function setupSmoothScroll() {
  document.querySelectorAll("[data-scroll-target]").forEach((trigger) => {
    trigger.addEventListener("click", () => {
      const target = document.getElementById(trigger.dataset.scrollTarget);
      target?.scrollIntoView({ behavior: "smooth", block: "start" });
    });
  });
}

function setupAccordions() {
  document.querySelectorAll(".accordion-trigger").forEach((trigger) => {
    const panel = trigger.nextElementSibling;

    trigger.addEventListener("click", () => {
      const isExpanded = trigger.getAttribute("aria-expanded") === "true";
      trigger.setAttribute("aria-expanded", String(!isExpanded));
      panel.hidden = isExpanded;
    });
  });
}

function init() {
  setupLanguageGate();
  applyConfig();
  setupSmoothScroll();
  setupAccordions();
  setupWifiCopy();
}

init();
