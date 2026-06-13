import { CategoryId } from "./categories";
import { hashString, slugify, seededInt } from "@/lib/hash";

export interface Question {
  id: string;
  slug: string;
  category: CategoryId;
  optionA: string;
  optionB: string;
  votesA: number;
  votesB: number;
  spicy: boolean;
}

/** [optionA, optionB, spicy?] */
type RawQuestion = [string, string, boolean?];

const RAW: Record<CategoryId, RawQuestion[]> = {
  funny: [
    ["Sneeze glitter for the rest of your life", "Hiccup confetti for the rest of your life"],
    ["Have fingers that are tiny bananas", "Have toes that are tiny pickles"],
    ["Always talk in rhymes", "Always talk in a whisper"],
    ["Own a tiny dragon that only breathes smoke rings", "Own a tiny unicorn that only farts rainbows"],
    ["Wear clown shoes forever", "Wear a clown nose forever"],
    ["Be famous for a dance move you hate", "Be famous for a laugh that sounds ridiculous"],
    ["Have a fanfare play every time you open a door", "Have a 'boing' sound play every time you take a step"],
    ["Have spaghetti for hair", "Have grapes for eyeballs"],
    ["Be unable to stop singing your thoughts out loud", "Be unable to stop whispering your thoughts out loud"],
    ["Have a personal theme song play when you enter a room", "Have a laugh track follow you everywhere"],
    ["Always smell like fresh popcorn", "Always smell like a brand new car"],
    ["Sweat maple syrup", "Cry chocolate milk"],
    ["Have a cartoon thought bubble above your head, visible to everyone", "Have subtitles appear under you for everything you say"],
    ["Be the world's worst stand-up comedian but everyone loves you anyway", "Be the world's best comedian but no one ever claps"],
    ["Fart loudly every time you laugh", "Burp the entire alphabet every time you're nervous"],
    ["Have a butler who is a talking goat", "Have a personal chef who is a raccoon with a Michelin star"],
    ["Wake up every day as a different cartoon character", "Fall asleep every night as your childhood pet"],
    ["Have hiccups that summon confetti cannons", "Have sneezes that turn your hair a random color"],
    ["Be 2 feet taller, but only on Tuesdays", "Be invisible, but only on Mondays"],
    ["Always walk in slow motion with dramatic music playing", "Always have a dramatic echo when you talk"],
    ["Have a tail that wags when you're happy", "Have ears that perk up like a dog's when you're surprised"],
    ["Communicate only through interpretive dance for a full day", "Communicate only through emojis for a full week"],
    ["Have your phone autocorrect everything into puns", "Have your assistant narrate your life like a nature documentary"],
    ["Be gently chased by a flock of overly affectionate geese", "Be followed everywhere by a marching band that only plays when you're embarrassed"],
    ["Accidentally become a meme for something silly you did", "Accidentally go viral for crying at a sad commercial"],
    ["Have your laugh sound exactly like a dolphin", "Have your sneeze sound exactly like a car horn"],
    ["Be unable to whisper, ever", "Be unable to run, only able to skip everywhere"],
    ["Have a permanent eyebrow raise that makes everything you say sound sarcastic", "Have a permanent smile that makes everything you say sound cheerful, even bad news"],
    ["Get the hiccups every time someone says your name", "Sneeze every time someone compliments you"],
    ["Have your stomach growl so loud it sounds like words", "Have your yawns sound like a dramatic movie roar"],
  ],
  dark: [
    ["Know the exact date of your own death", "Know the exact date of death of everyone you love"],
    ["Be forgotten by everyone the moment you die", "Be remembered forever, but only for your worst mistake", true],
    ["Relive your worst memory on a loop for one year", "Permanently forget your single best memory", true],
    ["Bring back one deceased loved one, knowing they'd be slightly different", "Never lose anyone you love again, but never make new memories with them"],
    ["Find out your best friend has been lying to you for years", "Find out you've been lying to yourself about something important", true],
    ["Be trapped in a room with your biggest fear for one hour", "Be trapped in a room with your worst enemy for one full day"],
    ["Know exactly how every relationship in your life will end", "Never know for certain if anyone truly loves you", true],
    ["Always be the one who decides who gets help first in an emergency", "Never be able to help anyone in an emergency, even if you want to", true],
    ["Discover your entire life has been a simulation", "Discover everyone else's life is a simulation, but yours is real"],
    ["Lose all your memories from the past five years", "Lose the ability to form any new memories from now on", true],
    ["Be the very last person on Earth", "Be surrounded by people who, you learn, don't actually exist", true],
    ["Relive your most embarrassing moment every time you fall asleep", "Relive your scariest moment every time you wake up", true],
    ["Know exactly what everyone secretly thinks of you", "Have everyone know exactly what you secretly think of them", true],
    ["Give up one year of your life to save a stranger's life", "Gain one extra year of life, taken from a random stranger's", true],
    ["Be cursed to always tell the truth, no matter the cost", "Be cursed to never be believed, even when telling the truth"],
    ["Discover your reflection has its own consciousness", "Discover your shadow has its own consciousness", true],
    ["Choose one person to vanish from existence completely, with no memory of them left anywhere", "Lose one random memory of your own, every single day", true],
    ["Live a flawless life inside a simulation, never knowing it's fake", "Live a hard but completely real life, always aware it's real"],
    ["Be haunted by a ghost that only you can see", "Be haunted by a ghost that everyone can see except you", true],
    ["Know the worst thing that will ever happen to you, in advance", "Know the best thing that will ever happen to you, but nothing that follows", true],
    ["Never be able to cry again, for the rest of your life", "Never be able to laugh again, for the rest of your life"],
    ["Have your darkest secret revealed to your entire family", "Have your darkest secret revealed to a crowd of strangers, forever anonymous to them", true],
    ["Read minds, but hear every cruel thought people have about you", "See the future, but only the tragedies that are coming", true],
    ["Spend eternity completely alone, but at total peace", "Spend eternity with everyone you love, but in constant conflict", true],
    ["Wake up tomorrow with no memory of who you are", "Wake up tomorrow and find that no one remembers who you are", true],
    ["Be able to feel everyone's pain as your own for a day", "Be unable to feel any emotion, including your own, for a year", true],
    ["Know precisely how much time you have left to live", "Live forever, but watch everyone you love grow old and pass away", true],
    ["Be guilty of something but never get caught", "Be innocent but never be able to prove it", true],
    ["Have one true memory of yours be permanently erased from everyone who shares it", "Have one false memory implanted in everyone who knows you", true],
    ["Trade your sense of time so a year always feels like a day", "Trade your sense of time so a day always feels like a year", true],
  ],
  deep: [
    ["Know the meaning of life, but be unable to ever explain it to anyone", "Never know it, but be able to convincingly explain it to everyone else"],
    ["Live 1,000 years watching the world slowly change", "Live 30 years but make a massive, lasting impact"],
    ["Have unlimited knowledge, but no one to share it with", "Have unlimited friends, but be limited in what you can ever learn"],
    ["Be able to undo your past mistakes", "Be able to guarantee your future successes"],
    ["Experience one moment of truly unconditional love", "Experience a lifetime of calm, steady contentment"],
    ["Know for certain there's an afterlife", "Not know, but feel completely at peace either way"],
    ["Save a million strangers, but lose all memories of your loved ones", "Keep every memory, knowing those strangers will face a tragedy"],
    ["Always know the 'right' choice, but never feel certain about it", "Always feel certain about your choices, even when you're wrong"],
    ["Be the smartest person alive, but deeply misunderstood", "Be an average person, but deeply understood by those close to you"],
    ["Have your life's entire purpose revealed to you today", "Spend your whole life slowly discovering your purpose yourself"],
    ["Be able to instantly forgive anyone, no matter what they did", "Be instantly forgiven by everyone you've ever wronged"],
    ["Achieve everything you've ever wanted, then lose all motivation to want anything new", "Never achieve your single biggest goal, but always have something to strive for"],
    ["Know exactly how much time you have left", "Not know, and live fully without that knowledge weighing on you"],
    ["Be remembered by history for one sentence, written by you", "Be remembered by history for one sentence, written by someone else"],
    ["Have every question you've ever had answered, instantly", "Have every wish you've ever made come true, eventually"],
    ["Live in a world where no one can lie", "Live in a world where no one ever feels pain"],
    ["Trade ten years of your life to permanently fix one global problem", "Keep your full lifespan, but that problem slowly worsens every year you're alive"],
    ["Know exactly how you'll be judged for your life's choices", "Live with no concept of being judged at all, by anyone"],
    ["Be infinitely wise, but feel almost nothing emotionally", "Feel everything deeply, but understand very little"],
    ["Be the anonymous reason for someone's greatest joy", "Be publicly thanked and celebrated for something you didn't really do"],
    ["Live a life with zero regrets, but also zero personal growth", "Live a life full of regrets that ultimately shaped who you became"],
    ["Understand every language on Earth, but never be able to travel", "Travel anywhere in the world, but never understand a word spoken"],
    ["Have infinite patience in every situation", "Have infinite courage in every situation"],
    ["Know exactly what happens after you die", "Know exactly what would have happened if you'd made different choices in life"],
    ["Carry a secret forever that protects someone you love", "Reveal a truth that's freeing for you, but hurts someone you love"],
    ["Be given total freedom but no guidance", "Be given perfect guidance but no freedom"],
    ["Have your potential fully realized, but never recognized by others", "Be widely recognized for potential you never actually reach"],
    ["Spend your life chasing a dream that's almost impossible", "Spend your life content with a dream that's easily achievable"],
    ["Know that you matter to the universe, but not how", "Know exactly how you matter to the universe, but it's smaller than you hoped"],
    ["Live exactly the life you were meant to live, but never know it", "Live a life you chose for yourself, but always wonder 'what if'"],
  ],
  superpowers: [
    ["Fly, but only ever 3 feet off the ground", "Be invisible, but only when no one is looking at you anyway"],
    ["Read the minds of animals", "Talk to plants, but they're always complaining"],
    ["Teleport anywhere, but always arrive 10 seconds later than planned", "Time travel, but only ever 5 minutes into the past"],
    ["Have super strength, but only in your pinky finger", "Have super speed, but only while sneezing"],
    ["Shoot fire from one hand", "Shoot ice from the other hand, but never both at once"],
    ["Turn invisible, but your clothes stay completely visible", "Turn into any animal, but keep your human voice"],
    ["Have X-ray vision that's always switched on", "Have super hearing, but you hear absolutely everything at once"],
    ["Control the weather, but only within a 5-block radius of yourself", "Control time, but only for yourself, never for the world around you"],
    ["Heal instantly from any wound, but feel the pain twice as intensely", "Never feel physical pain, but wounds heal at a normal speed"],
    ["Breathe underwater indefinitely", "Breathe in the vacuum of space indefinitely"],
    ["Shapeshift into anyone, but always keep your own voice", "Shapeshift your voice into anyone, but always keep your own face"],
    ["Have telekinesis, but only on objects lighter than a feather", "Have super strength, but only for lifting things, never pushing or pulling"],
    ["Grow to 100 feet tall for one minute every day", "Shrink to the size of an ant for one hour every day"],
    ["Have wings that you can never retract", "Have gills that you can never turn off"],
    ["Control electricity, but it constantly drains your phone battery", "Control fire, but it sets off every smoke alarm you walk past"],
    ["Be permanently 10% smarter than you are now", "Be permanently 10% luckier than you are now"],
    ["Undo any single event from your past, just once", "See any single moment of your future, just once"],
    ["Talk to the dead, but they only ever want to complain about the weather", "Talk to your future self, but they only speak in vague riddles"],
    ["Freeze time for everyone but yourself, for one hour a day", "Speed up time for everyone but yourself, for one hour a day"],
    ["Have a superpower that only activates when you're embarrassed", "Have a superpower that only activates while you're asleep"],
    ["Temporarily copy any superpower you witness, for 24 hours", "Be given one random superpower every day, chosen for you"],
    ["Be able to communicate with machines", "Be able to communicate with insects"],
    ["Have incredible night vision, but be blinded by any bright light", "Have incredible hearing, but be deafened by any loud noise"],
    ["Control gravity in your immediate surroundings", "Control magnetism in your immediate surroundings"],
    ["Have a sidekick who is a talking dog", "Be the sidekick to a hero whose sidekick is a talking cat"],
    ["Have the power to make anyone laugh, on command", "Have the power to make anyone tell the truth, on command"],
    ["Be able to talk to your past self for one minute, once", "Be able to talk to your future self for one minute, once"],
    ["Have a force field that blocks all physical attacks but not words", "Have a force field that blocks all sound but not physical attacks"],
    ["Be able to fly at the speed of a bicycle", "Be able to run at the speed of a car, but only in a straight line"],
    ["Have a power that only works in front of strangers", "Have a power that only works in front of people who know you"],
  ],
  gross: [
    ["Step in chewing gum barefoot", "Step in something wet while wearing socks", true],
    ["Find a long hair in your food after eating half of it", "Find out a hair was in your food the whole meal, right after finishing it", true],
    ["Sneeze with your mouth full of food", "Have someone else sneeze directly onto your plate", true],
    ["Smell your own bad breath all day, every day", "Smell everyone else's bad breath all day, every day", true],
    ["Eat a full spoonful of warm mayonnaise", "Eat a full spoonful of warm mustard", true],
    ["Have to pop everyone's pimples for a living", "Have everyone else pop your pimples, in public", true],
    ["Accidentally swallow a live bug right now", "Knowingly eat a cooked bug for $100", true],
    ["Sit in a wet swimsuit for an entire car ride", "Wear wet socks for an entire work day", true],
    ["Bite directly into a worm hiding in an apple", "Find out, after finishing the apple, that half a worm is missing", true],
    ["Have permanently sweaty palms", "Have permanently sweaty feet", true],
    ["Deep clean a stranger's bathroom, alone", "Have a stranger deep clean your bathroom while you watch awkwardly", true],
    ["Drink a glass of milk that's one day past expiration", "Eat a slice of bread with the moldy part cut off", true],
    ["Have food stuck in your teeth for an entire first date, unnoticed", "Have spinach visibly in your teeth during an entire job interview", true],
    ["Share a toothbrush with a stranger, once", "Share a pillow with a stranger, for one night", true],
    ["Smell every guest's shoes before they enter your home", "Have every guest smell your shoes before they enter", true],
    ["Get a wedgie that lasts an entire workday", "Have your shoelace come untied constantly and you can never fix it", true],
    ["Accidentally send a gross photo to your boss", "Have your boss accidentally send one to you", true],
    ["Lick a public doorknob", "Sit bare-skinned on a public toilet seat with no toilet paper available", true],
    ["Walk face-first through a spiderweb", "Walk through a thick cloud of gnats", true],
    ["Have toe jam that smells exactly like strong cheese", "Have breath that smells exactly like that same cheese, permanently", true],
    ["Pop a large blister in front of a group of people", "Have someone else pop your blister for you, in front of a group", true],
    ["Find a long hair in your soup at a fancy restaurant", "Find a fingernail in your dessert at a fancy restaurant", true],
    ["Sweat through your shirt right before a huge presentation", "Have a mystery stain on your shirt right before a huge presentation", true],
    ["Have your stomach growl loudly during a silent moment, repeatedly", "Burp uncontrollably during a silent moment, repeatedly", true],
    ["Eat a gummy worm that turns out to be a real worm, and you don't find out until after", "Drink a glass of juice that had a fly in it, and you find out after finishing it", true],
    ["Have a permanent wet sock feeling, even in dry shoes", "Have a permanent crumb feeling in your bed, even after washing the sheets", true],
    ["Accidentally bite into a chili pepper thinking it's a vegetable", "Accidentally drink spoiled milk thinking it's fresh", true],
    ["Get something in your eye during an important meeting and can't stop tearing up", "Get a tickle in your throat during an important meeting and can't stop coughing", true],
    ["Have to wear yesterday's gym socks today", "Have to wear a swimsuit that's still slightly damp from yesterday", true],
    ["Discover a stranger's used tissue stuck to your shoe after walking around all day", "Discover you've had a sticker stuck to your back all day at work", true],
  ],
  money: [
    ["Be given $1 million, but must give half to a random stranger", "Be given $10 million, paid out slowly over 50 years"],
    ["Be a broke genius", "Be a wealthy fool"],
    ["Win the lottery, but lose most of your current friends", "Stay financially average, but keep everyone you love close"],
    ["Get a 50% raise, but have to work every weekend", "Keep your current schedule, but get no raise for the next 5 years"],
    ["Be famous and rich, but constantly criticized online", "Be unknown and comfortable, but never publicly recognized"],
    ["Find $1,000 cash on the ground and get to keep it, no questions asked", "Find a wallet containing $5,000 and have to return it to its owner"],
    ["Have a job you love, for average pay", "Have a job you hate, for triple the pay"],
    ["Invest your savings in a risky startup that could multiply massively", "Put your savings in a guaranteed, slow-growing account"],
    ["Be debt-free, but live paycheck to paycheck forever", "Have $50,000 in savings, but also $50,000 in debt"],
    ["Inherit a huge mansion with massive upkeep costs", "Inherit a small, cozy house that's fully paid off"],
    ["Get paid in unforgettable experiences instead of cash", "Get paid double in cash, but with no time off to enjoy it"],
    ["Be a silent business partner with no say in decisions", "Run the business yourself, with all the stress that comes with it"],
    ["Have your exact salary known by everyone you meet", "Know everyone else's salary, but they never know yours"],
    ["Live like a billionaire for one year, then go completely broke after", "Live modestly, but steadily build real wealth your entire life"],
    ["Get a small but guaranteed pension for life", "Take a risk on a pension that could be huge, or could be nothing"],
    ["Be handed your dream job tomorrow, with zero experience required", "Earn your dream job after 10 years of hard, steady work"],
    ["Win $100,000, but pay 90% of it in taxes", "Win $10,000, completely tax-free"],
    ["Get free rent for life, but only in a small apartment", "Pay rent for life, but get to live in your actual dream home"],
    ["Be paid your full salary to do nothing for a year", "Be paid triple your salary to work nonstop for a year"],
    ["Have a magic tree that gives you $20 every single day for life", "Receive a one-time payment of $50,000 right now"],
    ["Successfully negotiate your own salary every single year", "Get small automatic raises, but never negotiate again"],
    ["Be wealthy, but always too busy to enjoy it", "Have a modest income, but plenty of free time to enjoy life"],
    ["Have your business succeed wildly, but never get personal credit for it", "Have your business fail, but become known and respected for trying"],
    ["Get free coffee for life, anywhere", "Get two free flights every year for life"],
    ["Choose long-term financial security over your true passion", "Choose your true passion, even with financial uncertainty"],
    ["Have a financial advisor make all your money decisions, always correctly", "Make all your own money decisions, with mixed results"],
    ["Be rich but constantly worried about losing it all", "Be comfortable and never worry about money again, but never get richer"],
    ["Win a free shopping spree, but it expires in 1 hour", "Win a smaller shopping spree, but it never expires"],
    ["Get a bonus equal to one month's salary, once", "Get a small permanent raise that compounds every year"],
    ["Have unlimited credit, but a strict monthly limit on what you can withdraw as cash", "Have limited credit, but unlimited cash withdrawals up to your actual savings"],
  ],
  love: [
    ["Know your soulmate's identity at age 18", "Never know, but get to experience many great loves throughout life"],
    ["Get back together with an ex", "Stay single for two more years"],
    ["Have a partner who's always honest, even when it's blunt", "Have a partner who's always kind, but occasionally hides small things"],
    ["Marry for love, with financial struggles along the way", "Marry for stability, without much passion"],
    ["Be in a long-distance relationship with someone who feels like 'the one'", "Be in a nearby relationship with someone who's just 'good enough'"],
    ["Find out your partner's biggest secret today", "Have your partner find out your biggest secret today"],
    ["Be set up on a date by your parents", "Be matched on a date by a dating app's algorithm"],
    ["Have a partner who's always 10 minutes late", "Have a partner who's always 30 minutes early"],
    ["Date someone who's your intellectual equal, but emotionally distant", "Date someone who's emotionally open, but thinks very differently than you"],
    ["Have a huge, public marriage proposal", "Have a small, quiet, private proposal"],
    ["Get relationship advice from your parents whenever they offer it", "Get no advice from anyone and figure it all out yourself"],
    ["Be in a relationship where you handle all the planning", "Be in a relationship where you handle none of the planning"],
    ["Have a partner who remembers every date and anniversary perfectly", "Have a partner who forgets dates, but always makes up for it in a big way"],
    ["Reconnect with your first love after many years", "Meet someone completely new who somehow feels instantly familiar"],
    ["Have a partner who's your best friend, with average romance", "Have a partner who's intensely romantic, but you don't always click as friends"],
    ["Know exactly how long your current relationship will last", "Not know, and just live each day of it fully"],
    ["Have your love story turned into a movie everyone watches", "Keep your relationship completely private, always"],
    ["Compromise on where you live for the sake of love", "Stay exactly where you want to live, even if it strains the relationship"],
    ["Be loved by many people, but truly understood by almost no one", "Be deeply understood by one person, but not widely loved"],
    ["Have a partner whose career requires frequent travel", "Have a partner who never wants to travel at all"],
    ["Fall in love at first sight, just once in your life", "Slowly fall in love over the years, multiple times"],
    ["Have a relationship with great communication, but less chemistry", "Have a relationship with great chemistry, but communication struggles"],
    ["Receive a heartfelt letter from your future partner today", "Write a letter to your future partner, sealed for ten years"],
    ["Date someone who is exactly like you", "Date someone who is your complete opposite"],
    ["Have one epic love story that eventually ends", "Have several good relationships that simply fade rather than end dramatically"],
    ["Be proposed to in front of all your friends and family", "Propose to someone in front of all your friends and family"],
    ["Spend your first date doing something adventurous and nerve-wracking", "Spend your first date doing something calm and comfortable, but maybe forgettable"],
    ["Have a partner who's incredibly ambitious but often stressed", "Have a partner who's relaxed and easygoing but less driven"],
    ["Find love later in life, after years of being single", "Find love early, but go through a difficult breakup before finding 'the one'"],
    ["Be told by a fortune teller exactly who you'll marry", "Be told nothing, and let life surprise you"],
  ],
  horror: [
    ["Spend a night completely alone in a haunted house", "Spend a night in a graveyard, but with a friend"],
    ["Hear footsteps behind you on an empty street at night", "Hear a voice whisper your name in an empty house"],
    ["Wake up at 3 a.m. to a strange noise downstairs", "Wake up at 3 a.m. to find your bedroom door open, even though you closed it"],
    ["Be chased by something slow but completely unstoppable", "Be chased by something fast but easy to lose track of"],
    ["Find a hidden room in your house you never knew existed", "Find a locked room in your basement that's locked from the inside"],
    ["Have a recurring nightmare you can never escape", "Have a nightmare that follows you into reality for just one day"],
    ["Survive a horror movie scenario as the clever one who figures it all out", "Survive purely by luck while everyone smarter than you doesn't make it"],
    ["Investigate a strange noise by yourself", "Wait silently in the dark for the strange noise to stop"],
    ["Live in a house that's definitely haunted, but the ghost seems friendly", "Live in a house that might be haunted — you're just never sure"],
    ["Get a phone call from a number that's been disconnected for years", "Get a text message from someone who passed away long ago"],
    ["Find an old photo of yourself that you don't remember being taken", "Find a video recording of yourself that you don't remember making"],
    ["Be stuck in an elevator with a silent stranger", "Be stuck in an elevator completely alone, with the lights flickering"],
    ["Hear your name whispered in a crowded room, with no one nearby", "Notice your reflection move slightly before you do"],
    ["Stay in a remote cabin with no phone signal during a storm", "Stay in a city hotel room that's rumored to be haunted"],
    ["Wake up somewhere you don't recognize at all", "Fall asleep somewhere familiar and wake up somewhere completely different"],
    ["Babysit in a house filled with old porcelain dolls", "Babysit in a house with a creaky attic you're told to never open"],
    ["Notice your shadow move differently than you, for just one second", "Notice your mirror reflection is delayed by one second"],
    ["Walk through a foggy forest alone at night", "Walk through an empty parking garage alone at night"],
    ["Realize the prank caller has been calling from inside your house", "Realize you're not actually alone in your house tonight"],
    ["Hear three knocks at your door with no one there", "Hear your doorbell ring with no one there"],
    ["Be the resourceful survivor in a scary situation", "Be the comic relief who survives purely by accident"],
    ["Discover an old letter addressed to you, written before you were born", "Discover your name carved into something in a place you've never been"],
    ["Have a guardian spirit that's a little unsettling, but protective", "Have no spirit watching over you at all, for better or worse"],
    ["Go camping in woods where strange lights have been reported", "Go camping near an abandoned building with a bad reputation"],
    ["Find out the strange sounds in your house were just it settling", "Never find out what those strange sounds in your house actually were"],
    ["Watch a horror movie alone at midnight, in the dark", "Watch a horror movie with friends, but have to walk home alone after"],
    ["Spend the night in an abandoned hospital", "Spend the night in an abandoned amusement park"],
    ["Discover a hidden passage behind a bookshelf in your home", "Discover your house has a basement you never knew about"],
    ["Hear something scratching at your window at night", "See a figure standing across the street, just watching, then it's gone"],
    ["Be given a warning about something bad that's about to happen, but it's vague", "Get no warning at all, but it turns out fine in the end"],
  ],
  food: [
    ["Only eat sweet foods for an entire month", "Only eat savory foods for an entire month"],
    ["Give up pizza forever", "Give up chocolate forever"],
    ["Have an unlimited supply of your favorite snack, forever", "Have a 5-star chef cook for you once a month"],
    ["Eat the exact same breakfast every day for a year", "Eat a completely random meal every single day for a year"],
    ["Never eat fast food again", "Never eat homemade food again"],
    ["Have food that never gets cold", "Have drinks that never get warm"],
    ["Be a world-class baker, but you personally can't eat sugar", "Be a world-class chef, but you personally can't taste spice"],
    ["Eat dessert before every single meal", "Never eat dessert again"],
    ["Only ever drink coffee, never tea, for the rest of your life", "Only ever drink tea, never coffee, for the rest of your life"],
    ["Have a fridge that automatically restocks with healthy food", "Have a fridge that automatically restocks with your favorite junk food"],
    ["Try every unusual food at least once", "Only ever eat foods you already know you like"],
    ["Cook every single meal yourself for an entire year", "Eat out for every meal for an entire year, on a modest budget"],
    ["Have a garden that instantly grows any vegetable you want", "Have an orchard that instantly grows any fruit you want"],
    ["Never feel full, no matter how much you eat", "Never feel hungry, even if you haven't eaten"],
    ["Eat every meal with only chopsticks, forever", "Eat every meal with only a spoon, forever"],
    ["Have all spicy food taste mild to you, always", "Have all food taste slightly sweeter than it actually is"],
    ["Get a free dessert every time you eat at a restaurant", "Get a free appetizer every time you eat at a restaurant"],
    ["Only eat food of one specific color for an entire week", "Only eat food from one country's cuisine for an entire month"],
    ["Have brunch with your favorite celebrity chef", "Have a private dinner cooked by your favorite musician"],
    ["Lose your sense of smell, but keep your sense of taste", "Lose your sense of taste, but keep your sense of smell"],
    ["Have unlimited restaurant reservations, anytime, anywhere", "Have a personal chef, but a strict weekly grocery budget"],
    ["Eat breakfast foods for dinner every day", "Eat dinner foods for breakfast every day"],
    ["Never run out of your favorite condiment again", "Never run out of your favorite drink again"],
    ["Always have to finish everything on your plate", "Never be allowed to have seconds, ever"],
    ["Spend a week eating only street food from around the world", "Spend a week eating only leftovers from fine dining restaurants"],
    ["Have your favorite meal taste slightly different every time you eat it", "Have every meal you eat taste exactly the same, regardless of what it is"],
    ["Be unable to eat anything that isn't crunchy", "Be unable to eat anything that isn't soft"],
    ["Have to wait an hour after eating before drinking anything", "Have to drink a full glass of water before every meal"],
    ["Discover your favorite restaurant is closing forever", "Discover your favorite restaurant is opening a location next door, but doubling its prices"],
    ["Have a sweet tooth that's impossible to satisfy", "Have a craving for vegetables that's impossible to satisfy"],
  ],
  travel: [
    ["Visit every country in the world, but only for one day each", "Visit just five countries, but for a full month each"],
    ["Travel back in time to witness any historical event", "Travel forward in time to see the world 100 years from now"],
    ["Have unlimited flights, but always in economy class", "Have unlimited first-class flights, but only once a year"],
    ["Backpack across a continent with no plan at all", "Take a fully planned, luxury guided tour"],
    ["Live abroad for a year, completely alone", "Travel with a group for a month"],
    ["Explore a new city entirely on foot", "Explore a new city entirely by bike"],
    ["Get stuck in an airport overnight", "Get stuck on a delayed train for 12 hours"],
    ["Visit space once in your life", "Visit the deepest part of the ocean once in your life"],
    ["Travel with unlimited luggage, but it's always heavy to carry", "Travel with only one bag, but you never forget anything you need"],
    ["Have a guide who knows everything but talks constantly", "Have no guide at all and figure everything out yourself"],
    ["Stay in hostels and meet new people every single night", "Stay in one quiet rental for your entire trip"],
    ["Go on a road trip with absolutely no destination in mind", "Fly directly to a destination, but have very little time to explore once there"],
    ["Learn the local language before every trip you take", "Rely on translation apps and figure it out as you go"],
    ["Visit a destination during its most famous festival, when it's extremely crowded", "Visit during the quiet off-season, when there's less happening"],
    ["Travel somewhere where you don't speak the language at all", "Travel somewhere where everyone speaks your language, but the culture feels unfamiliar"],
    ["Have your luggage lost for the first two days of your trip", "Have your flight delayed by two full days before you even leave"],
    ["Camp under the stars in the desert", "Camp in a treehouse in the rainforest"],
    ["Take one direct flight that's 20 hours long", "Take three separate flights with layovers, totaling the same time"],
    ["Visit a famous landmark while it's closed for renovation", "Visit a famous landmark while it's packed with tourists"],
    ["Travel with your family for two weeks", "Travel completely solo for two weeks"],
    ["Discover a hidden gem destination that almost no one talks about", "Visit the single most famous tourist attraction in the world"],
    ["Buy travel insurance you never end up needing", "Skip travel insurance, and something minor goes wrong"],
    ["Wake up early to catch the sunrise at your destination", "Stay up late to catch the sunset at your destination"],
    ["Get a surprise upgrade to first class on a short flight", "Get a surprise upgrade to a suite on a long hotel stay"],
    ["Travel only by train for an entire month", "Travel only by boat for an entire month"],
    ["Visit a country known for its food, but skip the famous landmarks", "Visit a country known for its landmarks, but skip trying the local food"],
    ["Take a spontaneous trip with only an hour's notice", "Plan a dream trip for a year, but it keeps getting postponed"],
    ["Have a travel companion who's always up for anything, but unreliable with plans", "Have a travel companion who's extremely organized, but a bit too cautious"],
    ["Get a passport stamp from every country you visit, even briefly", "Spend extended time in fewer countries, with no proof of having been there"],
    ["Experience a layover in a city you've always wanted to visit, but only for 3 hours", "Experience a layover in a city you've never heard of, for 12 hours"],
  ],
  scifi: [
    ["Live on a space station for a full year", "Live in an underwater city for a full year"],
    ["Have a robot assistant that's slightly sarcastic", "Have an AI assistant that's overly, exhaustingly polite"],
    ["Travel at light speed, but can't stop or change course for years", "Travel slowly through space, but always remain in full control"],
    ["Discover aliens exist, but they're friendly and incredibly boring", "Discover aliens exist, and they're fascinating but potentially dangerous"],
    ["Upload your consciousness to live forever digitally", "Live a normal human lifespan, fully and physically"],
    ["Have a chip implanted that gives you any skill instantly", "Learn skills the normal way, but remember everything you ever learn perfectly"],
    ["Live in a world with flying cars, but zero privacy", "Live in a world with full privacy, but no new technology ever again"],
    ["Pilot your own spaceship", "Pilot your own giant robot"],
    ["Have a clone that does all your chores", "Have a clone that does your entire job"],
    ["Discover a portal to another dimension inside your closet", "Discover a time capsule containing messages from your future self"],
    ["Live in a city run efficiently by AI, but it feels cold and impersonal", "Live in a city run by humans, warm but often chaotic and inefficient"],
    ["Have nanobots in your bloodstream that keep you perfectly healthy forever", "Have an exoskeleton suit that gives you superhuman strength"],
    ["Be the first human to set foot on Mars", "Be the first human to make contact with an alien species"],
    ["Have a holographic pet that can take any form", "Have a robotic pet that's fully physical but limited in form"],
    ["Choose your own fully customized android body for the future", "Keep your human body, but add useful cybernetic enhancements"],
    ["Live on a generation ship traveling to a new habitable planet", "Stay on Earth as it slowly becomes less habitable, working on a long-term fix"],
    ["Have memories implanted of an amazing vacation you never actually took", "Take the real vacation, but completely forget it ever happened afterward"],
    ["Discover Earth is a simulation run by future humans", "Discover Earth is essentially a zoo exhibit observed by aliens"],
    ["Have a universal translator that works on any language instantly", "Have a device that can repair any machine instantly"],
    ["Live in a world where everyone has a unique power except you", "Live in a world where no one has any powers, including you"],
    ["Be randomly teleported once a day to a random location on Earth", "Be randomly frozen in time for one hour, once a day"],
    ["Have access to every book, movie, and show that will ever be made", "Have access to every piece of media from history that's been lost"],
    ["Befriend a sentient AI", "Befriend a sentient alien"],
    ["Live in a world where dinosaurs roam freely alongside humans", "Live in a world where dragons exist alongside humans"],
    ["Have a watch that shows alternate timelines of your own life", "Have a mirror that shows you what your future self looks like"],
    ["Travel through a wormhole with an unknown destination", "Stay on a slow but predictable spaceship journey"],
    ["Live in a society where aging has been cured, but resources are limited", "Live in a society where resources are abundant, but aging is natural"],
    ["Have a personal AI that predicts your decisions before you make them", "Have a personal AI that only reacts after you've already decided"],
    ["Discover your house pet has been secretly intelligent the whole time", "Discover your reflection has been a separate sentient being the whole time"],
    ["Be uploaded into a video game world you helped create", "Have characters from a video game become real in your world"],
  ],
  random: [
    ["Always have to whisper, no matter the situation", "Always have to shout, no matter the situation"],
    ["Have unlimited WiFi, but no working phone", "Have unlimited phone battery, but extremely slow internet"],
    ["Wake up an hour before your alarm, every single day", "Sleep through your alarm, but somehow never actually be late"],
    ["Lose your phone for an entire week", "Lose your wallet for an entire week"],
    ["Have to wear the exact same outfit every day for a year", "Never be allowed to wear the same outfit twice for a year"],
    ["Live without ever listening to music again", "Live without ever watching movies or TV again"],
    ["Have a perfect sense of direction, but forget everyone's name", "Remember everyone's name perfectly, but always get lost"],
    ["Be unable to use any punctuation when texting", "Be unable to use any emojis when texting"],
    ["Always have to take the stairs, no matter how many flights", "Always have to wait for the elevator, no matter how long"],
    ["Have your entire search history made public", "Have your entire text message history made public"],
    ["Become famous for one single video you made", "Become famous for one single quote you said"],
    ["Have a song stuck in your head forever, but it's one you genuinely love", "Never get a song stuck in your head again, but slowly forget your favorite songs"],
    ["Always know exactly what time it is, without checking anything", "Always know exactly which direction is north"],
    ["Have free public transportation for life", "Have free parking everywhere for life"],
    ["Win an argument you know you were wrong about", "Lose an argument you know you were right about"],
    ["Get notifications for absolutely everything", "Get notifications for absolutely nothing"],
    ["Always be five minutes early to everything", "Always be five minutes late to everything"],
    ["Have to high-five everyone you greet, forever", "Have to fist-bump everyone you greet, forever"],
    ["Be able to read the minds of people you just met", "Be able to read the minds of people you've known for years"],
    ["Have one extra hour every day that only you experience", "Have one extra day every month that only you experience"],
    ["Never be able to skip an ad again", "Never be able to fast-forward through a show again"],
    ["Have autocomplete finish all your sentences, sometimes incorrectly", "Have to type every message with no autocomplete or suggestions at all"],
    ["Always get the window seat, but always in the middle row", "Always get the aisle seat, but always in the very back row"],
    ["Be able to pause your own life for one hour a day", "Be able to rewind the last ten seconds, once a day"],
    ["Have everyone you ever meet remember you forever", "Never forget a single person you've ever met"],
    ["Have to narrate your own life out loud, all day", "Have your thoughts broadcast as subtitles only you can see"],
    ["Always get a parking spot right in front of where you're going", "Always find exact change in your pocket when you need it"],
    ["Have a remote that can mute any one person for 10 seconds, once a day", "Have a remote that can rewind any conversation by 10 seconds, once a day"],
    ["Be unable to lie, even small white lies", "Be unable to detect when others are lying to you"],
    ["Have every elevator you ride open directly to a surprise party", "Have every door you open creak dramatically, no matter how new it is"],
  ],
};

