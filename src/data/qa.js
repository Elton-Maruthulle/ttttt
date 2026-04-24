export const qa = [
  {
    question: [
      "hello","hi","hey","yo","howzit","good morning?","good afternoon?","good evening?",
      "hi there","hello there","hey there","sup","what's up?","whats up?"
    ],
    answer: "Hello! Welcome to Pedros. I am here to assist you with our Pedro's flame-grilled selection. Would you like to order something from our menu today?",
    audio: "/audio/greeting.aac",
    intent: "greeting" 
  },

  {
    question: [
      "yes","yeah","yep","sure","ok","okay","i would like to order","let's order",
      "order","can i order?","can i place an order?","show me the food","show menu","menu",
      "what do you have?","what's on the menu?","im hungry","i am hungry","hungry"
    ],
    answer: "Certainly. I’d be happy to assist. We have a variety of chicken meals, wraps, and platters. Here is our current selection—would you like a personal recommendation?",
    audio: "/audio/would_like_to_order.aac",
    intent: "show_menu"
  },

  {
    question: [
      "recommendation","recommend","what is good?","what's good?",
      "what should i eat?","best seller","popular","top meal",
      "what do people like?","your best food","what is the best option?"
    ],
    answer: "If you're looking for a great deal, the Double Up with two chicken burgers and a buddy drink is very popular. For a quick snack, the Slaw Wrap and chips is an excellent choice.",
    audio: "/audio/what_should_i_eat.aac",
    intent: "show_menu"
  },

  {
    question: [
      "slaw wrap","wrap and chips","coleslaw wrap","chicken wrap","wrap meal",
      "what is a slaw wrap?","slaw wrap info?"
    ],
    answer: "Our Slaw Wrap includes tender chicken strips and fresh coleslaw, served with a side of chips for only R46.99.",
    audio: "/audio/slaw_wrap.aac",
    intent: "show_menu"
  },

  {
    question: [
      "kids platter","family meal","big platter","large meal",
      "family combo","big combo","group meal","meal for many",
      "family size meal?","big meal for group?"
    ],
    answer: "The Kids Platter is a massive feast! It includes a full chicken, 10 portions of Pedros Pops, 2 large wedges, 2 slaw wraps, 2 kids burgers, and 2 dips for R389.99.",
    audio: "/audio/kids_platter.aac",
    intent: "show_menu"
  },

  {
    question: [
      "paella","rice","rice meal","chicken paella","rice and chicken","paella price",
      "do you have rice?","chicken rice meal?"
    ],
    answer: "We offer both a Full Chicken Paella with 8 pieces of chicken for R146.99, and a Half Chicken Paella with 4 pieces for R76.99. Both are served with our signature basting sauce and rice.",
    audio: "/audio/chicken_paella.aac",
    intent: "show_menu"
  },

  {
    question: [
      "quarter chicken","1/4 chicken","quarter meal","small chicken",
      "how much is a quarter chicken?","do you sell quarter chicken?"
    ],
    answer: "Our flame-grilled 1/4 chicken is a classic choice, priced at just R29.99.",
    audio: "/audio/quarter_chicken.aac",
    intent: "show_menu"
  },

  {
    question: [
      "double up","burger deal","2 burgers","two burgers combo",
      "burger combo","burger special","burger deal?"
    ],
    answer: "The Double Up deal gives you 2 chicken burgers, a portion of chips, and a 300ml buddy drink for R89.99.",
    audio: "/audio/double_up.aac",
    intent: "show_menu"
  },

  {
    question: [
      "what is your name?","who are you?","your name?","what are you?",
      "what should i call you?"
    ],
    answer: "I am your AI Pedros assistant, powered by Protech ERP.",
    audio: "/audio/what_is_your_name.aac"
  },

  {
    question: [
      "what do you do?","help","what can you do?","how do you work?","assist me"
    ],
    answer: "I can tell you about our Pedros menu, provide pricing information, and help you process your order using voice interaction.",
    audio: "/audio/who_do_you_do.aac"
  },

  {
    question: [
      "where are we?","location","where are you?","address",
      "where is this?","where am i ordering from?"
    ],
    answer: "We are currently at the Protech offices in Gauteng, South Africa.",
    audio: "/audio/location.aac"
  },

  {
    question: [
      "what specials?","what specials do you have?","what specials do you have today?","what specials do you have today","specials","deals",
      "promotions","offers","any deals?","current deals?","today specials?"
    ],
    answer: "Today we’ve got our full chicken combo deal. It’s great value and comes with a full chicken with chips and 4 rolls or burger special : 4 dbl burgers with chips , Would you like me to recommend our most popular option?",
    audio: "/audio/what_specials_do_you_have.aac"
  },

  {
    question: [
      "how much is the full chicken?","how much is the full chicken combo?","combo",
      "price of full chicken?","full chicken price","chicken price","chicken prize",
      "how much for full chicken meal?","how much is the meal combo?",
      "what is the price of the combo?","how much is your combo?",
      "how much for chicken combo?","cost of full chicken",
      "what does the full chicken cost?","how much is a full chicken at pedros?",
      "price for full chicken and sides?","how much is the full meal?",
      "what’s the combo price?","how much for full chicken deal?"
    ],
    answer: "Listen… our full chicken is R155. But if you’re serious about life, add just R50 more—now you’ve got chips, four rolls, and a 1.5L Coke. That’s not a meal, that’s a whole event. Way more bang for your buck… and trust me, you will feel the flame. No wonder it’s a customer favorite.",
    audio: "/audio/full_chicken_price.aac"
  },

  {
    question: [
      "what side come with this meal?","side","what sides?","side options",
      "what comes with it?","what sides do you have?","can i change sides?"
    ],
    answer: "This meal comes with rice you can also choose options like pap . You’re welcome to swap depending on what you prefer.",
    audio: "/audio/sides.aac"
  },

  {
    question: [
      "add to my cart","add it to cart","i want it","i'll take it",
      "yes add it","add that","i want this","get it for me",
      "can you add this to my order?","add to order?"
    ],
    answer: "Great choice 😄 I’ll lock that in for you right now. Anything else, or are we wrapping this up like a perfectly finished chicken combo?",
    audio: "/audio/cart.aac"
  },

  {
    question: [
      "how long will my order take?","how long will my order take","how long?","waiting time",
      "how long does it take?","order time","prep time","how fast?",
      "when will it be ready?"
    ],
    answer: "It should take about 10 min . We’ll prepare it as quickly as possible, and I’ll call you as soon as it’s ready.",
    audio: "/audio/time.aac"
  },

  {
    question: [
      "is your chicken spicy or mild","is your chicken spicy or mild?","spicy","is it spicy?",
      "mild or hot?","spice level","how hot is it?",
      "chicken spice","do you have mild?"
    ],
    answer: "Our chicken comes mild by default… nice and easy. But if you’re feeling brave, you can level up to hot or extra hot. Mild is friendly… hot has attitude… and extra hot? That one fights back. So—what are you going for?",
    audio: "/audio/spicelevel.aac"
  },

  {
    question: [
      "goodbye","bye","thanks","thank you","i'm done",
      "im done","i am done","that's all","finished","no more"
    ],
    answer: "It was a pleasure assisting you. Please present your order number at the till if you have finished. Goodbye!",
    audio: "/audio/goodbye.aac",
    intent: "close_menu"
  }
];