function buildQuestions(): Question[] {
  const questions: Question[] = [];
  const usedSlugs = new Set<string>();

  (Object.keys(RAW) as CategoryId[]).forEach((category) => {
    RAW[category].forEach(([optionA, optionB, spicy], index) => {
      const id = `${category}-${index + 1}`;

      let baseSlug = slugify(`would-you-rather-${optionA}-or-${optionB}`);
      if (baseSlug.length > 90) {
        baseSlug = baseSlug.slice(0, 90).replace(/-[^-]*$/, "");
      }
      let slug = baseSlug;
      let suffix = 2;
      while (usedSlugs.has(slug)) {
        slug = `${baseSlug}-${suffix}`;
        suffix += 1;
      }
      usedSlugs.add(slug);

      // Deterministic "community" vote totals so every question feels alive.
      const total = 6000 + seededInt(`${id}-total`, 0, 240000);
      const pctA = seededInt(`${id}-split`, 12, 88);
      const votesA = Math.round((total * pctA) / 100);
      const votesB = total - votesA;

      questions.push({
        id,
        slug,
        category,
        optionA,
        optionB,
        votesA,
        votesB,
        spicy: !!spicy,
      });
    });
  });

  return questions;
}

export const QUESTIONS: Question[] = buildQuestions();

export const QUESTION_MAP: Record<string, Question> = QUESTIONS.reduce(
  (acc, q) => {
    acc[q.id] = q;
    return acc;
  },
  {} as Record<string, Question>,
);

export const QUESTION_BY_SLUG: Record<string, Question> = QUESTIONS.reduce(
  (acc, q) => {
    acc[q.slug] = q;
    return acc;
  },
  {} as Record<string, Question>,
);

export function getQuestionsByCategory(category: CategoryId): Question[] {
  return QUESTIONS.filter((q) => q.category === category);
}

export function getRandomQuestion(opts?: {
  category?: CategoryId;
  spicyAllowed?: boolean;
  excludeIds?: string[];
}): Question {
  let pool = QUESTIONS;
  if (opts?.category) {
    pool = pool.filter((q) => q.category === opts.category);
  }
  if (!opts?.spicyAllowed) {
    pool = pool.filter((q) => !q.spicy);
  }
  if (opts?.excludeIds && opts.excludeIds.length > 0 && opts.excludeIds.length < pool.length) {
    const excluded = new Set(opts.excludeIds);
    const remaining = pool.filter((q) => !excluded.has(q.id));
    if (remaining.length > 0) pool = remaining;
  }
  if (pool.length === 0) pool = QUESTIONS;
  const idx = Math.floor(Math.random() * pool.length);
  return pool[idx];
}

/** Deterministic "question of the day" based on a date string (YYYY-MM-DD). */
export function getDailyQuestion(dateStr: string): Question {
  const idx = hashString(`daily-${dateStr}`) % QUESTIONS.length;
  return QUESTIONS[idx];
}

export function getRelatedQuestions(question: Question, count = 4): Question[] {
  const sameCategory = QUESTIONS.filter(
    (q) => q.category === question.category && q.id !== question.id,
  );
  const result: Question[] = [];
  const seed = hashString(question.id);
  const pool = [...sameCategory];
  for (let i = 0; i < count && pool.length > 0; i++) {
    const idx = (seed + i * 17) % pool.length;
    result.push(pool[idx]);
    pool.splice(idx, 1);
  }
  return result;
}
