/**
 * COMMON GROUND DAILY SETS — Venn diagram puzzle data
 *
 * Each puzzle has 3 sets (A, B, C) and 4 placement slots that map to the
 * Venn intersections as follows:
 *
 *   S1 = A ∩ B  (only A and B; NOT C)
 *   S2 = A ∩ C  (only A and C; NOT B)
 *   S3 = B ∩ C  (only B and C; NOT A)
 *   S4 = A ∩ B ∩ C  (all three)
 *
 * Tiles with `correctSlot: null` are distractors — they belong outside the
 * 4 intersection regions (single-set members or unrelated red herrings).
 *
 * IMPORTANT for editors: when designing or fixing a puzzle, verify EACH
 * placed tile against its slot rule above by checking all three set
 * memberships explicitly. Do not rely on intuition about which slot is
 * which — confirm against this comment every time.
 */
window.COMMON_GROUND_DAILY_SETS = [

  {
  date: "2027-01-14",
  easy: {
    title: "Sold at a Bakery + Has a Hole in the Middle + Sweet",
    difficultyEstimate: 82,
    labels: { A: "Sold at a Bakery", B: "Has a Hole in the Middle", C: "Sweet" },
    tiles: [
      { label: "Bagel", correctSlot: "S1", logicNote: "A bagel is sold at bakeries and has a hole in the middle, but it is savory, not sweet.", fact: "Bagels get their chewy crust from being boiled in water before they are baked, a step almost no other bread takes." },
      { label: "Cupcake", correctSlot: "S2", logicNote: "A cupcake is a sweet treat sold at bakeries, but it has no hole in the middle.", fact: "The earliest known cupcake recipe appeared in an American cookbook in 1796, and the name came from baking the batter in small cups." },
      { label: "Life Savers", correctSlot: "S3", logicNote: "Life Savers are sweet and have a hole in the middle, but you buy them at a candy counter, not a bakery.", fact: "Life Savers were introduced in 1912 as a candy that would not melt in summer like chocolate, and the hole was punched so the mints looked like tiny life preservers." },
      { label: "Donut", correctSlot: "S4", logicNote: "A donut is a sweet treat sold at every bakery, and it has a hole in the middle.", fact: "The first Krispy Kreme shop, opened in Winston-Salem, North Carolina in 1937, cut a hole in its wall to sell hot doughnuts straight to people on the sidewalk." },
      { label: "Baguette", correctSlot: null },
      { label: "Tire", correctSlot: null },
      { label: "Honey", correctSlot: null },
      { label: "Paperclip", correctSlot: null }
    ]
  },
  medium: {
    title: "An Inventor + A Company Bears Their Name + Lived in the 1800s",
    difficultyEstimate: 50,
    labels: { A: "An Inventor", B: "A Company Bears Their Name", C: "Lived in the 1800s" },
    tiles: [
      { label: "Dyson", correctSlot: "S1", logicNote: "James Dyson is an inventor with a company named after him, but he was born in 1947, long after the 1800s.", fact: "James Dyson built 5,127 prototypes over five years before his first bagless vacuum cleaner worked the way he wanted." },
      { label: "Morse", correctSlot: "S2", logicNote: "Samuel Morse invented the telegraph code that bears his name in the 1800s, but no company is named after him.", fact: "The first official telegraph message Samuel Morse sent, from Washington to Baltimore in 1844, read 'What hath God wrought'." },
      { label: "Macy", correctSlot: "S3", logicNote: "Rowland Hussey Macy lived in the 1800s and his name is still on the department store he founded, but he was a merchant, not an inventor.", fact: "The first Macy's Thanksgiving Day Parade in 1924 featured live animals borrowed from the Central Park Zoo; the giant balloons did not arrive until 1927." },
      { label: "Edison", correctSlot: "S4", logicNote: "Thomas Edison was an 1800s inventor, and companies such as Con Edison still carry his name.", fact: "Edison set his Menlo Park lab the goal of a minor invention every ten days and a big one every six months, and he ended up with 1,093 US patents." },
      { label: "Archimedes", correctSlot: null },
      { label: "Dell", correctSlot: null },
      { label: "Jane Austen", correctSlot: null },
      { label: "Teaspoon", correctSlot: null }
    ]
  },
  hard: {
    title: "Can Follow 'Dog' + Can Follow 'Cat' + Can Follow 'Horse'",
    difficultyEstimate: 36,
    labels: { A: "Can Follow 'Dog'", B: "Can Follow 'Cat'", C: "Can Follow 'Horse'" },
    tiles: [
      { label: "Fight", correctSlot: "S1", logicNote: "Dogfight and catfight are both everyday words, but nobody says horsefight.", fact: "The word dogfight for aerial combat dates to World War I, when pilots in open-cockpit biplanes twisted and turned to get behind one another." },
      { label: "Race", correctSlot: "S2", logicNote: "Dog races and horse races are both real events, but there is no such thing as a cat race.", fact: "The Kentucky Derby, first run in 1875, is the longest continuously held sporting event in the United States." },
      { label: "Woman", correctSlot: "S3", logicNote: "Catwoman and horsewoman are both words, but dog woman is not.", fact: "Catwoman first appeared in Batman #1 in 1940 as a jewel thief called simply 'the Cat', and only later picked up her trademark costume." },
      { label: "Show", correctSlot: "S4", logicNote: "Dog shows, cat shows and horse shows are all real competitions.", fact: "The Westminster Kennel Club Dog Show, first held in 1877, is the second-oldest continuously held sporting event in the US, behind only the Kentucky Derby." },
      { label: "Wood", correctSlot: null },
      { label: "Nip", correctSlot: null },
      { label: "Power", correctSlot: null },
      { label: "Lamp", correctSlot: null }
    ]
  }
},

  {
  date: "2027-01-13",
  easy: {
    title: "A Fish + Lives in Freshwater + Served in Restaurants",
    difficultyEstimate: 81,
    labels: { A: "A Fish", B: "Lives in Freshwater", C: "Served in Restaurants" },
    tiles: [
      { label: "Goldfish", correctSlot: "S1", logicNote: "A goldfish is a freshwater fish, but it belongs in a bowl, not on a restaurant menu.", fact: "Goldfish were first bred for their color in China more than a thousand years ago, and a well-kept one can live for decades; the record holder reached 43." },
      { label: "Tuna", correctSlot: "S2", logicNote: "Tuna is a fish served in restaurants everywhere, but it lives in the open ocean, not freshwater.", fact: "A single bluefin tuna sold for a record 333.6 million yen, about 3.1 million dollars, at Tokyo's New Year fish auction in 2019." },
      { label: "Frog", correctSlot: "S3", logicNote: "Frogs live in freshwater ponds and frog legs are served in restaurants, but a frog is an amphibian, not a fish.", fact: "France eats an estimated 4,000 tons of frog legs a year, and most of them are imported from Indonesia." },
      { label: "Trout", correctSlot: "S4", logicNote: "Trout is a freshwater fish that shows up on restaurant menus across the country.", fact: "Rainbow trout are native to the Pacific coast of North America but have been stocked so widely that they now swim on every continent except Antarctica." },
      { label: "Clownfish", correctSlot: null },
      { label: "Beaver", correctSlot: null },
      { label: "Chicken", correctSlot: null },
      { label: "Wheelbarrow", correctSlot: null }
    ]
  },
  medium: {
    title: "Has Hosted the Olympics + In Asia + A National Capital",
    difficultyEstimate: 51,
    labels: { A: "Has Hosted the Olympics", B: "In Asia", C: "A National Capital" },
    tiles: [
      { label: "Nagano", correctSlot: "S1", logicNote: "Nagano hosted the 1998 Winter Olympics and is in Japan, but Japan's capital is Tokyo.", fact: "The 1998 Nagano Games were the first Winter Olympics to include snowboarding and women's ice hockey." },
      { label: "London", correctSlot: "S2", logicNote: "London has hosted the Olympics and is the capital of the United Kingdom, but it is in Europe, not Asia.", fact: "London is the only city to have hosted the Summer Olympics three times: 1908, 1948 and 2012." },
      { label: "Bangkok", correctSlot: "S3", logicNote: "Bangkok is the capital of Thailand in Asia, but it has never hosted the Olympics.", fact: "Bangkok's full ceremonial Thai name runs to more than 160 letters and is often listed as the longest place name in the world." },
      { label: "Tokyo", correctSlot: "S4", logicNote: "Tokyo is the capital of Japan in Asia and has hosted the Summer Olympics twice.", fact: "Tokyo hosted the Summer Olympics in 1964 and again in 2021, after the 2020 Games were pushed back a year by the pandemic." },
      { label: "Los Angeles", correctSlot: null },
      { label: "Mumbai", correctSlot: null },
      { label: "Ottawa", correctSlot: null },
      { label: "Harmonica", correctSlot: null }
    ]
  },
  hard: {
    title: "A Fishing Term + A Movie Term + An Internet Term",
    difficultyEstimate: 37,
    labels: { A: "A Fishing Term", B: "A Movie Term", C: "An Internet Term" },
    tiles: [
      { label: "Cast", correctSlot: "S1", logicNote: "You cast a fishing line and a movie has a cast, but cast is not an internet term.", fact: "A fly-fishing cast lands a nearly weightless fly by using the weight of the line itself, which is why fly line is thick and heavy compared with ordinary fishing line." },
      { label: "Net", correctSlot: "S2", logicNote: "Anglers haul fish in with a net and the Net is a nickname for the internet, but it is not a movie term.", fact: "The word Internet first appeared in 1974 as shorthand for 'internetworking', and the capital I held on for decades until the Associated Press switched to lowercase internet in 2016." },
      { label: "Zoom", correctSlot: "S3", logicNote: "A movie camera zooms in on a scene and people meet on Zoom over the internet, but it is not a fishing term.", fact: "The slow zoom shot became a signature of 1970s filmmaking, and in the first months of 2020 the video-call company Zoom went from 10 million daily meeting participants to 300 million." },
      { label: "Reel", correctSlot: "S4", logicNote: "You wind a fishing line onto a reel, movies were shot on reels of film, and a Reel is a short video posted on Instagram.", fact: "The earliest known pictures of fishing reels appear in Chinese paintings from around the 12th century, hundreds of years before Europeans wrote about them." },
      { label: "Lure", correctSlot: null },
      { label: "Sequel", correctSlot: null },
      { label: "Hashtag", correctSlot: null },
      { label: "Violin", correctSlot: null }
    ]
  }
},

  {
  date: "2027-01-12",
  easy: {
    title: "A Candy + Chewy + Fruit-Flavored",
    difficultyEstimate: 81,
    labels: { A: "A Candy", B: "Chewy", C: "Fruit-Flavored" },
    tiles: [
      { label: "Caramel", correctSlot: "S1", logicNote: "Caramel is a chewy candy, but it tastes of cooked sugar and butter, not fruit.", fact: "Caramel forms when sugar is heated to around 340 degrees Fahrenheit and breaks down into hundreds of new compounds that give it its color and flavor." },
      { label: "Jolly Rancher", correctSlot: "S2", logicNote: "A Jolly Rancher is a fruit-flavored candy, but it is a hard candy you suck on, not a chewy one.", fact: "Jolly Rancher began in 1949 as a small Colorado candy company, and its founders picked the name because it sounded friendly and Western." },
      { label: "Gummy Vitamins", correctSlot: "S3", logicNote: "Gummy vitamins are chewy and fruit flavored, but they are a supplement, not a candy.", fact: "Gummy vitamins were first aimed at children in the late 1990s, but adults now buy the majority of them." },
      { label: "Skittles", correctSlot: "S4", logicNote: "Skittles are a chewy, fruit-flavored candy.", fact: "Skittles were first made in Britain in 1974 and imported to the US until American production began in 1982; the 'Taste the Rainbow' slogan arrived in 1994." },
      { label: "Chocolate Bar", correctSlot: null },
      { label: "Beef Jerky", correctSlot: null },
      { label: "Lemonade", correctSlot: null },
      { label: "Hammer", correctSlot: null }
    ]
  },
  medium: {
    title: "A Tom Hanks Movie + Set at Sea + Based on a True Story",
    difficultyEstimate: 50,
    labels: { A: "A Tom Hanks Movie", B: "Set at Sea", C: "Based on a True Story" },
    tiles: [
      { label: "Cast Away", correctSlot: "S1", logicNote: "Cast Away stars Tom Hanks stranded on an island after a plane crash at sea, but its story is fiction.", fact: "Wilson the volleyball was dreamed up by screenwriter William Broyles Jr., who stranded himself on a beach for research and found a volleyball washed ashore." },
      { label: "Apollo 13", correctSlot: "S2", logicNote: "Apollo 13 stars Tom Hanks in the true story of the 1970 moon mission, but it is set in space, not at sea.", fact: "The movie line 'Houston, we have a problem' tidies up what Jim Lovell actually radioed in 1970: 'Houston, we've had a problem.'" },
      { label: "The Perfect Storm", correctSlot: "S3", logicNote: "The Perfect Storm is set at sea and based on a real 1991 fishing disaster, but it stars George Clooney, not Tom Hanks.", fact: "The Perfect Storm tells the story of the Andrea Gail, a Gloucester swordfishing boat lost with all six crew in the 1991 nor'easter that gave the film its name." },
      { label: "Captain Phillips", correctSlot: "S4", logicNote: "Captain Phillips stars Tom Hanks in the true story of a cargo ship hijacked by pirates at sea.", fact: "Captain Phillips recreates the 2009 seizure of the Maersk Alabama, the first American cargo ship taken by pirates in about 200 years." },
      { label: "Forrest Gump", correctSlot: null },
      { label: "Jaws", correctSlot: null },
      { label: "Schindler's List", correctSlot: null },
      { label: "Shrek", correctSlot: null }
    ]
  },
  hard: {
    title: "Hides an Animal + A Place + Found in a Kitchen",
    difficultyEstimate: 37,
    labels: { A: "Hides an Animal", B: "A Place", C: "Found in a Kitchen" },
    tiles: [
      { label: "Moscow", correctSlot: "S1", logicNote: "Moscow hides a cow in its letters and is a place, but you will not find it in a kitchen.", fact: "Moscow's Kremlin is the largest active fortress in Europe, with red brick walls running nearly a mile and a half around the old citadel." },
      { label: "Grater", correctSlot: "S2", logicNote: "A grater hides a rat in its letters and is found in a kitchen, but it is a tool, not a place.", fact: "The cheese grater is credited to a French inventor named Francois Boullier in the 1540s, who wanted a way to use up cheese that had gone too hard to eat." },
      { label: "Breakfast Nook", correctSlot: "S3", logicNote: "A breakfast nook is a place found in a kitchen, but no animal hides in its letters.", fact: "Breakfast nooks became fashionable in the 1920s and 30s, when house plans began carving a small built-in seating corner out of the kitchen for informal meals." },
      { label: "Pantry", correctSlot: "S4", logicNote: "A pantry hides an ant in its letters, is a place, and is found in a kitchen.", fact: "The word pantry comes from the Old French paneterie, a bread room, from pain, the French word for bread." },
      { label: "Dogma", correctSlot: null },
      { label: "Attic", correctSlot: null },
      { label: "Spatula", correctSlot: null },
      { label: "Piano", correctSlot: null }
    ]
  }
},

  {
  date: "2027-01-11",
  easy: {
    title: "Found in a Garage + Has Wheels + Has an Engine",
    difficultyEstimate: 82,
    labels: { A: "Found in a Garage", B: "Has Wheels", C: "Has an Engine" },
    tiles: [
      { label: "Bicycle", correctSlot: "S1", logicNote: "A bicycle hangs in plenty of garages and has two wheels, but your legs are the engine.", fact: "The first pedal bicycles of the 1860s were nicknamed boneshakers because their iron-rimmed wheels rattled riders over cobblestones." },
      { label: "Chainsaw", correctSlot: "S2", logicNote: "A chainsaw lives in the garage and has a small gas engine, but it has no wheels.", fact: "The chainsaw was first developed in the late 1700s as a surgical tool for cutting bone, decades before anyone used one on a tree." },
      { label: "Locomotive", correctSlot: "S3", logicNote: "A locomotive has wheels and a powerful engine, but it lives in a rail yard, not a garage.", fact: "Union Pacific's Big Boy locomotives of the 1940s were among the largest steam engines ever built, each stretching more than 132 feet and weighing about 1.2 million pounds." },
      { label: "Car", correctSlot: "S4", logicNote: "A car is parked in the garage and has both wheels and an engine.", fact: "The first speeding ticket in the United States went to a New York City cab driver in 1899 for racing along at 12 miles per hour." },
      { label: "Toolbox", correctSlot: null },
      { label: "Shopping Cart", correctSlot: null },
      { label: "Submarine", correctSlot: null },
      { label: "Teacup", correctSlot: null }
    ]
  },
  medium: {
    title: "A Music Genre + Also an Everyday Word + Originated in the US",
    difficultyEstimate: 50,
    labels: { A: "A Music Genre", B: "Also an Everyday Word", C: "Originated in the US" },
    tiles: [
      { label: "Classical", correctSlot: "S1", logicNote: "Classical is a music genre and an everyday word for anything traditional, but the music was born in Europe, not the US.", fact: "The term classical music was not widely used until the early 1800s, after the era it describes, when listeners began looking back at Haydn, Mozart and Beethoven as the classics." },
      { label: "Hip-Hop", correctSlot: "S2", logicNote: "Hip-hop is a music genre that started in the Bronx in the 1970s, but the words have no everyday meaning outside music.", fact: "Hip-hop is often dated to August 11, 1973, when DJ Kool Herc spun records at his sister's back-to-school party on Sedgwick Avenue in the Bronx." },
      { label: "Skateboard", correctSlot: "S3", logicNote: "Skateboard is an everyday word for something invented by California surfers, but it is not a music genre.", fact: "Skateboarding began in 1950s California as sidewalk surfing, when surfers bolted roller-skate wheels to planks so they could ride on days with no waves." },
      { label: "Rock", correctSlot: "S4", logicNote: "Rock is a music genre that grew out of 1950s America, and a rock is also an everyday word for a stone.", fact: "The phrase rock and roll was popularized by Cleveland disc jockey Alan Freed in the early 1950s, and the city later landed the Rock and Roll Hall of Fame largely because of him." },
      { label: "Reggae", correctSlot: null },
      { label: "Pizza", correctSlot: null },
      { label: "Hollywood", correctSlot: null },
      { label: "Stonehenge", correctSlot: null }
    ]
  },
  hard: {
    title: "A Computer Term + Something You Eat + Means a Small Piece",
    difficultyEstimate: 37,
    labels: { A: "A Computer Term", B: "Something You Eat", C: "Means a Small Piece" },
    tiles: [
      { label: "Cookie", correctSlot: "S1", logicNote: "A cookie is a small file a website stores on your computer and a treat you eat, but cookie does not mean a small piece of something.", fact: "Browser cookies were invented in 1994 by Netscape programmer Lou Montulli, who borrowed the name from 'magic cookie', an older programming term for a small packet of data." },
      { label: "Bit", correctSlot: "S2", logicNote: "A bit is the smallest unit of computer data and the word means a small piece of something, but you do not eat a bit.", fact: "The word bit, short for binary digit, was coined by statistician John Tukey in 1947 and made famous by Claude Shannon's 1948 paper that founded information theory." },
      { label: "Nugget", correctSlot: "S3", logicNote: "A nugget is a small lump of something and chicken nuggets are something you eat, but nugget is not a computer term.", fact: "McDonald's Chicken McNuggets, launched nationwide in 1983, come in exactly four official shapes: the ball, the bell, the boot, and the bow tie." },
      { label: "Chip", correctSlot: "S4", logicNote: "A chip is the silicon brain inside a computer, a snack you eat, and a word for a small piece broken off something.", fact: "By popular legend, the potato chip was born in 1853 in Saratoga Springs, New York, when cook George Crum sliced potatoes paper thin to spite a customer who kept sending back his fries." },
      { label: "Mouse", correctSlot: null },
      { label: "Pretzel", correctSlot: null },
      { label: "Sliver", correctSlot: null },
      { label: "Sofa", correctSlot: null }
    ]
  }
},

  {
  date: "2027-01-10",
  easy: {
    title: "A Big Cat + Has Spots + Lives in Africa",
    difficultyEstimate: 82,
    labels: { A: "A Big Cat", B: "Has Spots", C: "Lives in Africa" },
    tiles: [
      { label: "Jaguar", correctSlot: "S1", logicNote: "A jaguar is a spotted big cat, but it lives in Central and South America, not Africa.", fact: "The jaguar has the strongest bite of any big cat for its size, powerful enough to pierce a turtle's shell or a caiman's skull." },
      { label: "Lion", correctSlot: "S2", logicNote: "A lion is a big cat that lives in Africa, but its tawny coat has no spots.", fact: "Lions are the only cats that live in social groups, called prides, and the females do most of the hunting." },
      { label: "Giraffe", correctSlot: "S3", logicNote: "A giraffe has spots and lives in Africa, but it is not a cat.", fact: "Each giraffe's spot pattern is unique, and the dark patches hide a web of blood vessels that help the animal release body heat." },
      { label: "Leopard", correctSlot: "S4", logicNote: "A leopard is a spotted big cat that lives across Africa.", fact: "Leopards are strong enough to haul prey heavier than themselves up into trees, keeping their meals away from lions and hyenas." },
      { label: "Tiger", correctSlot: null },
      { label: "Dalmatian", correctSlot: null },
      { label: "Hippo", correctSlot: null },
      { label: "Saxophone", correctSlot: null }
    ]
  },
  medium: {
    title: "A US State Capital + Also a First Name + In the South",
    difficultyEstimate: 51,
    labels: { A: "A US State Capital", B: "Also a First Name", C: "In the South" },
    tiles: [
      { label: "Madison", correctSlot: "S1", logicNote: "Madison is the capital of Wisconsin and a popular first name, but Wisconsin is in the Midwest, not the South.", fact: "Madison took off as a girl's name after the 1984 movie Splash, in which Daryl Hannah's mermaid picks it off a Madison Avenue street sign." },
      { label: "Tallahassee", correctSlot: "S2", logicNote: "Tallahassee is the capital of Florida, a Southern state, but nobody is named Tallahassee.", fact: "Tallahassee became Florida's capital in 1824 because it sat roughly halfway between the territory's two main towns at the time, St. Augustine and Pensacola." },
      { label: "Charlotte", correctSlot: "S3", logicNote: "Charlotte is a common first name and the biggest city in North Carolina, a Southern state, but the state capital is Raleigh.", fact: "Charlotte, North Carolina is named after Queen Charlotte, the wife of King George III, which is why it is nicknamed the Queen City." },
      { label: "Montgomery", correctSlot: "S4", logicNote: "Montgomery is the capital of Alabama, a Southern state, and a first name, as in Montgomery Clift.", fact: "Montgomery was the first capital of the Confederacy in 1861 and, 94 years later, the home of the bus boycott that made Martin Luther King Jr. a national figure." },
      { label: "Boise", correctSlot: null },
      { label: "Birmingham", correctSlot: null },
      { label: "Oliver", correctSlot: null },
      { label: "Umbrella", correctSlot: null }
    ]
  },
  hard: {
    title: "Found in a Deck of Cards + A Tennis Term + A Golf Term",
    difficultyEstimate: 33,
    labels: { A: "Found in a Deck of Cards", B: "A Tennis Term", C: "A Golf Term" },
    tiles: [
      { label: "Deuce", correctSlot: "S1", logicNote: "A deuce is the two in a deck of cards and the tied score at 40-40 in tennis, but it is not a golf term.", fact: "Deuce in tennis comes from the French 'a deux', a reminder that a player needs two points in a row from there to win the game." },
      { label: "Club", correctSlot: "S2", logicNote: "Clubs are one of the four suits in a deck of cards and a club is what you swing in golf, but it is not a tennis term.", fact: "Golfers may carry no more than 14 clubs during a round, a limit the rules have set since 1938." },
      { label: "Slice", correctSlot: "S3", logicNote: "A slice is a spin shot in tennis and a shot that curves badly right for a right-handed golfer, but it is not found in a deck of cards.", fact: "A golf slice happens when the clubface is open compared with the swing path, and it is the single most common miss among weekend golfers." },
      { label: "Ace", correctSlot: "S4", logicNote: "An ace is the top card in a deck, an unreturned serve in tennis, and a hole-in-one in golf.", fact: "The odds of an average golfer making an ace on a par 3 are usually put at about 12,500 to 1." },
      { label: "Heart", correctSlot: null },
      { label: "Backhand", correctSlot: null },
      { label: "Birdie", correctSlot: null },
      { label: "Pelican", correctSlot: null }
    ]
  }
},

  {
  date: "2027-01-09",
  easy: {
    title: "A Shape + Has Four Sides + Has Equal Sides",
    difficultyEstimate: 82,
    labels: { A: "A Shape", B: "Has Four Sides", C: "Has Equal Sides" },
    tiles: [
      { label: "Rectangle", correctSlot: "S1", logicNote: "A rectangle is a shape with four sides, but two of them are longer than the other two.", fact: "A sheet of A4 paper is a rectangle whose sides are in the ratio of 1 to the square root of 2, so folding it in half gives the exact same proportions." },
      { label: "Equilateral Triangle", correctSlot: "S2", logicNote: "An equilateral triangle is a shape with equal sides, but it has three sides, not four.", fact: "Every angle in an equilateral triangle is exactly 60 degrees, no matter how big or small the triangle is." },
      { label: "Baseball Diamond", correctSlot: "S3", logicNote: "A baseball diamond has four equal sides, but it is a playing field, not a geometric shape.", fact: "The bases on a baseball diamond are 90 feet apart, a distance that has not changed since 1857." },
      { label: "Square", correctSlot: "S4", logicNote: "A square is a shape with four sides that are all equal.", fact: "Times Square is not a square at all; the famous intersection is shaped more like a bowtie." },
      { label: "Circle", correctSlot: null },
      { label: "Postcard", correctSlot: null },
      { label: "Yield Sign", correctSlot: null },
      { label: "Cloud", correctSlot: null }
    ]
  },
  medium: {
    title: "A Famous Painter + A Common English Word + Born in the US",
    difficultyEstimate: 52,
    labels: { A: "A Famous Painter", B: "A Common English Word", C: "Born in the US" },
    tiles: [
      { label: "Constable", correctSlot: "S1", logicNote: "Constable was a famous painter and a constable is a police officer, but John Constable was born in England.", fact: "John Constable painted The Hay Wain in 1821, and the mill pond he painted at Flatford is still recognizable today." },
      { label: "Warhol", correctSlot: "S2", logicNote: "Andy Warhol was a famous painter born in Pittsburgh, but warhol is not an English word.", fact: "Warhol's Campbell's Soup Cans has 32 canvases, one for every soup flavor the company sold in 1962." },
      { label: "Cruise", correctSlot: "S3", logicNote: "Cruise is a common word and Tom Cruise was born in Syracuse, New York, but he is an actor, not a painter.", fact: "Tom Cruise really did hang from the side of an Airbus during takeoff for the 2015 Mission: Impossible film Rogue Nation." },
      { label: "Pollock", correctSlot: "S4", logicNote: "Jackson Pollock was a famous painter born in Wyoming, and a pollock is a common fish.", fact: "Jackson Pollock painted his drip canvases on the floor of a barn in Springs, New York, walking around and onto them as he worked." },
      { label: "Rembrandt", correctSlot: null },
      { label: "Pebble", correctSlot: null },
      { label: "Obama", correctSlot: null },
      { label: "Puzzle", correctSlot: null }
    ]
  },
  hard: {
    title: "A Board Game + A Medical Term + A Military Term",
    difficultyEstimate: 37,
    labels: { A: "A Board Game", B: "A Medical Term", C: "A Military Term" },
    tiles: [
      { label: "Cranium", correctSlot: "S1", logicNote: "Cranium is a board game and the medical name for the skull, but it is not a military term.", fact: "Cranium was the first board game ever sold at Starbucks, a deal that helped make it a hit after its 1998 launch." },
      { label: "Battleship", correctSlot: "S2", logicNote: "Battleship is a board game and a military warship, but it is not a medical term.", fact: "Battleship started as a pencil-and-paper game in the 1930s before Milton Bradley released the plastic version in 1967." },
      { label: "Discharge", correctSlot: "S3", logicNote: "Patients are discharged from hospitals and soldiers are discharged from the military, but Discharge is not a board game.", fact: "The US military has five kinds of discharge, from honorable down to dishonorable, and the last one can only be handed down by a court-martial." },
      { label: "Operation", correctSlot: "S4", logicNote: "Operation is a board game, a surgical procedure, and a military mission.", fact: "The patient in the board game Operation is named Cavity Sam, and his nose lights up red when the tweezers touch the sides." },
      { label: "Scrabble", correctSlot: null },
      { label: "Battalion", correctSlot: null },
      { label: "Stethoscope", correctSlot: null },
      { label: "Hairbrush", correctSlot: null }
    ]
  }
},
  {
  date: "2027-01-08",
  easy: {
    title: "A Dairy Product + Yellow + Spreadable",
    difficultyEstimate: 82,
    labels: { A: "A Dairy Product", B: "Yellow", C: "Spreadable" },
    tiles: [
      { label: "American Cheese", correctSlot: "S1", logicNote: "American cheese is a yellow dairy product, but it comes in slices for melting, not for spreading.", fact: "James L. Kraft patented processed American cheese in 1916 as a cheese that would keep without refrigeration." },
      { label: "Cream Cheese", correctSlot: "S2", logicNote: "Cream cheese is a spreadable dairy product, but it is white, not yellow.", fact: "Philadelphia cream cheese has never been made in Philadelphia; the name was picked in the 1880s because the city was famous for fine dairy." },
      { label: "Mustard", correctSlot: "S3", logicNote: "Mustard is yellow and spreadable, but it is made from seeds, not milk.", fact: "Classic yellow mustard gets its bright color from turmeric, not from the mustard seeds themselves." },
      { label: "Butter", correctSlot: "S4", logicNote: "Butter is a dairy product that is yellow and spreadable.", fact: "It takes roughly 21 pounds of whole milk to churn a single pound of butter." },
      { label: "Milk", correctSlot: null },
      { label: "Sunflower", correctSlot: null },
      { label: "Peanut Butter", correctSlot: null },
      { label: "Backpack", correctSlot: null }
    ]
  },
  medium: {
    title: "A Famous Band + Has a Color in Its Name + From the UK",
    difficultyEstimate: 50,
    labels: { A: "A Famous Band", B: "Has a Color in Its Name", C: "From the UK" },
    tiles: [
      { label: "Green Day", correctSlot: "S1", logicNote: "Green Day is a famous band with a color in its name, but it comes from California, not the UK.", fact: "Green Day's album American Idiot was turned into a Broadway musical that won two Tony Awards in 2010." },
      { label: "The Rolling Stones", correctSlot: "S2", logicNote: "The Rolling Stones are a famous British band, but there is no color in their name.", fact: "The Rolling Stones took their name from a Muddy Waters song, Rollin' Stone, in 1962." },
      { label: "Black Cab", correctSlot: "S3", logicNote: "The black cab is a British icon with a color in its name, but it is a taxi, not a band.", fact: "London black cab drivers must pass The Knowledge, a test of some 25,000 streets that typically takes three to four years to learn." },
      { label: "Deep Purple", correctSlot: "S4", logicNote: "Deep Purple is a famous British band with a color in its name.", fact: "Deep Purple's Smoke on the Water describes a real fire that burned down a Swiss casino during a Frank Zappa concert in 1971." },
      { label: "Metallica", correctSlot: null },
      { label: "Scotland Yard", correctSlot: null },
      { label: "Red Square", correctSlot: null },
      { label: "Trombone", correctSlot: null }
    ]
  },
  hard: {
    title: "A Word in a US State Name + A Word in a Country Name + A Common Noun",
    difficultyEstimate: 36,
    labels: { A: "A Word in a US State Name", B: "A Word in a Country Name", C: "A Common Noun" },
    tiles: [
      { label: "New", correctSlot: "S1", logicNote: "New appears in New York and New Zealand, but it is an adjective, not a common noun.", fact: "Four US states begin with New, and New Zealand got its name from Dutch mapmakers after the province of Zeeland." },
      { label: "West", correctSlot: "S2", logicNote: "West appears in West Virginia and is a common noun, but no current country has West in its name.", fact: "West Virginia split from Virginia in 1863, during the Civil War, and is the only state formed by seceding from a Confederate state." },
      { label: "Republic", correctSlot: "S3", logicNote: "Republic appears in country names like the Dominican Republic and is a common noun, but it is in no US state name.", fact: "The Dominican Republic shares the island of Hispaniola with Haiti, the only island in the Caribbean split between two countries." },
      { label: "North", correctSlot: "S4", logicNote: "North appears in North Dakota and North Korea, and it is a common noun.", fact: "North and South Dakota joined the Union on the same day in 1889, and President Harrison shuffled the papers so no one knows which was admitted first." },
      { label: "Hampshire", correctSlot: null },
      { label: "United", correctSlot: null },
      { label: "Window", correctSlot: null },
      { label: "Happy", correctSlot: null }
    ]
  }
},
  {
  date: "2027-01-07",
  easy: {
    title: "A Dessert + Served Cold + Contains Fruit",
    difficultyEstimate: 81,
    labels: { A: "A Dessert", B: "Served Cold", C: "Contains Fruit" },
    tiles: [
      { label: "Chocolate Pudding", correctSlot: "S1", logicNote: "Chocolate pudding is a dessert served cold, but there is no fruit in it.", fact: "In Britain, pudding means dessert of any kind, so a British pudding might turn out to be a cake." },
      { label: "Peach Cobbler", correctSlot: "S2", logicNote: "Peach cobbler is a fruit dessert, but it comes out of the oven and is served warm.", fact: "Cobbler is said to get its name from its lumpy biscuit topping, which looks like a street of cobblestones." },
      { label: "Sangria", correctSlot: "S3", logicNote: "Sangria is served cold and full of fruit, but it is a drink, not a dessert.", fact: "Sangria takes its name from sangre, the Spanish word for blood, after the deep red color of the wine." },
      { label: "Cherry Cheesecake", correctSlot: "S4", logicNote: "Cherry cheesecake is a dessert that is served cold and topped with fruit.", fact: "New York cheesecake owes its dense texture to cream cheese, which was invented in New York State in 1872." },
      { label: "Brownie", correctSlot: null },
      { label: "Iced Tea", correctSlot: null },
      { label: "Trail Mix", correctSlot: null },
      { label: "Doorknob", correctSlot: null }
    ]
  },
  medium: {
    title: "A Founding Father + On US Paper Money + Was President",
    difficultyEstimate: 50,
    labels: { A: "A Founding Father", B: "On US Paper Money", C: "Was President" },
    tiles: [
      { label: "Franklin", correctSlot: "S1", logicNote: "Benjamin Franklin was a Founding Father and is on the $100 bill, but he was never president.", fact: "The $100 bill is nicknamed a Benjamin, and Franklin is one of only two non-presidents on current US paper money." },
      { label: "John Adams", correctSlot: "S2", logicNote: "John Adams was a Founding Father and the second president, but he is not on any US paper money.", fact: "John Adams was the first president to live in the White House, moving in in 1800 while the building was still unfinished." },
      { label: "Jackson", correctSlot: "S3", logicNote: "Andrew Jackson was president and is on the $20 bill, but he was born in 1767 and was not one of the Founding Fathers.", fact: "Andrew Jackson distrusted paper money and killed the national bank, which makes his face on the $20 bill a favorite irony of historians." },
      { label: "Washington", correctSlot: "S4", logicNote: "George Washington was a Founding Father, is on the $1 bill, and was the first president.", fact: "Washington has appeared on the $1 bill since 1869, longer than any other face on American money." },
      { label: "Thomas Paine", correctSlot: null },
      { label: "Reagan", correctSlot: null },
      { label: "Nixon", correctSlot: null },
      { label: "Elvis", correctSlot: null }
    ]
  },
  hard: {
    title: "Can Follow 'Sun' + Can Follow 'Moon' + Can Follow 'Star'",
    difficultyEstimate: 37,
    labels: { A: "Can Follow 'Sun'", B: "Can Follow 'Moon'", C: "Can Follow 'Star'" },
    tiles: [
      { label: "Beam", correctSlot: "S1", logicNote: "Beam makes sunbeam and moonbeam, but starbeam is not a word.", fact: "A sunbeam you see right now left the Sun a little over eight minutes ago." },
      { label: "Burst", correctSlot: "S2", logicNote: "Burst makes sunburst and starburst, but moonburst is not a word.", fact: "Starburst candies were sold in Britain as Opal Fruits for decades before taking the American name worldwide." },
      { label: "Dust", correctSlot: "S3", logicNote: "Dust makes moondust and stardust, but sundust is not a word.", fact: "Stardust is literal: the calcium in your bones and the iron in your blood were forged inside stars that died long before the Sun was born." },
      { label: "Less", correctSlot: "S4", logicNote: "Less makes sunless, moonless, and starless.", fact: "On a clear, moonless night far from city lights, the naked eye can pick out roughly 2,500 stars." },
      { label: "Burn", correctSlot: null },
      { label: "Walk", correctSlot: null },
      { label: "Ship", correctSlot: null },
      { label: "Doorbell", correctSlot: null }
    ]
  }
},
  {
  date: "2027-01-06",
  easy: {
    title: "A Vegetable + Orange + Eaten Raw",
    difficultyEstimate: 82,
    labels: { A: "A Vegetable", B: "Orange", C: "Eaten Raw" },
    tiles: [
      { label: "Sweet Potato", correctSlot: "S1", logicNote: "A sweet potato is an orange vegetable, but it is baked, roasted, or mashed, not eaten raw.", fact: "The orange sweet potatoes Americans often call yams are not yams at all; true yams are starchy tubers from Africa and Asia." },
      { label: "Celery", correctSlot: "S2", logicNote: "Celery is a vegetable eaten raw, but it is green, not orange.", fact: "Celery was once so prized in America that Victorian hosts displayed it on the table in special glass vases." },
      { label: "Cantaloupe", correctSlot: "S3", logicNote: "Cantaloupe is orange and eaten raw, but it is a fruit, not a vegetable.", fact: "Cantaloupe is named for Cantalupo, a papal estate near Rome where the melon was grown in the 1700s." },
      { label: "Carrot", correctSlot: "S4", logicNote: "A carrot is an orange vegetable that is eaten raw.", fact: "Carrots were mostly purple and white until Dutch growers bred the orange variety in the 1600s." },
      { label: "Artichoke", correctSlot: null },
      { label: "Basketball", correctSlot: null },
      { label: "Sushi", correctSlot: null },
      { label: "Blanket", correctSlot: null }
    ]
  },
  medium: {
    title: "A Cartoon Dog + A Disney Character + Also an Everyday Word",
    difficultyEstimate: 50,
    labels: { A: "A Cartoon Dog", B: "A Disney Character", C: "Also an Everyday Word" },
    tiles: [
      { label: "Pongo", correctSlot: "S1", logicNote: "Pongo is the Disney dalmatian dad in 101 Dalmatians, but pongo is not an everyday word.", fact: "Pongo and Perdita end up with 99 puppies, and Disney animators used Xerox copying to get all those spots on screen in 1961." },
      { label: "Snoopy", correctSlot: "S2", logicNote: "Snoopy is a cartoon dog and snoopy means nosy, but he belongs to Peanuts, not Disney.", fact: "Snoopy has been NASA's safety mascot since 1968, and the Apollo 10 lunar module was nicknamed Snoopy." },
      { label: "Grumpy", correctSlot: "S3", logicNote: "Grumpy is a Disney dwarf and an everyday word, but he is a dwarf, not a dog.", fact: "Before settling on the seven dwarfs, Walt Disney's team considered names like Jumpy, Deafy, and Burpy." },
      { label: "Goofy", correctSlot: "S4", logicNote: "Goofy is a cartoon dog, a Disney character, and an everyday word for silly.", fact: "Goofy debuted in 1932 under the name Dippy Dawg and did not become Goofy until a few years later." },
      { label: "Odie", correctSlot: null },
      { label: "Elsa", correctSlot: null },
      { label: "Lazy", correctSlot: null },
      { label: "Microwave", correctSlot: null }
    ]
  },
  hard: {
    title: "Has an NBA Team + Has an NFL Team + A State Capital",
    difficultyEstimate: 38,
    labels: { A: "Has an NBA Team", B: "Has an NFL Team", C: "A State Capital" },
    tiles: [
      { label: "Philadelphia", correctSlot: "S1", logicNote: "Philadelphia has the 76ers and the Eagles, but Pennsylvania's capital is Harrisburg.", fact: "Philadelphia fans famously booed Santa Claus at an Eagles game in 1968, a story the city has never lived down." },
      { label: "Salt Lake City", correctSlot: "S2", logicNote: "Salt Lake City has the Jazz and is Utah's capital, but it has no NFL team.", fact: "The Jazz kept their name when they moved from New Orleans to Salt Lake City in 1979, which is why a Utah team is named for Louisiana music." },
      { label: "Nashville", correctSlot: "S3", logicNote: "Nashville has the Titans and is Tennessee's capital, but it has no NBA team.", fact: "The Titans arrived as the Houston Oilers in 1997 and played two seasons as the Tennessee Oilers before taking their new name." },
      { label: "Atlanta", correctSlot: "S4", logicNote: "Atlanta has the Hawks, the Falcons, and the Georgia state capitol.", fact: "Atlanta became Georgia's capital in 1868, and it hosted the Summer Olympics in 1996." },
      { label: "Austin", correctSlot: null },
      { label: "Green Bay", correctSlot: null },
      { label: "Memphis", correctSlot: null },
      { label: "Tulsa", correctSlot: null }
    ]
  }
},
  {
  date: "2027-01-05",
  easy: {
    title: "A Fruit + Red + Found in a Pie",
    difficultyEstimate: 82,
    labels: { A: "A Fruit", B: "Red", C: "Found in a Pie" },
    tiles: [
      { label: "Pomegranate", correctSlot: "S1", logicNote: "A pomegranate is a red fruit, but nobody bakes it into a pie.", fact: "A single pomegranate can hold more than 600 seeds, each wrapped in its own juicy red coating." },
      { label: "Blueberry", correctSlot: "S2", logicNote: "Blueberries are a fruit found in pies, but they are blue, not red.", fact: "Maine grows most of the world's wild blueberries, and blueberries are one of the very few naturally blue foods." },
      { label: "Rhubarb", correctSlot: "S3", logicNote: "Rhubarb is red and found in pies, but it is a vegetable, not a fruit.", fact: "Rhubarb stalks are safe to eat, but the big leaves are poisonous because they are loaded with oxalic acid." },
      { label: "Cherry", correctSlot: "S4", logicNote: "A cherry is a red fruit that is found in pies.", fact: "The cherry trees around Washington, DC's Tidal Basin were a gift of about 3,000 trees from the mayor of Tokyo in 1912." },
      { label: "Mango", correctSlot: null },
      { label: "Stop Sign", correctSlot: null },
      { label: "Pecan", correctSlot: null },
      { label: "Keyboard", correctSlot: null }
    ]
  },
  medium: {
    title: "A European City + A Food Is Named After It + In Germany",
    difficultyEstimate: 50,
    labels: { A: "A European City", B: "A Food Is Named After It", C: "In Germany" },
    tiles: [
      { label: "Vienna", correctSlot: "S1", logicNote: "Vienna is a European city that gave its name to the Vienna sausage, but it is in Austria, not Germany.", fact: "In Vienna the sausage Americans call a wiener is known as a Frankfurter, while in Frankfurt it is called a Wiener." },
      { label: "Munich", correctSlot: "S2", logicNote: "Munich is a European city in Germany, but no food is named after it.", fact: "Munich's Oktoberfest began in 1810 as a public party for the wedding of Crown Prince Ludwig, and the city simply kept celebrating every year." },
      { label: "Black Forest", correctSlot: "S3", logicNote: "The Black Forest is in Germany and gave its name to Black Forest cake, but it is a mountain region, not a city.", fact: "Black Forest cake is named less for the trees than for kirsch, the cherry brandy from the region that soaks the cake." },
      { label: "Hamburg", correctSlot: "S4", logicNote: "Hamburg is a European city in Germany, and the hamburger is named after it.", fact: "The hamburger traces back to Hamburg steak, a minced beef dish German immigrants brought to American port cities in the 1800s." },
      { label: "Barcelona", correctSlot: null },
      { label: "Buffalo", correctSlot: null },
      { label: "Autobahn", correctSlot: null },
      { label: "Accordion", correctSlot: null }
    ]
  },
  hard: {
    title: "Can Precede 'Board' + Can Precede 'Light' + Can Precede 'Line'",
    difficultyEstimate: 37,
    labels: { A: "Can Precede 'Board'", B: "Can Precede 'Light'", C: "Can Precede 'Line'" },
    tiles: [
      { label: "Star", correctSlot: "S1", logicNote: "Star makes starboard and starlight, but starline is not a word.", fact: "Starboard comes from the Old English steer board, the steering oar that hung off the right side of early ships." },
      { label: "Base", correctSlot: "S2", logicNote: "Base makes baseboard and baseline, but baselight is not a word.", fact: "Baseboards exist mostly to hide the gap builders leave where a wall meets the floor." },
      { label: "Sky", correctSlot: "S3", logicNote: "Sky makes skylight and skyline, but skyboard is not a word.", fact: "Skyline originally meant the horizon itself, long before it described a city's silhouette." },
      { label: "Head", correctSlot: "S4", logicNote: "Head makes headboard, headlight, and headline.", fact: "The New York Post's 1983 headline Headless Body in Topless Bar is still taught in journalism classes." },
      { label: "Surf", correctSlot: null },
      { label: "Flash", correctSlot: null },
      { label: "Finish", correctSlot: null },
      { label: "Velvet", correctSlot: null }
    ]
  }
},
  {
  date: "2027-01-04",
  easy: {
    title: "A Body of Water + Salty + Named After a Color",
    difficultyEstimate: 80,
    labels: { A: "A Body of Water", B: "Salty", C: "Named After a Color" },
    tiles: [
      { label: "Dead Sea", correctSlot: "S1", logicNote: "The Dead Sea is a famously salty body of water, but its name comes from its lifelessness, not a color.", fact: "The Dead Sea is nearly ten times saltier than the ocean, so swimmers float on the surface without trying." },
      { label: "Yellow River", correctSlot: "S2", logicNote: "The Yellow River is a body of water named after a color, but it is fresh water, not salty.", fact: "The Yellow River takes its name and color from the fine yellow silt it carries, and it has changed course so often it was nicknamed China's Sorrow." },
      { label: "Blue Cheese", correctSlot: "S3", logicNote: "Blue cheese is salty and named after a color, but it is not a body of water.", fact: "The blue veins in blue cheese are mold, and traditional Roquefort is aged in limestone caves in the south of France." },
      { label: "Red Sea", correctSlot: "S4", logicNote: "The Red Sea is a salty body of water named after a color.", fact: "The Red Sea is one of the saltiest seas in the world, partly because no major river flows into it and the desert heat evaporates its water quickly." },
      { label: "Lake Michigan", correctSlot: null },
      { label: "Pickle", correctSlot: null },
      { label: "Pink Panther", correctSlot: null },
      { label: "Greenland", correctSlot: null }
    ]
  },
  medium: {
    title: "A US President + A Car Brand + Also a Verb",
    difficultyEstimate: 50,
    labels: { A: "A US President", B: "A Car Brand", C: "Also a Verb" },
    tiles: [
      { label: "Lincoln", correctSlot: "S1", logicNote: "Lincoln was a president and is a car brand, but lincoln is not a verb.", fact: "The Lincoln car company was founded in 1917 by Henry Leland, who named it after the president he had voted for in 1864." },
      { label: "Grant", correctSlot: "S2", logicNote: "Grant was a president and you can grant a wish, but Grant is not a car brand.", fact: "Ulysses S. Grant was born Hiram Ulysses Grant; a congressman's paperwork error at West Point renamed him Ulysses S., and he kept it for life." },
      { label: "Dodge", correctSlot: "S3", logicNote: "Dodge is a car brand and you can dodge a question, but no president was named Dodge.", fact: "The Dodge brothers built parts for Henry Ford before launching their own car in 1914, and the ram hood ornament arrived in the 1930s." },
      { label: "Ford", correctSlot: "S4", logicNote: "Ford was a president, is a car brand, and you can ford a stream.", fact: "Gerald Ford is the only person to serve as both vice president and president without being elected to either office." },
      { label: "Carter", correctSlot: null },
      { label: "Toyota", correctSlot: null },
      { label: "Whistle", correctSlot: null },
      { label: "Spoon", correctSlot: null }
    ]
  },
  hard: {
    title: "A Dance + A NATO Alphabet Word + Latin American",
    difficultyEstimate: 37,
    labels: { A: "A Dance", B: "A NATO Alphabet Word", C: "Latin American" },
    tiles: [
      { label: "Foxtrot", correctSlot: "S1", logicNote: "The foxtrot is a dance and the NATO word for F, but it comes from New York ballrooms, not Latin America.", fact: "The foxtrot is said to be named for vaudeville performer Harry Fox, who trotted to ragtime music in a 1914 New York show." },
      { label: "Salsa", correctSlot: "S2", logicNote: "Salsa is a Latin American dance, but it is not a word in the NATO alphabet.", fact: "Salsa music and dance took their modern shape among Cuban and Puerto Rican musicians in New York City in the 1960s and 70s." },
      { label: "Lima", correctSlot: "S3", logicNote: "Lima is the NATO word for L and the capital of Peru in Latin America, but it is not a dance.", fact: "Lima was founded by Francisco Pizarro in 1535 and named the City of Kings because its site was chosen around the feast of Epiphany." },
      { label: "Tango", correctSlot: "S4", logicNote: "Tango is a dance, the NATO word for T, and Latin American through and through.", fact: "The tango was born in the port neighborhoods of Buenos Aires and Montevideo in the late 1800s and joined UNESCO's cultural heritage list in 2009." },
      { label: "Waltz", correctSlot: null },
      { label: "Hotel", correctSlot: null },
      { label: "Argentina", correctSlot: null },
      { label: "Zulu", correctSlot: null }
    ]
  }
},
  {
  date: "2027-01-03",
  theme: "New Year's Week",
  easy: {
    title: "A Superhero + Wears a Cape + Can Fly",
    difficultyEstimate: 82,
    labels: { A: "A Superhero", B: "Wears a Cape", C: "Can Fly" },
    tiles: [
      { label: "Batman", correctSlot: "S1", logicNote: "Batman is a superhero who wears a cape, but he glides and climbs rather than flies.", fact: "Batman first appeared in Detective Comics in 1939, a year after Superman, and his creators deliberately gave him no superpowers." },
      { label: "Iron Man", correctSlot: "S2", logicNote: "Iron Man is a superhero who flies on his suit's thrusters, but he wears armor, not a cape.", fact: "Stan Lee said he made Tony Stark a wealthy weapons maker in 1963 as a challenge, to see if he could get readers to like a character they should dislike." },
      { label: "Vampire", correctSlot: "S3", logicNote: "A vampire wears a cape and can fly as a bat, but a vampire is a monster, not a superhero.", fact: "The vampire's cape is a stage invention: it came from 1920s theater productions of Dracula, where a high collar hid the actor slipping through a trapdoor." },
      { label: "Superman", correctSlot: "S4", logicNote: "Superman is a superhero who wears a cape and can fly.", fact: "Superman could not fly in his earliest comics; he could only leap tall buildings, and flight was added for the animated cartoons of the 1940s." },
      { label: "Spider-Man", correctSlot: null },
      { label: "Magician", correctSlot: null },
      { label: "Airplane", correctSlot: null },
      { label: "Lawn Mower", correctSlot: null }
    ]
  },
  medium: {
    title: "Can Be Toasted + Can Be Buttered + Served at Breakfast",
    difficultyEstimate: 52,
    labels: { A: "Can Be Toasted", B: "Can Be Buttered", C: "Served at Breakfast" },
    tiles: [
      { label: "Hamburger Bun", correctSlot: "S1", logicNote: "A hamburger bun gets toasted and buttered, but it is not a breakfast food.", fact: "The first hamburger served on a bun is often credited to Oscar Weber Bilby of Tulsa, who used homemade yeast buns at a Fourth of July cookout in 1891." },
      { label: "Pop-Tart", correctSlot: "S2", logicNote: "A Pop-Tart goes in the toaster and is eaten at breakfast, but nobody butters one.", fact: "Pop-Tarts arrived in 1964 and were originally unfrosted, because Kellogg's worried that frosting would melt in a toaster." },
      { label: "Pancake", correctSlot: "S3", logicNote: "A pancake is buttered and served at breakfast, but it is not toasted.", fact: "The town of Olney, England has run a Shrove Tuesday pancake race since 1445, with contestants flipping pancakes in a pan as they run." },
      { label: "Raisin Bread", correctSlot: "S4", logicNote: "Raisin bread is toasted, buttered, and served at breakfast.", fact: "Raisins are roughly 60 percent sugar by weight, which is why raisin bread browns so quickly in the toaster." },
      { label: "Marshmallow", correctSlot: null },
      { label: "Corn on the Cob", correctSlot: null },
      { label: "Yogurt", correctSlot: null },
      { label: "Coconut", correctSlot: null }
    ]
  },
  hard: {
    title: "Can Be Broken + Can Be Kept + Can Be Set",
    difficultyEstimate: 32,
    labels: { A: "Can Be Broken", B: "Can Be Kept", C: "Can Be Set" },
    tiles: [
      { label: "Promise", correctSlot: "S1", logicNote: "A promise can be broken or kept, but nobody sets a promise.", fact: "The pinky promise traces to Japan, where the old yubikiri custom warned that whoever broke the promise would owe a finger." },
      { label: "Bone", correctSlot: "S2", logicNote: "A bone can be broken and a doctor can set it, but a bone is not something you keep the way you keep a promise.", fact: "A broken bone that is set properly heals so completely, especially in children, that after a few years an X-ray often cannot show where the break was." },
      { label: "Pace", correctSlot: "S3", logicNote: "You can set the pace and keep pace, but you do not break a pace.", fact: "In distance running, the hired pacesetters who set a fast pace for the leaders and then drop out are called rabbits." },
      { label: "Record", correctSlot: "S4", logicNote: "A record can be broken, kept, and set.", fact: "The Guinness World Records book began in 1955 after the Guinness brewery's managing director got into an argument over which was Europe's fastest game bird." },
      { label: "Ice", correctSlot: null },
      { label: "Secret", correctSlot: null },
      { label: "Sail", correctSlot: null },
      { label: "Trap", correctSlot: null }
    ]
  }
},
  {
  date: "2027-01-02",
  theme: "New Year's Week",
  easy: {
    title: "Represents a Zodiac Sign + Lives in Water + Has Claws",
    difficultyEstimate: 79,
    labels: { A: "Represents a Zodiac Sign", B: "Lives in Water", C: "Has Claws" },
    tiles: [
      { label: "Fish", correctSlot: "S1", logicNote: "A fish stands for Pisces and lives in water, but it has fins, not claws.", fact: "Pisces is drawn as two fish tied together by a cord and swimming in opposite directions." },
      { label: "Scorpion", correctSlot: "S2", logicNote: "A scorpion stands for Scorpio and has claws, but it lives in deserts, not water.", fact: "Scorpions glow blue-green under ultraviolet light, which is how researchers find them in the desert at night." },
      { label: "Lobster", correctSlot: "S3", logicNote: "A lobster lives in water and has claws, but no zodiac sign is a lobster.", fact: "Lobsters were once so plentiful in New England that they were fed to prisoners and servants, who complained about getting them too often." },
      { label: "Crab", correctSlot: "S4", logicNote: "A crab stands for Cancer, lives in water, and has claws.", fact: "Cancer is the faintest of the twelve zodiac constellations, with no star brighter than fourth magnitude." },
      { label: "Scales", correctSlot: null },
      { label: "Archer", correctSlot: null },
      { label: "Bear", correctSlot: null },
      { label: "Dolphin", correctSlot: null }
    ]
  },
  medium: {
    title: "Served at Brunch + Named After a Place + Contains Eggs",
    difficultyEstimate: 50,
    labels: { A: "Served at Brunch", B: "Named After a Place", C: "Contains Eggs" },
    tiles: [
      { label: "English Muffin", correctSlot: "S1", logicNote: "An English muffin is served at brunch and named after England, but it is made without eggs.", fact: "English muffins were invented in New York in the 1880s by an English immigrant named Samuel Bath Thomas, so they are not actually an English food." },
      { label: "Frittata", correctSlot: "S2", logicNote: "A frittata is served at brunch and full of eggs, but its name comes from the Italian word for fried, not a place.", fact: "Unlike a French omelet, a frittata is cooked slowly, often finished in the oven, and is never folded." },
      { label: "Baked Alaska", correctSlot: "S3", logicNote: "Baked Alaska is named after Alaska and its meringue is made of egg whites, but it is a dessert, not something served at brunch.", fact: "Baked Alaska is said to have been named at Delmonico's in New York in 1867 to celebrate the purchase of Alaska, and its meringue shields the ice cream from the oven's heat." },
      { label: "Denver Omelet", correctSlot: "S4", logicNote: "A Denver omelet is served at brunch, named after Denver, and made of eggs.", fact: "The Denver omelet, ham, onion and green pepper folded into eggs, was long served between two slices of toast as the Denver sandwich." },
      { label: "Hash Browns", correctSlot: null },
      { label: "Buffalo Wings", correctSlot: null },
      { label: "Custard", correctSlot: null },
      { label: "Hammock", correctSlot: null }
    ]
  },
  hard: {
    title: "A Baby Animal + Also a Verb + Means a Young or New Person",
    difficultyEstimate: 37,
    labels: { A: "A Baby Animal", B: "Also a Verb", C: "Means a Young or New Person" },
    tiles: [
      { label: "Fawn", correctSlot: "S1", logicNote: "A fawn is a baby deer and to fawn is to flatter, but fawn does not mean a young or new person.", fact: "Fawn as a verb comes from an Old English word for rejoicing and originally described a dog wagging its tail, not a deer." },
      { label: "Fledgling", correctSlot: "S2", logicNote: "A fledgling is a baby bird just learning to fly and also a newcomer who is just starting out, but fledgling is not a verb.", fact: "A fledgling bird often spends several days hopping around on the ground while its parents keep feeding it, which is why wildlife rescuers say to leave them alone." },
      { label: "Squirt", correctSlot: "S3", logicNote: "You can squirt water and call a small kid a little squirt, but a squirt is not a baby animal.", fact: "Squirt entered English in the 1400s as a word for a thin jet of liquid, and the nickname for a pint-sized upstart came along about 400 years later." },
      { label: "Kid", correctSlot: "S4", logicNote: "A kid is a baby goat, to kid is to joke, and a kid is a young person.", fact: "Kid has meant a young goat since the 1200s and was only slang for a child until around 1900, when it became standard English." },
      { label: "Piglet", correctSlot: null },
      { label: "Hound", correctSlot: null },
      { label: "Junior", correctSlot: null },
      { label: "Wrench", correctSlot: null }
    ]
  }
},
  {
  date: "2027-01-01",
  theme: "New Year's Week",
  easy: {
    title: "A Hot Beverage + Helps You Wake Up + Comes From a Bean",
    difficultyEstimate: 80,
    labels: { A: "A Hot Beverage", B: "Helps You Wake Up", C: "Comes From a Bean" },
    tiles: [
      { label: "Green Tea", correctSlot: "S1", logicNote: "Green tea is a hot drink with enough caffeine to wake you up, but it comes from leaves, not a bean.", fact: "Tea is the most consumed drink in the world after water, and green and black tea come from the very same plant." },
      { label: "Cocoa", correctSlot: "S2", logicNote: "Cocoa is a hot drink made from cocoa beans, but it is a bedtime comfort, not a wake-up call.", fact: "The Aztecs drank chocolate as a bitter, spiced beverage, and sugar was only added after it reached Europe." },
      { label: "Cold Brew", correctSlot: "S3", logicNote: "Cold brew comes from coffee beans and delivers a caffeine jolt, but it is served cold.", fact: "Cold brew steeps grounds in cold water for 12 to 24 hours, which pulls out less acid than hot brewing and gives a smoother cup." },
      { label: "Espresso", correctSlot: "S4", logicNote: "Espresso is hot, comes from coffee beans, and is the classic morning wake-up.", fact: "Espresso means pressed out in Italian, and a shot is made by forcing hot water through finely ground coffee in about 25 to 30 seconds." },
      { label: "Warm Milk", correctSlot: null },
      { label: "Alarm Clock", correctSlot: null },
      { label: "Tofu", correctSlot: null },
      { label: "Snowball", correctSlot: null }
    ]
  },
  medium: {
    title: "A Yoga Pose + An Animal + Also a Verb",
    difficultyEstimate: 50,
    labels: { A: "A Yoga Pose", B: "An Animal", C: "Also a Verb" },
    tiles: [
      { label: "Cobra", correctSlot: "S1", logicNote: "Cobra is a classic yoga pose and a snake, but cobra is not a verb.", fact: "In the traditional twelve-step sun salutation, cobra is the backbend that comes right after the low push-up position." },
      { label: "Chair", correctSlot: "S2", logicNote: "Chair is a yoga pose and you can chair a meeting, but a chair is not an animal.", fact: "Chair pose is called utkatasana in Sanskrit, which translates roughly as fierce or powerful pose, with no chair in the name at all." },
      { label: "Wolf", correctSlot: "S3", logicNote: "A wolf is an animal and you can wolf down a meal, but there is no wolf pose in yoga.", fact: "A wolf can eat around 20 pounds of meat in a single sitting, which is where wolfing down a meal comes from." },
      { label: "Cow", correctSlot: "S4", logicNote: "Cow is the arching half of the cat-cow yoga sequence, a farm animal, and a verb meaning to intimidate.", fact: "In the cat-cow warm-up, cow is the half where the belly drops and the chest lifts on an inhale, and it is often the first backbend a beginner learns." },
      { label: "Warrior", correctSlot: null },
      { label: "Panda", correctSlot: null },
      { label: "Whisper", correctSlot: null },
      { label: "Suitcase", correctSlot: null }
    ]
  },
  hard: {
    title: "Describes Wine + Describes Humor + Describes Weather",
    difficultyEstimate: 37,
    labels: { A: "Describes Wine", B: "Describes Humor", C: "Describes Weather" },
    tiles: [
      { label: "Sparkling", correctSlot: "S1", logicNote: "Wine can be sparkling and so can wit, but nobody calls the weather sparkling.", fact: "Sparkling wine gets its fizz from a second fermentation inside the bottle, and one bottle of champagne holds roughly 49 million bubbles." },
      { label: "Crisp", correctSlot: "S2", logicNote: "A white wine can be crisp and so can an autumn day, but humor is not called crisp.", fact: "When wine lovers call a white crisp they mean it has bright acidity, the same quality that makes a cold glass taste refreshing." },
      { label: "Biting", correctSlot: "S3", logicNote: "Humor can be biting and so can a cold wind, but wine is not described as biting.", fact: "Wind chill, the measure of how biting the cold feels on skin, was first worked out by two explorers in Antarctica in the 1940s." },
      { label: "Dry", correctSlot: "S4", logicNote: "Dry describes a wine with little sugar, a deadpan sense of humor, and a day without rain.", fact: "Champagne labels are famously backward: a bottle marked brut is drier than one marked extra dry." },
      { label: "Corny", correctSlot: null },
      { label: "Muggy", correctSlot: null },
      { label: "Fruity", correctSlot: null },
      { label: "Red", correctSlot: null }
    ]
  }
},
  {
  date: "2026-12-31",
  theme: "New Year's Week",
  easy: {
    title: "Hangs on a Wall + Has Numbers + Has Pictures",
    difficultyEstimate: 80,
    labels: { A: "Hangs on a Wall", B: "Has Numbers", C: "Has Pictures" },
    tiles: [
      { label: "Clock", correctSlot: "S1", logicNote: "A clock hangs on a wall and has numbers, but it has no pictures.", fact: "The first mechanical clocks in medieval Europe had no faces or hands at all and simply rang a bell to mark the hours." },
      { label: "Family Photo", correctSlot: "S2", logicNote: "A family photo hangs on a wall and is a picture, but it has no numbers.", fact: "The first photograph to capture a person was taken in Paris in 1838, a man who stood still long enough to have his shoes shined." },
      { label: "Postage Stamp", correctSlot: "S3", logicNote: "A postage stamp has a number for its value and a picture, but it does not hang on a wall.", fact: "The first adhesive postage stamp, Britain's Penny Black of 1840, carried a portrait of Queen Victoria but no country name, a tradition British stamps keep to this day." },
      { label: "Calendar", correctSlot: "S4", logicNote: "A calendar hangs on a wall, has numbers for the dates, and has a picture for every month.", fact: "The calendar we hang today was introduced in 1582, and the switch skipped ten days so that October 4 was followed by October 15." },
      { label: "Mirror", correctSlot: null },
      { label: "Ruler", correctSlot: null },
      { label: "Cartoon", correctSlot: null },
      { label: "Bucket", correctSlot: null }
    ]
  },
  medium: {
    title: "A Famous Writer + From Scotland + A Common Word",
    difficultyEstimate: 50,
    labels: { A: "A Famous Writer", B: "From Scotland", C: "A Common Word" },
    tiles: [
      { label: "Walter Scott", correctSlot: "S1", logicNote: "Walter Scott was a famous writer from Scotland, but his name is not a common word.", fact: "Edinburgh's Waverley railway station is named after Walter Scott's novels, making it the only station in the world named for a work of fiction." },
      { label: "Frost", correctSlot: "S2", logicNote: "Robert Frost was a famous writer and frost is a common word, but he was from New England, not Scotland.", fact: "Robert Frost recited a poem at John F. Kennedy's 1961 inauguration, the first poet ever to do so at a presidential swearing-in." },
      { label: "Kilt", correctSlot: "S3", logicNote: "A kilt is from Scotland and kilt is a common word, but it is not a writer.", fact: "The word kilt comes from an old Scandinavian verb meaning to tuck up, describing how the pleated cloth was gathered at the waist." },
      { label: "Burns", correctSlot: "S4", logicNote: "Robert Burns was a famous writer from Scotland, and burns is a common word.", fact: "Robert Burns sent Auld Lang Syne to a Scottish song collection in 1788, and it became the song the world sings at midnight on New Year's Eve." },
      { label: "Shakespeare", correctSlot: null },
      { label: "William Wallace", correctSlot: null },
      { label: "Ocean", correctSlot: null },
      { label: "Hemingway", correctSlot: null }
    ]
  },
  hard: {
    title: "Can Follow 'Mid' + Can Follow 'Over' + Can Follow 'Week'",
    difficultyEstimate: 38,
    labels: { A: "Can Follow 'Mid'", B: "Can Follow 'Over'", C: "Can Follow 'Week'" },
    tiles: [
      { label: "Size", correctSlot: "S1", logicNote: "Size gives midsize and oversize, but weeksize is not a word.", fact: "The EPA sorts cars into size classes by interior volume, and a midsize car has between 110 and 119 cubic feet of passenger and cargo space." },
      { label: "Day", correctSlot: "S2", logicNote: "Day gives midday and weekday, but there is no overday.", fact: "Midday, when the sun stands highest, is called solar noon, and it rarely lands at exactly 12:00 on the clock." },
      { label: "Long", correctSlot: "S3", logicNote: "Long gives overlong and weeklong, but midlong is not a word.", fact: "The word long has barely changed since Old English, where it was spelled lang, the form that survives in Scots and in Auld Lang Syne." },
      { label: "Night", correctSlot: "S4", logicNote: "Night works all three ways: midnight, overnight, and weeknight.", fact: "On the 24-hour clock midnight is written 00:00 and counts as the first moment of the new day, which is why the year turns over at that instant." },
      { label: "Time", correctSlot: null },
      { label: "End", correctSlot: null },
      { label: "Town", correctSlot: null },
      { label: "Coat", correctSlot: null }
    ]
  }
},
  {
  date: "2026-12-30",
  theme: "New Year's Week",
  easy: {
    title: "Thrown at Celebrations + Made of Paper + Comes in Many Colors",
    difficultyEstimate: 80,
    labels: { A: "Thrown at Celebrations", B: "Made of Paper", C: "Comes in Many Colors" },
    tiles: [
      { label: "Ticker Tape", correctSlot: "S1", logicNote: "Ticker tape is paper thrown at parades, but it came in one color, white.", fact: "Ticker-tape parades got their name from the paper strips of stock tickers that office workers tossed from windows along Broadway." },
      { label: "Bouquet", correctSlot: "S2", logicNote: "A bouquet is thrown at weddings and comes in every color, but it is made of flowers, not paper.", fact: "Queen Victoria carried myrtle in her 1840 wedding bouquet, and British royal brides have carried sprigs from the same plant ever since." },
      { label: "Origami", correctSlot: "S3", logicNote: "Origami is made of paper in every color, but it is folded and displayed, not thrown.", fact: "The word origami combines the Japanese words for folding and paper, and a traditional crane is folded from a single uncut square." },
      { label: "Confetti", correctSlot: "S4", logicNote: "Confetti is thrown at celebrations, made of paper, and comes in many colors.", fact: "Times Square drops about 3,000 pounds of confetti at midnight, and some pieces carry wishes the public wrote earlier in the year." },
      { label: "Rice", correctSlot: null },
      { label: "Envelope", correctSlot: null },
      { label: "Crayons", correctSlot: null },
      { label: "Pogo Stick", correctSlot: null }
    ]
  },
  medium: {
    title: "Has a Beard + Carries a Weapon + Greek",
    difficultyEstimate: 52,
    labels: { A: "Has a Beard", B: "Carries a Weapon", C: "Greek" },
    tiles: [
      { label: "Genghis Khan", correctSlot: "S1", logicNote: "Genghis Khan is pictured with a beard and carried a sword into battle, but he was Mongol, not Greek.", fact: "Genghis Khan's burial site was kept so secret that it has never been found, despite centuries of searching in Mongolia." },
      { label: "Socrates", correctSlot: "S2", logicNote: "Socrates was Greek and famously bearded, but he carried arguments, not weapons.", fact: "Socrates wrote nothing down; everything we know about him comes from students like Plato and Xenophon." },
      { label: "Athena", correctSlot: "S3", logicNote: "Athena is Greek and carries a spear, but as a goddess she has no beard.", fact: "Athens is named for Athena, who in myth won the city by giving its people the olive tree." },
      { label: "Zeus", correctSlot: "S4", logicNote: "Zeus is Greek, bearded, and carries his thunderbolt as a weapon.", fact: "The ancient Olympic Games were held at Olympia every four years in honor of Zeus." },
      { label: "Medusa", correctSlot: null },
      { label: "Abraham Lincoln", correctSlot: null },
      { label: "Katniss", correctSlot: null },
      { label: "Tuba", correctSlot: null }
    ]
  },
  hard: {
    title: "A Golf Term + A Music Term + A Sales Term",
    difficultyEstimate: 38,
    labels: { A: "A Golf Term", B: "A Music Term", C: "A Sales Term" },
    tiles: [
      { label: "Score", correctSlot: "S1", logicNote: "Golfers keep a score and orchestras read a score, but score is not a sales term.", fact: "The lowest round in PGA Tour history is a 58, shot by Jim Furyk at the 2016 Travelers Championship." },
      { label: "Drive", correctSlot: "S2", logicNote: "A drive is a golf shot off the tee and a sales drive is a push to sell, but drive is not a music term.", fact: "The average PGA Tour pro now drives the ball about 300 yards, roughly 40 yards farther than in the early 1980s." },
      { label: "Volume", correctSlot: "S3", logicNote: "Volume is how loud the music is and sales volume is how much gets sold, but golf has no volume.", fact: "The Who's 1976 concert in London was measured at 126 decibels, which earned it a Guinness record as the loudest concert." },
      { label: "Hook", correctSlot: "S4", logicNote: "A hook is a golf shot that curves hard left, the catchy part of a song, and the angle a salesperson leads with.", fact: "In songwriting, the hook is the part built to grab a listener in the first few seconds, often the chorus or a repeated riff." },
      { label: "Bogey", correctSlot: null },
      { label: "Chord", correctSlot: null },
      { label: "Quota", correctSlot: null },
      { label: "Walrus", correctSlot: null }
    ]
  }
},
  {
  date: "2026-12-29",
  theme: "New Year's Week",
  easy: {
    title: "Happens on New Year's Eve + Loud + Lights Up",
    difficultyEstimate: 81,
    labels: { A: "Happens on New Year's Eve", B: "Loud", C: "Lights Up" },
    tiles: [
      { label: "Noisemaker", correctSlot: "S1", logicNote: "Noisemakers come out on New Year's Eve and they are loud, but they do not light up.", fact: "Making noise at midnight comes from an old belief that loud sounds scare off evil spirits before the new year begins." },
      { label: "Ball Drop", correctSlot: "S2", logicNote: "The ball drop happens on New Year's Eve and the ball is lit up, but the ball itself makes no sound.", fact: "The Times Square ball is covered in more than 2,600 Waterford crystal triangles and lit by over 32,000 LEDs." },
      { label: "Ambulance", correctSlot: "S3", logicNote: "An ambulance is loud and its lights flash, but it has nothing to do with New Year's Eve.", fact: "The word ambulance is printed backward on the hood so drivers ahead can read it in their rearview mirrors." },
      { label: "Fireworks", correctSlot: "S4", logicNote: "Fireworks go off on New Year's Eve, they are loud, and they light up.", fact: "Firework colors come from metal salts: strontium burns red, copper burns blue, and sodium burns bright yellow." },
      { label: "Midnight Kiss", correctSlot: null },
      { label: "Jet Engine", correctSlot: null },
      { label: "Firefly", correctSlot: null },
      { label: "Scarecrow", correctSlot: null }
    ]
  },
  medium: {
    title: "A Fitness Term + An Electrical Term + A Racing Term",
    difficultyEstimate: 50,
    labels: { A: "A Fitness Term", B: "An Electrical Term", C: "A Racing Term" },
    tiles: [
      { label: "Resistance", correctSlot: "S1", logicNote: "Resistance is a fitness term (resistance bands, adding resistance) and an electrical term measured in ohms, but it is not a racing term.", fact: "Georg Ohm published the law linking voltage, current, and resistance in 1827, and the unit of resistance is now named after him." },
      { label: "Lap", correctSlot: "S2", logicNote: "You swim laps at the gym and drive laps on a racetrack, but a lap has nothing to do with electricity.", fact: "The Indianapolis 500 is 200 laps around a 2.5-mile oval, and the winner traditionally celebrates with a bottle of milk." },
      { label: "Grid", correctSlot: "S3", logicNote: "The electrical grid and the starting grid are both real terms, but grid is not a fitness term.", fact: "In Formula 1, drivers line up on the starting grid in the order they qualified, with the fastest car in pole position." },
      { label: "Circuit", correctSlot: "S4", logicNote: "A circuit at the gym, an electrical circuit, and a racing circuit make this one fit all three.", fact: "Circuit comes from the Latin for going around, which is why it fits a loop of wire, a round of exercises, and a racetrack equally well." },
      { label: "Dumbbell", correctSlot: null },
      { label: "Volt", correctSlot: null },
      { label: "Pit Stop", correctSlot: null },
      { label: "Harp", correctSlot: null }
    ]
  },
  hard: {
    title: "Contains a Number Word + A Sport + Has Double Letters",
    difficultyEstimate: 37,
    labels: { A: "Contains a Number Word", B: "A Sport", C: "Has Double Letters" },
    tiles: [
      { label: "Weightlifting", correctSlot: "S1", logicNote: "Weightlifting hides the word eight and is a sport, but none of its letters appear twice in a row.", fact: "Olympic weightlifting has only two lifts, the snatch and the clean and jerk, and the heaviest clean and jerk on record is over 260 kilograms." },
      { label: "Kitten", correctSlot: "S2", logicNote: "Kitten hides the word ten and has a double T, but a kitten is not a sport.", fact: "Kittens are born with blue eyes, and their adult eye color only settles in at around six to eight weeks old." },
      { label: "Football", correctSlot: "S3", logicNote: "Football is a sport with a double O and a double L, but no number word hides inside it.", fact: "An NFL football is nicknamed a pigskin, but it has been made of cowhide for more than a century." },
      { label: "Tennis", correctSlot: "S4", logicNote: "Tennis hides the word ten, is a sport, and has a double N.", fact: "Tennis may call zero love because of the French word l'oeuf, meaning egg, for the shape of a zero on the scoreboard." },
      { label: "Golf", correctSlot: null },
      { label: "Coffee", correctSlot: null },
      { label: "Freight", correctSlot: null },
      { label: "Yeti", correctSlot: null }
    ]
  }
},
  {
  date: "2026-12-28",
  theme: "New Year's Week",
  easy: {
    title: "Used at a Party + Makes Noise + You Blow Into It",
    difficultyEstimate: 82,
    labels: { A: "Used at a Party", B: "Makes Noise", C: "You Blow Into It" },
    tiles: [
      { label: "Karaoke Machine", correctSlot: "S1", logicNote: "A karaoke machine is party equipment that makes plenty of noise, but you sing into a microphone rather than blow into it.", fact: "Karaoke is Japanese for empty orchestra, and the first machines appeared in Kobe bars in the early 1970s." },
      { label: "Balloon", correctSlot: "S2", logicNote: "A balloon is a party staple that you blow into, but it stays quiet unless it pops.", fact: "Michael Faraday made the first rubber balloons in 1824, not for parties but for his experiments with hydrogen." },
      { label: "Bugle", correctSlot: "S3", logicNote: "A bugle makes noise and you blow into it, but it belongs to the military, not to parties.", fact: "A bugle has no valves, so every call from Reveille to Taps is played by changing lip tension alone." },
      { label: "Kazoo", correctSlot: "S4", logicNote: "A kazoo is a party favor that makes noise when you blow into it.", fact: "A kazoo has no reeds or valves; its buzz comes from a thin membrane inside that vibrates along with your voice." },
      { label: "Streamers", correctSlot: null },
      { label: "Siren", correctSlot: null },
      { label: "Breathalyzer", correctSlot: null },
      { label: "Snow Globe", correctSlot: null }
    ]
  },
  medium: {
    title: "A Famous Ancient Structure + Still Standing + Built in Egypt",
    difficultyEstimate: 51,
    labels: { A: "A Famous Ancient Structure", B: "Still Standing", C: "Built in Egypt" },
    tiles: [
      { label: "Lighthouse of Alexandria", correctSlot: "S2", logicNote: "The Lighthouse of Alexandria was an ancient wonder built in Egypt, but earthquakes toppled it centuries ago.", fact: "The Lighthouse of Alexandria stood for about 1,500 years before earthquakes finally brought it down in the 1300s." },
      { label: "Colosseum", correctSlot: "S1", logicNote: "The Colosseum is an ancient structure still standing, but it was built in Rome, not Egypt.", fact: "The Colosseum opened in AD 80 after less than ten years of construction and could hold around 50,000 spectators." },
      { label: "Aswan Dam", correctSlot: "S3", logicNote: "The Aswan Dam was built in Egypt and still stands, but it dates from the 1960s, so it is not ancient.", fact: "Building the Aswan High Dam meant cutting the temples of Abu Simbel into blocks and moving them to higher ground." },
      { label: "Great Pyramid", correctSlot: "S4", logicNote: "The Great Pyramid is an ancient structure, still standing, and built in Egypt.", fact: "The Great Pyramid was the tallest human-made structure on Earth for nearly 4,000 years, until Lincoln Cathedral passed it around 1311." },
      { label: "Colossus of Rhodes", correctSlot: null },
      { label: "Empire State Building", correctSlot: null },
      { label: "Snow Fort", correctSlot: null },
      { label: "Sled", correctSlot: null }
    ]
  },
  hard: {
    title: "An NHL Team, Singular + Something in the Sky + Burning Hot",
    difficultyEstimate: 37,
    labels: { A: "An NHL Team, Singular", B: "Something in the Sky", C: "Burning Hot" },
    tiles: [
      { label: "Jet", correctSlot: "S1", logicNote: "A Jet plays for Winnipeg and a jet flies in the sky, but a jet is a machine, not something burning hot.", fact: "Winnipeg lost its Jets to Phoenix in 1996 and got the name back in 2011 when the Atlanta Thrashers moved north." },
      { label: "Flame", correctSlot: "S2", logicNote: "A Flame plays for Calgary and a flame is burning hot, but a flame is not something in the sky.", fact: "The Flames started in Atlanta, named for the burning of the city during the Civil War, and kept the name when they moved to Calgary in 1980." },
      { label: "Sun", correctSlot: "S3", logicNote: "The sun is in the sky and burning hot, but the Suns are an NBA team, not an NHL team.", fact: "Light from the sun takes about eight minutes to reach Earth, so you always see the sun as it looked eight minutes ago." },
      { label: "Lightning", correctSlot: "S4", logicNote: "A Lightning plays for Tampa Bay, lightning flashes in the sky, and a bolt is hotter than the surface of the sun.", fact: "A lightning bolt heats the air around it to roughly 50,000 degrees Fahrenheit, about five times hotter than the sun's surface." },
      { label: "Ranger", correctSlot: null },
      { label: "Rainbow", correctSlot: null },
      { label: "Lava", correctSlot: null },
      { label: "Zamboni", correctSlot: null }
    ]
  }
},
  {
  date: "2026-12-27",
  theme: "Holiday Week",
  easy: {
    title: "A Winter Treat + Served Hot + Made With Chocolate",
    difficultyEstimate: 80,
    labels: { A: "A Winter Treat", B: "Served Hot", C: "Made With Chocolate" },
    tiles: [
      { label: "Mulled Wine", correctSlot: "S1", logicNote: "Mulled wine is a winter treat served hot, but it is made with wine and spices, not chocolate.", fact: "Mulled wine goes back to the Romans, who heated and spiced their wine to get through cold winters." },
      { label: "Peppermint Bark", correctSlot: "S2", logicNote: "Peppermint bark is a winter treat made with chocolate, but it is served cold and crisp, not hot.", fact: "Peppermint bark gets its name from the way the chocolate slab is snapped into rough, irregular pieces like tree bark." },
      { label: "S'mores", correctSlot: "S3", logicNote: "S'mores are served hot off the campfire and made with chocolate, but they are a summer treat, not a winter one.", fact: "The first published s'mores recipe appeared in a 1927 Girl Scout handbook under the name Some Mores." },
      { label: "Peppermint Mocha", correctSlot: "S4", logicNote: "A peppermint mocha is a winter treat, it is served hot, and a mocha is made with chocolate.", fact: "Starbucks first poured the Peppermint Mocha in 2002, and it has returned every holiday season since." },
      { label: "Fruitcake", correctSlot: null },
      { label: "Baked Potato", correctSlot: null },
      { label: "Kit Kat", correctSlot: null },
      { label: "Popsicle", correctSlot: null }
    ]
  },
  medium: {
    title: "A City + Has a Saint in Its Name + In California",
    difficultyEstimate: 52,
    labels: { A: "A City", B: "Has a Saint in Its Name", C: "In California" },
    tiles: [
      { label: "San Antonio", correctSlot: "S1", logicNote: "San Antonio is a city with Saint Anthony in its name, but it is in Texas, not California.", fact: "Spanish explorers named San Antonio after reaching the site on June 13, 1691, the feast day of Saint Anthony of Padua." },
      { label: "Sacramento", correctSlot: "S2", logicNote: "Sacramento is a city in California, but its name means sacrament; there is no saint in it.", fact: "Sacramento became California's permanent capital in 1854 after San Jose, Vallejo, and Benicia each took a turn." },
      { label: "San Andreas Fault", correctSlot: "S3", logicNote: "The San Andreas Fault has Saint Andrew in its name and runs through California, but it is a fault line, not a city.", fact: "The San Andreas Fault moves about two inches a year, so Los Angeles is slowly creeping north toward San Francisco." },
      { label: "Santa Barbara", correctSlot: "S4", logicNote: "Santa Barbara is a city, it has Saint Barbara in its name, and it is in California.", fact: "Santa Barbara's matching red-tile roofs date to a 1925 earthquake, after which the city rebuilt in a unified Spanish Colonial style." },
      { label: "Saint Bernard", correctSlot: null },
      { label: "Denver", correctSlot: null },
      { label: "Yosemite", correctSlot: null },
      { label: "Earmuffs", correctSlot: null }
    ]
  },
  hard: {
    title: "A Body Part + Hardware + Something People Bite",
    difficultyEstimate: 33,
    labels: { A: "A Body Part", B: "Hardware", C: "Something People Bite" },
    tiles: [
      { label: "Elbow", correctSlot: "S1", logicNote: "An elbow is a body part and also a pipe fitting sold as hardware, but nobody bites an elbow.", fact: "The funny bone is not a bone at all; the jolt comes from hitting the ulnar nerve where it passes over the elbow." },
      { label: "Lip", correctSlot: "S2", logicNote: "A lip is a body part and people bite their lips, but a lip is not hardware.", fact: "Lips look red because the skin there is extremely thin and has no sweat or oil glands, so the blood vessels show through." },
      { label: "Nut", correctSlot: "S3", logicNote: "A nut is hardware and something people bite into, but it is not a body part.", fact: "The first standardized screw threads were proposed by Joseph Whitworth in 1841, which finally let a nut from one factory fit a bolt from another." },
      { label: "Nail", correctSlot: "S4", logicNote: "A nail is a body part, a piece of hardware, and something nervous people bite.", fact: "Fingernails grow about three times faster than toenails, and the nail on your middle finger grows fastest of all." },
      { label: "Screw", correctSlot: null },
      { label: "Skull", correctSlot: null },
      { label: "Sandwich", correctSlot: null },
      { label: "Mitten", correctSlot: null }
    ]
  }
},
  {
  date: "2026-12-26",
  theme: "Holiday Week",
  easy: {
    title: "Comes in a Box + A Gift Idea + You Can Eat It",
    difficultyEstimate: 81,
    labels: { A: "Comes in a Box", B: "A Gift Idea", C: "You Can Eat It" },
    tiles: [
      { label: "Board Game", correctSlot: "S1", logicNote: "A board game comes in a box and makes a classic gift, but you cannot eat it.", fact: "Monopoly grew out of The Landlord's Game, which Lizzie Magie patented in 1904 to teach the dangers of land monopolies." },
      { label: "Cereal", correctSlot: "S2", logicNote: "Cereal comes in a box and you can eat it, but nobody puts it on a gift list.", fact: "Corn flakes were invented by accident in 1894 when the Kellogg brothers left a batch of cooked wheat sitting out and rolled it flat anyway." },
      { label: "Homemade Jam", correctSlot: "S3", logicNote: "Homemade jam is a gift you can eat, but it comes in a jar, not a box.", fact: "Jam sets because the pectin in fruit forms a gel when cooked with sugar and acid, which is why low-pectin fruits like strawberries often need pectin added." },
      { label: "Chocolates", correctSlot: "S4", logicNote: "Chocolates come in a box, make a popular gift, and are meant to be eaten.", fact: "The Whitman's Sampler, introduced in 1912, was the first box of chocolates to print a map on the lid showing which piece was which." },
      { label: "Tissues", correctSlot: null },
      { label: "Watermelon", correctSlot: null },
      { label: "Concert Tickets", correctSlot: null },
      { label: "Snowman", correctSlot: null }
    ]
  },
  medium: {
    title: "A 'Twelve Days' Gift + A Bird + Also a Verb",
    difficultyEstimate: 50,
    labels: { A: "A 'Twelve Days' Gift", B: "A Bird", C: "Also a Verb" },
    tiles: [
      { label: "Partridge", correctSlot: "S1", logicNote: "The partridge in a pear tree is the song's first gift and it is a bird, but partridge is not a verb.", fact: "Real partridges are ground-nesting birds that almost never perch in trees, pear or otherwise." },
      { label: "Ring", correctSlot: "S2", logicNote: "The five gold rings are a gift in the song and ring is a verb, but a ring is not a bird.", fact: "Because the verses repeat, a true love who followed the song literally would hand over 40 gold rings by the twelfth day." },
      { label: "Duck", correctSlot: "S3", logicNote: "A duck is a bird and to duck is a verb, but ducks never appear in the song.", fact: "A duck's quack really does echo; the old claim that it does not was tested and debunked by acoustics researchers in 2003." },
      { label: "Goose", correctSlot: "S4", logicNote: "The six geese a-laying are a gift in the song, a goose is a bird, and to goose someone is a verb.", fact: "Geese fly in a V because each bird rides the updraft from the wingtips of the one ahead, which saves energy on long migrations." },
      { label: "Drummer", correctSlot: null },
      { label: "Robin", correctSlot: null },
      { label: "Sprint", correctSlot: null },
      { label: "Stocking", correctSlot: null }
    ]
  },
  hard: {
    title: "Can Precede 'Day' + Can Precede 'Ring' + Can Precede 'Club'",
    difficultyEstimate: 37,
    labels: { A: "Can Precede 'Day'", B: "Can Precede 'Ring'", C: "Can Precede 'Club'" },
    tiles: [
      { label: "Wedding", correctSlot: "S1", logicNote: "Wedding day and wedding ring are both phrases, but there is no such thing as a wedding club.", fact: "Wedding rings are worn on the fourth finger because of an ancient belief that a vein ran from that finger straight to the heart." },
      { label: "Beach", correctSlot: "S2", logicNote: "Beach day and beach club are both phrases, but beach ring is not.", fact: "Much of the white sand on Caribbean beaches was made by parrotfish, which grind up coral with their teeth and pass it out as sand." },
      { label: "Wrestling", correctSlot: "S3", logicNote: "Wrestling ring and wrestling club are both phrases, but wrestling day is not.", fact: "Wrestling was part of the ancient Olympic Games as early as 708 BC, making it one of the oldest sports still contested today." },
      { label: "Boxing", correctSlot: "S4", logicNote: "Boxing Day, boxing ring, and boxing club are all phrases, which is why this board runs on December 26.", fact: "Boxing Day, December 26, gets its name from the old British custom of giving boxed gifts to servants and tradespeople the day after Christmas." },
      { label: "Pay", correctSlot: null },
      { label: "Onion", correctSlot: null },
      { label: "Glee", correctSlot: null },
      { label: "Chimney", correctSlot: null }
    ]
  }
},
  {
  date: "2026-12-25",
  theme: "Holiday Week",
  easy: {
    title: "Round + Edible + Red",
    difficultyEstimate: 82,
    labels: { A: "Round", B: "Edible", C: "Red" },
    tiles: [
      { label: "Meatball", correctSlot: "S1", logicNote: "A meatball is round and edible, but it is brown, not red.", fact: "Spaghetti and meatballs is an American invention; in Italy, meatballs are usually served on their own." },
      { label: "Ladybug", correctSlot: "S2", logicNote: "A ladybug is round and red, but it is a beetle, not something you eat.", fact: "A single ladybug can eat as many as 5,000 aphids in its lifetime, which is why gardeners love them." },
      { label: "Strawberry", correctSlot: "S3", logicNote: "A strawberry is edible and red, but it is cone-shaped rather than round.", fact: "Strawberries are the only common fruit with their seeds on the outside, about 200 per berry." },
      { label: "Tomato", correctSlot: "S4", logicNote: "A tomato is round, edible, and red.", fact: "In 1893 the US Supreme Court ruled that tomatoes count as vegetables for tariff purposes, even though botanically they are fruit." },
      { label: "Fire Truck", correctSlot: null },
      { label: "Tennis Ball", correctSlot: null },
      { label: "Toast", correctSlot: null },
      { label: "Snowflake", correctSlot: null }
    ]
  },
  medium: {
    title: "A Fictional Elf + From a Book Series + Works for Someone",
    difficultyEstimate: 49,
    labels: { A: "A Fictional Elf", B: "From a Book Series", C: "Works for Someone" },
    tiles: [
      { label: "Legolas", correctSlot: "S1", logicNote: "Legolas is an elf from The Lord of the Rings books, but he is a prince who joins the Fellowship freely and works for no one.", fact: "Orlando Bloom was 22 and fresh out of drama school when he was cast as Legolas." },
      { label: "Hermey", correctSlot: "S2", logicNote: "Hermey is the elf from the Rudolph TV special who works in Santa's workshop, but he comes from television, not a book series.", fact: "Hermey first appeared in the 1964 stop-motion special Rudolph the Red-Nosed Reindeer, which has aired on television every holiday season since." },
      { label: "Samwise", correctSlot: "S3", logicNote: "Samwise is from The Lord of the Rings books and works as Frodo's gardener, but he is a hobbit, not an elf.", fact: "Tolkien said Sam was modeled on the ordinary English soldiers he served alongside in World War I." },
      { label: "Dobby", correctSlot: "S4", logicNote: "Dobby is a house-elf from the Harry Potter book series who works for the Malfoy family.", fact: "Dobby's grave is a real spot on Freshwater West beach in Wales, where fans still leave painted stones and socks." },
      { label: "Gandalf", correctSlot: null },
      { label: "Mario", correctSlot: null },
      { label: "Dopey", correctSlot: null },
      { label: "Nutcracker", correctSlot: null }
    ]
  },
  hard: {
    title: "A College Football Game + Flower or Fruit in the Name + Found in California",
    difficultyEstimate: 36,
    labels: { A: "A College Football Game", B: "Flower or Fruit in the Name", C: "Found in California" },
    tiles: [
      { label: "Orange Bowl", correctSlot: "S1", logicNote: "The Orange Bowl is a college football game with a fruit in its name, but it is played in Miami, not California.", fact: "The Orange Bowl was first played in 1935, and the stadium that later carried its name hosted five Super Bowls." },
      { label: "Holiday Bowl", correctSlot: "S2", logicNote: "The Holiday Bowl is a college football game played in San Diego, but there is no flower or fruit in its name.", fact: "The Holiday Bowl has been played in San Diego every year since 1978 and earned a reputation for wild, high-scoring finishes." },
      { label: "Orange County", correctSlot: "S3", logicNote: "Orange County is in Southern California and has a fruit in its name, but it is a place, not a football game.", fact: "Orange County was carved out of Los Angeles County in 1889 and is home to Disneyland." },
      { label: "Rose Bowl", correctSlot: "S4", logicNote: "The Rose Bowl is a college football game with a flower in its name, played in Pasadena, California.", fact: "The first Rose Bowl game in 1902 was such a blowout that organizers replaced football with chariot races for the next several years." },
      { label: "Fiesta Bowl", correctSlot: null },
      { label: "Super Bowl", correctSlot: null },
      { label: "Golden Gate", correctSlot: null },
      { label: "Big Apple", correctSlot: null }
    ]
  }
},
  {
  date: "2026-12-24",
  theme: "Holiday Week",
  easy: {
    title: "One of Santa's Reindeer + An Everyday Word + Starts With D",
    difficultyEstimate: 81,
    labels: { A: "One of Santa's Reindeer", B: "An Everyday Word", C: "Starts With D" },
    tiles: [
      { label: "Comet", correctSlot: "S1", logicNote: "Comet is one of Santa's reindeer and an everyday word, but it starts with C, not D.", fact: "Halley's Comet returns about every 76 years and is next expected to swing past Earth in 2061." },
      { label: "Donner", correctSlot: "S2", logicNote: "Donner is one of Santa's reindeer and starts with D, but it is a German word for thunder, not an everyday English word.", fact: "The 1823 poem that named the reindeer originally called this one Dunder, and Donner came along in later printings." },
      { label: "Dinner", correctSlot: "S3", logicNote: "Dinner is an everyday word that starts with D, but it is not one of Santa's reindeer.", fact: "The word dinner comes from an Old French word meaning to break one's fast, so it originally referred to the first meal of the day." },
      { label: "Dancer", correctSlot: "S4", logicNote: "Dancer is one of Santa's reindeer, an everyday word, and it starts with D.", fact: "The poem that introduced Santa's reindeer, 'A Visit from St. Nicholas,' was first published anonymously in a Troy, New York newspaper in 1823." },
      { label: "Rudolph", correctSlot: null },
      { label: "Blitzen", correctSlot: null },
      { label: "Dracula", correctSlot: null },
      { label: "Sleigh", correctSlot: null }
    ]
  },
  medium: {
    title: "Named After a Real Person + A Food or Drink + A Brand Name",
    difficultyEstimate: 50,
    labels: { A: "Named After a Real Person", B: "A Food or Drink", C: "A Brand Name" },
    tiles: [
      { label: "Caesar Salad", correctSlot: "S1", logicNote: "Caesar salad is named after a real person and it is a food, but it is a dish anyone can make, not a brand.", fact: "Caesar salad is not named after Julius Caesar: it was invented in Tijuana, Mexico, in the 1920s by Caesar Cardini, an Italian immigrant restaurateur." },
      { label: "Disney", correctSlot: "S2", logicNote: "Disney is named after Walt Disney and it is a brand name, but it is not a food or drink.", fact: "Walt Disney himself was the voice of Mickey Mouse for nearly two decades, from 1928 until 1947." },
      { label: "Pepsi", correctSlot: "S3", logicNote: "Pepsi is a drink and a brand name, but it is not named after a person.", fact: "Pepsi takes its name from dyspepsia, the medical word for indigestion, which its inventor claimed the drink could relieve." },
      { label: "Guinness", correctSlot: "S4", logicNote: "Guinness is named after brewer Arthur Guinness, it is a drink, and it is a brand name.", fact: "Arthur Guinness signed a 9,000-year lease on his Dublin brewery in 1759 for 45 pounds a year." },
      { label: "America", correctSlot: null },
      { label: "Braille", correctSlot: null },
      { label: "Taco", correctSlot: null },
      { label: "Nike", correctSlot: null }
    ]
  },
  hard: {
    title: "A Yuletide Song + A Movie Title + A Bing Crosby Classic",
    difficultyEstimate: 36,
    labels: { A: "A Yuletide Song", B: "A Movie Title", C: "A Bing Crosby Classic" },
    tiles: [
      { label: "Last Christmas", correctSlot: "S1", logicNote: "'Last Christmas' is a holiday song by Wham! and the title of a 2019 movie, but it came decades after Bing Crosby's time.", fact: "George Michael wrote 'Last Christmas' in 1984, and it finally reached number one in the UK in 2021, 36 years after its release." },
      { label: "Silver Bells", correctSlot: "S2", logicNote: "'Silver Bells' is a holiday song that Bing Crosby made famous, but no movie carries that title.", fact: "'Silver Bells' was written for the 1951 Bob Hope film The Lemon Drop Kid, and it was almost called 'Tinkle Bells' before the songwriter's wife objected." },
      { label: "Holiday Inn", correctSlot: "S3", logicNote: "Holiday Inn is a classic Bing Crosby movie, but it is a film title, not a song.", fact: "The Holiday Inn hotel chain was named after the 1942 Bing Crosby movie." },
      { label: "White Christmas", correctSlot: "S4", logicNote: "'White Christmas' is a holiday song, the title of a 1954 movie, and Bing Crosby's signature classic.", fact: "Bing Crosby first performed 'White Christmas' on his radio show on Christmas Day 1941, less than three weeks after Pearl Harbor." },
      { label: "Love Actually", correctSlot: null },
      { label: "Feliz Navidad", correctSlot: null },
      { label: "Jingle Bell Rock", correctSlot: null },
      { label: "Gingerbread", correctSlot: null }
    ]
  }
},
  {
  date: "2026-12-23",
  theme: "Holiday Week",
  easy: {
    title: "A Holiday Food + Made From Pork + Served Sliced",
    difficultyEstimate: 80,
    labels: { A: "A Holiday Food", B: "Made From Pork", C: "Served Sliced" },
    tiles: [
      { label: "Pigs in a Blanket", correctSlot: "S1", logicNote: "Pigs in a blanket are a holiday party staple made with little pork sausages, but they are served whole, not sliced.", fact: "In Britain, pigs in blankets are sausages wrapped in bacon and are a traditional side dish at Christmas dinner." },
      { label: "Turkey", correctSlot: "S2", logicNote: "Turkey is a holiday food that is carved into slices, but it is poultry, not pork.", fact: "Benjamin Franklin never actually proposed the turkey as the national bird; he only praised it in a private letter to his daughter." },
      { label: "Prosciutto", correctSlot: "S3", logicNote: "Prosciutto is pork served in paper-thin slices, but it is an everyday deli ham rather than a holiday dish.", fact: "Prosciutto di Parma is cured with nothing but sea salt and air, and a single leg takes at least a year to make." },
      { label: "Ham", correctSlot: "S4", logicNote: "Ham is a classic holiday food, it is made from pork, and it is served in slices.", fact: "Harry Hoenselaar invented the spiral ham slicer and founded the HoneyBaked Ham Company in Detroit in 1957." },
      { label: "Candy Cane", correctSlot: null },
      { label: "Bread", correctSlot: null },
      { label: "Cucumber", correctSlot: null },
      { label: "Toboggan", correctSlot: null }
    ]
  },
  medium: {
    title: "A Country + Christmas Falls in Summer + Mostly English-Speaking",
    difficultyEstimate: 52,
    labels: { A: "A Country", B: "Christmas Falls in Summer", C: "Mostly English-Speaking" },
    tiles: [
      { label: "Brazil", correctSlot: "S1", logicNote: "Brazil is a country in the Southern Hemisphere, so Christmas comes in summer, but its language is Portuguese, not English.", fact: "Brazil is the only country in the Americas where Portuguese is the official language." },
      { label: "Canada", correctSlot: "S2", logicNote: "Canada is a mostly English-speaking country, but it sits in the Northern Hemisphere, so Christmas arrives in the dead of winter.", fact: "Canada Post gives Santa Claus his own postal code, H0H 0H0, and volunteers answer letters sent to it." },
      { label: "Sydney", correctSlot: "S3", logicNote: "Sydney is English-speaking and celebrates Christmas in summer, but it is a city, not a country.", fact: "Thousands of people spend Christmas Day on Sydney's Bondi Beach, and the city's official New Year's fireworks over the harbor follow a week later." },
      { label: "Australia", correctSlot: "S4", logicNote: "Australia is a mostly English-speaking country where Christmas falls in the middle of summer.", fact: "Australia's Christmas carols are often sung outdoors at Carols by Candlelight events, a tradition that began in Melbourne in 1938." },
      { label: "Mexico", correctSlot: null },
      { label: "Japan", correctSlot: null },
      { label: "Antarctica", correctSlot: null },
      { label: "Boomerang", correctSlot: null }
    ]
  },
  hard: {
    title: "Can Follow 'Snow' + Can Follow 'Fire' + Can Follow 'Foot'",
    difficultyEstimate: 38,
    labels: { A: "Can Follow 'Snow'", B: "Can Follow 'Fire'", C: "Can Follow 'Foot'" },
    tiles: [
      { label: "Storm", correctSlot: "S1", logicNote: "Snowstorm and firestorm are both words, but there is no such thing as a footstorm.", fact: "The Great Blizzard of 1888 dumped up to 50 inches of snow on parts of the Northeast and helped convince New York City to move its utility lines underground." },
      { label: "Board", correctSlot: "S2", logicNote: "A snowboard and a footboard are both things, but a fireboard is not.", fact: "Snowboarding made its Olympic debut at the 1998 Nagano Winter Games." },
      { label: "Light", correctSlot: "S3", logicNote: "Firelight and footlights are both words, but there is no such thing as snowlight.", fact: "Footlights got their name from the row of lamps at the front edge of a stage, at the actors' feet, that lit theaters before overhead lighting." },
      { label: "Ball", correctSlot: "S4", logicNote: "Snowball, fireball, and football are all words.", fact: "The world's largest snowball fight on record involved more than 7,000 people in Saskatoon, Canada, in 2016." },
      { label: "Flake", correctSlot: null },
      { label: "Cracker", correctSlot: null },
      { label: "Note", correctSlot: null },
      { label: "Reindeer", correctSlot: null }
    ]
  }
},
  {
  date: "2026-12-22",
  theme: "Holiday Week",
  easy: {
    title: "A Toy + Has Wheels + You Ride It",
    difficultyEstimate: 82,
    labels: { A: "A Toy", B: "Has Wheels", C: "You Ride It" },
    tiles: [
      { label: "Remote-Control Car", correctSlot: "S1", logicNote: "A remote-control car is a toy with wheels, but you drive it from the sidelines rather than ride it.", fact: "The first radio-controlled model cars went on sale in the 1960s, and early hobby kits were built by the buyer from parts." },
      { label: "Rocking Horse", correctSlot: "S2", logicNote: "A rocking horse is a toy you climb on and ride, but it rocks on curved runners and has no wheels.", fact: "Rocking horses became popular in the 1600s, and Charles I of England is said to have owned one as a child." },
      { label: "Taxi", correctSlot: "S3", logicNote: "A taxi has wheels and you ride in it, but it is a working vehicle, not a toy.", fact: "New York City's taxis have been yellow since 1967, when the city required all licensed cabs to use the color so riders could spot them easily." },
      { label: "Tricycle", correctSlot: "S4", logicNote: "A tricycle is a toy with wheels that you ride.", fact: "The three-wheeled Big Wheel, with its oversized plastic front wheel, was introduced by Marx Toys in 1969." },
      { label: "Yo-Yo", correctSlot: null },
      { label: "Wheelbarrow", correctSlot: null },
      { label: "Camel", correctSlot: null },
      { label: "Lamp", correctSlot: null }
    ]
  },
  medium: {
    title: "A Christmas Movie + Set in New York City + Stars a Kid",
    difficultyEstimate: 50,
    labels: { A: "A Christmas Movie", B: "Set in New York City", C: "Stars a Kid" },
    tiles: [
      { label: "Elf", correctSlot: "S1", logicNote: "Elf is a Christmas movie set in New York City, but its star Buddy is a grown man, not a kid.", fact: "Will Ferrell ate so much real sugar during the spaghetti-and-syrup scene in Elf that he reportedly suffered headaches afterward." },
      { label: "Home Alone", correctSlot: "S2", logicNote: "Home Alone is a Christmas movie starring a kid, but it takes place in the Chicago suburbs, not New York City.", fact: "Macaulay Culkin was 10 when Home Alone was released in 1990, and it became the highest-grossing live-action comedy of its time." },
      { label: "Annie", correctSlot: "S3", logicNote: "Annie is set in New York City and stars a kid, but it is not a Christmas movie.", fact: "Annie began as the comic strip Little Orphan Annie in 1924 before becoming a Broadway musical in 1977." },
      { label: "Home Alone 2", correctSlot: "S4", logicNote: "Home Alone 2 is a Christmas movie starring a kid, and it follows Kevin to New York City.", fact: "The Plaza Hotel, where Kevin stays, opened in 1907 and is also the fictional home of the storybook character Eloise." },
      { label: "Ghostbusters", correctSlot: null },
      { label: "Matilda", correctSlot: null },
      { label: "The Grinch", correctSlot: null },
      { label: "Eggnog", correctSlot: null }
    ]
  },
  hard: {
    title: "A Color + In a Christmas Song Title + A Famous Singer's Last Name",
    difficultyEstimate: 37,
    labels: { A: "A Color", B: "In a Christmas Song Title", C: "A Famous Singer's Last Name" },
    tiles: [
      { label: "Blue", correctSlot: "S1", logicNote: "Blue is a color and appears in the title of 'Blue Christmas,' but no famous singer goes by the last name Blue.", fact: "Elvis Presley's 1957 recording of 'Blue Christmas' turned a 1948 country song into a holiday standard." },
      { label: "Green", correctSlot: "S2", logicNote: "Green is a color and the last name of soul singer Al Green, but it is not in a well-known Christmas song title.", fact: "Al Green became a pastor in Memphis in 1976 and has led his own church there for decades." },
      { label: "King", correctSlot: "S3", logicNote: "King is in the title of 'Good King Wenceslas' and is Carole King's last name, but it is not a color.", fact: "The real Wenceslas was a tenth-century Duke of Bohemia who was later declared a king and a saint." },
      { label: "White", correctSlot: "S4", logicNote: "White is a color, it is in the title of 'White Christmas,' and it is the last name of singers like Barry White and Jack White.", fact: "Bing Crosby's 'White Christmas' is often cited as the best-selling single of all time, with estimated sales of more than 50 million copies." },
      { label: "Orange", correctSlot: null },
      { label: "Cash", correctSlot: null },
      { label: "Jolly", correctSlot: null },
      { label: "Tinsel", correctSlot: null }
    ]
  }
},
  {
  date: "2026-12-21",
  theme: "Holiday Week",
  easy: {
    title: "Worn Outside in Winter + Keeps You Warm + Goes on Your Feet",
    difficultyEstimate: 82,
    labels: { A: "Worn Outside in Winter", B: "Keeps You Warm", C: "Goes on Your Feet" },
    tiles: [
      { label: "Scarf", correctSlot: "S1", logicNote: "A scarf is worn outside in winter and keeps you warm, but it wraps around your neck, not your feet.", fact: "Ancient Roman soldiers wore a cloth called a sudarium around the neck, which was used to wipe away sweat rather than to keep warm." },
      { label: "Snowshoes", correctSlot: "S2", logicNote: "Snowshoes are worn outside in winter and strap onto your feet, but they are for floating on snow, not for warmth.", fact: "Snowshoes were in use in Central Asia thousands of years ago, long before skis caught on in most of the world." },
      { label: "Slippers", correctSlot: "S3", logicNote: "Slippers keep your feet warm, but they are indoor shoes, not something you wear outside in winter.", fact: "In the original French versions of Cinderella, scholars still argue whether her slipper was glass or squirrel fur." },
      { label: "Snow Boots", correctSlot: "S4", logicNote: "Snow boots are worn outside in winter, keep you warm, and go on your feet.", fact: "The classic rubber-bottomed duck boot was invented in 1912 by L.L. Bean after he got tired of wet feet while hunting in Maine." },
      { label: "Flip-Flops", correctSlot: null },
      { label: "Space Heater", correctSlot: null },
      { label: "Beach Ball", correctSlot: null },
      { label: "Swimsuit", correctSlot: null }
    ]
  },
  medium: {
    title: "A Tree + An Evergreen + A Girl's Name",
    difficultyEstimate: 50,
    labels: { A: "A Tree", B: "An Evergreen", C: "A Girl's Name" },
    tiles: [
      { label: "Spruce", correctSlot: "S1", logicNote: "A spruce is an evergreen tree, but Spruce is not a girl's name.", fact: "The spruce is the traditional Christmas tree in much of Europe, and Norway sends a giant one to London's Trafalgar Square every year as thanks for support in World War II." },
      { label: "Willow", correctSlot: "S2", logicNote: "Willow is a tree and a girl's name, but willows drop their leaves every fall, so they are not evergreens.", fact: "Willow bark contains salicin, the natural compound that inspired the development of aspirin." },
      { label: "Ivy", correctSlot: "S3", logicNote: "Ivy is an evergreen and a girl's name, but it is a climbing vine, not a tree.", fact: "The Ivy League got its name from sportswriters in the 1930s, decades before the eight schools formed an official athletic conference in 1954." },
      { label: "Holly", correctSlot: "S4", logicNote: "Holly is an evergreen tree whose name is also a girl's name.", fact: "Holly's red berries are poisonous to people, but birds eat them happily and spread the seeds." },
      { label: "Rose", correctSlot: null },
      { label: "Oak", correctSlot: null },
      { label: "Moss", correctSlot: null },
      { label: "Stapler", correctSlot: null }
    ]
  },
  hard: {
    title: "Rhymes With 'Sleigh' + A Verb + A Horse Term",
    difficultyEstimate: 38,
    labels: { A: "Rhymes With 'Sleigh'", B: "A Verb", C: "A Horse Term" },
    tiles: [
      { label: "Weigh", correctSlot: "S1", logicNote: "Weigh rhymes with sleigh and is a verb, but it has nothing to do with horses.", fact: "The word 'weigh' and the sailing phrase 'anchors aweigh' share a root meaning to lift or carry." },
      { label: "Hay", correctSlot: "S2", logicNote: "Hay rhymes with sleigh and is what horses eat, but it is a noun, not a verb.", fact: "Hay is dried grass or legumes, while straw is the leftover stalks of grain crops, which is why straw is used for bedding and hay for feed." },
      { label: "Gallop", correctSlot: "S3", logicNote: "Gallop is a verb and a horse term, but it does not rhyme with sleigh.", fact: "Eadweard Muybridge's 1878 photo series of a galloping horse proved that all four hooves leave the ground at once, settling a long-running debate." },
      { label: "Neigh", correctSlot: "S4", logicNote: "Neigh rhymes with sleigh, it is a verb, and it is the sound a horse makes.", fact: "In many languages a horse's sound is written very differently: in Japanese it is 'hihiin' and in Russian it is 'igogo'." },
      { label: "Ballet", correctSlot: null },
      { label: "Mare", correctSlot: null },
      { label: "Tray", correctSlot: null },
      { label: "Sing", correctSlot: null }
    ]
  }
},
  {
  date: "2026-12-20",
  easy: {
    title: "A Job + Wears a Uniform + Carries a Badge",
    difficultyEstimate: 80,
    labels: { A: "A Job", B: "Wears a Uniform", C: "Carries a Badge" },
    tiles: [
      { label: "Mail Carrier", correctSlot: "S1", logicNote: "A mail carrier is a job with a uniform, but there is no badge to flash.", fact: "The unofficial postal motto about 'neither snow nor rain nor heat nor gloom of night' is carved on a New York post office and borrowed from the Greek historian Herodotus." },
      { label: "Detective", correctSlot: "S2", logicNote: "A detective is a job that comes with a badge, but detectives usually work in plain clothes rather than a uniform.", fact: "Edgar Allan Poe's 1841 story The Murders in the Rue Morgue is widely considered the first modern detective story." },
      { label: "Boy Scout", correctSlot: "S3", logicNote: "A Boy Scout wears a uniform covered in badges, but scouting is a pastime, not a job.", fact: "The first Scout camp was held in 1907 on Brownsea Island in England with just 20 boys." },
      { label: "Police Officer", correctSlot: "S4", logicNote: "A police officer is a job that comes with both a uniform and a badge.", fact: "The slang term 'cop' most likely comes from the verb 'to cop,' meaning to grab or catch." },
      { label: "Lawyer", correctSlot: null },
      { label: "Marching Band", correctSlot: null },
      { label: "Accountant", correctSlot: null },
      { label: "Hourglass", correctSlot: null }
    ]
  },
  medium: {
    title: "A Classic Novel + Title Is a Name + Written by a Woman",
    difficultyEstimate: 52,
    labels: { A: "A Classic Novel", B: "Title Is a Name", C: "Written by a Woman" },
    tiles: [
      { label: "Don Quixote", correctSlot: "S1", logicNote: "Don Quixote is a classic novel named for its hero, but Miguel de Cervantes wrote it.", fact: "Don Quixote, published in 1605, is often called the first modern novel, and it gave English the word quixotic." },
      { label: "To Kill a Mockingbird", correctSlot: "S2", logicNote: "To Kill a Mockingbird is a classic novel by Harper Lee, but its title is a phrase, not a name.", fact: "Harper Lee published To Kill a Mockingbird in 1960, won the Pulitzer Prize the next year, and did not publish another book for 55 years." },
      { label: "Jolene", correctSlot: "S3", logicNote: "Jolene is named for a woman and written by Dolly Parton, but it is a song, not a novel.", fact: "Dolly Parton has said she wrote 'Jolene' and 'I Will Always Love You' on the same day." },
      { label: "Jane Eyre", correctSlot: "S4", logicNote: "Jane Eyre is a classic novel, its title is its heroine's name, and Charlotte Brontë wrote it.", fact: "Charlotte Brontë first published Jane Eyre in 1847 under the pen name Currer Bell." },
      { label: "War and Peace", correctSlot: null },
      { label: "Mona Lisa", correctSlot: null },
      { label: "Still I Rise", correctSlot: null },
      { label: "Canoe", correctSlot: null }
    ]
  },
  hard: {
    title: "A Card Game Term + A Tool + A Boy's Name",
    difficultyEstimate: 33,
    labels: { A: "A Card Game Term", B: "A Tool", C: "A Boy's Name" },
    tiles: [
      { label: "Spade", correctSlot: "S1", logicNote: "Spades are a card suit and a spade is a digging tool, but it is not a boy's name.", fact: "The ace of spades is traditionally the most ornate card in a deck because English tax authorities once stamped it to prove the duty had been paid." },
      { label: "Chip", correctSlot: "S2", logicNote: "Chips are what you bet in a card game and Chip is a boy's name, but a chip is not a tool.", fact: "High-value casino chips often carry hidden RFID tags so the house can track them and spot counterfeits." },
      { label: "Jimmy", correctSlot: "S3", logicNote: "A jimmy is a short crowbar and Jimmy is a boy's name, but it means nothing at the card table.", fact: "Jimmy Carter was the first US president to be born in a hospital." },
      { label: "Jack", correctSlot: "S4", logicNote: "A jack is a face card, a tool for lifting a car, and a boy's name.", fact: "The jack in a deck of cards was called the knave until the 1800s, when the letter J replaced Kn to avoid confusion with the K for king." },
      { label: "Joker", correctSlot: null },
      { label: "Chisel", correctSlot: null },
      { label: "Henry", correctSlot: null },
      { label: "Pillow", correctSlot: null }
    ]
  }
},
  {
  date: "2026-12-19",
  easy: {
    title: "A US Coin + Silver-Colored + Worth Less Than a Dime",
    difficultyEstimate: 82,
    labels: { A: "A US Coin", B: "Silver-Colored", C: "Worth Less Than a Dime" },
    tiles: [
      { label: "Quarter", correctSlot: "S1", logicNote: "A quarter is a silver-colored US coin, but at 25 cents it is worth more than a dime.", fact: "The 50 State Quarters program from 1999 to 2008 put a different state design on the back of the quarter every ten weeks." },
      { label: "Penny", correctSlot: "S2", logicNote: "A penny is a US coin worth less than a dime, but it is copper-colored, not silver.", fact: "Since 1982 the penny has been mostly zinc with only a thin copper coating." },
      { label: "Safety Pin", correctSlot: "S3", logicNote: "A safety pin is silver-colored and costs less than a dime, but it is not a coin.", fact: "Walter Hunt invented the safety pin in 1849 and sold the patent for about $400 to pay off a debt." },
      { label: "Nickel", correctSlot: "S4", logicNote: "A nickel is a silver-colored US coin worth five cents, which is less than a dime.", fact: "Despite its name, a nickel is 75 percent copper and only 25 percent nickel." },
      { label: "Dollar Bill", correctSlot: null },
      { label: "Fork", correctSlot: null },
      { label: "Gumball", correctSlot: null },
      { label: "Rubber Band", correctSlot: null }
    ]
  },
  medium: {
    title: "A Monument + In Washington, DC + Named After a President",
    difficultyEstimate: 50,
    labels: { A: "A Monument", B: "In Washington, DC", C: "Named After a President" },
    tiles: [
      { label: "Vietnam Veterans Memorial", correctSlot: "S1", logicNote: "The Vietnam Veterans Memorial is a monument on the National Mall, but it honors soldiers, not a president.", fact: "Maya Lin designed the memorial's black granite wall in 1981 as a 21-year-old architecture student at Yale." },
      { label: "Grant's Tomb", correctSlot: "S2", logicNote: "Grant's Tomb is a monument to President Ulysses S. Grant, but it stands in New York City, not Washington.", fact: "Grant's Tomb is the largest mausoleum in North America, and the old riddle 'Who's buried in Grant's Tomb?' has a trick answer: he is entombed, not buried." },
      { label: "Kennedy Center", correctSlot: "S3", logicNote: "The Kennedy Center is in Washington and named for President Kennedy, but it is a performing arts venue, not a monument.", fact: "The Kennedy Center opened in 1971 with the premiere of Leonard Bernstein's Mass, written for the occasion." },
      { label: "Lincoln Memorial", correctSlot: "S4", logicNote: "The Lincoln Memorial is a monument in Washington, DC, named for President Abraham Lincoln.", fact: "Martin Luther King Jr. delivered his 'I Have a Dream' speech from the steps of the Lincoln Memorial in 1963." },
      { label: "Statue of Liberty", correctSlot: null },
      { label: "Smithsonian", correctSlot: null },
      { label: "Hoover Dam", correctSlot: null },
      { label: "Eiffel Tower", correctSlot: null }
    ]
  },
  hard: {
    title: "Spelled Backward Is a Word + Used for Cooking + Has Three Letters",
    difficultyEstimate: 37,
    labels: { A: "Spelled Backward Is a Word", B: "Used for Cooking", C: "Has Three Letters" },
    tiles: [
      { label: "Timer", correctSlot: "S1", logicNote: "A kitchen timer is a cooking tool and timer spelled backward is 'remit,' but it has five letters.", fact: "The classic wind-up kitchen timer uses the same spring-and-gear escapement that powers a mechanical clock." },
      { label: "Bus", correctSlot: "S2", logicNote: "Bus has three letters and reads 'sub' backward, but nobody cooks with one.", fact: "The word bus is a shortening of the Latin omnibus, meaning 'for all,' from the first horse-drawn public coaches in 1820s Paris." },
      { label: "Wok", correctSlot: "S3", logicNote: "A wok is a three-letter cooking pan, but 'kow' is not a word.", fact: "A wok's round bottom lets a cook push food up the cooler sides while the center stays searing hot." },
      { label: "Pan", correctSlot: "S4", logicNote: "A pan is a three-letter cooking tool, and backward it spells 'nap.'", fact: "The phrase 'pan out,' meaning to succeed, comes from Gold Rush prospectors swirling gravel in a pan to find flecks of gold." },
      { label: "Stressed", correctSlot: null },
      { label: "Skillet", correctSlot: null },
      { label: "Ink", correctSlot: null },
      { label: "Igloo", correctSlot: null }
    ]
  }
},
  {
  date: "2026-12-18",
  easy: {
    title: "A Bird + Cannot Fly + Black and White",
    difficultyEstimate: 80,
    labels: { A: "A Bird", B: "Cannot Fly", C: "Black and White" },
    tiles: [
      { label: "Emu", correctSlot: "S1", logicNote: "An emu is a flightless bird, but its shaggy feathers are brown, not black and white.", fact: "Australia fought a real 'Emu War' in 1932, sending soldiers with machine guns after the birds, and the emus won." },
      { label: "Magpie", correctSlot: "S2", logicNote: "A magpie is a black-and-white bird, but it flies perfectly well.", fact: "Magpies are among the few animals that can recognize themselves in a mirror." },
      { label: "Zebra", correctSlot: "S3", logicNote: "A zebra is black and white and certainly cannot fly, but it is a mammal, not a bird.", fact: "Every zebra's stripe pattern is unique, like a fingerprint." },
      { label: "Penguin", correctSlot: "S4", logicNote: "A penguin is a black-and-white bird that swims instead of flying.", fact: "Emperor penguins can dive deeper than 1,500 feet and hold their breath for more than 20 minutes." },
      { label: "Sparrow", correctSlot: null },
      { label: "Parrot", correctSlot: null },
      { label: "Butterfly", correctSlot: null },
      { label: "Mosquito", correctSlot: null }
    ]
  },
  medium: {
    title: "A Rock Band + Named After an Animal + Formed in the 1960s",
    difficultyEstimate: 51,
    labels: { A: "A Rock Band", B: "Named After an Animal", C: "Formed in the 1960s" },
    tiles: [
      { label: "Eagles", correctSlot: "S1", logicNote: "The Eagles are a rock band named for a bird, but they formed in Los Angeles in 1971.", fact: "The Eagles' greatest hits album from 1976 is one of the best-selling albums in US history, trading the top spot with Thriller." },
      { label: "Pink Floyd", correctSlot: "S2", logicNote: "Pink Floyd is a rock band formed in 1965, but the name comes from two blues musicians, not an animal.", fact: "Pink Floyd took its name from bluesmen Pink Anderson and Floyd Council." },
      { label: "Miami Dolphins", correctSlot: "S3", logicNote: "The Miami Dolphins are named for an animal and were founded in 1966, but they are a football team, not a rock band.", fact: "The 1972 Miami Dolphins are the only NFL team to finish a full season undefeated, Super Bowl included." },
      { label: "The Beatles", correctSlot: "S4", logicNote: "The Beatles formed in Liverpool in 1960, and their name is a pun on beetles with 'beat' spelled in.", fact: "The Beatles never performed live again after a 1966 concert at Candlestick Park in San Francisco, except for a 1969 rooftop show." },
      { label: "Nirvana", correctSlot: null },
      { label: "Puma", correctSlot: null },
      { label: "Woodstock", correctSlot: null },
      { label: "Teaspoon", correctSlot: null }
    ]
  },
  hard: {
    title: "A Best Picture Winner + Title Is a Place + Filmed in Black and White",
    difficultyEstimate: 38,
    labels: { A: "A Best Picture Winner", B: "Title Is a Place", C: "Filmed in Black and White" },
    tiles: [
      { label: "Chicago", correctSlot: "S1", logicNote: "Chicago won Best Picture for 2002 and is named for a city, but it was filmed in color.", fact: "Chicago was the first musical to win Best Picture since Oliver!, the 1968 winner." },
      { label: "The Artist", correctSlot: "S2", logicNote: "The Artist won Best Picture and is a black and white silent film, but its title names a person, not a place.", fact: "The Artist, released in 2011, was the first silent film to win Best Picture since Wings at the very first Oscars." },
      { label: "Manhattan", correctSlot: "S3", logicNote: "Manhattan is named for a New York borough and was shot in black and white, but it did not win Best Picture.", fact: "Manhattan opens with a montage of New York City set to George Gershwin's Rhapsody in Blue." },
      { label: "Casablanca", correctSlot: "S4", logicNote: "Casablanca is a Moroccan city, a black and white classic, and the Best Picture winner for 1943.", fact: "Nobody in Casablanca ever says 'Play it again, Sam'; the real line is 'Play it, Sam.'" },
      { label: "Titanic", correctSlot: null },
      { label: "Fargo", correctSlot: null },
      { label: "Psycho", correctSlot: null },
      { label: "Popcorn", correctSlot: null }
    ]
  }
},
  {
  date: "2026-12-17",
  easy: {
    title: "A Kitchen Appliance + Gets Hot + Has a Door",
    difficultyEstimate: 81,
    labels: { A: "A Kitchen Appliance", B: "Gets Hot", C: "Has a Door" },
    tiles: [
      { label: "Coffee Maker", correctSlot: "S1", logicNote: "A coffee maker is a kitchen appliance that heats water, but it has no door, just a lid and a carafe.", fact: "Melitta Bentz invented the paper coffee filter in 1908 using blotting paper torn from her son's school notebook." },
      { label: "Refrigerator", correctSlot: "S2", logicNote: "A refrigerator is a kitchen appliance with a door, but its job is to stay cold.", fact: "Albert Einstein co-invented a refrigerator in 1930 that had no moving parts and ran on heat instead of electricity." },
      { label: "Sauna", correctSlot: "S3", logicNote: "A sauna gets hot and you enter it through a door, but it is a room, not a kitchen appliance.", fact: "Finland has around three million saunas for a population of about five and a half million people." },
      { label: "Oven", correctSlot: "S4", logicNote: "An oven is a kitchen appliance that gets hot and closes with a door.", fact: "The self-cleaning oven heats to about 900 degrees Fahrenheit, turning leftover spills into ash." },
      { label: "Blender", correctSlot: null },
      { label: "Radiator", correctSlot: null },
      { label: "Garage", correctSlot: null },
      { label: "Surfboard", correctSlot: null }
    ]
  },
  medium: {
    title: "A Sitcom + Set in New York + Ran 10+ Seasons",
    difficultyEstimate: 52,
    labels: { A: "A Sitcom", B: "Set in New York", C: "Ran 10+ Seasons" },
    tiles: [
      { label: "Seinfeld", correctSlot: "S1", logicNote: "Seinfeld is a sitcom set in Manhattan, but it ended after nine seasons.", fact: "The Seinfeld finale in 1998 drew about 76 million viewers, one of the largest audiences ever for a scripted episode." },
      { label: "Cheers", correctSlot: "S2", logicNote: "Cheers is a sitcom that ran 11 seasons, but its bar is in Boston.", fact: "The Boston bar used for exterior shots on Cheers was called the Bull & Finch Pub and later renamed itself Cheers." },
      { label: "Law & Order", correctSlot: "S3", logicNote: "Law & Order is set in New York and ran 20 seasons, but it is a crime drama, not a sitcom.", fact: "The famous two-note 'dun dun' sound on Law & Order was built by composer Mike Post from a jail door slamming and other sounds." },
      { label: "Friends", correctSlot: "S4", logicNote: "Friends is a sitcom set in Manhattan that ran for exactly 10 seasons.", fact: "The orange couch in Central Perk on Friends was found in the basement of the Warner Bros. studio." },
      { label: "The Office", correctSlot: null },
      { label: "Mad Men", correctSlot: null },
      { label: "Grey's Anatomy", correctSlot: null },
      { label: "Teapot", correctSlot: null }
    ]
  },
  hard: {
    title: "A Famous Mountain + A Volcano + In the US",
    difficultyEstimate: 37,
    labels: { A: "A Famous Mountain", B: "A Volcano", C: "In the US" },
    tiles: [
      { label: "Mount Fuji", correctSlot: "S1", logicNote: "Mount Fuji is a famous mountain and an active volcano, but it rises in Japan.", fact: "Mount Fuji last erupted in 1707, and the ash fell on Tokyo, then called Edo, about 60 miles away." },
      { label: "Denali", correctSlot: "S2", logicNote: "Denali is a famous American mountain, but it was built by colliding rock, not by eruptions, so it is not a volcano.", fact: "Denali means 'the high one' in the Koyukon Athabascan language, and at 20,310 feet it is the highest peak in North America." },
      { label: "Yellowstone", correctSlot: "S3", logicNote: "Yellowstone sits on a supervolcano in the US, but it is a broad plateau and park, not a mountain.", fact: "The Yellowstone caldera is roughly 30 by 45 miles across, and its last major eruption was about 640,000 years ago." },
      { label: "Mount St. Helens", correctSlot: "S4", logicNote: "Mount St. Helens is a famous mountain, an active volcano, and it stands in Washington State.", fact: "The 1980 eruption of Mount St. Helens blew about 1,300 feet off the top of the mountain." },
      { label: "Mount Everest", correctSlot: null },
      { label: "Matterhorn", correctSlot: null },
      { label: "Grand Canyon", correctSlot: null },
      { label: "Snowshoe", correctSlot: null }
    ]
  }
},
  {
  date: "2026-12-16",
  easy: {
    title: "A Piece of Furniture + You Sit On It + Has Four Legs",
    difficultyEstimate: 82,
    labels: { A: "A Piece of Furniture", B: "You Sit On It", C: "Has Four Legs" },
    tiles: [
      { label: "Beanbag Chair", correctSlot: "S1", logicNote: "A beanbag chair is furniture made for sitting, but it is a shapeless sack with no legs at all.", fact: "The beanbag chair was designed in Italy in 1968 and was originally called the Sacco." },
      { label: "Coffee Table", correctSlot: "S2", logicNote: "A coffee table is a four-legged piece of furniture, but it is for setting things down, not sitting.", fact: "Coffee tables are low because they were designed to sit in front of a sofa, where early 1900s hosts set out coffee for guests." },
      { label: "Horse", correctSlot: "S3", logicNote: "A horse has four legs and people sit on it to ride, but it is an animal, not furniture.", fact: "Horses can sleep standing up thanks to a system of tendons and ligaments that locks their legs in place." },
      { label: "Dining Chair", correctSlot: "S4", logicNote: "A dining chair is furniture, it is made for sitting, and it stands on four legs.", fact: "For centuries chairs were a status symbol, and most people sat on benches or stools instead." },
      { label: "Dresser", correctSlot: null },
      { label: "Saddle", correctSlot: null },
      { label: "Cat", correctSlot: null },
      { label: "Kite", correctSlot: null }
    ]
  },
  medium: {
    title: "A Card Game + Played in a Casino + Also a Common Word",
    difficultyEstimate: 50,
    labels: { A: "A Card Game", B: "Played in a Casino", C: "Also a Common Word" },
    tiles: [
      { label: "Bridge", correctSlot: "S2", logicNote: "Bridge is a card game and an everyday word for a span over water, but casinos do not deal it.", fact: "Modern contract bridge scoring was worked out by Harold Vanderbilt during a cruise in 1925." },
      { label: "Baccarat", correctSlot: "S1", logicNote: "Baccarat is a card game played in casinos, but the word has no everyday meaning outside the game.", fact: "Baccarat is James Bond's game of choice in Ian Fleming's first novel, Casino Royale." },
      { label: "Slots", correctSlot: "S3", logicNote: "Slots are a casino game and a common word, but they are machines, not a card game.", fact: "The first slot machine, the Liberty Bell, was built in San Francisco in the 1890s by a mechanic named Charles Fey." },
      { label: "Poker", correctSlot: "S4", logicNote: "Poker is a card game, a casino staple, and a common word for the metal rod used to stir a fire.", fact: "The World Series of Poker began in 1970 with only seven players, chosen by the casino owner." },
      { label: "Gin Rummy", correctSlot: null },
      { label: "Keno", correctSlot: null },
      { label: "Ladder", correctSlot: null },
      { label: "Volcano", correctSlot: null }
    ]
  },
  hard: {
    title: "Rhymes With 'Hat' + An Animal + A Baseball Term",
    difficultyEstimate: 38,
    labels: { A: "Rhymes With 'Hat'", B: "An Animal", C: "A Baseball Term" },
    tiles: [
      { label: "Gnat", correctSlot: "S1", logicNote: "A gnat is a tiny animal whose name rhymes with hat, but it has no place in baseball.", fact: "The silent G in gnat was once pronounced; English speakers dropped the sound centuries ago but kept the spelling." },
      { label: "Stat", correctSlot: "S2", logicNote: "Stat rhymes with hat and baseball runs on stats, but it is not an animal.", fact: "Baseball box scores were invented in the 1850s by sportswriter Henry Chadwick, who also helped create the batting average." },
      { label: "Fly", correctSlot: "S3", logicNote: "A fly is an insect and a fly is a ball hit high into the outfield, but fly does not rhyme with hat.", fact: "A housefly beats its wings about 200 times a second, which is what makes the buzzing sound." },
      { label: "Bat", correctSlot: "S4", logicNote: "A bat is a flying animal, the tool every baseball hitter swings, and it rhymes with hat.", fact: "Bats are the only mammals capable of true powered flight." },
      { label: "Flat", correctSlot: null },
      { label: "Giraffe", correctSlot: null },
      { label: "Glove", correctSlot: null },
      { label: "Harmonica", correctSlot: null }
    ]
  }
},
  {
  date: "2026-12-15",
  easy: {
    title: "A Musical Instrument + Has a Mouthpiece + Made of Wood",
    difficultyEstimate: 81,
    labels: { A: "A Musical Instrument", B: "Has a Mouthpiece", C: "Made of Wood" },
    tiles: [
      { label: "Trumpet", correctSlot: "S1", logicNote: "A trumpet is an instrument you buzz into through a mouthpiece, but it is made of brass.", fact: "Two trumpets found in King Tutankhamun's tomb were played on a BBC radio broadcast in 1939, more than 3,000 years after they were made." },
      { label: "Violin", correctSlot: "S2", logicNote: "A violin is a wooden instrument, but you play it with a bow, not your mouth.", fact: "A violin is assembled from about 70 separate pieces of wood." },
      { label: "Tobacco Pipe", correctSlot: "S3", logicNote: "A classic tobacco pipe is carved from wood and has a mouthpiece, but it makes no music.", fact: "Sherlock Holmes's famous curved pipe came from stage actor William Gillette, who found it easier to speak around, not from the original stories." },
      { label: "Clarinet", correctSlot: "S4", logicNote: "A clarinet is a wooden instrument played through a mouthpiece fitted with a reed.", fact: "The famous wailing clarinet slide that opens Rhapsody in Blue started as a rehearsal joke by the clarinetist, and Gershwin liked it enough to keep it." },
      { label: "Cymbal", correctSlot: null },
      { label: "Hookah", correctSlot: null },
      { label: "Baseball Bat", correctSlot: null },
      { label: "Sunglasses", correctSlot: null }
    ]
  },
  medium: {
    title: "A US State + Named After Royalty + In the Original 13 Colonies",
    difficultyEstimate: 51,
    labels: { A: "A US State", B: "Named After Royalty", C: "In the Original 13 Colonies" },
    tiles: [
      { label: "Louisiana", correctSlot: "S1", logicNote: "Louisiana is a state named for King Louis XIV, but it was French and Spanish territory, never one of the 13 colonies.", fact: "The explorer La Salle named Louisiana for Louis XIV in 1682 while claiming the whole Mississippi basin for France." },
      { label: "Massachusetts", correctSlot: "S2", logicNote: "Massachusetts is a state and an original colony, but its name comes from the Massachusett people, not a royal.", fact: "Massachusetts is home to the oldest public park in the United States, Boston Common, set aside in 1634." },
      { label: "Charleston", correctSlot: "S3", logicNote: "Charleston was founded in colonial South Carolina and named for King Charles II, but it is a city, not a state.", fact: "Charleston began in 1670 as Charles Town and was renamed Charleston after the American Revolution." },
      { label: "Georgia", correctSlot: "S4", logicNote: "Georgia is a state, one of the 13 colonies, and named for King George II.", fact: "Georgia, founded in 1732, was the last of the 13 colonies to be established." },
      { label: "Oregon", correctSlot: null },
      { label: "Victoria Falls", correctSlot: null },
      { label: "Boston", correctSlot: null },
      { label: "Toothpaste", correctSlot: null }
    ]
  },
  hard: {
    title: "Drop the S for a New Word + An Animal + Also a Verb",
    difficultyEstimate: 37,
    labels: { A: "Drop the S for a New Word", B: "An Animal", C: "Also a Verb" },
    tiles: [
      { label: "Stag", correctSlot: "S1", logicNote: "A stag is a male deer, and dropping the S leaves 'tag,' but stag is not a verb.", fact: "A stag sheds its antlers every winter and grows a brand-new, often larger set by the following autumn." },
      { label: "Scream", correctSlot: "S2", logicNote: "Scream is a verb and loses its S to become 'cream,' but it is not an animal.", fact: "Edvard Munch painted several versions of The Scream, and two of them were stolen in separate heists in 1994 and 2004." },
      { label: "Badger", correctSlot: "S3", logicNote: "A badger is an animal and to badger someone is to pester them, but 'adger' is not a word.", fact: "Wisconsin is called the Badger State after early lead miners who dug into hillsides to live, like badgers." },
      { label: "Swallow", correctSlot: "S4", logicNote: "A swallow is a bird, to swallow is a verb, and dropping the S leaves 'wallow.'", fact: "Swallows famously return to Mission San Juan Capistrano in California each spring, by legend on March 19." },
      { label: "Spine", correctSlot: null },
      { label: "Hippo", correctSlot: null },
      { label: "Run", correctSlot: null },
      { label: "Teacup", correctSlot: null }
    ]
  }
},
  {
  date: "2026-12-14",
  easy: {
    title: "A Country + In Africa + On the Mediterranean",
    difficultyEstimate: 81,
    labels: { A: "A Country", B: "In Africa", C: "On the Mediterranean" },
    tiles: [
      { label: "Kenya", correctSlot: "S1", logicNote: "Kenya is an African country, but its coast is on the Indian Ocean, far from the Mediterranean.", fact: "Kenya takes its name from Mount Kenya, the second-highest peak in Africa after Kilimanjaro." },
      { label: "Italy", correctSlot: "S2", logicNote: "Italy is a Mediterranean country, but it sits in Europe, not Africa.", fact: "Italy has more UNESCO World Heritage Sites than any other country in the world." },
      { label: "Alexandria", correctSlot: "S3", logicNote: "Alexandria is an African city on the Mediterranean coast, but it is a city, not a country.", fact: "Alexander the Great founded Alexandria in 331 BC, and it later held the ancient world's most famous library." },
      { label: "Egypt", correctSlot: "S4", logicNote: "Egypt is an African country with a long Mediterranean coastline.", fact: "The Suez Canal connects Egypt's Mediterranean coast to the Red Sea, saving ships a trip around the whole of Africa." },
      { label: "Peru", correctSlot: null },
      { label: "Mount Kilimanjaro", correctSlot: null },
      { label: "Sicily", correctSlot: null },
      { label: "Kangaroo", correctSlot: null }
    ]
  },
  medium: {
    title: "A WWII Leader + British + Won a Nobel Prize",
    difficultyEstimate: 50,
    labels: { A: "A WWII Leader", B: "British", C: "Won a Nobel Prize" },
    tiles: [
      { label: "King George VI", correctSlot: "S1", logicNote: "George VI was Britain's king throughout World War II, but he never won a Nobel Prize.", fact: "George VI never expected to be king; he took the throne in 1936 only after his brother Edward VIII abdicated." },
      { label: "George Marshall", correctSlot: "S2", logicNote: "Marshall ran the US Army in World War II and won the Nobel Peace Prize for the Marshall Plan, but he was American.", fact: "George Marshall is the only career soldier ever to win the Nobel Peace Prize." },
      { label: "Rudyard Kipling", correctSlot: "S3", logicNote: "Kipling was a British writer who won the Nobel Prize in Literature, but he died in 1936, before the war began.", fact: "Kipling won the Nobel Prize in Literature in 1907 at age 41, and he is still the youngest winner in that category." },
      { label: "Winston Churchill", correctSlot: "S4", logicNote: "Churchill led Britain through World War II and won the Nobel Prize in Literature in 1953.", fact: "Churchill's Nobel Prize was for literature, honoring his histories and speeches, not for peace." },
      { label: "Eisenhower", correctSlot: null },
      { label: "Charles Dickens", correctSlot: null },
      { label: "Mother Teresa", correctSlot: null },
      { label: "Bagpipes", correctSlot: null }
    ]
  },
  hard: {
    title: "A Ninja Turtle + A Famous Painter + A Sculptor",
    difficultyEstimate: 37,
    labels: { A: "A Ninja Turtle", B: "A Famous Painter", C: "A Sculptor" },
    tiles: [
      { label: "Raphael", correctSlot: "S1", logicNote: "Raphael is a Ninja Turtle and a great Renaissance painter, but he is not known as a sculptor.", fact: "Raphael painted The School of Athens in the Vatican while Michelangelo was painting the Sistine Chapel ceiling nearby." },
      { label: "Donatello", correctSlot: "S2", logicNote: "Donatello is a Ninja Turtle and a great Renaissance sculptor, but he was not a painter.", fact: "Donatello's bronze David was the first freestanding nude statue made in Europe since ancient times." },
      { label: "Picasso", correctSlot: "S3", logicNote: "Picasso painted and sculpted, but there is no Ninja Turtle named Picasso.", fact: "Picasso's full baptismal name runs to more than 20 words." },
      { label: "Michelangelo", correctSlot: "S4", logicNote: "Michelangelo is a Ninja Turtle who shares his name with the man who both painted the Sistine Chapel and carved David.", fact: "Michelangelo carved David from a giant marble block that two other sculptors had already abandoned." },
      { label: "Splinter", correctSlot: null },
      { label: "Monet", correctSlot: null },
      { label: "Rodin", correctSlot: null },
      { label: "Nunchucks", correctSlot: null }
    ]
  }
},
  {
  date: "2026-12-13",
  easy: {
    title: "Played on a Board + Uses Dice + Has Money",
    difficultyEstimate: 80,
    labels: { A: "Played on a Board", B: "Uses Dice", C: "Has Money" },
    tiles: [
      { label: "Backgammon", correctSlot: "S1", logicNote: "Backgammon is played on a board with two dice, but no money changes hands in the box.", fact: "Backgammon is one of the oldest games still played, with boards found in Persia dating back about 5,000 years." },
      { label: "The Game of Life", correctSlot: "S2", logicNote: "The Game of Life is a board game full of paper money, but you move by flicking a spinner, not rolling dice.", fact: "Milton Bradley's first hit, in 1860, was The Checkered Game of Life, and the company is still named for him." },
      { label: "Craps", correctSlot: "S3", logicNote: "Craps is a casino game of dice and money, but it is played on a felt table, not a game board.", fact: "Craps grew out of an old English dice game called hazard, which was a favorite in London gambling houses." },
      { label: "Monopoly", correctSlot: "S4", logicNote: "Monopoly is a board game where you roll two dice and chase piles of colorful cash.", fact: "Parker Brothers first rejected Monopoly in 1934, citing 52 design errors, then bought it a year later." },
      { label: "Chess", correctSlot: null },
      { label: "Yahtzee", correctSlot: null },
      { label: "Piggy Bank", correctSlot: null },
      { label: "Flashlight", correctSlot: null }
    ]
  },
  medium: {
    title: "A Baseball Term + A Cooking Term + Also a Verb",
    difficultyEstimate: 52,
    labels: { A: "A Baseball Term", B: "A Cooking Term", C: "Also a Verb" },
    tiles: [
      { label: "Mitt", correctSlot: "S1", logicNote: "A catcher wears a mitt and a cook grabs an oven mitt, but mitt is not something you do.", fact: "A catcher's mitt has no separate fingers, which is what makes it a mitt rather than a glove." },
      { label: "Pitch", correctSlot: "S2", logicNote: "A pitcher throws a pitch and you can pitch an idea, but pitch has no place in a recipe.", fact: "Nolan Ryan's fastball was clocked at 100.9 miles per hour in 1974, a Guinness record for its time." },
      { label: "Whisk", correctSlot: "S3", logicNote: "You whisk eggs with a whisk, but there is no whisk in baseball.", fact: "Julia Child helped make the balloon whisk a standard American kitchen tool after bringing the French habit home in the 1960s." },
      { label: "Batter", correctSlot: "S4", logicNote: "A batter steps to the plate, you pour pancake batter, and a storm can batter the coast.", fact: "Tempura batter was introduced to Japan by Portuguese missionaries in the 1500s." },
      { label: "Dugout", correctSlot: null },
      { label: "Spatula", correctSlot: null },
      { label: "Jump", correctSlot: null },
      { label: "Compass", correctSlot: null }
    ]
  },
  hard: {
    title: "A Place + ___ Hat + ___ Shoe",
    difficultyEstimate: 33,
    labels: { A: "A Place", B: "___ Hat", C: "___ Shoe" },
    tiles: [
      { label: "Panama", correctSlot: "S1", logicNote: "Panama is a country and a straw hat, but there is no Panama shoe.", fact: "Panama hats are actually woven in Ecuador; they got their name because they were shipped through Panama." },
      { label: "Oxford", correctSlot: "S2", logicNote: "Oxford is an English city and an Oxford shoe is a lace-up dress shoe, but there is no Oxford hat.", fact: "The Oxford shoe takes its name from a half-boot that was popular with Oxford University students in the 1800s." },
      { label: "Clown", correctSlot: "S3", logicNote: "A clown hat and clown shoes are both part of the costume, but Clown is not a place.", fact: "Ringling Bros. and Barnum & Bailey opened a Clown College in 1968 to train new circus clowns." },
      { label: "Derby", correctSlot: "S4", logicNote: "Derby is an English city, a derby hat is a stiff round hat, and a derby shoe is a lace-up with open lacing.", fact: "In Britain the derby hat is called a bowler, after the London hatmakers who created it in 1849." },
      { label: "Tokyo", correctSlot: null },
      { label: "Ten-Gallon", correctSlot: null },
      { label: "Tap", correctSlot: null },
      { label: "Ukulele", correctSlot: null }
    ]
  }
},
  {
  date: "2026-12-12",
  easy: {
    title: "A Reptile + Has a Shell + Lives in Water",
    difficultyEstimate: 82,
    labels: { A: "A Reptile", B: "Has a Shell", C: "Lives in Water" },
    tiles: [
      { label: "Tortoise", correctSlot: "S1", logicNote: "A tortoise is a shelled reptile, but it lives on dry land and is a poor swimmer.", fact: "Jonathan, a Seychelles giant tortoise living on the island of St. Helena, hatched around 1832 and is the oldest known land animal alive." },
      { label: "Crocodile", correctSlot: "S2", logicNote: "A crocodile is a reptile that spends its days in rivers and swamps, but it has scales, not a shell.", fact: "A crocodile cannot stick out its tongue, because the tongue is attached to the roof of its mouth." },
      { label: "Clam", correctSlot: "S3", logicNote: "A clam has a shell and lives underwater, but it is a mollusk, not a reptile.", fact: "A clam dredged up off Iceland in 2006 was found to be 507 years old, the longest-lived animal ever recorded." },
      { label: "Sea Turtle", correctSlot: "S4", logicNote: "A sea turtle is a shelled reptile that spends nearly its whole life in the ocean.", fact: "Female sea turtles swim back to the very beach where they hatched, sometimes decades later, to lay their own eggs." },
      { label: "Snake", correctSlot: null },
      { label: "Walnut", correctSlot: null },
      { label: "Jellyfish", correctSlot: null },
      { label: "Umbrella", correctSlot: null }
    ]
  },
  medium: {
    title: "A Fruit + A Color + A Girl's Name",
    difficultyEstimate: 51,
    labels: { A: "A Fruit", B: "A Color", C: "A Girl's Name" },
    tiles: [
      { label: "Plum", correctSlot: "S1", logicNote: "Plum is a fruit and a deep purple shade, but it is not something you would name a daughter.", fact: "Prunes are simply dried plums, and in 2001 growers won approval to market them as 'dried plums' to shake the old-fashioned image." },
      { label: "Clementine", correctSlot: "S2", logicNote: "Clementine is a citrus fruit and a girl's name, but it is not a color.", fact: "The clementine is traditionally credited to Brother Clement Rodier, a French missionary who grew the first ones in an Algerian orphanage garden around 1900." },
      { label: "Violet", correctSlot: "S3", logicNote: "Violet is a color and a girl's name, but the violet itself is a flower, not a fruit.", fact: "Violet sits at the very end of the rainbow because it has the shortest wavelength of any light we can see." },
      { label: "Olive", correctSlot: "S4", logicNote: "Olive is a fruit, a muted green color, and a girl's name all at once.", fact: "Some olive trees around the Mediterranean are more than 1,000 years old and still produce fruit." },
      { label: "Kiwi", correctSlot: null },
      { label: "Turquoise", correctSlot: null },
      { label: "Daisy", correctSlot: null },
      { label: "Lantern", correctSlot: null }
    ]
  },
  hard: {
    title: "A Broadway Musical + Based on a Book + Set in England",
    difficultyEstimate: 38,
    labels: { A: "A Broadway Musical", B: "Based on a Book", C: "Set in England" },
    tiles: [
      { label: "Wicked", correctSlot: "S1", logicNote: "Wicked is a Broadway musical adapted from Gregory Maguire's novel, but it takes place in the Land of Oz.", fact: "Wicked's novel source came out in 1995, and the musical opened on Broadway in 2003 with Idina Menzel and Kristin Chenoweth." },
      { label: "Billy Elliot", correctSlot: "S2", logicNote: "Billy Elliot is a Broadway musical set in a northern English mining town, but it was adapted from a film, not a book.", fact: "Elton John wrote the music for Billy Elliot after seeing the 2000 film at the Cannes Film Festival." },
      { label: "Pride and Prejudice", correctSlot: "S3", logicNote: "Pride and Prejudice is a novel set in the English countryside, but it has never been a Broadway musical.", fact: "Jane Austen's working title for Pride and Prejudice was First Impressions." },
      { label: "Mary Poppins", correctSlot: "S4", logicNote: "Mary Poppins is a Broadway musical based on P.L. Travers's books and set in London.", fact: "P.L. Travers so disliked Disney's 1964 film that she refused to let the studio adapt any of her other Mary Poppins books." },
      { label: "Grease", correctSlot: null },
      { label: "Moby-Dick", correctSlot: null },
      { label: "Downton Abbey", correctSlot: null },
      { label: "Saxophone", correctSlot: null }
    ]
  }
},
  {
  date: "2026-12-11",
  easy: {
    title: "A Vegetable + Green + Leafy",
    difficultyEstimate: 83,
    labels: { A: "A Vegetable", B: "Green", C: "Leafy" },
    tiles: [
      { label: "Broccoli", correctSlot: "S1", logicNote: "Broccoli is a green vegetable, but you eat its florets and stalks, not leaves.", fact: "Broccoli was bred from wild cabbage in Italy, and its name comes from the Italian for 'little sprouts.'" },
      { label: "Red Cabbage", correctSlot: "S2", logicNote: "Red cabbage is a leafy vegetable, but its leaves are purple, not green.", fact: "Red cabbage juice works as a natural pH indicator, turning pink in acids and blue-green in bases." },
      { label: "Fern", correctSlot: "S3", logicNote: "A fern is green and leafy, but it is a houseplant, not something you eat as a vegetable.", fact: "Ferns reproduce with spores instead of seeds and have been around for more than 300 million years." },
      { label: "Lettuce", correctSlot: "S4", logicNote: "Lettuce is a green, leafy vegetable through and through.", fact: "The ancient Egyptians grew lettuce more than 4,000 years ago, originally for the oil in its seeds." },
      { label: "Cauliflower", correctSlot: null },
      { label: "Lime", correctSlot: null },
      { label: "Potato", correctSlot: null },
      { label: "Bicycle", correctSlot: null }
    ]
  },
  medium: {
    title: "A Planet + Has Moons + Rocky",
    difficultyEstimate: 52,
    labels: { A: "A Planet", B: "Has Moons", C: "Rocky" },
    tiles: [
      { label: "Saturn", correctSlot: "S1", logicNote: "Saturn is a planet with well over a hundred moons, but it is a gas giant with no solid surface.", fact: "Saturn is so light for its size that it would float in a bathtub big enough to hold it." },
      { label: "Venus", correctSlot: "S2", logicNote: "Venus is a rocky planet, but it has no moons at all.", fact: "A day on Venus lasts longer than its year, since it spins once every 243 Earth days but orbits the Sun in 225." },
      { label: "Pluto", correctSlot: "S3", logicNote: "Pluto is a rocky, icy world with five moons, but it was demoted to dwarf planet in 2006.", fact: "Pluto's largest moon, Charon, is so big relative to Pluto that the two orbit a point in space between them." },
      { label: "Earth", correctSlot: "S4", logicNote: "Earth is a rocky planet with one moon.", fact: "The Moon is drifting away from Earth by about an inch and a half every year." },
      { label: "The Sun", correctSlot: null },
      { label: "The Moon", correctSlot: null },
      { label: "Halley's Comet", correctSlot: null },
      { label: "Telescope", correctSlot: null }
    ]
  },
  hard: {
    title: "A Palindrome + A First Name + Also a Common Word",
    difficultyEstimate: 37,
    labels: { A: "A Palindrome", B: "A First Name", C: "Also a Common Word" },
    tiles: [
      { label: "Hannah", correctSlot: "S1", logicNote: "Hannah reads the same backward and is a first name, but it is not an everyday word.", fact: "Hannah comes from a Hebrew word meaning grace or favor." },
      { label: "Kayak", correctSlot: "S2", logicNote: "Kayak is a palindrome and an ordinary word, but nobody is named Kayak.", fact: "Inuit hunters built the first kayaks from driftwood frames covered in stretched sealskin." },
      { label: "Grace", correctSlot: "S3", logicNote: "Grace is both a first name and a common word, but spelled backward it is Ecarg.", fact: "The hymn Amazing Grace was written by John Newton, a former slave-ship captain who became an abolitionist." },
      { label: "Eve", correctSlot: "S4", logicNote: "Eve is a palindrome, a first name, and a common word for the night before a holiday.", fact: "New Year's Eve in Times Square has featured a dropping ball since 1907, after fireworks were banned." },
      { label: "Oliver", correctSlot: null },
      { label: "Banana", correctSlot: null },
      { label: "Abba", correctSlot: null },
      { label: "Xylophone", correctSlot: null }
    ]
  }
},
  {
  date: "2026-12-10",
  easy: {
    title: "A Breakfast Food + Round + Sweet",
    difficultyEstimate: 82,
    labels: { A: "A Breakfast Food", B: "Round", C: "Sweet" },
    tiles: [
      { label: "Bagel", correctSlot: "S1", logicNote: "A bagel is a round breakfast staple, but a plain one is chewy and savory, not sweet.", fact: "Bagels are boiled before they are baked, which is what gives them their glossy crust and dense chew." },
      { label: "French Toast", correctSlot: "S2", logicNote: "French toast is a sweet breakfast, but it comes as slices of bread, not rounds.", fact: "In France, French toast is called pain perdu, or lost bread, because it was a way to rescue stale loaves." },
      { label: "Lollipop", correctSlot: "S3", logicNote: "A lollipop is round and sweet, but nobody calls it breakfast.", fact: "The Dum Dums lollipop company's Mystery Flavor is simply the spot where one flavor batch runs into the next." },
      { label: "Donut", correctSlot: "S4", logicNote: "A donut is round, sweet, and a classic breakfast grab.", fact: "National Donut Day began in 1938 to honor the Salvation Army volunteers who served donuts to soldiers in World War I." },
      { label: "Bacon", correctSlot: null },
      { label: "Hula Hoop", correctSlot: null },
      { label: "Fudge", correctSlot: null },
      { label: "Paperclip", correctSlot: null }
    ]
  },
  medium: {
    title: "A Shakespeare Play + Has a Title Character + Set in Italy",
    difficultyEstimate: 50,
    labels: { A: "A Shakespeare Play", B: "Has a Title Character", C: "Set in Italy" },
    tiles: [
      { label: "Hamlet", correctSlot: "S1", logicNote: "Hamlet is a Shakespeare play named for its prince, but it takes place in Denmark, not Italy.", fact: "At roughly 4,000 lines, Hamlet is Shakespeare's longest play and can run four hours uncut." },
      { label: "Much Ado About Nothing", correctSlot: "S2", logicNote: "Much Ado About Nothing is set in Messina, Sicily, but no character is named in its title.", fact: "In Shakespeare's day 'nothing' was pronounced like 'noting,' so the title also puns on all the eavesdropping in the play." },
      { label: "Pinocchio", correctSlot: "S3", logicNote: "Pinocchio is a title character whose story is set in Italy, but Carlo Collodi wrote it, not Shakespeare.", fact: "Carlo Collodi originally ended the story with Pinocchio hanged by the Fox and Cat, and only revived him after readers protested." },
      { label: "Romeo and Juliet", correctSlot: "S4", logicNote: "Romeo and Juliet is a Shakespeare play named for its two lovers and set in Verona, Italy.", fact: "Verona's so-called Juliet's House receives thousands of letters each year, answered by volunteers known as Juliet's secretaries." },
      { label: "A Midsummer Night's Dream", correctSlot: null },
      { label: "Oliver Twist", correctSlot: null },
      { label: "Gladiator", correctSlot: null },
      { label: "Trampoline", correctSlot: null }
    ]
  },
  hard: {
    title: "A Car Model + An Animal + An NFL Team, Singular",
    difficultyEstimate: 38,
    labels: { A: "A Car Model", B: "An Animal", C: "An NFL Team, Singular" },
    tiles: [
      { label: "Beetle", correctSlot: "S1", logicNote: "The Volkswagen Beetle shares its name with an insect, but no NFL team is called the Beetles.", fact: "More than 21 million original Volkswagen Beetles were built between 1938 and 2003, making it one of the best-selling cars ever." },
      { label: "Charger", correctSlot: "S2", logicNote: "The Dodge Charger and the Los Angeles Chargers share a name, but a charger is not an animal.", fact: "The Chargers were named by the team's first owner, Barron Hilton, after fans in a naming contest suggested it." },
      { label: "Lion", correctSlot: "S3", logicNote: "A lion is an animal and Detroit's NFL team, but no major automaker has sold a car called the Lion.", fact: "A lion's roar can be heard up to five miles away across open savanna." },
      { label: "Ram", correctSlot: "S4", logicNote: "The Dodge Ram pickup, the horned animal, and the Los Angeles Rams all answer to the same name.", fact: "The Rams were the first NFL team to put a logo on their helmets, when halfback Fred Gehrke painted horns on them in 1948." },
      { label: "Corvette", correctSlot: null },
      { label: "Moose", correctSlot: null },
      { label: "Giant", correctSlot: null },
      { label: "Toaster", correctSlot: null }
    ]
  }
},
  {
  date: "2026-12-09",
  easy: {
    title: "In a Bathroom + Has Bristles + Plugs In",
    difficultyEstimate: 81,
    labels: { A: "In a Bathroom", B: "Has Bristles", C: "Plugs In" },
    tiles: [
      { label: "Toilet Brush", correctSlot: "S1", logicNote: "A toilet brush lives in the bathroom and is all bristles, but it needs no electricity.", fact: "Thomas Crapper was a real Victorian plumber who popularized the flush toilet's inner workings, though he did not invent the toilet itself." },
      { label: "Hair Dryer", correctSlot: "S2", logicNote: "A hair dryer plugs into the bathroom outlet, but it blows air with no bristles involved.", fact: "The first handheld hair dryers of the 1920s weighed about two pounds and put out roughly 100 watts, a tenth of today's models." },
      { label: "Vacuum Cleaner", correctSlot: "S3", logicNote: "A vacuum cleaner plugs in and spins a bristled brush, but it stays out of the bathroom.", fact: "The first powered vacuum cleaner, built in London in 1901, was so large it was pulled by horses and parked in the street while hoses ran into the house." },
      { label: "Electric Toothbrush", correctSlot: "S4", logicNote: "An electric toothbrush has bristles, charges from an outlet, and lives by the bathroom sink.", fact: "The first electric toothbrush, the Broxodent, was invented in Switzerland in 1954 and plugged straight into a wall outlet." },
      { label: "Bath Mat", correctSlot: null },
      { label: "Broom", correctSlot: null },
      { label: "Television", correctSlot: null },
      { label: "Rowboat", correctSlot: null }
    ]
  },
  medium: {
    title: "A US State + Has a Two-Word Name + West of the Mississippi",
    difficultyEstimate: 50,
    labels: { A: "A US State", B: "Has a Two-Word Name", C: "West of the Mississippi" },
    tiles: [
      { label: "Rhode Island", correctSlot: "S1", logicNote: "Rhode Island is a two-word state, but it sits on the Atlantic, far east of the Mississippi.", fact: "Rhode Island is the smallest state, yet until 2020 it had the longest official name: the State of Rhode Island and Providence Plantations." },
      { label: "Nevada", correctSlot: "S2", logicNote: "Nevada is a western state, but its name is a single word.", fact: "Nevada rushed into statehood in 1864 by sending its entire constitution to Washington by telegraph, the longest telegram of its day." },
      { label: "Las Vegas", correctSlot: "S3", logicNote: "Las Vegas has a two-word name and lies west of the Mississippi, but it is a city, not a state.", fact: "Las Vegas means 'the meadows' in Spanish, named for the springs that once watered the desert valley." },
      { label: "New Mexico", correctSlot: "S4", logicNote: "New Mexico is a two-word state well west of the Mississippi.", fact: "Spanish explorers named New Mexico in the 1560s, more than 250 years before the country of Mexico took that name." },
      { label: "Ohio", correctSlot: null },
      { label: "New England", correctSlot: null },
      { label: "Hollywood", correctSlot: null },
      { label: "Zucchini", correctSlot: null }
    ]
  },
  hard: {
    title: "Can Follow 'Blue' + Can Follow 'Green' + Can Follow 'Black'",
    difficultyEstimate: 37,
    labels: { A: "Can Follow 'Blue'", B: "Can Follow 'Green'", C: "Can Follow 'Black'" },
    tiles: [
      { label: "Zone", correctSlot: "S1", logicNote: "Blue zones are where people live longest and the Green Zone was Baghdad's fortified district, but there is no black zone.", fact: "The term 'blue zones' was coined after researchers circled the world's longest-lived regions, like Sardinia and Okinawa, in blue ink on a map." },
      { label: "Berry", correctSlot: "S2", logicNote: "Blueberry and blackberry are both fruit, but a green berry is just one that isn't ripe.", fact: "Botanically speaking, a banana is a berry and a strawberry is not." },
      { label: "Tea", correctSlot: "S3", logicNote: "Green tea and black tea fill the grocery aisle, but blue tea is not a thing.", fact: "Green and black tea come from the same plant, Camellia sinensis; black tea is simply oxidized longer before drying." },
      { label: "Belt", correctSlot: "S4", logicNote: "Blue belt, green belt, and black belt are all martial arts ranks.", fact: "Judo founder Jigoro Kano introduced the black belt in the 1880s; the colored belts for lower ranks were added in Europe in the 1930s." },
      { label: "Print", correctSlot: null },
      { label: "Thumb", correctSlot: null },
      { label: "Sheep", correctSlot: null },
      { label: "Paperweight", correctSlot: null }
    ]
  }
},
  {
  date: "2026-12-08",
  easy: {
    title: "On a Playground + You Climb It + Made of Metal",
    difficultyEstimate: 82,
    labels: { A: "On a Playground", B: "You Climb It", C: "Made of Metal" },
    tiles: [
      { label: "Rock Wall", correctSlot: "S1", logicNote: "A playground rock wall is made for climbing, but its holds are plastic or wood, not metal.", fact: "Sport climbing made its Olympic debut at the Tokyo Games in 2021." },
      { label: "Swing Set", correctSlot: "S2", logicNote: "A swing set is a metal playground fixture, but it is built for swinging, not climbing.", fact: "Swings are ancient; Greek vases from around 400 BC show children swinging." },
      { label: "Fire Escape", correctSlot: "S3", logicNote: "A fire escape is a metal structure you climb, but it hangs off a building, not a playground.", fact: "New York required outdoor fire escapes on tenements after an 1860 law, and they became a signature of the city's streetscape." },
      { label: "Monkey Bars", correctSlot: "S4", logicNote: "Monkey bars are metal playground equipment that exist entirely to be climbed.", fact: "Monkey bars were patented in 1920 by a Chicago lawyer, Sebastian Hinton, whose father had built a bamboo climbing frame to teach his kids geometry." },
      { label: "Sandbox", correctSlot: null },
      { label: "Beanstalk", correctSlot: null },
      { label: "Horseshoe", correctSlot: null },
      { label: "Waffle", correctSlot: null }
    ]
  },
  medium: {
    title: "A Sauce or Paste + Named After a Place + Spicy",
    difficultyEstimate: 51,
    labels: { A: "A Sauce or Paste", B: "Named After a Place", C: "Spicy" },
    tiles: [
      { label: "Worcestershire", correctSlot: "S1", logicNote: "Worcestershire sauce is named for the English county where it was first bottled, but it is tangy and savory rather than spicy.", fact: "Worcestershire sauce was a failed batch left in a cellar for 18 months; when the chemists Lea and Perrins tasted it again, it had mellowed into a hit." },
      { label: "Wasabi", correctSlot: "S2", logicNote: "Wasabi is a fiery paste, but its name comes from the Japanese plant, not a place.", fact: "Most wasabi served outside Japan is actually horseradish dyed green, because real wasabi is hard to grow and loses its kick minutes after grating." },
      { label: "Jalapeño", correctSlot: "S3", logicNote: "The jalapeño is spicy and named for the Mexican city of Xalapa, but it is a pepper, not a sauce.", fact: "The jalapeño was the first pepper to fly in space, carried aboard a 1982 shuttle flight." },
      { label: "Tabasco", correctSlot: "S4", logicNote: "Tabasco is a spicy sauce named after the Mexican state of Tabasco.", fact: "Tabasco sauce has been made on Avery Island, Louisiana, since 1868, and the mashed peppers age in oak barrels for up to three years." },
      { label: "Ranch", correctSlot: null },
      { label: "Bikini", correctSlot: null },
      { label: "Ghost Pepper", correctSlot: null },
      { label: "Sombrero", correctSlot: null }
    ]
  },
  hard: {
    title: "Hides an Animal + Hides a Body Part + Hides a Color",
    difficultyEstimate: 36,
    labels: { A: "Hides an Animal", B: "Hides a Body Part", C: "Hides a Color" },
    tiles: [
      { label: "Elegant", correctSlot: "S1", logicNote: "ELEGANT hides a LEG and an ANT, but no color is tucked inside.", fact: "The word 'elegant' comes from the Latin eligere, to choose, so an elegant person was originally a choosy one." },
      { label: "Earl Grey", correctSlot: "S2", logicNote: "EARL GREY hides an EAR and wears the color GREY, but there is no animal in it.", fact: "Earl Grey tea is flavored with bergamot, a citrus fruit grown mostly in Calabria, Italy, and is named for a British prime minister of the 1830s." },
      { label: "Important", correctSlot: "S3", logicNote: "IMPORTANT hides an ANT and the color TAN, but no body part.", fact: "An ant can carry 10 to 50 times its own body weight, which is like a person hoisting a car." },
      { label: "Bluebeard", correctSlot: "S4", logicNote: "BLUEBEARD hides a BEAR, an EAR, and the color BLUE.", fact: "Bluebeard first appeared in Charles Perrault's 1697 collection of fairy tales, the same book that gave us Cinderella and Puss in Boots." },
      { label: "Scowl", correctSlot: null },
      { label: "Mistletoe", correctSlot: null },
      { label: "Credit", correctSlot: null },
      { label: "Pencil", correctSlot: null }
    ]
  }
},
  {
  date: "2026-12-07",
  easy: {
    title: "A Flower + Yellow + You Can Eat It",
    difficultyEstimate: 82,
    labels: { A: "A Flower", B: "Yellow", C: "You Can Eat It" },
    tiles: [
      { label: "Daffodil", correctSlot: "S1", logicNote: "A daffodil is a yellow flower, but every part of it is toxic, so keep it off the plate.", fact: "Daffodil bulbs are poisonous, which is one reason squirrels and deer leave them alone in the garden." },
      { label: "Lavender", correctSlot: "S2", logicNote: "Lavender is a flower used in shortbread and lemonade, but it is purple, not yellow.", fact: "Lavender's name comes from the Latin 'lavare,' to wash, because the Romans scented their baths with it." },
      { label: "Lemon", correctSlot: "S3", logicNote: "A lemon is yellow and edible, but it is a fruit, not a flower.", fact: "A single mature lemon tree can produce as much as 600 pounds of lemons in a year." },
      { label: "Dandelion", correctSlot: "S4", logicNote: "A dandelion is a yellow flower, and its leaves, petals, and roots are all edible.", fact: "The dandelion's name comes from the French 'dent de lion,' lion's tooth, for its jagged leaves." },
      { label: "Poinsettia", correctSlot: null },
      { label: "School Bus", correctSlot: null },
      { label: "Steak", correctSlot: null },
      { label: "Snowboard", correctSlot: null }
    ]
  },
  medium: {
    title: "A Gem + Comes From an Animal + White",
    difficultyEstimate: 49,
    labels: { A: "A Gem", B: "Comes From an Animal", C: "White" },
    tiles: [
      { label: "Coral", correctSlot: "S1", logicNote: "Coral is carved into jewelry and is built by tiny animals, but the precious kind is red or pink.", fact: "Red coral has been carved into jewelry for thousands of years, and Mediterranean coral was traded as far as India in Roman times." },
      { label: "Diamond", correctSlot: "S2", logicNote: "A diamond is a gem that jewelers grade as white, but it forms from carbon deep underground, not from any creature.", fact: "A diamond is pure carbon, the same element as pencil graphite, just squeezed into a tighter crystal." },
      { label: "Ivory", correctSlot: "S3", logicNote: "Ivory is white and comes from elephant tusks, but it is not a gemstone.", fact: "Billiard balls were made of ivory until the 1860s, when a $10,000 prize for a substitute led to the first commercial plastic." },
      { label: "Pearl", correctSlot: "S4", logicNote: "A pearl is a white gem made inside an oyster.", fact: "A pearl forms when an oyster coats an irritant with layer after layer of nacre, the same material that lines its shell." },
      { label: "Ruby", correctSlot: null },
      { label: "Leather", correctSlot: null },
      { label: "Cotton Ball", correctSlot: null },
      { label: "Garden Hose", correctSlot: null }
    ]
  },
  hard: {
    title: "Commands a Ship + A Pirate + A Real Person",
    difficultyEstimate: 38,
    labels: { A: "Commands a Ship", B: "A Pirate", C: "A Real Person" },
    tiles: [
      { label: "Captain Hook", correctSlot: "S1", logicNote: "Captain Hook commands the Jolly Roger and is every inch a pirate, but he exists only in Neverland.", fact: "In J.M. Barrie's original play, the actor who plays Mr. Darling traditionally doubles as Captain Hook." },
      { label: "Captain Cook", correctSlot: "S2", logicNote: "James Cook was a real ship's captain, but he explored for the Royal Navy rather than plundering.", fact: "Captain Cook kept scurvy off his second voyage by making his crew eat sauerkraut, and he lost no sailors to the disease." },
      { label: "Anne Bonny", correctSlot: "S3", logicNote: "Anne Bonny was a real pirate, but she sailed as crew under Calico Jack rather than commanding her own ship.", fact: "Anne Bonny sailed with Calico Jack Rackham in 1720 and escaped the gallows because she was pregnant." },
      { label: "Blackbeard", correctSlot: "S4", logicNote: "Blackbeard was a real pirate who captained the Queen Anne's Revenge.", fact: "Blackbeard reportedly tucked slow-burning fuses under his hat so smoke curled around his face in battle." },
      { label: "Captain Kirk", correctSlot: null },
      { label: "Smee", correctSlot: null },
      { label: "Marie Curie", correctSlot: null },
      { label: "Treasure Chest", correctSlot: null }
    ]
  }
},
  {
  date: "2026-12-06",
  easy: {
    title: "A Sandwich + Served Hot + Has Cheese",
    difficultyEstimate: 82,
    labels: { A: "A Sandwich", B: "Served Hot", C: "Has Cheese" },
    tiles: [
      { label: "Sloppy Joe", correctSlot: "S1", logicNote: "A sloppy joe is a hot sandwich, but the classic version is just saucy beef on a bun with no cheese.", fact: "One origin story credits a cook named Joe at a Sioux City, Iowa, café in the 1930s with inventing the sloppy joe." },
      { label: "Italian Sub", correctSlot: "S2", logicNote: "An Italian sub is a sandwich layered with provolone, but it is served cold.", fact: "The sub goes by at least a dozen regional names, including hoagie in Philadelphia, grinder in New England, and hero in New York." },
      { label: "Pizza", correctSlot: "S3", logicNote: "Pizza is hot and covered in cheese, but it is not a sandwich.", fact: "Americans eat roughly three billion pizzas a year, and pepperoni is the most popular topping by a wide margin." },
      { label: "Reuben", correctSlot: "S4", logicNote: "A Reuben is a grilled sandwich served hot with melted Swiss cheese.", fact: "The Reuben's origin is disputed between an Omaha grocer named Reuben Kulakofsky and a New York deli owner named Arnold Reuben." },
      { label: "PB&J", correctSlot: null },
      { label: "Soup", correctSlot: null },
      { label: "Cheddar", correctSlot: null },
      { label: "Roller Coaster", correctSlot: null }
    ]
  },
  medium: {
    title: "A Bear + Named After a Place + Fictional",
    difficultyEstimate: 50,
    labels: { A: "A Bear", B: "Named After a Place", C: "Fictional" },
    tiles: [
      { label: "Kodiak", correctSlot: "S1", logicNote: "The Kodiak is a very real bear named for Alaska's Kodiak Island.", fact: "Kodiak bears live only on Alaska's Kodiak Archipelago, and the biggest males can top 1,500 pounds." },
      { label: "Yogi", correctSlot: "S2", logicNote: "Yogi is a fictional bear, but he is named after baseball's Yogi Berra, not a place.", fact: "Yogi Bear debuted in 1958 as a supporting character on The Huckleberry Hound Show before getting his own series." },
      { label: "Indiana Jones", correctSlot: "S3", logicNote: "Indiana Jones is fictional and named after a state, but he is an archaeologist, not a bear.", fact: "Indiana Jones was named after George Lucas's Alaskan malamute, Indiana, a joke the films acknowledge in The Last Crusade." },
      { label: "Paddington", correctSlot: "S4", logicNote: "Paddington is a fictional bear named for the London train station where he was found.", fact: "Michael Bond bought a lone teddy bear at Selfridges on Christmas Eve 1956 and named it for nearby Paddington station." },
      { label: "Grizzly", correctSlot: null },
      { label: "Boston Terrier", correctSlot: null },
      { label: "Sherlock Holmes", correctSlot: null },
      { label: "Snowplow", correctSlot: null }
    ]
  },
  hard: {
    title: "A Chess Term + A Tennis Term + A Romance Word",
    difficultyEstimate: 32,
    labels: { A: "A Chess Term", B: "A Tennis Term", C: "A Romance Word" },
    tiles: [
      { label: "Draw", correctSlot: "S1", logicNote: "A chess game can end in a draw and tennis players wait to see the tournament draw, but nobody calls a sweetheart a draw.", fact: "The longest game in world chess championship history ran 136 moves in 2021, and after nearly eight hours Magnus Carlsen won it outright rather than drawing." },
      { label: "Mate", correctSlot: "S2", logicNote: "Mate ends a chess game and describes a life partner, but it is not a tennis term.", fact: "'Checkmate' comes from the Persian phrase 'shah mat,' usually translated as 'the king is helpless.'" },
      { label: "Love", correctSlot: "S3", logicNote: "Love is zero in tennis and everything in romance, but it means nothing in chess.", fact: "Tennis's 'love' for zero may come from the French 'l'oeuf,' the egg, for its round shape, though word historians still argue about it." },
      { label: "Match", correctSlot: "S4", logicNote: "You can play a chess match, win a tennis match, and meet your perfect match.", fact: "The 'match' you play and the 'match' you strike come from different roots; the fire-starter traces back to a Greek word for lamp wick." },
      { label: "Blitz", correctSlot: null },
      { label: "Ace", correctSlot: null },
      { label: "Catch", correctSlot: null },
      { label: "Lighthouse", correctSlot: null }
    ]
  }
},
  {
  date: "2026-12-05",
  easy: {
    title: "Found in a Bedroom + Soft + You Sleep With It",
    difficultyEstimate: 81,
    labels: { A: "Found in a Bedroom", B: "Soft", C: "You Sleep With It" },
    tiles: [
      { label: "Rug", correctSlot: "S1", logicNote: "A soft rug sits beside plenty of beds, but nobody tucks it in with them at night.", fact: "The oldest known carpet, the Pazyryk rug, was found frozen in a Siberian tomb and is about 2,500 years old." },
      { label: "Retainer", correctSlot: "S2", logicNote: "A retainer waits on the nightstand and goes in before you sleep, but it is hard plastic and wire, not soft.", fact: "The classic wire retainer is called a Hawley retainer, after the orthodontist Charles Hawley, who designed it in 1919." },
      { label: "Sleeping Bag", correctSlot: "S3", logicNote: "A sleeping bag is soft and you sleep in it, but it belongs at a campsite, not in a bedroom.", fact: "The first commercial sleeping bag, the Euklisia Rug, was sold by a Welsh mail-order pioneer in the 1870s." },
      { label: "Teddy Bear", correctSlot: "S4", logicNote: "A teddy bear is soft, lives in the bedroom, and gets cuddled to sleep.", fact: "The teddy bear is named for Theodore Roosevelt, after a 1902 cartoon showed him refusing to shoot a captured bear." },
      { label: "Closet", correctSlot: null },
      { label: "Marshmallow", correctSlot: null },
      { label: "Snorkel", correctSlot: null },
      { label: "Traffic Cone", correctSlot: null }
    ]
  },
  medium: {
    title: "A Disney or Pixar Movie + Has a Princess + Set in a Real Country",
    difficultyEstimate: 51,
    labels: { A: "A Disney or Pixar Movie", B: "Has a Princess", C: "Set in a Real Country" },
    tiles: [
      { label: "Frozen", correctSlot: "S1", logicNote: "Frozen is a Disney movie about two princesses, but Arendelle is a made-up kingdom.", fact: "'Let It Go' was written in a single day, and it persuaded the filmmakers to rewrite Elsa from a villain into a sympathetic heroine." },
      { label: "Ratatouille", correctSlot: "S2", logicNote: "Ratatouille is a Pixar movie set in Paris, but there is not a princess in sight, just a rat who cooks.", fact: "Chef Thomas Keller consulted on Ratatouille and designed the layered version of the dish that Remy serves at the end." },
      { label: "Roman Holiday", correctSlot: "S3", logicNote: "Roman Holiday follows a runaway princess through Rome, but it is a 1953 Paramount film, not Disney.", fact: "Audrey Hepburn won the Best Actress Oscar for Roman Holiday, her first starring role in a Hollywood film." },
      { label: "Brave", correctSlot: "S4", logicNote: "Brave is a Pixar movie about Princess Merida, and it is set in medieval Scotland.", fact: "Merida's wild red curls took Pixar roughly three years of software development to animate convincingly." },
      { label: "Cars", correctSlot: null },
      { label: "Shrek", correctSlot: null },
      { label: "Amélie", correctSlot: null },
      { label: "Lawn Gnome", correctSlot: null }
    ]
  },
  hard: {
    title: "Named for Its Founder + Has an Ampersand + Something to Eat",
    difficultyEstimate: 37,
    labels: { A: "Named for Its Founder", B: "Has an Ampersand", C: "Something to Eat" },
    tiles: [
      { label: "Procter & Gamble", correctSlot: "S1", logicNote: "Procter & Gamble is named for its two founders and has an ampersand, but it sells soap and razors, not food.", fact: "William Procter, a candlemaker, and James Gamble, a soapmaker, went into business together in 1837 after marrying sisters." },
      { label: "Hershey's", correctSlot: "S2", logicNote: "Hershey's is named for founder Milton Hershey and is something to eat, but there is no ampersand in the name.", fact: "Milton Hershey built an entire town around his chocolate factory, complete with an amusement park for his workers." },
      { label: "Mac & Cheese", correctSlot: "S3", logicNote: "Mac & cheese has an ampersand and is something to eat, but it is a dish, not a company named for anyone.", fact: "Thomas Jefferson served a macaroni and cheese dish at a White House dinner in 1802 after encountering pasta in Europe." },
      { label: "Ben & Jerry's", correctSlot: "S4", logicNote: "Ben & Jerry's is named for Ben Cohen and Jerry Greenfield, has an ampersand, and is ice cream.", fact: "Ben Cohen and Jerry Greenfield learned ice cream making from a $5 correspondence course before opening their first shop in Burlington, Vermont, in 1978." },
      { label: "Rolls-Royce", correctSlot: null },
      { label: "AT&T", correctSlot: null },
      { label: "Oreo", correctSlot: null },
      { label: "Yoga Mat", correctSlot: null }
    ]
  }
},
  {
  date: "2026-12-04",
  easy: {
    title: "In a Toolbox + Has a Handle + Made of Metal",
    difficultyEstimate: 82,
    labels: { A: "In a Toolbox", B: "Has a Handle", C: "Made of Metal" },
    tiles: [
      { label: "Rubber Mallet", correctSlot: "S1", logicNote: "A rubber mallet lives in the toolbox and has a handle, but its head is rubber, not metal.", fact: "Tile and flooring installers use a rubber mallet because it taps pieces into place without leaving dents or marks." },
      { label: "Tape Measure", correctSlot: "S2", logicNote: "A tape measure is a metal-bladed toolbox essential, but it has a case, not a handle.", fact: "The slight curve across a tape measure's blade is what lets it stand out straight for several feet without flopping over." },
      { label: "Frying Pan", correctSlot: "S3", logicNote: "A frying pan is metal with a handle, but it belongs in the kitchen, not the toolbox.", fact: "Teflon was discovered by accident in 1938 by a DuPont chemist working on refrigerants, and the first nonstick pan went on sale in France in 1956." },
      { label: "Hammer", correctSlot: "S4", logicNote: "A hammer is a toolbox staple with a handle and a metal head.", fact: "The claw hammer dates back to ancient Rome, and its basic design has barely changed in 2,000 years." },
      { label: "Sandpaper", correctSlot: null },
      { label: "Coffee Mug", correctSlot: null },
      { label: "Soda Can", correctSlot: null },
      { label: "Cloud", correctSlot: null }
    ]
  },
  medium: {
    title: "A Queen + English + Was Executed",
    difficultyEstimate: 50,
    labels: { A: "A Queen", B: "English", C: "Was Executed" },
    tiles: [
      { label: "Elizabeth I", correctSlot: "S1", logicNote: "Elizabeth I was an English queen, but she died of natural causes after a 44-year reign.", fact: "Elizabeth I never married, and her long reign gave its name to the Elizabethan age of Shakespeare and Marlowe." },
      { label: "Marie Antoinette", correctSlot: "S2", logicNote: "Marie Antoinette was a queen who went to the guillotine, but she was Austrian-born and reigned in France.", fact: "There is no evidence Marie Antoinette ever said 'Let them eat cake'; the line appeared in Rousseau's writing when she was still a child in Austria." },
      { label: "Charles I", correctSlot: "S3", logicNote: "Charles I was an English monarch who was executed, but he was a king, not a queen.", fact: "Charles I is the only English king ever tried and executed by his own subjects, in January 1649." },
      { label: "Anne Boleyn", correctSlot: "S4", logicNote: "Anne Boleyn was an English queen executed on the orders of her husband, Henry VIII.", fact: "Henry VIII had a swordsman brought over from Calais for Anne Boleyn's execution in 1536 instead of using the usual axe." },
      { label: "Cleopatra", correctSlot: null },
      { label: "Shakespeare", correctSlot: null },
      { label: "Joan of Arc", correctSlot: null },
      { label: "Paella", correctSlot: null }
    ]
  },
  hard: {
    title: "A Country + Was Officially Renamed + In Asia",
    difficultyEstimate: 38,
    labels: { A: "A Country", B: "Was Officially Renamed", C: "In Asia" },
    tiles: [
      { label: "Zimbabwe", correctSlot: "S1", logicNote: "Zimbabwe is a country that was Rhodesia until 1980, but it is in southern Africa.", fact: "Zimbabwe takes its name from Great Zimbabwe, the ruins of a medieval stone city whose name means 'houses of stone' in Shona." },
      { label: "South Korea", correctSlot: "S2", logicNote: "South Korea is an Asian country, but it has carried the same name since its founding in 1948.", fact: "Seoul, the capital of South Korea, is one of the few capitals whose name simply means 'capital' in the local language." },
      { label: "Mumbai", correctSlot: "S3", logicNote: "Mumbai is in Asia and was officially renamed from Bombay, but it is a city, not a country.", fact: "Bombay officially became Mumbai in 1995, taking its name from Mumbadevi, the city's patron goddess." },
      { label: "Thailand", correctSlot: "S4", logicNote: "Thailand is an Asian country that was officially called Siam until 1939.", fact: "Siam became Thailand in 1939, and the new name means 'land of the free.'" },
      { label: "France", correctSlot: null },
      { label: "St. Petersburg", correctSlot: null },
      { label: "Great Wall of China", correctSlot: null },
      { label: "Lasagna", correctSlot: null }
    ]
  }
},
  {
  date: "2026-12-03",
  easy: {
    title: "At a Carnival + Sweet + On a Stick",
    difficultyEstimate: 82,
    labels: { A: "At a Carnival", B: "Sweet", C: "On a Stick" },
    tiles: [
      { label: "Funnel Cake", correctSlot: "S1", logicNote: "Funnel cake is a sweet carnival classic, but it comes on a paper plate, not a stick.", fact: "Funnel cake came to America with the Pennsylvania Dutch, who poured batter through a funnel into hot fat." },
      { label: "Corn Dog", correctSlot: "S2", logicNote: "A corn dog is carnival food on a stick, but it is savory, not sweet.", fact: "The corn dog was popularized at the 1942 Texas State Fair, where it was sold as the Corny Dog." },
      { label: "Cake Pop", correctSlot: "S3", logicNote: "A cake pop is sweet and served on a stick, but it is a bakery treat, not a midway one.", fact: "Cake pops took off in 2008 after the baking blogger Bakerella posted them, and Starbucks added them to its menu in 2011." },
      { label: "Candy Apple", correctSlot: "S4", logicNote: "A candy apple is sweet, comes on a stick, and is a carnival staple.", fact: "Candy apples were invented in 1908 by Newark candymaker William Kolb, who was experimenting with red cinnamon candy for Christmas." },
      { label: "Ferris Wheel", correctSlot: null },
      { label: "Chocolate Bar", correctSlot: null },
      { label: "Kebab", correctSlot: null },
      { label: "Bulldozer", correctSlot: null }
    ]
  },
  medium: {
    title: "An Olympic Sport + Done on Skates + Set to Music",
    difficultyEstimate: 52,
    labels: { A: "An Olympic Sport", B: "Done on Skates", C: "Set to Music" },
    tiles: [
      { label: "Hockey", correctSlot: "S1", logicNote: "Hockey is an Olympic sport played on skates, but the only music is the goal horn.", fact: "Olympic hockey pucks are frozen before games so they slide better and bounce less." },
      { label: "Rhythmic Gymnastics", correctSlot: "S2", logicNote: "Rhythmic gymnastics is an Olympic sport performed to music, but on a carpet, not skates.", fact: "Rhythmic gymnastics has been a women's-only Olympic event since it debuted in 1984." },
      { label: "Roller Disco", correctSlot: "S3", logicNote: "Roller disco is done on skates to music, but nobody is handing out medals for it.", fact: "Roller disco peaked in the late 1970s, and Brooklyn's Empire Roller Skating Center is often called its birthplace." },
      { label: "Ice Dancing", correctSlot: "S4", logicNote: "Ice dancing is an Olympic sport performed on skates and choreographed to music.", fact: "Ice dancing grew out of ballroom dancing, and unlike pairs skating it forbids throws and most overhead lifts." },
      { label: "Archery", correctSlot: null },
      { label: "Roller Derby", correctSlot: null },
      { label: "Piano", correctSlot: null },
      { label: "Treadmill", correctSlot: null }
    ]
  },
  hard: {
    title: "Can Precede 'Man' + Can Precede 'Storm' + Can Precede 'Boot'",
    difficultyEstimate: 37,
    labels: { A: "Can Precede 'Man'", B: "Can Precede 'Storm'", C: "Can Precede 'Boot'" },
    tiles: [
      { label: "Sand", correctSlot: "S1", logicNote: "The Sandman and a sandstorm are both real, but nobody wears a sand boot.", fact: "The Sandman, who sprinkles sand to bring on sleep, comes from Northern European folklore and explains the grit in the corners of your eyes each morning." },
      { label: "Work", correctSlot: "S2", logicNote: "Workman and work boot both fit, but there is no such thing as a workstorm.", fact: "Labor Day became a US federal holiday in 1894, rushed through Congress just days after the Pullman railroad strike." },
      { label: "Desert", correctSlot: "S3", logicNote: "Operation Desert Storm and the desert boot both work, but desert man is not a phrase.", fact: "Operation Desert Storm began on January 17, 1991, and its ground war lasted just 100 hours." },
      { label: "Snow", correctSlot: "S4", logicNote: "Snowman, snowstorm, and snow boot all check out.", fact: "The largest snowflake on record, reported in Fort Keogh, Montana, in 1887, was said to be 15 inches across." },
      { label: "Spider", correctSlot: null },
      { label: "Brain", correctSlot: null },
      { label: "Cowboy", correctSlot: null },
      { label: "Cactus", correctSlot: null }
    ]
  }
},
  {
  date: "2026-12-02",
  easy: {
    title: "A Tree + Loses Its Leaves in Fall + Gives Us Food",
    difficultyEstimate: 82,
    labels: { A: "A Tree", B: "Loses Its Leaves in Fall", C: "Gives Us Food" },
    tiles: [
      { label: "Elm", correctSlot: "S1", logicNote: "An elm is a tree that drops its leaves every autumn, but it produces nothing we eat.", fact: "Dutch elm disease, spread by bark beetles, killed tens of millions of American elms during the 20th century." },
      { label: "Pine", correctSlot: "S2", logicNote: "A pine is a tree that gives us pine nuts, but it is an evergreen that keeps its needles all year.", fact: "Pine nuts are harvested from the cones of a few pine species, and a tree can take 15 to 25 years before it produces a worthwhile crop." },
      { label: "Grapevine", correctSlot: "S3", logicNote: "A grapevine drops its leaves in fall and gives us grapes, but it is a vine, not a tree.", fact: "The phrase 'heard it through the grapevine' dates to the Civil War, when tangled telegraph wires were compared to vines." },
      { label: "Maple", correctSlot: "S4", logicNote: "A maple is a tree, sheds its leaves in a blaze of color each fall, and gives us maple syrup.", fact: "It takes about 40 gallons of maple sap, boiled down, to make a single gallon of syrup." },
      { label: "Redwood", correctSlot: null },
      { label: "Hydrangea", correctSlot: null },
      { label: "Beehive", correctSlot: null },
      { label: "Skateboard", correctSlot: null }
    ]
  },
  medium: {
    title: "A Beatle's First Name + A President's First Name + An Apostle in the Bible",
    difficultyEstimate: 50,
    labels: { A: "A Beatle's First Name", B: "A President's First Name", C: "An Apostle in the Bible" },
    tiles: [
      { label: "George", correctSlot: "S1", logicNote: "George Harrison and George Washington check two boxes, but there is no Apostle George.", fact: "George Harrison wrote 'Here Comes the Sun' in Eric Clapton's garden while skipping a business meeting at Apple Records." },
      { label: "Paul", correctSlot: "S2", logicNote: "Paul McCartney and the Apostle Paul both fit, but no US president has been named Paul.", fact: "Paul McCartney said the melody of 'Yesterday' came to him in a dream, and he spent weeks asking people whether he had unknowingly copied it." },
      { label: "Andrew", correctSlot: "S3", logicNote: "Andrew Jackson and Andrew Johnson were presidents and Andrew was an apostle, but no Beatle went by Andrew.", fact: "Andrew Jackson survived the first assassination attempt on a sitting president in 1835, when both of the gunman's pistols misfired." },
      { label: "John", correctSlot: "S4", logicNote: "John Lennon, John Adams, and the Apostle John cover all three.", fact: "John Lennon's middle name was Winston, after Churchill; he later changed it to Ono." },
      { label: "Ringo", correctSlot: null },
      { label: "Abraham", correctSlot: null },
      { label: "Peter", correctSlot: null },
      { label: "Yoko", correctSlot: null }
    ]
  },
  hard: {
    title: "A Body of Water + Named After an Explorer + In North America",
    difficultyEstimate: 38,
    labels: { A: "A Body of Water", B: "Named After an Explorer", C: "In North America" },
    tiles: [
      { label: "Strait of Magellan", correctSlot: "S1", logicNote: "The Strait of Magellan is a waterway named for an explorer, but it sits at the tip of South America.", fact: "Magellan's fleet took 38 days to thread the strait in 1520, and he named the calm ocean on the far side the Pacific." },
      { label: "Gulf of Mexico", correctSlot: "S2", logicNote: "The Gulf of Mexico is a North American body of water, but it is named for the country, not an explorer.", fact: "The Gulf of Mexico is the largest gulf in the world, and its warm Loop Current helps feed the Gulf Stream." },
      { label: "Vancouver", correctSlot: "S3", logicNote: "Vancouver is a North American city named for explorer George Vancouver, but it is land, not water.", fact: "George Vancouver charted the Pacific Northwest coast in the 1790s, and both Vancouver, Canada, and Vancouver, Washington, carry his name." },
      { label: "Hudson Bay", correctSlot: "S4", logicNote: "Hudson Bay is a body of water in North America named for explorer Henry Hudson.", fact: "Henry Hudson's crew mutinied in 1611 and set him adrift in the bay that now bears his name; he was never seen again." },
      { label: "Amazon River", correctSlot: null },
      { label: "Tasmania", correctSlot: null },
      { label: "Rocky Mountains", correctSlot: null },
      { label: "Banjo", correctSlot: null }
    ]
  }
},
  {
  date: "2026-12-01",
  easy: {
    title: "Found in a Kitchen + Made of Glass + Holds Liquid",
    difficultyEstimate: 81,
    labels: { A: "Found in a Kitchen", B: "Made of Glass", C: "Holds Liquid" },
    tiles: [
      { label: "Salt Shaker", correctSlot: "S1", logicNote: "A salt shaker lives in the kitchen and is usually glass, but it holds salt, not liquid.", fact: "Salt shakers only became practical in 1911, when Morton added an anti-caking agent so salt would pour even in humid weather." },
      { label: "Kettle", correctSlot: "S2", logicNote: "A kettle is a kitchen item that holds water, but it is made of metal, not glass.", fact: "Britain's power grid braces for surges called TV pickups when millions of electric kettles switch on at the end of popular programs." },
      { label: "Perfume Bottle", correctSlot: "S3", logicNote: "A perfume bottle is glass and holds liquid, but it belongs on a dresser, not in the kitchen.", fact: "Chanel No. 5 launched in 1921 in a plain, pharmacy-style bottle, a deliberate break from the ornate perfume flasks of the day." },
      { label: "Mason Jar", correctSlot: "S4", logicNote: "A mason jar is a glass kitchen staple that holds everything from pickle brine to lemonade.", fact: "John Landis Mason patented his screw-top glass jar in 1858, and it transformed home canning." },
      { label: "Colander", correctSlot: null },
      { label: "Window", correctSlot: null },
      { label: "Bathtub", correctSlot: null },
      { label: "Hammock", correctSlot: null }
    ]
  },
  medium: {
    title: "A Breakfast Cereal + Has a Mascot + Named for Its Shape",
    difficultyEstimate: 50,
    labels: { A: "A Breakfast Cereal", B: "Has a Mascot", C: "Named for Its Shape" },
    tiles: [
      { label: "Rice Krispies", correctSlot: "S1", logicNote: "Rice Krispies is a cereal with three mascots, but the name describes the sound and crispness, not a shape.", fact: "Snap, Crackle, and Pop debuted in 1933, and for a short stretch in the 1950s they had a fourth brother named Pow." },
      { label: "Chex", correctSlot: "S2", logicNote: "Chex is a cereal named for its checkerboard shape, but it has never had a mascot.", fact: "Chex Mix started as a 1950s recipe printed on the cereal box, decades before it was sold in bags." },
      { label: "Goldfish", correctSlot: "S3", logicNote: "Goldfish crackers are named for their shape and have a mascot named Finn, but they are a snack, not a breakfast cereal.", fact: "Goldfish crackers were invented in Switzerland in 1958, and Pepperidge Farm brought them to the United States in 1962." },
      { label: "Froot Loops", correctSlot: "S4", logicNote: "Froot Loops is a cereal shaped like loops with Toucan Sam as its mascot.", fact: "Despite the rainbow of colors, every Froot Loop is the same flavor." },
      { label: "Grape-Nuts", correctSlot: null },
      { label: "Pillsbury Doughboy", correctSlot: null },
      { label: "Fish Sticks", correctSlot: null },
      { label: "Snow Tire", correctSlot: null }
    ]
  },
  hard: {
    title: "A Wine + A Place + A Color",
    difficultyEstimate: 38,
    labels: { A: "A Wine", B: "A Place", C: "A Color" },
    tiles: [
      { label: "Chianti", correctSlot: "S1", logicNote: "Chianti is a wine named for a region of Tuscany, but it is not a color.", fact: "Chianti was once sold in a round bottle wrapped in a straw basket called a fiasco." },
      { label: "Rosé", correctSlot: "S2", logicNote: "Rosé is a wine and a pinkish color, but it is not a place.", fact: "Rosé gets its blush from only a few hours of contact with red grape skins before the juice is drained off." },
      { label: "Cognac", correctSlot: "S3", logicNote: "Cognac is a town in France and a warm brown color, but the drink is a brandy, not a wine.", fact: "A brandy can only be called cognac if it is made in the Cognac region of France and aged at least two years in oak." },
      { label: "Champagne", correctSlot: "S4", logicNote: "Champagne is a wine, a region of France, and a pale golden color.", fact: "A champagne bottle holds about 90 pounds per square inch of pressure, roughly three times a car tire." },
      { label: "Napa", correctSlot: null },
      { label: "Beige", correctSlot: null },
      { label: "Moscato", correctSlot: null },
      { label: "Corkscrew", correctSlot: null }
    ]
  }
},
  {
  date: "2026-11-30",
  easy: {
    title: "A Pizza Topping + A Vegetable + Green",
    difficultyEstimate: 82,
    labels: { A: "A Pizza Topping", B: "A Vegetable", C: "Green" },
    tiles: [
      { label: "Onion", correctSlot: "S1", logicNote: "Onions are a vegetable and a classic pizza topping, but they are white, yellow, or red, never green.", fact: "Cutting an onion releases a sulfur compound that forms a mild acid when it reaches your eyes, which is why you cry." },
      { label: "Basil", correctSlot: "S2", logicNote: "Fresh basil tops every Margherita pizza and is green, but it is an herb, not a vegetable.", fact: "Basil's name comes from the Greek word for king, and the plant is a member of the mint family." },
      { label: "Celery", correctSlot: "S3", logicNote: "Celery is a green vegetable, but it has no business on a pizza.", fact: "Celery was so prized in Victorian England that wealthy households showed it off on the table in special glass vases." },
      { label: "Artichoke", correctSlot: "S4", logicNote: "Artichoke hearts are a green vegetable that shows up on plenty of pizzas.", fact: "An artichoke is actually a flower bud, and if left unpicked it blooms into a big purple thistle." },
      { label: "Pepperoni", correctSlot: null },
      { label: "Carrot", correctSlot: null },
      { label: "Frog", correctSlot: null },
      { label: "Mailbox", correctSlot: null }
    ]
  },
  medium: {
    title: "Built in Ancient Times + Still Standing Today + In Egypt",
    difficultyEstimate: 50,
    labels: { A: "Built in Ancient Times", B: "Still Standing Today", C: "In Egypt" },
    tiles: [
      { label: "Parthenon", correctSlot: "S1", logicNote: "The Parthenon is an ancient temple still standing today, but it is in Athens, not Egypt.", fact: "The Parthenon survived largely intact until 1687, when a Venetian shell hit the gunpowder the Ottomans had stored inside it." },
      { label: "Lighthouse of Alexandria", correctSlot: "S2", logicNote: "The Lighthouse of Alexandria was an ancient Egyptian wonder, but earthquakes brought it down centuries ago.", fact: "The Lighthouse of Alexandria stood more than 300 feet tall for roughly 1,500 years before earthquakes finished it off in the 1300s." },
      { label: "Aswan High Dam", correctSlot: "S3", logicNote: "The Aswan High Dam stands in Egypt today, but it was built in the 1960s, not antiquity.", fact: "Building the Aswan High Dam meant cutting the temples of Abu Simbel into blocks and reassembling them 200 feet higher up the cliff." },
      { label: "Great Pyramid of Giza", correctSlot: "S4", logicNote: "The Great Pyramid is ancient, Egyptian, and very much still standing.", fact: "The Great Pyramid of Giza was the tallest man-made structure on Earth for about 3,800 years." },
      { label: "Troy", correctSlot: null },
      { label: "Golden Gate Bridge", correctSlot: null },
      { label: "Suez Canal", correctSlot: null },
      { label: "Sandcastle", correctSlot: null }
    ]
  },
  hard: {
    title: "Can Precede 'Card' + Can Precede 'Light' + Can Precede 'Tape'",
    difficultyEstimate: 37,
    labels: { A: "Can Precede 'Card'", B: "Can Precede 'Light'", C: "Can Precede 'Tape'" },
    tiles: [
      { label: "Flash", correctSlot: "S1", logicNote: "Flash card and flashlight are everyday words, but there is no such thing as flash tape.", fact: "The flashlight got its name because early models could only give off brief flashes before their weak batteries needed a rest." },
      { label: "Video", correctSlot: "S2", logicNote: "Video card and videotape are both real things, but video light is not a phrase.", fact: "The first commercially successful videotape recorder, made by Ampex in 1956, cost about $50,000 and was the size of a desk." },
      { label: "Caution", correctSlot: "S3", logicNote: "Caution light and caution tape both exist, but nobody hands out a caution card.", fact: "Caution tape is yellow and black because that pairing is one of the highest-contrast color combinations the human eye can pick out." },
      { label: "Red", correctSlot: "S4", logicNote: "Red card, red light, and red tape all work.", fact: "The phrase 'red tape' comes from the red ribbon that British and Spanish officials once used to bind official documents." },
      { label: "Gift", correctSlot: null },
      { label: "Candle", correctSlot: null },
      { label: "Duct", correctSlot: null },
      { label: "Spoon", correctSlot: null }
    ]
  }
},
  {
  date: "2026-11-29",
  easy: {
    title: "A Superhero + Wears a Cape + Can Fly",
    difficultyEstimate: 82,
    labels: { A: "A Superhero", B: "Wears a Cape", C: "Can Fly" },
    tiles: [
      { label: "Robin", correctSlot: "S1", logicNote: "Batman's sidekick is a caped superhero, but he gets around by grappling hook, not flight.", fact: "Robin was introduced in 1940 to give Batman someone to talk to, and sales of Detective Comics nearly doubled." },
      { label: "Iron Man", correctSlot: "S2", logicNote: "Iron Man is a superhero who flies on repulsor jets, but his armor has no cape.", fact: "Stan Lee said he created Iron Man, a weapons maker, in 1963 as a challenge to make readers who hated the military love a hero anyway." },
      { label: "Dracula", correctSlot: "S3", logicNote: "Dracula wears a cape and can fly by turning into a bat, but he is a villain, not a superhero.", fact: "Bram Stoker borrowed the name Dracula from Vlad III of Wallachia, whose father belonged to a knightly order called the Order of the Dragon." },
      { label: "Superman", correctSlot: "S4", logicNote: "Superman is a caped superhero who flies, the original package deal.", fact: "In his first comics Superman could not fly at all; he could only leap an eighth of a mile, and flight was added for the 1940s animated shorts." },
      { label: "Spider-Man", correctSlot: null },
      { label: "Little Red Riding Hood", correctSlot: null },
      { label: "Hummingbird", correctSlot: null },
      { label: "Bowling Ball", correctSlot: null }
    ]
  },
  medium: {
    title: "A Singer With One Name + From the UK + Has Won a Grammy",
    difficultyEstimate: 52,
    labels: { A: "A Singer With One Name", B: "From the UK", C: "Has Won a Grammy" },
    tiles: [
      { label: "Dido", correctSlot: "S1", logicNote: "Dido is a one-named British singer, but despite several nominations she has never won a Grammy.", fact: "Dido's 'Thank You' became famous worldwide after Eminem sampled it for his 2000 hit 'Stan.'" },
      { label: "Beyoncé", correctSlot: "S2", logicNote: "Beyoncé goes by one name and has a mountain of Grammys, but she is from Houston, Texas.", fact: "Beyoncé holds the record for the most Grammy wins by any artist, passing conductor Georg Solti in 2023." },
      { label: "Ed Sheeran", correctSlot: "S3", logicNote: "Ed Sheeran is a British Grammy winner, but he uses two names.", fact: "Ed Sheeran's 'Shape of You' was the most-streamed song on Spotify for several years and has passed three billion plays." },
      { label: "Adele", correctSlot: "S4", logicNote: "Adele is a one-named singer from London with more than a dozen Grammys.", fact: "Adele named her albums 19, 21, 25, and 30 after her age when she wrote them." },
      { label: "Kesha", correctSlot: null },
      { label: "Robbie Williams", correctSlot: null },
      { label: "Taylor Swift", correctSlot: null },
      { label: "Windmill", correctSlot: null }
    ]
  },
  hard: {
    title: "A Girl's First Name + A Month + Named for a Roman God",
    difficultyEstimate: 32,
    labels: { A: "A Girl's First Name", B: "A Month", C: "Named for a Roman God" },
    tiles: [
      { label: "April", correctSlot: "S1", logicNote: "April is a girl's name and a month, but it is thought to come from the Latin word for opening, not from a god.", fact: "April is the one spring month the Romans did not name after a god; the name may come from the Latin aperire, to open, as buds do." },
      { label: "Diana", correctSlot: "S2", logicNote: "Diana is a girl's name taken from the Roman goddess of the hunt, but it is not a month.", fact: "The Temple of Diana at Ephesus, the Greek Artemis to the locals, was one of the Seven Wonders of the Ancient World." },
      { label: "March", correctSlot: "S3", logicNote: "March is a month named for Mars, the Roman god of war, but it is not a girl's name.", fact: "March was the first month of the early Roman calendar, which is why September, October, November, and December are named for seven, eight, nine, and ten." },
      { label: "June", correctSlot: "S4", logicNote: "June is a girl's name and a month, and it is named for Juno, queen of the Roman gods.", fact: "Juno was the Roman goddess of marriage, which is one reason June weddings became a tradition." },
      { label: "Autumn", correctSlot: null },
      { label: "October", correctSlot: null },
      { label: "Jupiter", correctSlot: null },
      { label: "Caesar Salad", correctSlot: null }
    ]
  }
},
  {
  date: "2026-11-28",
  theme: "Thanksgiving Week",
  easy: {
    title: "An Animal + Lives in the Arctic + White",
    difficultyEstimate: 82,
    labels: { A: "An Animal", B: "Lives in the Arctic", C: "White" },
    tiles: [
      { label: "Caribou", correctSlot: "S1", logicNote: "Caribou roam the Arctic tundra, but their coats are brown and gray.", fact: "Caribou are the only deer species in which both males and females grow antlers." },
      { label: "Dove", correctSlot: "S2", logicNote: "A dove is a white animal, but it lives in temperate places, not the frozen north.", fact: "Doves and pigeons belong to the same family, and both feed their chicks crop milk, a secretion from the parent's throat." },
      { label: "Glacier", correctSlot: "S3", logicNote: "A glacier is white and found across the Arctic, but it is ice, not an animal.", fact: "Glaciers and ice caps hold about 69 percent of all the fresh water on Earth." },
      { label: "Beluga", correctSlot: "S4", logicNote: "The beluga is a white whale that lives in Arctic and sub-Arctic waters.", fact: "Beluga whales are born gray and turn white as they mature, and their flexible necks let them nod and turn their heads." },
      { label: "Camel", correctSlot: null },
      { label: "Northern Lights", correctSlot: null },
      { label: "Wedding Dress", correctSlot: null },
      { label: "Guitar", correctSlot: null }
    ]
  },
  medium: {
    title: "A Macy's Parade Balloon + A Dog + From a Comic Strip",
    difficultyEstimate: 52,
    labels: { A: "A Macy's Parade Balloon", B: "A Dog", C: "From a Comic Strip" },
    tiles: [
      { label: "Bluey", correctSlot: "S1", logicNote: "Bluey is a dog and has floated over the Macy's parade since 2022, but she comes from a TV cartoon, not the funny pages.", fact: "Bluey is a Blue Heeler, a cattle dog breed developed in Australia in the 1800s to work in rough outback conditions." },
      { label: "Charlie Brown", correctSlot: "S2", logicNote: "Charlie Brown is a Macy's balloon and a comic strip character, but he is the boy, not the dog.", fact: "Charles Schulz drew every one of the nearly 18,000 Peanuts strips himself, from 1950 until 2000." },
      { label: "Marmaduke", correctSlot: "S3", logicNote: "Marmaduke is a Great Dane from a long-running comic strip, but he has never been a Macy's balloon.", fact: "Marmaduke debuted in 1954, making it one of the longest-running comic strips in American newspapers." },
      { label: "Snoopy", correctSlot: "S4", logicNote: "Snoopy is a dog, a comic strip star, and the most frequent balloon in Macy's parade history.", fact: "Snoopy has flown in the Macy's Thanksgiving Day Parade more times than any other character, starting in 1968." },
      { label: "Pikachu", correctSlot: null },
      { label: "Lassie", correctSlot: null },
      { label: "Calvin and Hobbes", correctSlot: null },
      { label: "The Rockettes", correctSlot: null }
    ]
  },
  hard: {
    title: "Can Precede 'Bird' + Can Precede 'Dog' + Can Precede 'Cat'",
    difficultyEstimate: 37,
    labels: { A: "Can Precede 'Bird'", B: "Can Precede 'Dog'", C: "Can Precede 'Cat'" },
    tiles: [
      { label: "Sea", correctSlot: "S1", logicNote: "Seabird and sea dog are both real, but there is no sea cat.", fact: "A sea dog originally meant a seal; only later did the term become slang for a weathered old sailor." },
      { label: "Thunder", correctSlot: "S2", logicNote: "The Ford Thunderbird and the ThunderCats cartoon both work, but nobody says thunder dog.", fact: "The Ford Thunderbird debuted in 1955 as Ford's answer to the Corvette, marketed as a personal luxury car rather than a sports car." },
      { label: "Top", correctSlot: "S3", logicNote: "Top dog and Top Cat both check out, but there is no such thing as a top bird.", fact: "Top Cat ran for just 30 episodes in 1961 and 1962, yet it stayed on television in reruns for decades." },
      { label: "Black", correctSlot: "S4", logicNote: "Blackbird, black dog, and black cat are all everyday phrases.", fact: "Paul McCartney wrote the Beatles' 'Blackbird' in 1968 as a response to the civil rights struggle in the American South." },
      { label: "Hound", correctSlot: null },
      { label: "Watch", correctSlot: null },
      { label: "Early", correctSlot: null },
      { label: "Copy", correctSlot: null }
    ]
  }
},
  {
  date: "2026-11-27",
  theme: "Thanksgiving Week",
  easy: {
    title: "A Department Store + Sells Groceries + Has a Red Logo",
    difficultyEstimate: 81,
    labels: { A: "A Department Store", B: "Sells Groceries", C: "Has a Red Logo" },
    tiles: [
      { label: "Walmart", correctSlot: "S1", logicNote: "Walmart is a discount department store with a full grocery section, but its logo is blue and yellow.", fact: "Walmart is the largest private employer on Earth, with roughly 2.1 million workers worldwide." },
      { label: "JCPenney", correctSlot: "S2", logicNote: "JCPenney is a classic department store with a red logo, but you cannot buy a gallon of milk there.", fact: "James Cash Penney opened his first store in Kemmerer, Wyoming, in 1902 and called it The Golden Rule." },
      { label: "Trader Joe's", correctSlot: "S3", logicNote: "Trader Joe's has a red logo and sells groceries, but it is a grocery store, not a department store.", fact: "The bells you hear at Trader Joe's registers are a signal system: one ring calls another cashier, two rings mean a question, and three summon a manager." },
      { label: "Target", correctSlot: "S4", logicNote: "Target is a department store with a grocery section and a red bullseye logo, so it hits all three.", fact: "Target's bullseye logo debuted in 1962, and the company's mascot, Bullseye, is a white bull terrier." },
      { label: "Kohl's", correctSlot: null },
      { label: "Whole Foods", correctSlot: null },
      { label: "Netflix", correctSlot: null },
      { label: "Lawn Mower", correctSlot: null }
    ]
  },
  medium: {
    title: "A Mall Store + Named After a Person + Sells Clothes",
    difficultyEstimate: 51,
    labels: { A: "A Mall Store", B: "Named After a Person", C: "Sells Clothes" },
    tiles: [
      { label: "Gap", correctSlot: "S2", logicNote: "Gap is a mall clothing staple, but it is named for the generation gap, not a founder.", fact: "The first Gap opened in San Francisco in 1969 and sold only Levi's jeans and records." },
      { label: "Auntie Anne's", correctSlot: "S1", logicNote: "Auntie Anne's is a mall fixture named after founder Anne Beiler, but it sells pretzels, not clothes.", fact: "Auntie Anne's started in 1988 as a single stand at a Pennsylvania farmers market." },
      { label: "Hanes", correctSlot: "S3", logicNote: "Hanes is a clothing brand named after founder Pleasant Hanes, but it has no stores at the mall; it sells through other retailers.", fact: "Hanes was founded in Winston-Salem, North Carolina, in 1901, and Michael Jordan has appeared in its ads since 1989." },
      { label: "Macy's", correctSlot: "S4", logicNote: "Macy's anchors malls across the country, sells clothes, and is named after founder Rowland Hussey Macy.", fact: "The Macy's Thanksgiving Day Parade began in 1924, and its first giant balloon, Felix the Cat, floated in 1927." },
      { label: "Ford", correctSlot: null },
      { label: "Cinnabon", correctSlot: null },
      { label: "Fruit of the Loom", correctSlot: null },
      { label: "Lego", correctSlot: null }
    ]
  },
  hard: {
    title: "An NHL Team + A Singular Team Name + Named for Weather",
    difficultyEstimate: 38,
    labels: { A: "An NHL Team", B: "A Singular Team Name", C: "Named for Weather" },
    tiles: [
      { label: "Wild", correctSlot: "S1", logicNote: "The Minnesota Wild is an NHL team with a singular name, but it is named for wilderness, not weather.", fact: "The Minnesota Wild joined the NHL in 2000, seven years after the North Stars left the state for Dallas." },
      { label: "Hurricanes", correctSlot: "S2", logicNote: "The Carolina Hurricanes are an NHL team named for a storm, but the name is plural.", fact: "The Carolina Hurricanes were the Hartford Whalers until 1997 and won the Stanley Cup in 2006." },
      { label: "Heat", correctSlot: "S3", logicNote: "The Miami Heat has a singular name inspired by South Florida weather, but it plays basketball, not hockey.", fact: "The Miami Heat has won three NBA championships, in 2006, 2012, and 2013." },
      { label: "Lightning", correctSlot: "S4", logicNote: "The Tampa Bay Lightning is an NHL team with a singular name taken straight from a thunderstorm.", fact: "The Tampa Bay Lightning won back-to-back Stanley Cups in 2020 and 2021, the first of them inside the pandemic bubble in Edmonton." },
      { label: "Jazz", correctSlot: null },
      { label: "Bruins", correctSlot: null },
      { label: "Hailstorm", correctSlot: null },
      { label: "Bookshelf", correctSlot: null }
    ]
  }
},
  {
  date: "2026-11-26",
  theme: "Thanksgiving Week",
  easy: {
    title: "On the Thanksgiving Table + You Pour It + Brown",
    difficultyEstimate: 82,
    labels: { A: "On the Thanksgiving Table", B: "You Pour It", C: "Brown" },
    tiles: [
      { label: "Merlot", correctSlot: "S1", logicNote: "Merlot gets poured at plenty of Thanksgiving tables, but it is deep red, not brown.", fact: "Merlot sales in the US dipped after the 2004 film Sideways, in which the main character loudly refuses to drink it." },
      { label: "Wishbone", correctSlot: "S2", logicNote: "The wishbone comes to the table inside the roast turkey and is brown, but nobody pours it.", fact: "The wishbone tradition goes back to the Etruscans, who believed chickens could tell the future and dried their collarbones for luck." },
      { label: "Motor Oil", correctSlot: "S3", logicNote: "Motor oil is brown and you pour it, but please keep it far from the Thanksgiving table.", fact: "Motor oil does not wear out, it just gets dirty, which is why used oil can be re-refined into new motor oil again and again." },
      { label: "Gravy", correctSlot: "S4", logicNote: "Gravy is brown, you pour it, and it sits on every Thanksgiving table.", fact: "In Britain, Yorkshire puddings were traditionally served first with plenty of gravy so diners would fill up before the expensive meat arrived." },
      { label: "Candles", correctSlot: null },
      { label: "Orange Juice", correctSlot: null },
      { label: "Acorn", correctSlot: null },
      { label: "Snow Shovel", correctSlot: null }
    ]
  },
  medium: {
    title: "A Part of a Turkey + Also a Verb + Also a Human Body Part",
    difficultyEstimate: 50,
    labels: { A: "A Part of a Turkey", B: "Also a Verb", C: "Also a Human Body Part" },
    tiles: [
      { label: "Wing", correctSlot: "S1", logicNote: "A turkey has wings and you can wing a speech, but people do not have wings.", fact: "Buffalo wings were invented at the Anchor Bar in Buffalo, New York, in 1964, reportedly as a late-night snack for the owner's son and his friends." },
      { label: "Thigh", correctSlot: "S2", logicNote: "Thigh is a turkey part and a human body part, but nobody uses it as a verb.", fact: "Thigh meat is darker than breast meat because those hardworking leg muscles store more oxygen-carrying myoglobin." },
      { label: "Elbow", correctSlot: "S3", logicNote: "You can elbow your way through a crowd and you have two elbows, but elbow is not a cut you will find on a turkey.", fact: "The funny bone is not a bone at all; the tingle comes from the ulnar nerve, which runs exposed behind the elbow." },
      { label: "Skin", correctSlot: "S4", logicNote: "Crispy skin is the best part of a roast turkey, you can skin a knee, and skin covers your whole body.", fact: "Skin is the body's largest organ, and an adult's skin weighs roughly eight pounds and covers about 22 square feet." },
      { label: "Drumstick", correctSlot: null },
      { label: "Ankle", correctSlot: null },
      { label: "Gobble", correctSlot: null },
      { label: "Pilgrim Hat", correctSlot: null }
    ]
  },
  hard: {
    title: "A US Federal Holiday + Always Falls on a Monday + Happens in the Fall",
    difficultyEstimate: 37,
    labels: { A: "A US Federal Holiday", B: "Always Falls on a Monday", C: "Happens in the Fall" },
    tiles: [
      { label: "Memorial Day", correctSlot: "S1", logicNote: "Memorial Day is a federal holiday fixed to the last Monday in May, which puts it in late spring, not fall.", fact: "Memorial Day began as Decoration Day after the Civil War, and the Uniform Monday Holiday Act moved it to the last Monday in May starting in 1971." },
      { label: "Thanksgiving", correctSlot: "S2", logicNote: "Thanksgiving is a federal holiday in the fall, but it always lands on a Thursday.", fact: "Franklin D. Roosevelt moved Thanksgiving up a week in 1939 to stretch the holiday shopping season, and critics mocked the change as Franksgiving." },
      { label: "Canadian Thanksgiving", correctSlot: "S3", logicNote: "Canada's Thanksgiving is always the second Monday of October, squarely in the fall, but it is not a US federal holiday.", fact: "Canadian Thanksgiving falls on the same day as Columbus Day in the United States, and many Canadians serve the very same turkey and pumpkin pie." },
      { label: "Columbus Day", correctSlot: "S4", logicNote: "Columbus Day is a US federal holiday that always falls on the second Monday of October, in the heart of fall.", fact: "Columbus Day became a federal holiday in 1937, and the 1971 Uniform Monday Holiday Act pinned it to the second Monday in October." },
      { label: "Halloween", correctSlot: null },
      { label: "Juneteenth", correctSlot: null },
      { label: "Easter Monday", correctSlot: null },
      { label: "April Fools' Day", correctSlot: null }
    ]
  }
},
  {
  date: "2026-11-25",
  theme: "Thanksgiving Week",
  easy: {
    title: "A Way to Travel + Has Wheels + Runs on a Schedule",
    difficultyEstimate: 82,
    labels: { A: "A Way to Travel", B: "Has Wheels", C: "Runs on a Schedule" },
    tiles: [
      { label: "Car", correctSlot: "S1", logicNote: "A car gets you home for the holidays on four wheels, but it leaves whenever you decide to, not on a timetable.", fact: "The day before Thanksgiving is one of the busiest travel days of the year, and AAA estimates that nearly 90 percent of holiday travelers go by car." },
      { label: "Ferry", correctSlot: "S2", logicNote: "A ferry carries travelers on a fixed schedule, but it floats on a hull instead of rolling on wheels.", fact: "The Staten Island Ferry carries about 25 million passengers a year, and it has been free to ride since 1997." },
      { label: "Garbage Truck", correctSlot: "S3", logicNote: "A garbage truck has wheels and comes by on a schedule, but it is not how anyone gets to Grandma's house.", fact: "A typical garbage truck can hold the trash of about 800 to 850 homes before it needs to unload." },
      { label: "Train", correctSlot: "S4", logicNote: "A train is a way to travel, rolls on steel wheels, and runs on a published timetable.", fact: "The first railroad timetables in the 1840s forced Britain to adopt a single standard time, since every town had been setting its clocks by its own local noon." },
      { label: "Horseback", correctSlot: null },
      { label: "Office Chair", correctSlot: null },
      { label: "School Bell", correctSlot: null },
      { label: "Scarecrow", correctSlot: null }
    ]
  },
  medium: {
    title: "In a Cornucopia + A Fruit + Comes in Bunches",
    difficultyEstimate: 50,
    labels: { A: "In a Cornucopia", B: "A Fruit", C: "Comes in Bunches" },
    tiles: [
      { label: "Pear", correctSlot: "S1", logicNote: "Pears spill out of every harvest cornucopia and are fruit, but each one hangs on the tree by itself.", fact: "Pears ripen from the inside out, which is why a pear that feels soft on the outside is often already mushy in the middle." },
      { label: "Wheat", correctSlot: "S2", logicNote: "Sheaves of wheat are a classic cornucopia filler and come in bunches, but wheat is a grain, not a fruit.", fact: "Wheat is grown on more of the Earth's land than any other crop, about 540 million acres." },
      { label: "Cherries", correctSlot: "S3", logicNote: "Cherries are fruit that grow in clusters, but they are a summer crop, not part of the autumn harvest display.", fact: "The stems on a bunch of cherries are the key to freshness; cherries with green, flexible stems were picked most recently." },
      { label: "Grapes", correctSlot: "S4", logicNote: "Grapes are fruit, grow in bunches, and tumble out of nearly every cornucopia painting.", fact: "Grape vines can keep producing for more than 100 years, and the oldest known vine still bearing fruit, in Maribor, Slovenia, is more than 400 years old." },
      { label: "Gourd", correctSlot: null },
      { label: "Mango", correctSlot: null },
      { label: "Keys", correctSlot: null },
      { label: "Paintbrush", correctSlot: null }
    ]
  },
  hard: {
    title: "Can Precede 'Pie' + Can Precede 'Juice' + Can Precede 'Tree'",
    difficultyEstimate: 37,
    labels: { A: "Can Precede 'Pie'", B: "Can Precede 'Juice'", C: "Can Precede 'Tree'" },
    tiles: [
      { label: "Blueberry", correctSlot: "S1", logicNote: "Blueberry pie and blueberry juice are both real, but blueberries grow on bushes, so there is no blueberry tree.", fact: "Blueberries are one of the few fruits native to North America, and Maine grows almost all of the country's wild blueberries." },
      { label: "Pecan", correctSlot: "S2", logicNote: "Pecan pie and the pecan tree are both Southern icons, but nobody squeezes pecan juice.", fact: "A pecan tree can take 10 years to bear its first good crop, but it can then keep producing for 300 years." },
      { label: "Pomegranate", correctSlot: "S3", logicNote: "Pomegranate juice fills grocery coolers and pomegranates grow on small trees, but nobody bakes a pomegranate pie.", fact: "The pomegranate gave the grenade its name; French soldiers thought the early hand bombs packed with shot looked like the seed-filled fruit." },
      { label: "Apple", correctSlot: "S4", logicNote: "Apple pie, apple juice, and the apple tree all check out.", fact: "There are more than 7,500 varieties of apples grown around the world, and it would take about 20 years to try a new one every day." },
      { label: "Pot", correctSlot: null },
      { label: "Prune", correctSlot: null },
      { label: "Palm", correctSlot: null },
      { label: "Kazoo", correctSlot: null }
    ]
  }
},
  {
  date: "2026-11-24",
  theme: "Thanksgiving Week",
  easy: {
    title: "A Dessert + Made With Fruit + Served Warm",
    difficultyEstimate: 82,
    labels: { A: "A Dessert", B: "Made With Fruit", C: "Served Warm" },
    tiles: [
      { label: "Ambrosia", correctSlot: "S1", logicNote: "Ambrosia is a fruit salad dessert with marshmallows and coconut, but it comes to the Thanksgiving table chilled.", fact: "Ambrosia takes its name from the food of the Greek gods, and the dish became a Southern holiday staple in the late 1800s when oranges and coconuts first became affordable." },
      { label: "Lava Cake", correctSlot: "S2", logicNote: "A molten lava cake is a dessert served warm so the center oozes, but there is no fruit in it.", fact: "Chef Jean-Georges Vongerichten says he invented the molten chocolate cake by accident in 1987 when he pulled a batch of cakes out of the oven too early." },
      { label: "Mulled Cider", correctSlot: "S3", logicNote: "Mulled cider is a warm drink made from apples, but you sip it rather than eat it for dessert.", fact: "Mulled cider is the modern descendant of wassail, the spiced drink English villagers carried from orchard to orchard in winter to toast the apple trees for a good harvest." },
      { label: "Apple Crisp", correctSlot: "S4", logicNote: "Apple crisp is a fruit dessert served warm from the oven, usually with ice cream melting on top.", fact: "The apple crisp first appeared in American cookbooks in the 1920s, when the buttery oat topping became a cheap shortcut for cooks who did not want to roll out pie crust." },
      { label: "Cheesecake", correctSlot: null },
      { label: "Grapefruit", correctSlot: null },
      { label: "Campfire", correctSlot: null },
      { label: "Ice Skates", correctSlot: null }
    ]
  },
  medium: {
    title: "A Bird + A Holiday Dinner Dish + A Mild Insult",
    difficultyEstimate: 51,
    labels: { A: "A Bird", B: "A Holiday Dinner Dish", C: "A Mild Insult" },
    tiles: [
      { label: "Cornish Hen", correctSlot: "S1", logicNote: "A Cornish hen is a bird that shows up on holiday tables, but nobody uses it as an insult.", fact: "Despite the name, Cornish game hens are not game birds and are often male; they are simply young chickens harvested at about five weeks old." },
      { label: "Chicken", correctSlot: "S2", logicNote: "A chicken is a bird and calling someone a chicken means they are a coward, but roast chicken is everyday dinner, not a holiday centerpiece.", fact: "There are about three chickens for every human on Earth, making them the most numerous bird on the planet." },
      { label: "Fruitcake", correctSlot: "S3", logicNote: "Fruitcake is a holiday dish and a word for someone a little nutty, but it has no feathers.", fact: "A properly soaked fruitcake can last for years; one family in Michigan has kept a fruitcake baked in 1878 as an heirloom." },
      { label: "Turkey", correctSlot: "S4", logicNote: "A turkey is a bird, the star of the Thanksgiving table, and a teasing word for someone who did something foolish.", fact: "Wild turkeys can fly short bursts at up to 55 miles per hour, but the domestic birds bred for Thanksgiving are too heavy to get off the ground." },
      { label: "Flamingo", correctSlot: null },
      { label: "Latkes", correctSlot: null },
      { label: "Jerk", correctSlot: null },
      { label: "Napkin", correctSlot: null }
    ]
  },
  hard: {
    title: "A Classic Rock Song + A Restaurant Chain + Has a Day of the Week",
    difficultyEstimate: 37,
    labels: { A: "A Classic Rock Song", B: "A Restaurant Chain", C: "Has a Day of the Week" },
    tiles: [
      { label: "Margaritaville", correctSlot: "S1", logicNote: "Margaritaville is Jimmy Buffett's signature song and his chain of restaurants, but there is no day of the week in it.", fact: "Jimmy Buffett wrote Margaritaville in about six minutes after a margarita lunch in Austin, and it grew into a business empire worth more than a billion dollars." },
      { label: "Sunday Bloody Sunday", correctSlot: "S2", logicNote: "Sunday Bloody Sunday is a U2 classic with a day of the week in its title, but nobody has opened a restaurant by that name.", fact: "Bono famously introduced Sunday Bloody Sunday in concert by insisting that it was not a rebel song, a line captured on the band's 1983 live album Under a Blood Red Sky." },
      { label: "TGI Fridays", correctSlot: "S3", logicNote: "TGI Fridays is a restaurant chain with a day of the week in its name, but it is not a song.", fact: "The first TGI Fridays opened in Manhattan in 1965 as a singles bar, and it is credited with inventing the loaded potato skin." },
      { label: "Ruby Tuesday", correctSlot: "S4", logicNote: "Ruby Tuesday is a Rolling Stones hit, a restaurant chain, and a day of the week all at once.", fact: "The Ruby Tuesday restaurant chain was founded in 1972 by college students in Knoxville, Tennessee, who named it after the Rolling Stones song." },
      { label: "Hotel California", correctSlot: null },
      { label: "Olive Garden", correctSlot: null },
      { label: "Wednesday", correctSlot: null },
      { label: "Doormat", correctSlot: null }
    ]
  }
},
  {
  date: "2026-11-23",
  theme: "Thanksgiving Week",
  easy: {
    title: "A Thanksgiving Food + Has a Crust + Made From a Vegetable",
    difficultyEstimate: 81,
    labels: { A: "A Thanksgiving Food", B: "Has a Crust", C: "Made From a Vegetable" },
    tiles: [
      { label: "Pecan Pie", correctSlot: "S1", logicNote: "Pecan pie is a Thanksgiving classic with a flaky crust, but pecans are nuts, not vegetables.", fact: "The pecan is the only major tree nut native to North America, and the pie did not become popular until the makers of Karo syrup printed a recipe on the bottle in the 1930s." },
      { label: "Mashed Potatoes", correctSlot: "S2", logicNote: "Mashed potatoes are a Thanksgiving staple made from a vegetable, but there is no crust on a fluffy pile of potatoes.", fact: "Americans eat more potatoes on Thanksgiving than on any other day of the year." },
      { label: "Rhubarb Pie", correctSlot: "S3", logicNote: "Rhubarb pie has a crust and is made from a vegetable, since rhubarb is a stalk, not a fruit, but it is a springtime treat, not a Thanksgiving dish.", fact: "A New York court legally declared rhubarb a fruit in 1947 so that importers could pay the lower tariff charged on fruit." },
      { label: "Pumpkin Pie", correctSlot: "S4", logicNote: "Pumpkin pie is the signature Thanksgiving dessert, baked in a crust and made from a vegetable in the squash family.", fact: "Most canned pumpkin is not the round orange jack-o'-lantern kind at all, but a tan squash called Dickinson pumpkin grown almost entirely in Illinois." },
      { label: "Stuffing", correctSlot: null },
      { label: "Key Lime Pie", correctSlot: null },
      { label: "Spinach", correctSlot: null },
      { label: "Football", correctSlot: null }
    ]
  },
  medium: {
    title: "On the Thanksgiving Table + Comes in a Can + Sweet",
    difficultyEstimate: 50,
    labels: { A: "On the Thanksgiving Table", B: "Comes in a Can", C: "Sweet" },
    tiles: [
      { label: "Green Beans", correctSlot: "S1", logicNote: "Green beans come in a can and show up on the Thanksgiving table in a casserole, but they are not sweet.", fact: "Green bean casserole was invented in 1955 in the Campbell Soup Company test kitchen, and the company says about 20 million households serve it every Thanksgiving." },
      { label: "Apple Cider", correctSlot: "S2", logicNote: "Apple cider is a sweet Thanksgiving drink, but it comes in a jug, not a can.", fact: "In colonial America, cider was safer to drink than water, and even children drank a watered-down version called ciderkin." },
      { label: "Root Beer", correctSlot: "S3", logicNote: "Root beer is sweet and comes in a can, but it is not part of the traditional Thanksgiving spread.", fact: "Root beer floats were invented in 1893 by a Colorado brewery owner who thought the snowy peaks outside looked like ice cream floating in soda." },
      { label: "Cranberry Sauce", correctSlot: "S4", logicNote: "Cranberry sauce is sweet, comes in a can, and slides onto the Thanksgiving table with the ridges still showing.", fact: "Americans buy about 80 million cans of jellied cranberry sauce a year, and the can is filled upside down so the rounded end comes out first." },
      { label: "Dinner Rolls", correctSlot: null },
      { label: "Tomato Soup", correctSlot: null },
      { label: "Maple Syrup", correctSlot: null },
      { label: "Snow Globe", correctSlot: null }
    ]
  },
  hard: {
    title: "A US President + A Thanksgiving Connection + On US Currency",
    difficultyEstimate: 38,
    labels: { A: "A US President", B: "A Thanksgiving Connection", C: "On US Currency" },
    tiles: [
      { label: "George H.W. Bush", correctSlot: "S1", logicNote: "Bush was president and started the official turkey pardon in 1989, but his face is not on any American money.", fact: "Bush's 1989 pardon was the first official one, but the tradition has roots in a story about Lincoln's son Tad begging his father to spare a Christmas turkey." },
      { label: "Andrew Jackson", correctSlot: "S2", logicNote: "Jackson was president and is on the 20 dollar bill, but he played no part in Thanksgiving history.", fact: "Jackson is on the 20 dollar bill despite having hated paper money and fought to shut down the national bank." },
      { label: "Benjamin Franklin", correctSlot: "S3", logicNote: "Franklin is on the 100 dollar bill and famously praised the turkey over the bald eagle, but he was never president.", fact: "In a 1784 letter to his daughter, Franklin called the bald eagle a bird of bad moral character and praised the turkey as a much more respectable bird." },
      { label: "Franklin D. Roosevelt", correctSlot: "S4", logicNote: "FDR was president, moved Thanksgiving up a week in 1939 to stretch the shopping season, and appears on the dime.", fact: "FDR's 1939 date change was so unpopular that critics called it Franksgiving, and half the states refused to go along until Congress settled on the fourth Thursday in 1941." },
      { label: "Richard Nixon", correctSlot: null },
      { label: "Squanto", correctSlot: null },
      { label: "Susan B. Anthony", correctSlot: null },
      { label: "Wheelbarrow", correctSlot: null }
    ]
  }
},
  {
  date: "2026-11-22",
  easy: {
    title: "A Weather Event + Spins + Happens Over Water",
    difficultyEstimate: 82,
    labels: { A: "A Weather Event", B: "Spins", C: "Happens Over Water" },
    tiles: [
      { label: "Tornado", correctSlot: "S1", logicNote: "A tornado is a spinning weather event, but it tears across land, not open water.", fact: "The United States sees more tornadoes than any other country, about 1,200 a year, most of them in the spring." },
      { label: "Sea Breeze", correctSlot: "S2", logicNote: "A sea breeze is a gentle weather event that blows in off the water, but it does not spin.", fact: "A sea breeze forms because land heats up faster than water during the day, pulling cooler air in from the sea." },
      { label: "Whirlpool", correctSlot: "S3", logicNote: "A whirlpool spins and happens in water, but it is caused by currents, not weather.", fact: "The famous Maelstrom off Norway's coast inspired tales by Edgar Allan Poe and Jules Verne, though real whirlpools rarely swallow ships." },
      { label: "Hurricane", correctSlot: "S4", logicNote: "A hurricane is a spinning weather event that forms over warm ocean water.", fact: "Hurricanes spin counterclockwise north of the equator and clockwise south of it, because of the Earth's rotation." },
      { label: "Blizzard", correctSlot: null },
      { label: "Merry-Go-Round", correctSlot: null },
      { label: "Cruise Ship", correctSlot: null },
      { label: "Stapler", correctSlot: null }
    ]
  },
  medium: {
    title: "A Sport + Also an English Place + Played With a Ball",
    difficultyEstimate: 51,
    labels: { A: "A Sport", B: "Also an English Place", C: "Played With a Ball" },
    tiles: [
      { label: "Badminton", correctSlot: "S1", logicNote: "Badminton is a sport named after Badminton House in England, but it is played with a shuttlecock, not a ball.", fact: "A badminton shuttlecock can leave the racket at more than 300 miles per hour, faster than any ball in sports." },
      { label: "Cricket", correctSlot: "S2", logicNote: "Cricket is a sport played with a ball, but there is no English town called Cricket.", fact: "A single cricket test match can last five days and still end in a draw." },
      { label: "Wimbledon", correctSlot: "S3", logicNote: "Wimbledon is a London district and a tennis tournament played with balls, but it is an event, not a sport itself.", fact: "Wimbledon goes through about 55,000 tennis balls every year, and the used ones are sold to spectators for charity." },
      { label: "Rugby", correctSlot: "S4", logicNote: "Rugby is a sport played with a ball, named after the English town where it was born at Rugby School.", fact: "Legend credits a Rugby School student named William Webb Ellis with inventing the game in 1823 by picking up the ball during a soccer match and running with it." },
      { label: "Swimming", correctSlot: null },
      { label: "Liverpool", correctSlot: null },
      { label: "Marble", correctSlot: null },
      { label: "Trombone", correctSlot: null }
    ]
  },
  hard: {
    title: "A Spielberg Movie + Based on a Novel + Set During WWII",
    difficultyEstimate: 33,
    labels: { A: "A Spielberg Movie", B: "Based on a Novel", C: "Set During WWII" },
    tiles: [
      { label: "Jurassic Park", correctSlot: "S1", logicNote: "Jurassic Park is a Spielberg film based on Michael Crichton's novel, but its dinosaurs have nothing to do with World War II.", fact: "The T. rex roar in Jurassic Park was a mix of a baby elephant, a tiger, and an alligator." },
      { label: "Saving Private Ryan", correctSlot: "S2", logicNote: "Saving Private Ryan is a Spielberg film set in World War II, but it came from an original screenplay, not a book.", fact: "The 25-minute D-Day opening was filmed on a beach in Ireland with hundreds of Irish Army reservists as extras." },
      { label: "Catch-22", correctSlot: "S3", logicNote: "Catch-22 is a World War II story adapted from Joseph Heller's novel, but Mike Nichols directed the film, not Spielberg.", fact: "Joseph Heller originally called his novel Catch-18, but changed the number to avoid confusion with another war novel published the same year." },
      { label: "Schindler's List", correctSlot: "S4", logicNote: "Schindler's List is a Spielberg film set during World War II and based on the novel Schindler's Ark.", fact: "Spielberg refused to accept a salary for Schindler's List, calling it blood money, and donated his profits to found the Shoah Foundation." },
      { label: "E.T.", correctSlot: null },
      { label: "Dunkirk", correctSlot: null },
      { label: "The Godfather", correctSlot: null },
      { label: "Toy Story", correctSlot: null }
    ]
  }
},
  {
  date: "2026-11-21",
  easy: {
    title: "A Sea Animal + Has Fins + Breathes Air",
    difficultyEstimate: 82,
    labels: { A: "A Sea Animal", B: "Has Fins", C: "Breathes Air" },
    tiles: [
      { label: "Tuna", correctSlot: "S1", logicNote: "A tuna is a sea animal with fins, but it breathes through gills, not lungs.", fact: "Bluefin tuna are warm-blooded and can cross the entire Atlantic Ocean in less than two months." },
      { label: "Walrus", correctSlot: "S2", logicNote: "A walrus is a sea animal that comes up for air, but it hauls itself around on flippers and tusks rather than fins.", fact: "A walrus can slow its heartbeat to survive in frigid water and uses its tusks like ice picks to haul its two-ton body out of the sea." },
      { label: "Snorkeler", correctSlot: "S3", logicNote: "A snorkeler straps on fins and breathes air through a tube, but a person is not a sea animal.", fact: "The oldest known snorkels were hollow reeds used by Cretan sponge divers more than 2,000 years ago." },
      { label: "Dolphin", correctSlot: "S4", logicNote: "A dolphin is a sea animal with fins that surfaces to breathe air through its blowhole.", fact: "Dolphins sleep with only half their brain at a time, keeping one eye open so they remember to surface for air." },
      { label: "Crab", correctSlot: null },
      { label: "Surfboard", correctSlot: null },
      { label: "Giraffe", correctSlot: null },
      { label: "Calculator", correctSlot: null }
    ]
  },
  medium: {
    title: "Uses a Net + Uses a Racket + Usually Played Indoors",
    difficultyEstimate: 50,
    labels: { A: "Uses a Net", B: "Uses a Racket", C: "Usually Played Indoors" },
    tiles: [
      { label: "Tennis", correctSlot: "S1", logicNote: "Tennis is played over a net with rackets, but the classic game happens on an outdoor court.", fact: "Tennis balls were white until 1972, when they were switched to yellow so viewers could follow them on color television." },
      { label: "Basketball", correctSlot: "S2", logicNote: "Basketball is played indoors and the ball swishes through a net, but nobody carries a racket.", fact: "The first basketball games in 1891 used peach baskets with the bottoms still in them, so someone had to climb a ladder to get the ball out after every score." },
      { label: "Squash", correctSlot: "S3", logicNote: "Squash is played indoors with rackets, but the ball bounces off walls instead of over a net.", fact: "Squash was invented at the Harrow School in England in the 1830s, when students discovered a punctured ball that squashed against the wall made for a trickier game." },
      { label: "Table Tennis", correctSlot: "S4", logicNote: "Table tennis is played indoors with small rackets over a little net.", fact: "Table tennis is the national sport of China, and Chinese players have won more than half of all the Olympic medals ever awarded in the sport." },
      { label: "Bowling", correctSlot: null },
      { label: "Soccer", correctSlot: null },
      { label: "Fishing", correctSlot: null },
      { label: "Golf", correctSlot: null }
    ]
  },
  hard: {
    title: "A Country + The Equator Crosses It + Spanish-Speaking",
    difficultyEstimate: 38,
    labels: { A: "A Country", B: "The Equator Crosses It", C: "Spanish-Speaking" },
    tiles: [
      { label: "Brazil", correctSlot: "S1", logicNote: "Brazil is a country the equator runs through, but its language is Portuguese, not Spanish.", fact: "Brazil is the only country in the world that the equator and a tropic line both cross, and it touches every South American nation except Chile and Ecuador." },
      { label: "Argentina", correctSlot: "S2", logicNote: "Argentina is a Spanish-speaking country, but it sits far south of the equator.", fact: "Argentina's name comes from the Latin word for silver, argentum, because early explorers believed the land was full of it." },
      { label: "Galápagos Islands", correctSlot: "S3", logicNote: "The equator runs right through the Spanish-speaking Galápagos, but the islands belong to Ecuador rather than being a country of their own.", fact: "Charles Darwin spent only five weeks in the Galápagos in 1835, but the finches he collected there helped shape his theory of evolution." },
      { label: "Ecuador", correctSlot: "S4", logicNote: "Ecuador is a Spanish-speaking country named for the equator that runs through it.", fact: "Because the Earth bulges at the equator, the summit of Ecuador's Mount Chimborazo is the farthest point from the center of the planet, beating Everest by more than a mile." },
      { label: "Canada", correctSlot: null },
      { label: "Lake Victoria", correctSlot: null },
      { label: "Havana", correctSlot: null },
      { label: "Tambourine", correctSlot: null }
    ]
  }
},
  {
  date: "2026-11-20",
  easy: {
    title: "Found at School + Has Pages + You Write On It",
    difficultyEstimate: 81,
    labels: { A: "Found at School", B: "Has Pages", C: "You Write On It" },
    tiles: [
      { label: "Textbook", correctSlot: "S1", logicNote: "A textbook is full of pages and found in every classroom, but writing in one usually gets you in trouble.", fact: "The first widely used American textbook was the New England Primer, which taught the alphabet with rhyming Bible lessons in the late 1600s." },
      { label: "Whiteboard", correctSlot: "S2", logicNote: "A whiteboard hangs at the front of a classroom and you write on it, but it has no pages.", fact: "The whiteboard was invented in the late 1950s by a Korean War veteran who noticed how easily he could wipe marker off photographic film." },
      { label: "Diary", correctSlot: "S3", logicNote: "A diary has pages that you write on, but it stays hidden at home, not at school.", fact: "Anne Frank's famous diary began as a red-and-white checkered autograph book she received for her 13th birthday." },
      { label: "Notebook", correctSlot: "S4", logicNote: "A notebook has pages, you write on them, and it lives in every school backpack.", fact: "The black-and-white marble composition notebook has barely changed its look since the late 1800s." },
      { label: "Desk", correctSlot: null },
      { label: "Magazine", correctSlot: null },
      { label: "Cast", correctSlot: null },
      { label: "Sailboat", correctSlot: null }
    ]
  },
  medium: {
    title: "A Body of Water + Has a Color in Its Name + Touches Europe",
    difficultyEstimate: 51,
    labels: { A: "A Body of Water", B: "Has a Color in Its Name", C: "Touches Europe" },
    tiles: [
      { label: "Red Sea", correctSlot: "S1", logicNote: "The Red Sea is a body of water with a color in its name, but it lies between Africa and Asia, nowhere near Europe.", fact: "The Red Sea is one of the saltiest bodies of water on Earth, partly because almost no rivers flow into it." },
      { label: "Mediterranean Sea", correctSlot: "S2", logicNote: "The Mediterranean washes the shores of southern Europe, but there is no color in its name; it means middle of the land.", fact: "About six million years ago the Mediterranean nearly dried up completely, leaving a salt desert more than a mile below sea level." },
      { label: "Red Square", correctSlot: "S3", logicNote: "Red Square sits in the heart of Moscow, Europe, and has a color in its name, but it is a plaza, not a body of water.", fact: "Red Square's name has nothing to do with communism; the old Russian word for red also meant beautiful." },
      { label: "Black Sea", correctSlot: "S4", logicNote: "The Black Sea is a body of water with a color in its name, and it borders Bulgaria, Romania, and Ukraine in Europe.", fact: "Below about 500 feet the Black Sea has no oxygen, so ancient shipwrecks on its floor are preserved almost perfectly, down to the wood and rope." },
      { label: "Lake Michigan", correctSlot: null },
      { label: "Orange Juice", correctSlot: null },
      { label: "Paris", correctSlot: null },
      { label: "Hanger", correctSlot: null }
    ]
  },
  hard: {
    title: "A Bird + A US Military Jet + A Superhero",
    difficultyEstimate: 38,
    labels: { A: "A Bird", B: "A US Military Jet", C: "A Superhero" },
    tiles: [
      { label: "Raptor", correctSlot: "S1", logicNote: "A raptor is a bird of prey and the F-22 Raptor is a stealth fighter, but there is no superhero by that name.", fact: "The F-22 Raptor is so advanced that Congress banned its export, so no other country has ever been allowed to buy one." },
      { label: "Raven", correctSlot: "S2", logicNote: "A raven is a bird and Raven is the cloaked hero of the Teen Titans, but no fighter jet carries the name.", fact: "Ravens are among the smartest birds on Earth; they can solve multi-step puzzles, remember human faces for years, and even use gestures to communicate." },
      { label: "Hornet", correctSlot: "S3", logicNote: "The F/A-18 Hornet is the Navy's workhorse jet and the Green Hornet is a classic superhero, but a hornet is an insect, not a bird.", fact: "Bruce Lee got his first big American role playing Kato, the Green Hornet's sidekick, in the 1966 TV series." },
      { label: "Falcon", correctSlot: "S4", logicNote: "A falcon is a bird, the F-16 Fighting Falcon is a fighter jet, and the Falcon is Captain America's winged partner in the Marvel movies.", fact: "The peregrine falcon is the fastest animal on Earth, reaching more than 240 miles per hour in a dive." },
      { label: "Sparrow", correctSlot: null },
      { label: "Tomcat", correctSlot: null },
      { label: "Batman", correctSlot: null },
      { label: "Thimble", correctSlot: null }
    ]
  }
},
  {
  date: "2026-11-19",
  easy: {
    title: "A Vehicle + Has Wings + Carries Passengers",
    difficultyEstimate: 82,
    labels: { A: "A Vehicle", B: "Has Wings", C: "Carries Passengers" },
    tiles: [
      { label: "Fighter Jet", correctSlot: "S1", logicNote: "A fighter jet is a winged vehicle, but it carries a pilot and weapons, not passengers.", fact: "The F-22 Raptor can fly faster than the speed of sound without using its afterburners, a trick called supercruise." },
      { label: "Bus", correctSlot: "S2", logicNote: "A bus is a vehicle built to carry passengers, but it has no wings.", fact: "The word bus is short for omnibus, Latin for for all, because the first horse-drawn buses in 1820s Paris were open to everyone." },
      { label: "Pegasus", correctSlot: "S3", logicNote: "Pegasus has wings and carried the hero Bellerophon into battle, but a mythical horse is not a vehicle.", fact: "In Greek myth, Pegasus sprang from the neck of Medusa after the hero Perseus cut off her head." },
      { label: "Jumbo Jet", correctSlot: "S4", logicNote: "A jumbo jet is a winged vehicle built to carry hundreds of passengers at a time.", fact: "The original Boeing 747 jumbo jet was so large that Boeing had to build the biggest building in the world by volume, in Everett, Washington, just to assemble it." },
      { label: "Unicycle", correctSlot: null },
      { label: "Butterfly", correctSlot: null },
      { label: "Elevator", correctSlot: null },
      { label: "Lampshade", correctSlot: null }
    ]
  },
  medium: {
    title: "A Math Term + A Music Term + A Food Word",
    difficultyEstimate: 52,
    labels: { A: "A Math Term", B: "A Music Term", C: "A Food Word" },
    tiles: [
      { label: "Chord", correctSlot: "S1", logicNote: "A chord is a line segment in geometry and a stack of notes in music, but it is not something you eat.", fact: "The word chord in music comes from accord, meaning notes sounding in agreement, while the geometry chord comes from the Greek word for a string." },
      { label: "Prime", correctSlot: "S2", logicNote: "Prime numbers belong to math and prime rib belongs on a plate, but prime is not a music term.", fact: "The largest known prime number has more than 41 million digits and was found in 2024 by a former Nvidia engineer using cloud computing." },
      { label: "Pop", correctSlot: "S3", logicNote: "Pop is a music genre and pop is what Midwesterners call soda, but there is no pop in math class.", fact: "Whether Americans say pop, soda, or coke depends almost entirely on where they grew up; pop dominates the Midwest and Pacific Northwest, while the South says coke for any soft drink." },
      { label: "Root", correctSlot: "S4", logicNote: "A square root is math, the root is the foundation note of a chord, and root vegetables and root beer are food.", fact: "Root beer was originally brewed from the root of the sassafras tree, until the FDA banned sassafras oil as a food additive in 1960." },
      { label: "Fraction", correctSlot: null },
      { label: "Tempo", correctSlot: null },
      { label: "Burrito", correctSlot: null },
      { label: "Shoelace", correctSlot: null }
    ]
  },
  hard: {
    title: "A Famous Landmark + In Paris + From the 1800s",
    difficultyEstimate: 37,
    labels: { A: "A Famous Landmark", B: "In Paris", C: "From the 1800s" },
    tiles: [
      { label: "Notre-Dame", correctSlot: "S1", logicNote: "Notre-Dame is a Paris landmark, but construction began in 1163, centuries before the 1800s.", fact: "Notre-Dame's famous gargoyles are not medieval; most were added in the 1840s during a restoration inspired by Victor Hugo's novel." },
      { label: "Brooklyn Bridge", correctSlot: "S2", logicNote: "The Brooklyn Bridge is a famous landmark completed in 1883, but it spans the East River in New York, not the Seine.", fact: "To prove the bridge was safe, P.T. Barnum marched 21 elephants across it in 1884." },
      { label: "Impressionism", correctSlot: "S3", logicNote: "Impressionism was born in Paris in the 1870s, but it is an art movement, not a landmark.", fact: "The name Impressionism began as an insult, coined by a critic mocking Monet's painting Impression, Sunrise." },
      { label: "Eiffel Tower", correctSlot: "S4", logicNote: "The Eiffel Tower is a Paris landmark completed in 1889.", fact: "The Eiffel Tower was meant to be torn down after 20 years, but it was saved because its height made it valuable as a radio antenna." },
      { label: "Colosseum", correctSlot: null },
      { label: "Escargot", correctSlot: null },
      { label: "Telephone", correctSlot: null },
      { label: "Lawn Chair", correctSlot: null }
    ]
  }
},
  {
  date: "2026-11-18",
  easy: {
    title: "A Drink + Has Caffeine + Served Cold",
    difficultyEstimate: 82,
    labels: { A: "A Drink", B: "Has Caffeine", C: "Served Cold" },
    tiles: [
      { label: "Coffee", correctSlot: "S1", logicNote: "Coffee is a caffeinated drink, but the classic cup is served piping hot.", fact: "Legend says coffee was discovered by an Ethiopian goat herder who noticed his goats dancing after eating red berries from a certain bush." },
      { label: "Lemonade", correctSlot: "S2", logicNote: "Lemonade is a cold drink, but it has no caffeine in it.", fact: "Lemonade stands are so iconic that several states have passed laws protecting kids' right to run one without a permit." },
      { label: "Tiramisu", correctSlot: "S3", logicNote: "Tiramisu is served chilled and gets a caffeine kick from espresso-soaked ladyfingers, but it is a dessert you eat with a fork.", fact: "Tiramisu means pick me up in Italian, a nod to the espresso and sugar packed into every slice." },
      { label: "Iced Tea", correctSlot: "S4", logicNote: "Iced tea is a caffeinated drink served cold.", fact: "Iced tea became a national sensation at the 1904 World's Fair in St. Louis, where a tea vendor poured his hot tea over ice to attract sweltering fairgoers." },
      { label: "Water", correctSlot: null },
      { label: "Cocoa Powder", correctSlot: null },
      { label: "Snowball", correctSlot: null },
      { label: "Hat", correctSlot: null }
    ]
  },
  medium: {
    title: "An Island + A Country + In the Caribbean",
    difficultyEstimate: 50,
    labels: { A: "An Island", B: "A Country", C: "In the Caribbean" },
    tiles: [
      { label: "Iceland", correctSlot: "S1", logicNote: "Iceland is an island nation, but it sits in the North Atlantic, about as far from the Caribbean as you can get.", fact: "Iceland has no mosquitoes at all, one of the only places on Earth where that is true." },
      { label: "Costa Rica", correctSlot: "S2", logicNote: "Costa Rica is a country with a Caribbean coastline, but it is part of the Central American mainland, not an island.", fact: "Costa Rica abolished its army in 1948 and has not had one since, spending the money on schools and health care instead." },
      { label: "Puerto Rico", correctSlot: "S3", logicNote: "Puerto Rico is a Caribbean island, but it is a US territory, not an independent country.", fact: "Puerto Ricans have been US citizens since 1917, but residents of the island cannot vote for president." },
      { label: "Cuba", correctSlot: "S4", logicNote: "Cuba is an island, a country, and the largest landmass in the Caribbean.", fact: "Cuba is home to the world's smallest bird, the bee hummingbird, which weighs less than a penny." },
      { label: "Long Island", correctSlot: null },
      { label: "Switzerland", correctSlot: null },
      { label: "Reggae", correctSlot: null },
      { label: "Abacus", correctSlot: null }
    ]
  },
  hard: {
    title: "A Band + Animal in the Name + From the UK",
    difficultyEstimate: 37,
    labels: { A: "A Band", B: "Animal in the Name", C: "From the UK" },
    tiles: [
      { label: "Counting Crows", correctSlot: "S1", logicNote: "Counting Crows is a band with a bird in its name, but it formed in California.", fact: "The band took its name from an old English nursery rhyme about counting magpies to tell your fortune." },
      { label: "Rolling Stones", correctSlot: "S2", logicNote: "The Rolling Stones are a British band, but there is no animal in the name, just a rock.", fact: "The Rolling Stones took their name from a Muddy Waters song, and the band has been touring for more than 60 years." },
      { label: "Bulldog", correctSlot: "S3", logicNote: "The bulldog is an animal so tied to Britain that it became a national symbol, but it is not a band.", fact: "Bulldogs were originally bred to fight bulls in a blood sport that England outlawed in 1835." },
      { label: "Beatles", correctSlot: "S4", logicNote: "The Beatles were a British band whose name is a pun on beetles.", fact: "The Beatles spelled their name with an A as a nod to beat music, and John Lennon joked the idea came to him in a vision from a man on a flaming pie." },
      { label: "Nirvana", correctSlot: null },
      { label: "Zebra", correctSlot: null },
      { label: "Big Ben", correctSlot: null },
      { label: "Pretzel", correctSlot: null }
    ]
  }
},
  {
  date: "2026-11-17",
  easy: {
    title: "An Instrument + You Hit It + Made of Metal",
    difficultyEstimate: 82,
    labels: { A: "An Instrument", B: "You Hit It", C: "Made of Metal" },
    tiles: [
      { label: "Bongo", correctSlot: "S1", logicNote: "A bongo is an instrument you strike with your hands, but it is made of wood and animal skin, not metal.", fact: "Bongos are always played as a pair, and the smaller drum is traditionally called the macho while the larger one is the hembra." },
      { label: "Trumpet", correctSlot: "S2", logicNote: "A trumpet is a brass instrument, but you blow into it rather than hit it.", fact: "Trumpets found in King Tutankhamun's tomb were played on a BBC broadcast in 1939, more than 3,000 years after they were made." },
      { label: "Nail", correctSlot: "S3", logicNote: "A nail is a piece of metal you hit with a hammer, but it is hardware, not an instrument.", fact: "Before machines made them cheap in the 1800s, nails were so valuable that people sometimes burned down abandoned houses just to collect them." },
      { label: "Cymbal", correctSlot: "S4", logicNote: "A cymbal is a metal instrument that you hit with a stick or crash against another cymbal.", fact: "The best cymbals are still made from a secret bronze alloy that one Turkish family, the Zildjians, has guarded since 1623." },
      { label: "Accordion", correctSlot: null },
      { label: "Piñata", correctSlot: null },
      { label: "Coin", correctSlot: null },
      { label: "Blanket", correctSlot: null }
    ]
  },
  medium: {
    title: "Jewelry + Worn on Hand or Arm + A Boxing Term",
    difficultyEstimate: 51,
    labels: { A: "Jewelry", B: "Worn on Hand or Arm", C: "A Boxing Term" },
    tiles: [
      { label: "Bracelet", correctSlot: "S1", logicNote: "A bracelet is jewelry worn on the wrist, but it means nothing in a boxing match.", fact: "Charm bracelets go back to ancient Egypt, where charms were worn as protective amulets." },
      { label: "Crown", correctSlot: "S2", logicNote: "A crown is jewelry and boxers fight for the heavyweight crown, but it sits on a head, not a hand.", fact: "Britain's Imperial State Crown holds nearly 3,000 diamonds, including the 317-carat Cullinan II." },
      { label: "Glove", correctSlot: "S3", logicNote: "A boxing glove is worn on the hand, but it is padding, not jewelry.", fact: "Modern boxing gloves were required by the Marquess of Queensberry rules in 1867, ending the bare-knuckle era." },
      { label: "Ring", correctSlot: "S4", logicNote: "A ring is jewelry worn on a finger, and the ring is where boxers fight.", fact: "Boxing rings are called rings because early bare-knuckle fights took place inside a circle of spectators before square roped platforms were introduced." },
      { label: "Earring", correctSlot: null },
      { label: "Mitten", correctSlot: null },
      { label: "Knockout", correctSlot: null },
      { label: "Teacup", correctSlot: null }
    ]
  },
  hard: {
    title: "Can Follow 'Hot' + Can Follow 'Cold' + Can Follow 'Sweet'",
    difficultyEstimate: 37,
    labels: { A: "Can Follow 'Hot'", B: "Can Follow 'Cold'", C: "Can Follow 'Sweet'" },
    tiles: [
      { label: "War", correctSlot: "S1", logicNote: "A hot war and a cold war are both real terms, but there is no such thing as a sweet war.", fact: "The phrase Cold War was popularized by columnist Walter Lippmann, whose 1947 book of that title helped fix the term in everyday speech." },
      { label: "Pepper", correctSlot: "S2", logicNote: "Hot peppers and sweet peppers fill the produce aisle, but nobody sells a cold pepper.", fact: "Bell peppers are the only members of the pepper family that produce no capsaicin, which is why they have no heat at all." },
      { label: "Cream", correctSlot: "S3", logicNote: "Cold cream is a skin cleanser and sweet cream is what butter is churned from, but hot cream is not a phrase.", fact: "Cold cream was invented by the Greek physician Galen in the second century, and his basic recipe of water, oil, and wax is still used today." },
      { label: "Spot", correctSlot: "S4", logicNote: "A hot spot, a cold spot, and a sweet spot are all everyday phrases.", fact: "The sweet spot on a baseball bat is the point where hitting the ball produces almost no vibration in the handle, which is why a perfect hit feels effortless." },
      { label: "Dog", correctSlot: null },
      { label: "Shoulder", correctSlot: null },
      { label: "Tooth", correctSlot: null },
      { label: "Garage", correctSlot: null }
    ]
  }
},
  {
  date: "2026-11-16",
  easy: {
    title: "Has Feathers + Swims + Lives Where It's Cold",
    difficultyEstimate: 82,
    labels: { A: "Has Feathers", B: "Swims", C: "Lives Where It's Cold" },
    tiles: [
      { label: "Pelican", correctSlot: "S1", logicNote: "A pelican is a feathered bird that paddles and dives for fish, but it lives along warm coasts, not in the cold.", fact: "A pelican's throat pouch can hold about three gallons of water, more than its stomach can." },
      { label: "Snowy Owl", correctSlot: "S2", logicNote: "A snowy owl is a bird of the Arctic, but it hunts from the air and does not swim.", fact: "Unlike most owls, snowy owls hunt in broad daylight, because the Arctic summer sun never sets." },
      { label: "Seal", correctSlot: "S3", logicNote: "A seal swims in icy water, but it is covered in fur, not feathers.", fact: "Seals can sleep underwater, surfacing to breathe without fully waking up." },
      { label: "Penguin", correctSlot: "S4", logicNote: "A penguin is a feathered bird that swims through frigid Antarctic seas.", fact: "Emperor penguins can dive deeper than 1,800 feet and stay underwater for more than 20 minutes." },
      { label: "Eagle", correctSlot: null },
      { label: "Clownfish", correctSlot: null },
      { label: "Igloo", correctSlot: null },
      { label: "Toaster", correctSlot: null }
    ]
  },
  medium: {
    title: "A Wind Instrument + Made of Wood + In an Orchestra",
    difficultyEstimate: 50,
    labels: { A: "A Wind Instrument", B: "Made of Wood", C: "In an Orchestra" },
    tiles: [
      { label: "Recorder", correctSlot: "S1", logicNote: "A recorder is a wooden wind instrument, but it lives in elementary school classrooms, not symphony orchestras.", fact: "The recorder was a serious instrument in the Baroque era; Bach and Handel both wrote for it before the flute pushed it aside." },
      { label: "French Horn", correctSlot: "S2", logicNote: "A French horn is an orchestral wind instrument, but it is made of brass, not wood.", fact: "Uncoiled, the tubing of a French horn stretches more than 12 feet, which is why it is wound into such a tight spiral." },
      { label: "Double Bass", correctSlot: "S3", logicNote: "A double bass is a wooden orchestral instrument, but you bow or pluck it rather than blow into it.", fact: "The double bass is the largest instrument in the string family, standing about six feet tall, and most players perform standing up or perched on a tall stool." },
      { label: "Oboe", correctSlot: "S4", logicNote: "An oboe is a wooden wind instrument and a fixture of every orchestra.", fact: "The oboe plays the tuning note before every orchestra concert because its pitch is stable and its piercing sound cuts through the whole ensemble." },
      { label: "Harmonica", correctSlot: null },
      { label: "Baseball Bat", correctSlot: null },
      { label: "Conductor", correctSlot: null },
      { label: "Microwave", correctSlot: null }
    ]
  },
  hard: {
    title: "Nobel Peace Prize Winner + Held a US Office + Born Outside the US",
    difficultyEstimate: 38,
    labels: { A: "Nobel Peace Prize Winner", B: "Held a US Office", C: "Born Outside the US" },
    tiles: [
      { label: "Barack Obama", correctSlot: "S1", logicNote: "Obama won the Nobel Peace Prize and served as president, but he was born in Honolulu, Hawaii.", fact: "Obama was awarded the Nobel Peace Prize in 2009, less than nine months into his first term." },
      { label: "Nelson Mandela", correctSlot: "S2", logicNote: "Mandela won the Nobel Peace Prize and was born in South Africa, but he never held office in the United States.", fact: "Mandela spent 27 years in prison before being elected South Africa's first Black president in 1994." },
      { label: "Arnold Schwarzenegger", correctSlot: "S3", logicNote: "Schwarzenegger was born in Austria and served as governor of California, but he has no Nobel Prize.", fact: "Schwarzenegger won his first Mr. Universe title at age 20, the youngest ever at the time." },
      { label: "Henry Kissinger", correctSlot: "S4", logicNote: "Kissinger was born in Germany, served as US secretary of state, and shared the 1973 Nobel Peace Prize.", fact: "Kissinger's 1973 Nobel Prize was so controversial that two members of the Nobel committee resigned in protest." },
      { label: "Jane Addams", correctSlot: null },
      { label: "Hillary Clinton", correctSlot: null },
      { label: "Albert Einstein", correctSlot: null },
      { label: "Mount Rushmore", correctSlot: null }
    ]
  }
},
  {
  date: "2026-11-15",
  easy: {
    title: "At a Picnic + Red + Comes in a Bottle",
    difficultyEstimate: 82,
    labels: { A: "At a Picnic", B: "Red", C: "Comes in a Bottle" },
    tiles: [
      { label: "Checkered Blanket", correctSlot: "S1", logicNote: "A red checkered blanket is the classic picnic spread, but it certainly does not come in a bottle.", fact: "The red-and-white check pattern is called gingham, a word that came into English from a Malay word meaning striped." },
      { label: "Sunscreen", correctSlot: "S2", logicNote: "Sunscreen comes in a bottle and goes on at every picnic, but it squeezes out white, not red.", fact: "The SPF number tells you how much longer you can stay in the sun before burning, so SPF 30 blocks about 97 percent of UVB rays, only a little more than SPF 15." },
      { label: "Hot Sauce", correctSlot: "S3", logicNote: "Hot sauce is red and comes in a bottle, but it is a kitchen table staple rather than a picnic basket item.", fact: "Tabasco sauce has been made on Avery Island, Louisiana, by the same family since 1868, and the peppers are aged in oak barrels for up to three years." },
      { label: "Ketchup", correctSlot: "S4", logicNote: "Ketchup is red, comes in a bottle, and gets squeezed onto every picnic hot dog.", fact: "Ketchup flows out of a glass bottle at about 0.028 miles per hour, and Heinz says if it pours any faster the batch is rejected." },
      { label: "Wicker Basket", correctSlot: null },
      { label: "Ladybug", correctSlot: null },
      { label: "Shampoo", correctSlot: null },
      { label: "Hairbrush", correctSlot: null }
    ]
  },
  medium: {
    title: "A Spice + Brown + Also a Color Name",
    difficultyEstimate: 50,
    labels: { A: "A Spice", B: "Brown", C: "Also a Color Name" },
    tiles: [
      { label: "Cumin", correctSlot: "S1", logicNote: "Cumin is a brown spice, but nobody paints a wall cumin.", fact: "Cumin is often ranked the second most popular spice in the world after black pepper, thanks to its role in Indian, Mexican, and Middle Eastern cooking." },
      { label: "Paprika", correctSlot: "S2", logicNote: "Paprika is a spice and a color name, but the color is red, not brown.", fact: "Paprika is made from ground peppers that originally came from the Americas, yet Hungary adopted it so completely that it became the signature flavor of goulash." },
      { label: "Chocolate", correctSlot: "S3", logicNote: "Chocolate is a brown color name, but it is a sweet, not a spice.", fact: "The Aztecs valued cacao beans so highly that they used them as currency; a turkey could cost about 100 beans." },
      { label: "Cinnamon", correctSlot: "S4", logicNote: "Cinnamon is a brown spice and a common color name for everything from paint to hair dye.", fact: "True cinnamon comes from the inner bark of a tree native to Sri Lanka, which is peeled and dried until it curls into quills." },
      { label: "Oregano", correctSlot: null },
      { label: "Teal", correctSlot: null },
      { label: "Tree Bark", correctSlot: null },
      { label: "Saxophone", correctSlot: null }
    ]
  },
  hard: {
    title: "A Novel + A Movie + Title Is a Real Place",
    difficultyEstimate: 33,
    labels: { A: "A Novel", B: "A Movie", C: "Title Is a Real Place" },
    tiles: [
      { label: "The Shining", correctSlot: "S1", logicNote: "The Shining is a Stephen King novel and a Kubrick film, but its title is not a place.", fact: "Stephen King disliked Kubrick's film so much that he wrote and produced his own TV miniseries version in 1997." },
      { label: "Middlesex", correctSlot: "S2", logicNote: "Middlesex is a Pulitzer-winning novel named for a real county, but it has never been made into a movie.", fact: "Jeffrey Eugenides took nine years to write Middlesex, which won the Pulitzer Prize for Fiction in 2003." },
      { label: "Fargo", correctSlot: "S3", logicNote: "Fargo is a Coen brothers film named after a real North Dakota city, but it came from an original screenplay, not a novel.", fact: "Fargo opens by claiming it is a true story, but the Coen brothers later admitted they made the whole thing up; the famous wood chipper now sits in the Fargo visitors center." },
      { label: "Cold Mountain", correctSlot: "S4", logicNote: "Cold Mountain is a bestselling novel, an Oscar-winning film, and a real peak in North Carolina.", fact: "Cold Mountain is a real 6,030-foot summit in the Blue Ridge Mountains, but the movie was filmed mostly in Romania because it was cheaper." },
      { label: "Infinite Jest", correctSlot: null },
      { label: "Inception", correctSlot: null },
      { label: "Lake Tahoe", correctSlot: null },
      { label: "Thermos", correctSlot: null }
    ]
  }
},
  {
  date: "2026-11-14",
  easy: {
    title: "A Pet + Has Fur + Fits in One Hand",
    difficultyEstimate: 81,
    labels: { A: "A Pet", B: "Has Fur", C: "Fits in One Hand" },
    tiles: [
      { label: "Labrador", correctSlot: "S1", logicNote: "A Labrador is a furry family pet, but good luck holding one in a single hand.", fact: "The Labrador retriever was America's most popular dog breed for 31 straight years before the French bulldog took the top spot in 2022." },
      { label: "Hermit Crab", correctSlot: "S2", logicNote: "A hermit crab is a tiny pet that fits in your palm, but it has a hard shell, not fur.", fact: "Hermit crabs do not grow their own shells; they move into empty snail shells and trade up for bigger ones as they grow, sometimes lining up by size to swap shells all at once." },
      { label: "Chipmunk", correctSlot: "S3", logicNote: "A chipmunk is furry and small enough to cup in one hand, but it is a wild animal, not a pet.", fact: "A chipmunk's cheek pouches can stretch to three times the size of its head when stuffed with seeds." },
      { label: "Hamster", correctSlot: "S4", logicNote: "A hamster is a furry pet that fits comfortably in one hand.", fact: "Nearly every pet golden hamster in the world descends from a single mother and her litter captured in Syria in 1930." },
      { label: "Grizzly Bear", correctSlot: null },
      { label: "Paperclip", correctSlot: null },
      { label: "Aquarium", correctSlot: null },
      { label: "Ladder", correctSlot: null }
    ]
  },
  medium: {
    title: "A Big Cat + A Car or Truck Name + An NFL Team",
    difficultyEstimate: 51,
    labels: { A: "A Big Cat", B: "A Car or Truck Name", C: "An NFL Team" },
    tiles: [
      { label: "Cougar", correctSlot: "S1", logicNote: "The cougar is a big cat and the Mercury Cougar was a classic car, but no NFL team is called the Cougars.", fact: "The cougar holds the Guinness record for the animal with the most names, including puma, mountain lion, panther, and catamount." },
      { label: "Lions", correctSlot: "S2", logicNote: "Lions are big cats and Detroit's NFL team, but no car has carried the name.", fact: "The Detroit Lions have hosted a Thanksgiving Day game nearly every year since 1934." },
      { label: "Ram", correctSlot: "S3", logicNote: "Ram is a truck brand and Los Angeles has the Rams, but a ram is a sheep, not a cat.", fact: "The Rams were the first NFL team to put a logo on their helmets, when a player painted horns on them in 1948." },
      { label: "Jaguar", correctSlot: "S4", logicNote: "The jaguar is a big cat, a British luxury car, and the NFL team in Jacksonville.", fact: "The jaguar has the strongest bite of any big cat relative to its size, powerful enough to pierce a turtle's shell." },
      { label: "Leopard", correctSlot: null },
      { label: "Toyota", correctSlot: null },
      { label: "Packers", correctSlot: null },
      { label: "Mustang", correctSlot: null }
    ]
  },
  hard: {
    title: "Can Precede 'Cake' + Can Precede 'Bread' + A Fruit",
    difficultyEstimate: 37,
    labels: { A: "Can Precede 'Cake'", B: "Can Precede 'Bread'", C: "A Fruit" },
    tiles: [
      { label: "Short", correctSlot: "S1", logicNote: "Shortcake and shortbread are both bakery classics, but short is not a fruit.", fact: "The short in shortbread refers to the old baking sense of the word, meaning crumbly, because the high butter content keeps gluten strands short." },
      { label: "Pineapple", correctSlot: "S2", logicNote: "Pineapple upside-down cake is famous and pineapple is a fruit, but pineapple bread is not a thing people bake.", fact: "A pineapple is not one fruit but dozens of individual berries that fuse together around a central core as they grow." },
      { label: "Raisin", correctSlot: "S3", logicNote: "Raisin bread is a breakfast staple and a raisin is a dried fruit, but there is no classic dish called raisin cake.", fact: "It takes more than four pounds of fresh grapes to make a single pound of raisins." },
      { label: "Banana", correctSlot: "S4", logicNote: "Banana cake, banana bread, and the banana itself all check out.", fact: "Banana bread became an American favorite during the Great Depression, when thrifty cooks looked for ways to use overripe bananas instead of throwing them out." },
      { label: "Cup", correctSlot: null },
      { label: "Pita", correctSlot: null },
      { label: "Papaya", correctSlot: null },
      { label: "Pillow", correctSlot: null }
    ]
  }
},
  {
  date: "2026-11-13",
  easy: {
    title: "A Breakfast Food + Round + Sweet",
    difficultyEstimate: 82,
    labels: { A: "A Breakfast Food", B: "Round", C: "Sweet" },
    tiles: [
      { label: "Fried Egg", correctSlot: "S1", logicNote: "A fried egg is a round breakfast classic, but it is savory, not sweet.", fact: "The color of an egg's yolk depends on the hen's diet; more marigold petals or corn in the feed means a deeper orange yolk." },
      { label: "French Toast", correctSlot: "S2", logicNote: "French toast is a sweet breakfast, but the slices are square or rectangular, not round.", fact: "French toast predates France; a Roman cookbook from the 4th or 5th century already describes bread soaked in milk and fried." },
      { label: "Lollipop", correctSlot: "S3", logicNote: "A lollipop is round and sweet, but nobody calls it breakfast.", fact: "The Tootsie Pop's famous question about how many licks it takes to reach the center has been tested by engineering students, who averaged a few hundred licks." },
      { label: "Pancake", correctSlot: "S4", logicNote: "A pancake is a round, sweet breakfast favorite, especially under a pour of syrup.", fact: "The world's largest pancake, made in England in 1994, measured about 49 feet across and weighed around three tons." },
      { label: "Bacon", correctSlot: null },
      { label: "Wheel", correctSlot: null },
      { label: "Cotton Candy", correctSlot: null },
      { label: "Toothpaste", correctSlot: null }
    ]
  },
  medium: {
    title: "A US State + Borders Another Country + On an Ocean",
    difficultyEstimate: 50,
    labels: { A: "A US State", B: "Borders Another Country", C: "On an Ocean" },
    tiles: [
      { label: "Montana", correctSlot: "S1", logicNote: "Montana is a state that shares a long border with Canada, but it is landlocked, hundreds of miles from any ocean.", fact: "Montana's border with Canada runs about 545 miles, the longest of any state's border with Canada other than Alaska's." },
      { label: "Oregon", correctSlot: "S2", logicNote: "Oregon is a state with a Pacific coastline, but it touches only other states, not another country.", fact: "Oregon's entire 363-mile coastline is public land, thanks to a 1967 law that guaranteed free access to every beach." },
      { label: "Mexico", correctSlot: "S3", logicNote: "Mexico borders the United States and has long Pacific and Gulf coasts, but it is a country, not a US state.", fact: "Mexico has coastlines on both the Pacific Ocean and the Gulf of Mexico, giving it more than 5,000 miles of shoreline." },
      { label: "Maine", correctSlot: "S4", logicNote: "Maine is a state that borders Canada and sits on the Atlantic Ocean.", fact: "Maine is the only state that borders exactly one other state, New Hampshire, and its jagged coastline is longer than California's." },
      { label: "Kansas", correctSlot: null },
      { label: "Tennessee", correctSlot: null },
      { label: "Japan", correctSlot: null },
      { label: "Nepal", correctSlot: null }
    ]
  },
  hard: {
    title: "Spelled Same Backward + A First Name + A Music Artist",
    difficultyEstimate: 37,
    labels: { A: "Spelled Same Backward", B: "A First Name", C: "A Music Artist" },
    tiles: [
      { label: "Otto", correctSlot: "S1", logicNote: "Otto reads the same backward and is a first name, but no famous musician goes by it.", fact: "Otto von Bismarck, the 19th-century German chancellor, introduced the world's first state pension system." },
      { label: "Abba", correctSlot: "S2", logicNote: "ABBA is a palindrome and a legendary pop group, but it is not anyone's first name; it comes from the members' initials.", fact: "ABBA turned down a reported one billion dollar offer to reunite for a tour in 2000." },
      { label: "Elvis", correctSlot: "S3", logicNote: "Elvis is a first name and a music legend, but spelled backward it is sivlE.", fact: "Elvis Presley never performed a concert outside North America, largely because his manager was an illegal immigrant who feared he could not re-enter the country." },
      { label: "Eve", correctSlot: "S4", logicNote: "Eve is a palindrome, a first name, and the Grammy-winning rapper behind Let Me Blow Ya Mind.", fact: "Eve was the first female rapper to top the Billboard 200 with a debut album, in 1999." },
      { label: "Level", correctSlot: null },
      { label: "Kevin", correctSlot: null },
      { label: "Coldplay", correctSlot: null },
      { label: "Faucet", correctSlot: null }
    ]
  }
},
  {
  date: "2026-11-12",
  easy: {
    title: "A Bird + Can Talk + Colorful",
    difficultyEstimate: 82,
    labels: { A: "A Bird", B: "Can Talk", C: "Colorful" },
    tiles: [
      { label: "Starling", correctSlot: "S1", logicNote: "A starling is a bird that can mimic human speech, but its feathers are glossy black, not colorful.", fact: "Mozart kept a pet starling that could whistle the opening of his Piano Concerto No. 17, and he gave it a full funeral when it died." },
      { label: "Peacock", correctSlot: "S2", logicNote: "A peacock is a spectacularly colorful bird, but it only screeches; it cannot talk.", fact: "A peacock's tail feathers have no blue or green pigment at all; the colors come from microscopic structures that bend light." },
      { label: "Clown", correctSlot: "S3", logicNote: "A clown talks and dresses in loud colors, but a clown is a person, not a bird.", fact: "Ringling Bros. ran a Clown College in Florida from 1968 to 1997 that accepted only about 30 students a year out of thousands of applicants." },
      { label: "Parrot", correctSlot: "S4", logicNote: "A parrot is a colorful bird famous for repeating what people say.", fact: "An African grey parrot named Alex learned more than 100 words and could identify colors, shapes, and numbers, and his last words to his trainer were You be good, I love you." },
      { label: "Pigeon", correctSlot: null },
      { label: "Tie-Dye Shirt", correctSlot: null },
      { label: "Radio", correctSlot: null },
      { label: "Brick", correctSlot: null }
    ]
  },
  medium: {
    title: "A National Capital + A Food Is Named for It + In Europe",
    difficultyEstimate: 49,
    labels: { A: "A National Capital", B: "A Food Is Named for It", C: "In Europe" },
    tiles: [
      { label: "Lima", correctSlot: "S1", logicNote: "Lima is the capital of Peru and gave its name to the lima bean, but it is in South America.", fact: "Lima beans take their name from the Peruvian capital, where the beans had been grown for thousands of years before Europeans began exporting them." },
      { label: "Madrid", correctSlot: "S2", logicNote: "Madrid is a European capital, but no food is named after it.", fact: "Madrid is the highest capital city in the European Union, sitting about 2,100 feet above sea level." },
      { label: "Hamburg", correctSlot: "S3", logicNote: "Hamburg is a European city that gave the hamburger its name, but Germany's capital is Berlin.", fact: "German immigrants brought the Hamburg steak to America in the 1800s, and someone eventually put it between two slices of bread." },
      { label: "Brussels", correctSlot: "S4", logicNote: "Brussels is the capital of Belgium, in Europe, and lends its name to Brussels sprouts.", fact: "Brussels sprouts have been grown around Brussels since at least the 1200s, and Belgium is also where the French fry was likely invented." },
      { label: "Tokyo", correctSlot: null },
      { label: "Buffalo", correctSlot: null },
      { label: "Munich", correctSlot: null },
      { label: "Stethoscope", correctSlot: null }
    ]
  },
  hard: {
    title: "A Best Picture Winner + A Musical + Based on Shakespeare",
    difficultyEstimate: 37,
    labels: { A: "A Best Picture Winner", B: "A Musical", C: "Based on Shakespeare" },
    tiles: [
      { label: "Chicago", correctSlot: "S1", logicNote: "Chicago won Best Picture in 2003 and is a musical, but its story comes from a 1920s play about real murder trials, not from Shakespeare.", fact: "Chicago was the first musical to win Best Picture since Oliver! in 1969, a gap of more than three decades." },
      { label: "Hamlet", correctSlot: "S2", logicNote: "Laurence Olivier's Hamlet won Best Picture in 1949 and is obviously Shakespeare, but nobody sings in it.", fact: "Olivier's Hamlet was the first British film to win Best Picture, and Olivier was the first person to direct himself to a Best Actor Oscar, a feat matched only by Roberto Benigni 50 years later." },
      { label: "Kiss Me, Kate", correctSlot: "S3", logicNote: "Kiss Me, Kate is a Cole Porter musical built around The Taming of the Shrew, but the 1953 film never won Best Picture.", fact: "Kiss Me, Kate won the very first Tony Award for Best Musical in 1949." },
      { label: "West Side Story", correctSlot: "S4", logicNote: "West Side Story is a musical retelling of Romeo and Juliet, and the 1961 film won Best Picture.", fact: "The 1961 West Side Story won 10 Oscars, still the most ever for a musical, and Natalie Wood's singing was dubbed by Marni Nixon." },
      { label: "Gladiator", correctSlot: null },
      { label: "Cats", correctSlot: null },
      { label: "10 Things I Hate About You", correctSlot: null },
      { label: "Microscope", correctSlot: null }
    ]
  }
},
  {
  date: "2026-11-11",
  easy: {
    title: "A Flower + Red + Smells Nice",
    difficultyEstimate: 81,
    labels: { A: "A Flower", B: "Red", C: "Smells Nice" },
    tiles: [
      { label: "Poppy", correctSlot: "S1", logicNote: "A poppy is a red flower, but it has almost no scent.", fact: "Red poppies became the symbol of remembrance for fallen soldiers after they bloomed across the battlefields of World War I, which is why they are worn on Veterans Day and Remembrance Day." },
      { label: "Lavender", correctSlot: "S2", logicNote: "Lavender is a flower famous for its scent, but it is purple, not red.", fact: "Lavender's name comes from the Latin word lavare, to wash, because the Romans added it to their baths." },
      { label: "Cherry Pie", correctSlot: "S3", logicNote: "A cherry pie is red and smells wonderful coming out of the oven, but it is a dessert, not a flower.", fact: "Most of the tart cherries used in American cherry pies come from Michigan, which grows about three quarters of the national crop." },
      { label: "Rose", correctSlot: "S4", logicNote: "A rose is a red flower with a famous fragrance.", fact: "It takes roughly 10,000 pounds of rose petals to produce a single pound of rose oil, which is why real rose perfume is so expensive." },
      { label: "Sunflower", correctSlot: null },
      { label: "Stop Sign", correctSlot: null },
      { label: "Fresh Bread", correctSlot: null },
      { label: "Scissors", correctSlot: null }
    ]
  },
  medium: {
    title: "A Computer Term + An Animal + Also a Verb",
    difficultyEstimate: 50,
    labels: { A: "A Computer Term", B: "An Animal", C: "Also a Verb" },
    tiles: [
      { label: "Python", correctSlot: "S1", logicNote: "Python is a popular programming language and a snake, but it is not a verb.", fact: "The Python programming language is named after Monty Python's Flying Circus, not the snake; its creator was a fan of the show." },
      { label: "Crash", correctSlot: "S2", logicNote: "A computer can crash and you can crash a party, but a crash is not an animal.", fact: "The 1988 Morris worm, one of the first major internet crashes, knocked out about 10 percent of all computers connected to the internet at the time." },
      { label: "Hog", correctSlot: "S3", logicNote: "A hog is an animal and you can hog the remote, but hog is not a computer term.", fact: "Pigs are among the smartest domestic animals; in studies they have learned to play simple video games using a joystick with their snouts." },
      { label: "Bug", correctSlot: "S4", logicNote: "A bug is a computer glitch, an insect, and a verb meaning to annoy.", fact: "In 1947, engineers found an actual moth stuck in a relay of the Harvard Mark II computer and taped it into the logbook as the first case of a bug being found." },
      { label: "Laptop", correctSlot: null },
      { label: "Koala", correctSlot: null },
      { label: "Whisper", correctSlot: null },
      { label: "Bucket", correctSlot: null }
    ]
  },
  hard: {
    title: "A Roman Numeral + A Chemical Symbol + A Vitamin",
    difficultyEstimate: 36,
    labels: { A: "A Roman Numeral", B: "A Chemical Symbol", C: "A Vitamin" },
    tiles: [
      { label: "I", correctSlot: "S1", logicNote: "I is the Roman numeral for one and the chemical symbol for iodine, but there is no vitamin I.", fact: "Iodine was discovered by accident in 1811 when a French chemist added too much acid to seaweed ash and saw a violet vapor rise up." },
      { label: "D", correctSlot: "S2", logicNote: "D is the Roman numeral for 500 and the sunshine vitamin, but no element on the periodic table uses D as its symbol.", fact: "Your skin makes vitamin D from sunlight, and in winter people in northern cities like Boston cannot make any at all from November to February." },
      { label: "K", correctSlot: "S3", logicNote: "K is the chemical symbol for potassium and a vitamin needed for blood clotting, but it is not a Roman numeral.", fact: "Vitamin K got its letter from the German word Koagulation, because the Danish scientist who discovered it published in a German journal." },
      { label: "C", correctSlot: "S4", logicNote: "C is the Roman numeral for 100, the chemical symbol for carbon, and the vitamin in orange juice.", fact: "Humans are among the few mammals that cannot make their own vitamin C, which is why sailors on long voyages once came down with scurvy." },
      { label: "M", correctSlot: null },
      { label: "O", correctSlot: null },
      { label: "E", correctSlot: null },
      { label: "Z", correctSlot: null }
    ]
  }
},
  {
  date: "2026-11-10",
  easy: {
    title: "A Bird + Lives Near Water + Has a Long Neck",
    difficultyEstimate: 82,
    labels: { A: "A Bird", B: "Lives Near Water", C: "Has a Long Neck" },
    tiles: [
      { label: "Duck", correctSlot: "S1", logicNote: "A duck is a bird that lives on ponds and lakes, but its neck is short.", fact: "A duck's feathers are so waterproof that its downy under-layer stays completely dry even when the duck dives." },
      { label: "Ostrich", correctSlot: "S2", logicNote: "An ostrich is a long-necked bird, but it lives on dry African savanna, nowhere near the water.", fact: "An ostrich's eye is bigger than its brain, and at about two inches across it is the largest eye of any land animal." },
      { label: "Loch Ness Monster", correctSlot: "S3", logicNote: "The Loch Ness Monster supposedly lives in a lake and is always drawn with a long neck, but it is no bird.", fact: "The famous 1934 Surgeon's Photograph of the Loch Ness Monster was revealed in 1994 to be a toy submarine fitted with a sculpted head." },
      { label: "Swan", correctSlot: "S4", logicNote: "A swan is a long-necked bird that lives on lakes and rivers.", fact: "Swans usually mate for life, and a swan's neck has more vertebrae than a giraffe's, around 24 compared to the giraffe's 7." },
      { label: "Robin", correctSlot: null },
      { label: "Trout", correctSlot: null },
      { label: "Brontosaurus", correctSlot: null },
      { label: "Wristwatch", correctSlot: null }
    ]
  },
  medium: {
    title: "A Kitchen Tool + Also a Verb + Has a Handle",
    difficultyEstimate: 50,
    labels: { A: "A Kitchen Tool", B: "Also a Verb", C: "Has a Handle" },
    tiles: [
      { label: "Scale", correctSlot: "S1", logicNote: "A kitchen scale weighs ingredients and you can scale a recipe up or down, but a scale has no handle.", fact: "Professional bakers weigh flour instead of measuring it by the cup, because a cup of flour can vary by more than an ounce depending on how it is scooped." },
      { label: "Spatula", correctSlot: "S2", logicNote: "A spatula is a kitchen tool with a handle, but there is no verb to spatula.", fact: "The word spatula comes from the Latin for a little broad sword, which is roughly what the flat blade looks like." },
      { label: "Rake", correctSlot: "S3", logicNote: "You can rake leaves and a rake has a long handle, but it belongs in the garden shed, not the kitchen.", fact: "The expression rake in money comes from gambling houses, where the dealer used a small rake to pull chips across the table." },
      { label: "Whisk", correctSlot: "S4", logicNote: "A whisk is a kitchen tool with a handle, and to whisk eggs is a verb.", fact: "A balloon whisk works because its many wires drag air into the liquid, and a copper bowl helps egg whites hold that air even better." },
      { label: "Cutting Board", correctSlot: null },
      { label: "Jump", correctSlot: null },
      { label: "Suitcase", correctSlot: null },
      { label: "Mountain", correctSlot: null }
    ]
  },
  hard: {
    title: "A Famous Ship + Fictional + Sank",
    difficultyEstimate: 38,
    labels: { A: "A Famous Ship", B: "Fictional", C: "Sank" },
    tiles: [
      { label: "Millennium Falcon", correctSlot: "S1", logicNote: "The Millennium Falcon is one of the most famous ships in fiction, but it flies through space and never went to the bottom of anything.", fact: "The Millennium Falcon's round shape came from a last-minute redesign; the original model was reused as the Blockade Runner that opens Star Wars." },
      { label: "Titanic", correctSlot: "S2", logicNote: "The Titanic is a famous ship that sank, but it was all too real.", fact: "The Titanic's wreck was not found until 1985, and it lies in two pieces about 12,500 feet down in the North Atlantic." },
      { label: "Atlantis", correctSlot: "S3", logicNote: "Atlantis is a fictional place that sank beneath the sea, but it was a whole island, not a ship.", fact: "Atlantis comes from just two of Plato's dialogues, written around 360 BC, and no earlier source mentions it at all." },
      { label: "The Pequod", correctSlot: "S4", logicNote: "The Pequod is the famous whaling ship in Moby-Dick, which is fiction, and the white whale sinks it in the final chapter.", fact: "Herman Melville based the sinking of the Pequod on the real whaleship Essex, which was rammed and sunk by a sperm whale in 1820." },
      { label: "Mayflower", correctSlot: null },
      { label: "Hogwarts", correctSlot: null },
      { label: "Compass", correctSlot: null },
      { label: "Iceberg", correctSlot: null }
    ]
  }
},
  {
  date: "2026-11-09",
  easy: {
    title: "A Dairy Product + Yellow + Spreadable",
    difficultyEstimate: 82,
    labels: { A: "A Dairy Product", B: "Yellow", C: "Spreadable" },
    tiles: [
      { label: "American Cheese", correctSlot: "S1", logicNote: "American cheese is a yellow dairy product, but it comes in slices, not something you spread with a knife.", fact: "American cheese is often orange or yellow because of annatto, a natural dye from the seeds of a tropical tree." },
      { label: "Cream Cheese", correctSlot: "S2", logicNote: "Cream cheese is a spreadable dairy product, but it is white.", fact: "Philadelphia cream cheese has never been made in Philadelphia; it was created in upstate New York in 1872 and named for the city's reputation for fine food." },
      { label: "Mustard", correctSlot: "S3", logicNote: "Mustard is yellow and spreadable, but it is made from seeds, not milk.", fact: "The bright yellow of American mustard comes from turmeric, not from the mustard seeds themselves." },
      { label: "Butter", correctSlot: "S4", logicNote: "Butter is a yellow, spreadable dairy product.", fact: "Butter is yellow because of beta-carotene from the grass cows eat, which is why butter from grass-fed cows is a deeper gold." },
      { label: "Milk", correctSlot: null },
      { label: "Taxi Cab", correctSlot: null },
      { label: "Jam", correctSlot: null },
      { label: "Fork", correctSlot: null }
    ]
  },
  medium: {
    title: "A Musical + Based on a Book + Set in Paris",
    difficultyEstimate: 52,
    labels: { A: "A Musical", B: "Based on a Book", C: "Set in Paris" },
    tiles: [
      { label: "Wicked", correctSlot: "S1", logicNote: "Wicked is a musical adapted from Gregory Maguire's novel, but it takes place in the Land of Oz, not Paris.", fact: "Wicked opened on Broadway in 2003 to mixed reviews and no Tony for Best Musical, yet it went on to gross more than a billion dollars." },
      { label: "Moulin Rouge!", correctSlot: "S2", logicNote: "Moulin Rouge! is a musical set in Paris, but its story was an original screenplay, not a book.", fact: "The real Moulin Rouge cabaret opened in Paris in 1889, the same year as the Eiffel Tower, and its red windmill still turns today." },
      { label: "The Da Vinci Code", correctSlot: "S3", logicNote: "The Da Vinci Code is a novel that opens in Paris, but nobody has turned it into a musical.", fact: "The Da Vinci Code has sold more than 80 million copies, and the Louvre saw a surge of visitors asking to see the spots described in the book." },
      { label: "Les Misérables", correctSlot: "S4", logicNote: "Les Misérables is a musical based on Victor Hugo's novel and set in Paris.", fact: "Victor Hugo's novel Les Misérables runs more than 1,400 pages, and the stage musical has been seen by over 130 million people worldwide." },
      { label: "Hamilton", correctSlot: null },
      { label: "The Louvre", correctSlot: null },
      { label: "1984", correctSlot: null },
      { label: "Grease", correctSlot: null }
    ]
  },
  hard: {
    title: "A Novel + Title Is a Character's Name + Written in the 1800s",
    difficultyEstimate: 38,
    labels: { A: "A Novel", B: "Title Is a Character's Name", C: "Written in the 1800s" },
    tiles: [
      { label: "Matilda", correctSlot: "S1", logicNote: "Matilda is a novel named for its heroine, but Roald Dahl wrote it in 1988.", fact: "Roald Dahl wrote Matilda in a garden shed, and his first draft had Matilda as a wicked child before he rewrote her as the hero." },
      { label: "Little Women", correctSlot: "S2", logicNote: "Little Women is an 1868 novel, but its title describes the four March sisters rather than naming one.", fact: "Louisa May Alcott wrote Little Women in about ten weeks, and it sold out its first printing of 2,000 copies in two weeks." },
      { label: "Aida", correctSlot: "S3", logicNote: "Aida is named for its heroine and premiered in 1871, but it is a Verdi opera, not a novel.", fact: "Verdi's Aida premiered in Cairo in 1871, having been commissioned by the ruler of Egypt for the city's new opera house." },
      { label: "Jane Eyre", correctSlot: "S4", logicNote: "Jane Eyre is an 1847 novel whose title is the name of its narrator.", fact: "Charlotte Brontë published Jane Eyre under the pen name Currer Bell, and many early critics assumed the author was a man." },
      { label: "The Hobbit", correctSlot: null },
      { label: "Romeo and Juliet", correctSlot: null },
      { label: "Gettysburg Address", correctSlot: null },
      { label: "Mona Lisa", correctSlot: null }
    ]
  }
},
  {
  date: "2026-11-08",
  easy: {
    title: "A Toy + Round + Bounces",
    difficultyEstimate: 81,
    labels: { A: "A Toy", B: "Round", C: "Bounces" },
    tiles: [
      { label: "Yo-Yo", correctSlot: "S1", logicNote: "A yo-yo is a round toy, but it spins up and down its string rather than bouncing.", fact: "Yo-yos are one of the oldest toys in the world, and a Greek vase from about 440 BC shows a boy playing with one." },
      { label: "Pogo Stick", correctSlot: "S2", logicNote: "A pogo stick is a toy built for bouncing, but it is a long straight pole, not a round object.", fact: "The pogo stick was patented in the United States in 1919, and pogo-jumping fads swept through the 1920s and again in the 1970s." },
      { label: "Car Tire", correctSlot: "S3", logicNote: "A car tire is round and bounces when dropped, but it is a car part, not a toy.", fact: "Tires are black because carbon black is added to the rubber for strength; early tires were off-white, the natural color of rubber." },
      { label: "Beach Ball", correctSlot: "S4", logicNote: "A beach ball is a round toy that bounces.", fact: "The classic six-panel beach ball was introduced in California in 1938, and the panels are typically white alternating with bright colors." },
      { label: "Jigsaw Puzzle", correctSlot: null },
      { label: "Dinner Plate", correctSlot: null },
      { label: "Spring", correctSlot: null },
      { label: "Toothbrush", correctSlot: null }
    ]
  },
  medium: {
    title: "A Sitcom + Set in New York City + One-Word Title",
    difficultyEstimate: 51,
    labels: { A: "A Sitcom", B: "Set in New York City", C: "One-Word Title" },
    tiles: [
      { label: "How I Met Your Mother", correctSlot: "S1", logicNote: "How I Met Your Mother is a sitcom set in Manhattan, but its title runs five words long.", fact: "The bar at the center of How I Met Your Mother, MacLaren's, was named after a production assistant on the show, Carl MacLaren." },
      { label: "Cheers", correctSlot: "S2", logicNote: "Cheers is a one-word sitcom, but its bar is in Boston, not New York.", fact: "The pilot episode of Cheers finished nearly last in the ratings in 1982, yet the show went on to run for eleven seasons." },
      { label: "Ghostbusters", correctSlot: "S3", logicNote: "Ghostbusters is a one-word title set in New York City, but it is a movie, not a sitcom.", fact: "The Ghostbusters firehouse headquarters is a real working fire station in Lower Manhattan, Hook and Ladder Company 8." },
      { label: "Friends", correctSlot: "S4", logicNote: "Friends is a one-word sitcom set in New York City.", fact: "The apartment numbers in Friends were changed from 4 and 5 to 19 and 20 after the first few episodes, because the hallway window showed they were on a high floor." },
      { label: "The Office", correctSlot: null },
      { label: "Jaws", correctSlot: null },
      { label: "Central Park", correctSlot: null },
      { label: "Rocky", correctSlot: null }
    ]
  },
  hard: {
    title: "Can Precede 'Fly' + Can Precede 'Fish' + A Color",
    difficultyEstimate: 33,
    labels: { A: "Can Precede 'Fly'", B: "Can Precede 'Fish'", C: "A Color" },
    tiles: [
      { label: "Blow", correctSlot: "S1", logicNote: "Blowfly and blowfish are both real creatures, but blow is not a color.", fact: "The blowfish, or pufferfish, carries a toxin in its organs that is more than a thousand times deadlier than cyanide, yet trained chefs serve it in Japan as fugu." },
      { label: "Green", correctSlot: "S2", logicNote: "A greenfly is a garden aphid and green is a color, but there is no greenfish.", fact: "Greenflies can give birth to live young that are already pregnant, which is how a single aphid can produce thousands of descendants in a summer." },
      { label: "Gold", correctSlot: "S3", logicNote: "Goldfish is a word and gold is a color, but goldfly is not a thing.", fact: "Goldfish do not have a three-second memory; studies show they can remember things for months and even learn to push levers for food." },
      { label: "White", correctSlot: "S4", logicNote: "Whitefly and whitefish are both real creatures, and white is a color.", fact: "Whitefish is one of the traditional fish used to make gefilte fish, and smoked whitefish is a staple of New York bagel shops." },
      { label: "Sword", correctSlot: null },
      { label: "House", correctSlot: null },
      { label: "Jelly", correctSlot: null },
      { label: "Purple", correctSlot: null }
    ]
  }
},
  {
  date: "2026-11-07",
  easy: {
    title: "A Reptile + Has a Shell + Lives in Water",
    difficultyEstimate: 82,
    labels: { A: "A Reptile", B: "Has a Shell", C: "Lives in Water" },
    tiles: [
      { label: "Tortoise", correctSlot: "S1", logicNote: "A tortoise is a reptile with a shell, but it lives entirely on dry land.", fact: "Giant tortoises can live well past 150 years, and one named Jonathan on the island of St. Helena is thought to be the oldest living land animal." },
      { label: "Crocodile", correctSlot: "S2", logicNote: "A crocodile is a reptile that spends its life in rivers and swamps, but it has tough scales rather than a shell.", fact: "Crocodiles cannot stick out their tongues, because a membrane holds the tongue to the floor of the mouth." },
      { label: "Clam", correctSlot: "S3", logicNote: "A clam has a shell and lives in the water, but it is a mollusk, not a reptile.", fact: "An ocean quahog clam dredged up off Iceland in 2006 was 507 years old, making it the longest-lived animal ever confirmed." },
      { label: "Sea Turtle", correctSlot: "S4", logicNote: "A sea turtle is a reptile with a shell that lives in the ocean.", fact: "Female sea turtles return to lay their eggs on the very same beach where they hatched, sometimes decades earlier and thousands of miles away." },
      { label: "Snail", correctSlot: null },
      { label: "Eel", correctSlot: null },
      { label: "Lizard", correctSlot: null },
      { label: "Helmet", correctSlot: null }
    ]
  },
  medium: {
    title: "A Kind of Bread + Named After a Place + Round",
    difficultyEstimate: 50,
    labels: { A: "A Kind of Bread", B: "Named After a Place", C: "Round" },
    tiles: [
      { label: "Texas Toast", correctSlot: "S1", logicNote: "Texas toast is a bread named for the Lone Star State, but its thick slices are square.", fact: "Texas toast is simply white bread sliced twice as thick as usual, buttered on both sides, and grilled, a style that spread from Texas diners in the 1940s." },
      { label: "Bagel", correctSlot: "S2", logicNote: "A bagel is a round bread, but its name comes from a Yiddish word for ring, not a place.", fact: "Bagels are boiled before they are baked, which is what gives them their shiny, chewy crust." },
      { label: "Belgian Waffle", correctSlot: "S3", logicNote: "A Belgian waffle is round and named after Belgium, but a waffle is a batter cake, not a bread.", fact: "Belgian waffles became famous in America at the 1964 New York World's Fair, where they were sold topped with strawberries and whipped cream." },
      { label: "English Muffin", correctSlot: "S4", logicNote: "An English muffin is a round bread named after England.", fact: "English muffins were invented in New York in 1880 by an English immigrant baker named Samuel Bath Thomas, whose name is still on the package." },
      { label: "Baguette", correctSlot: null },
      { label: "Frisbee", correctSlot: null },
      { label: "Swiss Cheese", correctSlot: null },
      { label: "Lantern", correctSlot: null }
    ]
  },
  hard: {
    title: "An NFL Team Name + A Bird + An MLB Team Name",
    difficultyEstimate: 37,
    labels: { A: "An NFL Team Name", B: "A Bird", C: "An MLB Team Name" },
    tiles: [
      { label: "Eagles", correctSlot: "S1", logicNote: "The Eagles play football in Philadelphia and an eagle is a bird, but no baseball team goes by that name.", fact: "The Philadelphia Eagles were named in 1933 after the blue eagle symbol of the National Recovery Administration, a New Deal program." },
      { label: "Giants", correctSlot: "S2", logicNote: "There are Giants in both the NFL and Major League Baseball, but a giant is not a bird.", fact: "Both Giants teams started in New York; the baseball Giants moved to San Francisco in 1958 while the football Giants stayed put." },
      { label: "Blue Jays", correctSlot: "S3", logicNote: "The Blue Jays play baseball in Toronto and a blue jay is a bird, but there is no NFL team by that name.", fact: "A blue jay's feathers contain no blue pigment at all; the color comes from the way tiny structures in the feathers scatter light." },
      { label: "Cardinals", correctSlot: "S4", logicNote: "The Cardinals are an NFL team in Arizona and an MLB team in St. Louis, and a cardinal is a bird.", fact: "The Arizona Cardinals are the oldest continuously run professional football team in America, with roots going back to a Chicago club founded in 1898." },
      { label: "Penguins", correctSlot: null },
      { label: "Cowboys", correctSlot: null },
      { label: "Dodgers", correctSlot: null },
      { label: "Lakers", correctSlot: null }
    ]
  }
},
  {
  date: "2026-11-06",
  easy: {
    title: "At a Birthday Party + Round + You Can Eat It",
    difficultyEstimate: 83,
    labels: { A: "At a Birthday Party", B: "Round", C: "You Can Eat It" },
    tiles: [
      { label: "Balloon", correctSlot: "S1", logicNote: "Balloons are round and show up at every birthday party, but you definitely cannot eat one.", fact: "The first rubber balloons were made in 1824 by scientist Michael Faraday, who used them to hold hydrogen for experiments." },
      { label: "Pizza Slice", correctSlot: "S2", logicNote: "A pizza slice is party food you can eat, but a slice is a triangle, not a circle.", fact: "Americans eat about 100 acres of pizza every day, which works out to roughly 350 slices a second." },
      { label: "Orange", correctSlot: "S3", logicNote: "An orange is round and edible, but it is not what anyone serves at a birthday party.", fact: "Oranges were originally green when ripe in their native Southeast Asia, and they only turn orange in climates with cool nights." },
      { label: "Cupcake", correctSlot: "S4", logicNote: "A cupcake is round, edible, and a birthday party favorite.", fact: "The name cupcake comes from the 1800s, when the batter was measured by the cup and often baked in actual teacups." },
      { label: "Birthday Card", correctSlot: null },
      { label: "Button", correctSlot: null },
      { label: "Sandwich", correctSlot: null },
      { label: "Scarf", correctSlot: null }
    ]
  },
  medium: {
    title: "Can Precede 'House' + Can Precede 'Dog' + An Animal",
    difficultyEstimate: 51,
    labels: { A: "Can Precede 'House'", B: "Can Precede 'Dog'", C: "An Animal" },
    tiles: [
      { label: "Hot", correctSlot: "S1", logicNote: "Hothouse and hot dog are both familiar, but hot is not an animal.", fact: "Nobody knows for sure who coined the term hot dog, but it was already slang on college campuses by the 1890s." },
      { label: "Hen", correctSlot: "S2", logicNote: "Henhouse is a word and a hen is an animal, but there is no such thing as a hen dog.", fact: "A hen can lay eggs without a rooster around; the rooster is only needed if the eggs are meant to hatch." },
      { label: "Bull", correctSlot: "S3", logicNote: "Bulldog is a word and a bull is an animal, but bullhouse is not a thing.", fact: "Bulls are colorblind to red, so it is the movement of the matador's cape, not its color, that provokes the charge." },
      { label: "Bird", correctSlot: "S4", logicNote: "Birdhouse and bird dog are both real terms, and a bird is an animal.", fact: "A bird dog is a hunting dog trained to find and retrieve game birds, which is why the phrase also means to track something down." },
      { label: "Light", correctSlot: null },
      { label: "Under", correctSlot: null },
      { label: "Goat", correctSlot: null },
      { label: "Tree", correctSlot: null }
    ]
  },
  hard: {
    title: "A Musical Instrument + Also a Verb + Has Strings",
    difficultyEstimate: 37,
    labels: { A: "A Musical Instrument", B: "Also a Verb", C: "Has Strings" },
    tiles: [
      { label: "Drum", correctSlot: "S1", logicNote: "A drum is an instrument and you can drum your fingers, but a drum has a skin, not strings.", fact: "The world's oldest known drums are alligator-skin drums from China that are more than 5,000 years old." },
      { label: "Cello", correctSlot: "S2", logicNote: "A cello is a stringed instrument, but there is no verb to cello.", fact: "The cello is usually the instrument closest in range to the human voice, which is why composers hand it the singing melodies." },
      { label: "Bow", correctSlot: "S3", logicNote: "You can bow to an audience and an archer's bow has a string, but a bow by itself is not a musical instrument.", fact: "The English longbow had a draw weight of over 100 pounds, and skeletons of medieval archers show visibly enlarged left arms from years of practice." },
      { label: "Fiddle", correctSlot: "S4", logicNote: "A fiddle is a stringed instrument, and to fiddle with something is a common verb.", fact: "A fiddle and a violin are the same instrument; the only real difference is the style of music being played on it." },
      { label: "Flute", correctSlot: null },
      { label: "Jog", correctSlot: null },
      { label: "Tea Bag", correctSlot: null },
      { label: "Pencil", correctSlot: null }
    ]
  }
},
  {
  date: "2026-11-05",
  easy: {
    title: "Has Wheels + You Can Ride It + Has a Motor",
    difficultyEstimate: 82,
    labels: { A: "Has Wheels", B: "You Can Ride It", C: "Has a Motor" },
    tiles: [
      { label: "Bicycle", correctSlot: "S1", logicNote: "A bicycle has wheels and you ride it, but your legs are the only engine.", fact: "The first pedal bicycles of the 1860s were nicknamed boneshakers because their iron tires rattled riders over cobblestones." },
      { label: "Remote-Control Car", correctSlot: "S2", logicNote: "A remote-control car has wheels and a little electric motor, but it is far too small for anyone to ride.", fact: "Many hobby-grade remote-control cars can top 60 miles per hour, faster than most real cars are driven in town." },
      { label: "Jet Ski", correctSlot: "S3", logicNote: "A jet ski has a motor and you ride it across the water, but it has no wheels.", fact: "Jet Ski is actually a Kawasaki brand name that became the everyday word for every personal watercraft, much like Kleenex for tissues." },
      { label: "Golf Cart", correctSlot: "S4", logicNote: "A golf cart has wheels, carries riders, and runs on an electric or gas motor.", fact: "In some Florida and Arizona retirement communities, golf carts are street-legal and outnumber cars on the local roads." },
      { label: "Horse", correctSlot: null },
      { label: "Blender", correctSlot: null },
      { label: "Sled", correctSlot: null },
      { label: "Teapot", correctSlot: null }
    ]
  },
  medium: {
    title: "Can Follow 'Snow' + Can Follow 'Sand' + Can Follow 'Wind'",
    difficultyEstimate: 50,
    labels: { A: "Can Follow 'Snow'", B: "Can Follow 'Sand'", C: "Can Follow 'Wind'" },
    tiles: [
      { label: "Bank", correctSlot: "S1", logicNote: "Snowbank and sandbank are both real words, but there is no such thing as a windbank.", fact: "A sandbank can appear and vanish with the tides, which is why old sea charts marked them as one of a sailor's greatest dangers." },
      { label: "Fall", correctSlot: "S2", logicNote: "Snowfall and windfall both work, but sandfall is not a word.", fact: "The word windfall originally meant fruit or wood blown down by the wind, which peasants were allowed to keep without paying the landowner." },
      { label: "Bag", correctSlot: "S3", logicNote: "Sandbag and windbag are both words, but nobody talks about a snowbag.", fact: "Sandbags have been used to hold back floods since at least the 1700s, and a single bag of wet sand can weigh more than 40 pounds." },
      { label: "Storm", correctSlot: "S4", logicNote: "Snowstorm, sandstorm, and windstorm are all common words.", fact: "A big Saharan sandstorm can carry dust all the way across the Atlantic Ocean, feeding nutrients to the Amazon rainforest." },
      { label: "Castle", correctSlot: null },
      { label: "Plow", correctSlot: null },
      { label: "Mill", correctSlot: null },
      { label: "Shield", correctSlot: null }
    ]
  },
  hard: {
    title: "A Board Game + Played With Dice + Over 100 Years Old",
    difficultyEstimate: 37,
    labels: { A: "A Board Game", B: "Played With Dice", C: "Over 100 Years Old" },
    tiles: [
      { label: "Risk", correctSlot: "S1", logicNote: "Risk is a board game decided by rolling dice, but it only dates to the late 1950s.", fact: "Risk was invented by French filmmaker Albert Lamorisse, who also directed the Oscar-winning short film The Red Balloon." },
      { label: "Checkers", correctSlot: "S2", logicNote: "Checkers is a board game that goes back thousands of years, but it never uses dice.", fact: "A checkers program called Chinook became the first computer to win a human world championship in any game, back in 1994." },
      { label: "Craps", correctSlot: "S3", logicNote: "Craps is a dice game with roots in the early 1800s, but it is played on a table layout, not a board game.", fact: "Craps grew out of an old English dice game called Hazard and was popularized in New Orleans in the early 19th century." },
      { label: "Backgammon", correctSlot: "S4", logicNote: "Backgammon is a board game, every move depends on dice, and versions of it are about 5,000 years old.", fact: "A board game nearly identical to backgammon was found in the ancient city of Ur in modern Iraq, dating to around 2600 BC." },
      { label: "Poker", correctSlot: null },
      { label: "Sudoku", correctSlot: null },
      { label: "Dominoes", correctSlot: null },
      { label: "Yahtzee", correctSlot: null }
    ]
  }
},
  {
  date: "2026-11-04",
  easy: {
    title: "A Vegetable + Green + Grows on a Vine",
    difficultyEstimate: 82,
    labels: { A: "A Vegetable", B: "Green", C: "Grows on a Vine" },
    tiles: [
      { label: "Broccoli", correctSlot: "S1", logicNote: "Broccoli is a green vegetable, but it grows on a thick upright stalk, not a vine.", fact: "The part of broccoli we eat is actually a cluster of hundreds of tiny unopened flower buds." },
      { label: "Butternut Squash", correctSlot: "S2", logicNote: "Butternut squash is a vegetable that grows on a sprawling vine, but it is tan on the outside and orange inside, not green.", fact: "Butternut squash is a fairly modern vegetable, bred in Massachusetts in the 1940s by a farmer who wanted a squash that was easier to peel." },
      { label: "Ivy", correctSlot: "S3", logicNote: "Ivy is a green plant that grows as a vine, but it is not something you would put on your dinner plate.", fact: "English ivy clings to walls with tiny root-like hairs that release a natural glue, which is why it can damage old brickwork." },
      { label: "Cucumber", correctSlot: "S4", logicNote: "A cucumber is a green vegetable that grows on a vine.", fact: "Cucumbers are about 95 percent water and belong to the same plant family as pumpkins, watermelons, and zucchini." },
      { label: "Radish", correctSlot: null },
      { label: "Emerald", correctSlot: null },
      { label: "Purple Grapes", correctSlot: null },
      { label: "Doorknob", correctSlot: null }
    ]
  },
  medium: {
    title: "Called a Nut + Grows on a Tree + Made Into a Spread",
    difficultyEstimate: 50,
    labels: { A: "Called a Nut", B: "Grows on a Tree", C: "Made Into a Spread" },
    tiles: [
      { label: "Walnut", correctSlot: "S1", logicNote: "A walnut is a nut that grows on a tree, but nobody buys a jar of walnut butter at the grocery store.", fact: "The wrinkled walnut looks so much like a brain that ancient doctors prescribed it for headaches." },
      { label: "Peanut", correctSlot: "S2", logicNote: "Peanuts are called nuts and are famously made into peanut butter, but they are legumes that grow underground, not on a tree.", fact: "It takes about 540 peanuts to make one 12-ounce jar of peanut butter." },
      { label: "Cocoa Bean", correctSlot: "S3", logicNote: "Cocoa beans grow on trees and are made into chocolate spread, but a cocoa bean is a seed, never called a nut.", fact: "Cocoa pods grow directly out of the trunk and thick branches of the tree, not from the tips of twigs like most fruit." },
      { label: "Almond", correctSlot: "S4", logicNote: "Almonds are called nuts, grow on trees, and are made into almond butter.", fact: "About 80 percent of the world's almonds are grown in California, and the orchards need more than a million beehives trucked in each spring to pollinate them." },
      { label: "Cherry Blossom", correctSlot: null },
      { label: "Sunflower Seed", correctSlot: null },
      { label: "Chickpea", correctSlot: null },
      { label: "Bowling Pin", correctSlot: null }
    ]
  },
  hard: {
    title: "A US State + Named After a Person + Has an Ocean Coastline",
    difficultyEstimate: 38,
    labels: { A: "A US State", B: "Named After a Person", C: "Has an Ocean Coastline" },
    tiles: [
      { label: "Pennsylvania", correctSlot: "S1", logicNote: "Pennsylvania is a state named after William Penn's family, but it is landlocked apart from a stretch of Lake Erie, which is not an ocean.", fact: "William Penn wanted to call his colony just 'Sylvania,' Latin for woods, but King Charles II insisted on adding 'Penn' to honor Penn's father." },
      { label: "California", correctSlot: "S2", logicNote: "California is a state with a long Pacific coastline, but it is named after a mythical island in a 16th-century Spanish novel, not a real person.", fact: "California's economy is so large that, if it were a country, it would rank among the five biggest in the world." },
      { label: "Charleston", correctSlot: "S3", logicNote: "Charleston is named after King Charles II and sits on the Atlantic coast, but it is a city in South Carolina, not a state.", fact: "The first shots of the Civil War were fired at Fort Sumter in Charleston Harbor in April 1861." },
      { label: "Washington", correctSlot: "S4", logicNote: "Washington is a state named after George Washington with a Pacific Ocean coastline.", fact: "Washington is the only US state named after a president, and it was nearly named Columbia instead." },
      { label: "Nevada", correctSlot: null },
      { label: "Mount Everest", correctSlot: null },
      { label: "Miami", correctSlot: null },
      { label: "Doorbell", correctSlot: null }
    ]
  }
},
  {
  date: "2026-11-03",
  easy: {
    title: "Sweet + White + Cold",
    difficultyEstimate: 84,
    labels: { A: "Sweet", B: "White", C: "Cold" },
    tiles: [
      { label: "Wedding Cake", correctSlot: "S1", logicNote: "A wedding cake is sweet and traditionally white, but it is served at room temperature, not cold.", fact: "Queen Victoria's 1840 wedding cake helped make white icing fashionable, which is why it is still called royal icing." },
      { label: "Popsicle", correctSlot: "S2", logicNote: "A popsicle is sweet and cold, but it comes in bright colors like cherry red and grape purple, not white.", fact: "The Popsicle was invented by accident in 1905 by an 11-year-old who left a cup of soda with a stirring stick outside on a freezing night." },
      { label: "Polar Bear", correctSlot: "S3", logicNote: "A polar bear is white and lives in the cold, but it is a predator, not a sweet treat.", fact: "A polar bear's fur is not actually white; each hair is hollow and clear, and its skin underneath is black." },
      { label: "Vanilla Ice Cream", correctSlot: "S4", logicNote: "Vanilla ice cream is sweet, white, and served cold.", fact: "Vanilla is still the best-selling ice cream flavor in America, and the vanilla orchid is the only orchid that produces an edible fruit." },
      { label: "Honey", correctSlot: null },
      { label: "Paper", correctSlot: null },
      { label: "Icicle", correctSlot: null },
      { label: "Lawn Mower", correctSlot: null }
    ]
  },
  medium: {
    title: "Can Precede 'Ball' + Can Precede 'Board' + A Body Part",
    difficultyEstimate: 49,
    labels: { A: "Can Precede 'Ball'", B: "Can Precede 'Board'", C: "A Body Part" },
    tiles: [
      { label: "Snow", correctSlot: "S1", logicNote: "Snowball and snowboard are both words, but snow is not a body part.", fact: "The largest snowball fight on record involved more than 7,600 people in Saskatoon, Canada, in 2016." },
      { label: "Eye", correctSlot: "S2", logicNote: "Eyeball is a word and the eye is a body part, but there is no such thing as an eyeboard.", fact: "The human eye can distinguish roughly 10 million different colors." },
      { label: "Head", correctSlot: "S3", logicNote: "Headboard is a word and the head is a body part, but there is no such thing as a headball.", fact: "The human head weighs about 10 to 11 pounds, roughly the same as a bowling ball." },
      { label: "Foot", correctSlot: "S4", logicNote: "Football and footboard are both words, and the foot is a body part.", fact: "The foot was a unit of measure long before it was standardized; the modern 12-inch foot was fixed by international agreement in 1959 at exactly 0.3048 meters." },
      { label: "Meat", correctSlot: null },
      { label: "Dash", correctSlot: null },
      { label: "Nose", correctSlot: null },
      { label: "Lamp", correctSlot: null }
    ]
  },
  hard: {
    title: "A Country + Also a First Name + Landlocked",
    difficultyEstimate: 38,
    labels: { A: "A Country", B: "Also a First Name", C: "Landlocked" },
    tiles: [
      { label: "Jordan", correctSlot: "S1", logicNote: "Jordan is a country and a common first name, but it is not landlocked; it touches the Red Sea at the port of Aqaba.", fact: "Jordan's entire coastline is only about 16 miles long, all of it on the Gulf of Aqaba." },
      { label: "Mongolia", correctSlot: "S2", logicNote: "Mongolia is a landlocked country, but nobody names a baby Mongolia.", fact: "Mongolia is the most sparsely populated country in the world, with about five people per square mile." },
      { label: "Florence", correctSlot: "S3", logicNote: "Florence is a first name and an inland city with no coastline, but it is a city in Italy, not a country.", fact: "Florence Nightingale was named after the city where she was born in 1820, and the name became hugely popular because of her." },
      { label: "Chad", correctSlot: "S4", logicNote: "Chad is a landlocked country in central Africa and a common first name.", fact: "Chad is named after Lake Chad, which has shrunk by roughly 90 percent since the 1960s." },
      { label: "Nebraska", correctSlot: null },
      { label: "Peru", correctSlot: null },
      { label: "Brooklyn", correctSlot: null },
      { label: "Hockey Puck", correctSlot: null }
    ]
  }
},
  {
  date: "2026-11-02",
  easy: {
    title: "Has Strings + Made of Wood + A Toy",
    difficultyEstimate: 81,
    labels: { A: "Has Strings", B: "Made of Wood", C: "A Toy" },
    tiles: [
      { label: "Cello", correctSlot: "S1", logicNote: "A cello has strings and is made of wood, but it is a serious instrument, not a toy.", fact: "Yo-Yo Ma's main cello, made in Venice in 1733, is nicknamed 'Petunia' after a student suggested the name." },
      { label: "Kite", correctSlot: "S2", logicNote: "A kite is a toy on a string, but it is made of fabric or plastic stretched over a light frame, not wood.", fact: "Kites were invented in China more than 2,000 years ago, and the earliest ones were made of silk and bamboo." },
      { label: "Jenga", correctSlot: "S3", logicNote: "Jenga is a toy made of wood blocks, but there is not a string in sight.", fact: "Jenga was created by Leslie Scott, who grew up in Africa, and its name comes from the Swahili word for 'build.'" },
      { label: "Marionette", correctSlot: "S4", logicNote: "A marionette is a wooden toy puppet worked by strings.", fact: "The word marionette comes from French for 'little Mary,' because the earliest string puppets were used to act out Bible stories in church." },
      { label: "Tennis Racket", correctSlot: null },
      { label: "Picnic Table", correctSlot: null },
      { label: "Rubber Duck", correctSlot: null },
      { label: "Thermometer", correctSlot: null }
    ]
  },
  medium: {
    title: "A Cheese + Named After a Place + Italian",
    difficultyEstimate: 52,
    labels: { A: "A Cheese", B: "Named After a Place", C: "Italian" },
    tiles: [
      { label: "Cheddar", correctSlot: "S1", logicNote: "Cheddar is a cheese named after the village of Cheddar in England, so it is not Italian.", fact: "Cheddar was first made in the caves of Cheddar Gorge in Somerset, England, in the 1100s." },
      { label: "Mozzarella", correctSlot: "S2", logicNote: "Mozzarella is an Italian cheese, but its name comes from the Italian word for 'cut off,' not from a place.", fact: "Traditional mozzarella di bufala is made from the milk of water buffalo, not cows." },
      { label: "Bologna", correctSlot: "S3", logicNote: "Bologna is an Italian food named after the city of Bologna, but it is a sausage, not a cheese.", fact: "The sausage Americans call bologna is a descendant of mortadella, which was so prized in Bologna that a 1661 decree by the city's cardinal set strict rules for how it had to be made." },
      { label: "Parmesan", correctSlot: "S4", logicNote: "Parmesan is an Italian cheese named after the city of Parma.", fact: "Wheels of Parmigiano-Reggiano are so valuable that some Italian banks accept them as collateral for loans." },
      { label: "Feta", correctSlot: null },
      { label: "Lasagna", correctSlot: null },
      { label: "Hamburger", correctSlot: null },
      { label: "Sneaker", correctSlot: null }
    ]
  },
  hard: {
    title: "Assassinated + A US President + Has a Memorial in D.C.",
    difficultyEstimate: 36,
    labels: { A: "Assassinated", B: "A US President", C: "Has a Memorial in D.C." },
    tiles: [
      { label: "William McKinley", correctSlot: "S1", logicNote: "William McKinley was a president who was assassinated in 1901, but Washington has no McKinley Memorial.", fact: "It was McKinley's assassination that led the Secret Service to take on full-time protection of the president." },
      { label: "Martin Luther King Jr.", correctSlot: "S2", logicNote: "Martin Luther King Jr. was assassinated and has a memorial on the National Mall, but he was never president.", fact: "The MLK Memorial's 30-foot statue is called the Stone of Hope, a phrase from his 'I Have a Dream' speech." },
      { label: "Thomas Jefferson", correctSlot: "S3", logicNote: "Thomas Jefferson was a president with a memorial in Washington, but he died peacefully at home on July 4, 1826.", fact: "Jefferson and John Adams both died on July 4, 1826, the 50th anniversary of the Declaration of Independence." },
      { label: "Abraham Lincoln", correctSlot: "S4", logicNote: "Abraham Lincoln was a president, was assassinated, and has the most famous memorial in Washington.", fact: "The Lincoln Memorial's statue would stand about 28 feet tall if Lincoln rose from his chair." },
      { label: "Julius Caesar", correctSlot: null },
      { label: "Amelia Earhart", correctSlot: null },
      { label: "Jimmy Carter", correctSlot: null },
      { label: "Hot Air Balloon", correctSlot: null }
    ]
  }
},
  {
  date: "2026-11-01",
  easy: {
    title: "A Fruit + Red + Grows on a Tree",
    difficultyEstimate: 82,
    labels: { A: "A Fruit", B: "Red", C: "Grows on a Tree" },
    tiles: [
      { label: "Strawberry", correctSlot: "S1", logicNote: "A strawberry is a red fruit, but it grows on a low plant near the ground, not on a tree.", fact: "Strawberries are the only common fruit that wear their seeds on the outside, about 200 per berry." },
      { label: "Lemon", correctSlot: "S2", logicNote: "A lemon is a fruit that grows on a tree, but it is yellow, not red.", fact: "A single lemon tree can produce around 600 pounds of lemons in a year." },
      { label: "Maple Leaf", correctSlot: "S3", logicNote: "A maple leaf turns red in the fall and grows on a tree, but it is a leaf, not a fruit.", fact: "A red maple leaf has been on Canada's flag only since 1965; before that the country flew a version of the British Red Ensign." },
      { label: "Pomegranate", correctSlot: "S4", logicNote: "A pomegranate is a red fruit that grows on a tree.", fact: "A single pomegranate can hold more than 600 juicy seeds, called arils." },
      { label: "Fire Truck", correctSlot: null },
      { label: "Carrot", correctSlot: null },
      { label: "Pine Cone", correctSlot: null },
      { label: "Corn", correctSlot: null }
    ]
  },
  medium: {
    title: "A Pixar Movie + One-Word Title + Hero Isn't Human",
    difficultyEstimate: 51,
    labels: { A: "A Pixar Movie", B: "One-Word Title", C: "Hero Isn't Human" },
    tiles: [
      { label: "Up", correctSlot: "S1", logicNote: "Up is a Pixar movie with a one-word title, but its hero, Carl Fredricksen, is a very human 78-year-old.", fact: "Up was the first animated film ever chosen to open the Cannes Film Festival." },
      { label: "Finding Nemo", correctSlot: "S2", logicNote: "Finding Nemo is a Pixar movie about a clownfish, but its title is two words.", fact: "After Finding Nemo came out, demand for pet clownfish jumped so much that it put pressure on wild reef populations." },
      { label: "Bambi", correctSlot: "S3", logicNote: "Bambi is a one-word title about a deer, but it is a 1942 Disney film made long before Pixar existed.", fact: "Walt Disney's animators studied two live fawns kept at the studio so they could draw Bambi's movements accurately." },
      { label: "Cars", correctSlot: "S4", logicNote: "Cars is a Pixar movie with a one-word title whose hero, Lightning McQueen, is a race car.", fact: "Lightning McQueen's number 95 honors 1995, the year Pixar released Toy Story." },
      { label: "Frozen", correctSlot: null },
      { label: "Kung Fu Panda", correctSlot: null },
      { label: "The Incredibles", correctSlot: null },
      { label: "Casablanca", correctSlot: null }
    ]
  },
  hard: {
    title: "A US State Capital + A President's Last Name + A Popular First Name",
    difficultyEstimate: 33,
    labels: { A: "A US State Capital", B: "A President's Last Name", C: "A Popular First Name" },
    tiles: [
      { label: "Jefferson City", correctSlot: "S1", logicNote: "Jefferson City is Missouri's capital and carries President Jefferson's last name, but nobody is named Jefferson City.", fact: "Jefferson City is one of only four state capitals that is not served by an interstate highway." },
      { label: "Austin", correctSlot: "S2", logicNote: "Austin is the capital of Texas and a popular first name, but there has never been a President Austin.", fact: "Austin is named for Stephen F. Austin, the 'Father of Texas,' and it was briefly the capital of an independent nation, the Republic of Texas." },
      { label: "Tyler", correctSlot: "S3", logicNote: "Tyler is a popular first name and the last name of President John Tyler, but no state capital is named Tyler.", fact: "John Tyler, born in 1790, still had a living grandson as recently as 2020, thanks to two generations of very late fatherhood." },
      { label: "Madison", correctSlot: "S4", logicNote: "Madison is Wisconsin's capital, President James Madison's last name, and one of the most popular girls' names of the past 30 years.", fact: "Madison was almost never used as a girl's name until the 1984 movie Splash, in which a mermaid names herself after Madison Avenue." },
      { label: "Franklin", correctSlot: null },
      { label: "Denver", correctSlot: null },
      { label: "Cleveland", correctSlot: null },
      { label: "Charlotte", correctSlot: null }
    ]
  }
},
  {
  date: "2026-10-31",
  theme: "Halloween Week",
  easy: {
    title: "Striped + An Animal + Black and White",
    difficultyEstimate: 83,
    labels: { A: "Striped", B: "An Animal", C: "Black and White" },
    tiles: [
      { label: "Tiger", correctSlot: "S1", logicNote: "A tiger is a striped animal, but its stripes are black on orange, not black and white.", fact: "No two tigers have the same stripe pattern, and the stripes are on the skin as well as the fur." },
      { label: "Crosswalk", correctSlot: "S2", logicNote: "A crosswalk is painted in black and white stripes, but it is part of the road, not an animal.", fact: "The striped crosswalk is called a zebra crossing in Britain, and the one the Beatles walked across on the Abbey Road cover is now a protected landmark." },
      { label: "Panda", correctSlot: "S3", logicNote: "A panda is a black and white animal, but it comes in patches, not stripes.", fact: "A giant panda spends up to 14 hours a day eating bamboo, which makes up about 99 percent of its diet." },
      { label: "Skunk", correctSlot: "S4", logicNote: "A skunk is a black and white animal with stripes down its back.", fact: "A skunk can spray its scent accurately at a target up to about 10 feet away, and the smell can be noticed a mile downwind." },
      { label: "Barber Pole", correctSlot: null },
      { label: "Kangaroo", correctSlot: null },
      { label: "Chessboard", correctSlot: null },
      { label: "Pumpkin Pie", correctSlot: null }
    ]
  },
  medium: {
    title: "Can Follow 'Black' + Can Follow 'Night' + Can Follow 'Sun'",
    difficultyEstimate: 50,
    labels: { A: "Can Follow 'Black'", B: "Can Follow 'Night'", C: "Can Follow 'Sun'" },
    tiles: [
      { label: "Hawk", correctSlot: "S1", logicNote: "Blackhawk and nighthawk are both words, but there is no such thing as a sunhawk.", fact: "The Black Hawk helicopter is named after Black Hawk, a Sauk war leader who fought the United States in 1832." },
      { label: "Belt", correctSlot: "S2", logicNote: "Black belt and Sun Belt are both familiar terms, but nobody wears a night belt.", fact: "The Sun Belt, the warm stretch of states from Florida to California, got its name from a 1969 book about American politics." },
      { label: "Shade", correctSlot: "S3", logicNote: "Nightshade and sunshade are both words, but there is no such thing as a blackshade.", fact: "Tomatoes, potatoes, and eggplants all belong to the nightshade family, and Europeans once feared tomatoes were poisonous because of the relation." },
      { label: "Light", correctSlot: "S4", logicNote: "Blacklight, nightlight, and sunlight are all words.", fact: "Sunlight takes about eight minutes and twenty seconds to travel from the Sun to the Earth." },
      { label: "Mare", correctSlot: null },
      { label: "Hole", correctSlot: null },
      { label: "Flower", correctSlot: null },
      { label: "Violin", correctSlot: null }
    ]
  },
  hard: {
    title: "Horror Movie Villain + Wears a Mask + Carries a Blade",
    difficultyEstimate: 37,
    labels: { A: "Horror Movie Villain", B: "Wears a Mask", C: "Carries a Blade" },
    tiles: [
      { label: "Hannibal Lecter", correctSlot: "S1", logicNote: "Hannibal Lecter is a horror villain famous for his muzzle-like mask, but his weapon is his teeth, not a blade.", fact: "Anthony Hopkins won the Best Actor Oscar for The Silence of the Lambs with only about 16 minutes of screen time." },
      { label: "Freddy Krueger", correctSlot: "S2", logicNote: "Freddy Krueger is a horror villain who carries blades on his glove, but he shows his scarred face with no mask.", fact: "Wes Craven named Freddy Krueger after a boy who bullied him in school." },
      { label: "Darth Vader", correctSlot: "S3", logicNote: "Darth Vader wears a mask and carries a lightsaber blade, but Star Wars is science fiction, not horror.", fact: "Darth Vader was played by bodybuilder David Prowse, voiced by James Earl Jones, and unmasked as actor Sebastian Shaw, three different men in one role." },
      { label: "Michael Myers", correctSlot: "S4", logicNote: "Michael Myers of Halloween is a horror villain who wears a mask and carries a kitchen knife.", fact: "Michael Myers's mask in the original Halloween was a Captain Kirk mask bought for about two dollars and spray-painted white." },
      { label: "Pennywise", correctSlot: null },
      { label: "The Lone Ranger", correctSlot: null },
      { label: "Edward Scissorhands", correctSlot: null },
      { label: "Jack Skellington", correctSlot: null }
    ]
  }
},
  {
  date: "2026-10-30",
  theme: "Halloween Week",
  easy: {
    title: "Black + An Animal + Has Wings",
    difficultyEstimate: 83,
    labels: { A: "Black", B: "An Animal", C: "Has Wings" },
    tiles: [
      { label: "Panther", correctSlot: "S1", logicNote: "A panther is a black animal, but it has four legs and no wings.", fact: "A black panther is not its own species; it is simply a leopard or jaguar with extra dark pigment, and its spots are still faintly visible." },
      { label: "Stealth Bomber", correctSlot: "S2", logicNote: "A stealth bomber is black and has wings, but it is a machine, not an animal.", fact: "The B-2 stealth bomber has a wingspan of 172 feet, yet on radar it appears about the size of a bird." },
      { label: "Flamingo", correctSlot: "S3", logicNote: "A flamingo is an animal with wings, but it is pink, not black.", fact: "Flamingos are born gray and turn pink from pigments in the shrimp and algae they eat." },
      { label: "Crow", correctSlot: "S4", logicNote: "A crow is a black animal with wings.", fact: "Crows can recognize individual human faces and will hold a grudge for years against a person who has bothered them." },
      { label: "Coal", correctSlot: null },
      { label: "Goldfish", correctSlot: null },
      { label: "Airplane", correctSlot: null },
      { label: "Marshmallow", correctSlot: null }
    ]
  },
  medium: {
    title: "You Carve It + Made of Wood + Has a Face",
    difficultyEstimate: 52,
    labels: { A: "You Carve It", B: "Made of Wood", C: "Has a Face" },
    tiles: [
      { label: "Canoe", correctSlot: "S1", logicNote: "A traditional dugout canoe is carved from a single log of wood, but it has no face.", fact: "The oldest boat ever found is a dugout canoe from the Netherlands that is about 10,000 years old." },
      { label: "Jack-o'-Lantern", correctSlot: "S2", logicNote: "A jack-o'-lantern is carved and has a face, but it is made from a pumpkin, not wood.", fact: "The first jack-o'-lanterns in Ireland and Scotland were carved from turnips; pumpkins took over once the tradition reached America." },
      { label: "Grandfather Clock", correctSlot: "S3", logicNote: "A grandfather clock is made of wood and has a face, a clock face, but it is built by a cabinetmaker, not carved.", fact: "Tall pendulum clocks were simply called longcase clocks until an 1876 song, 'My Grandfather's Clock,' gave them their nickname." },
      { label: "Totem Pole", correctSlot: "S4", logicNote: "A totem pole is carved from a wooden log and is covered in faces.", fact: "Totem poles are carved by Indigenous peoples of the Pacific Northwest, usually from western red cedar, and some stand more than 100 feet tall." },
      { label: "Turkey", correctSlot: null },
      { label: "Firewood", correctSlot: null },
      { label: "Emoji", correctSlot: null },
      { label: "Trampoline", correctSlot: null }
    ]
  },
  hard: {
    title: "Classic Movie Monster + From a 19th-Century Novel + Changes Form",
    difficultyEstimate: 37,
    labels: { A: "Classic Movie Monster", B: "From a 19th-Century Novel", C: "Changes Form" },
    tiles: [
      { label: "Frankenstein", correctSlot: "S1", logicNote: "Frankenstein, or strictly the creature Dr. Frankenstein builds, is a classic movie monster from Mary Shelley's 1818 novel, but once he is built, he stays exactly as he is.", fact: "Mary Shelley began writing Frankenstein at age 18 during a rainy summer ghost-story contest with Lord Byron and Percy Shelley in 1816." },
      { label: "The Wolf Man", correctSlot: "S2", logicNote: "The Wolf Man is a classic movie monster who changes form under the full moon, but he was invented for a 1941 film, not a novel.", fact: "The 1941 film The Wolf Man invented much of the werewolf lore we take for granted, including the idea that only silver can kill one." },
      { label: "Pinocchio", correctSlot: "S3", logicNote: "Pinocchio comes from an 1883 novel and changes form, sprouting donkey ears and finally becoming a real boy, but he is no movie monster.", fact: "In Carlo Collodi's original story, Pinocchio squashes the talking cricket with a mallet in the first few chapters." },
      { label: "Dracula", correctSlot: "S4", logicNote: "Dracula is a classic movie monster from Bram Stoker's 1897 novel who changes form into a bat, a wolf, and even mist.", fact: "Bela Lugosi, who played Dracula in the 1931 film, was buried wearing one of his Dracula capes." },
      { label: "Godzilla", correctSlot: null },
      { label: "Pride and Prejudice", correctSlot: null },
      { label: "Caterpillar", correctSlot: null },
      { label: "Haunted House", correctSlot: null }
    ]
  }
},
  {
  date: "2026-10-29",
  theme: "Halloween Week",
  easy: {
    title: "Orange + You Can Eat It + Round",
    difficultyEstimate: 82,
    labels: { A: "Orange", B: "You Can Eat It", C: "Round" },
    tiles: [
      { label: "Candy Corn", correctSlot: "S1", logicNote: "Candy corn is orange and you can eat it, but each piece is a little triangle, not round.", fact: "Candy corn has been made since the 1880s, and its three colored stripes were originally poured by hand, one layer at a time." },
      { label: "Basketball", correctSlot: "S2", logicNote: "A basketball is orange and round, but you would not want to eat one.", fact: "Basketballs were brown until the late 1950s, when coach Tony Hinkle pushed for an orange ball that players and fans could see more easily." },
      { label: "Blueberry", correctSlot: "S3", logicNote: "A blueberry is round and you can eat it, but it is blue, not orange.", fact: "Blueberries are one of the few foods that are naturally blue, and the United States grows more of them than any other country." },
      { label: "Clementine", correctSlot: "S4", logicNote: "A clementine is orange, round, and perfectly good to eat.", fact: "Clementines are usually seedless because they are grown far from other citrus trees, which keeps the blossoms from being cross-pollinated." },
      { label: "Traffic Cone", correctSlot: null },
      { label: "Celery", correctSlot: null },
      { label: "Soccer Ball", correctSlot: null },
      { label: "Broomstick", correctSlot: null }
    ]
  },
  medium: {
    title: "Wears a Mask + Fictional + A Hero",
    difficultyEstimate: 50,
    labels: { A: "Wears a Mask", B: "Fictional", C: "A Hero" },
    tiles: [
      { label: "Jason Voorhees", correctSlot: "S1", logicNote: "Jason Voorhees is a fictional character who wears a hockey mask, but he is the villain of Friday the 13th, not a hero.", fact: "Jason did not pick up his famous hockey mask until the third Friday the 13th film in 1982; before that he wore a burlap sack." },
      { label: "Firefighter", correctSlot: "S2", logicNote: "A firefighter wears a breathing mask and is a real-life hero, but there is nothing fictional about the job.", fact: "Benjamin Franklin helped found one of America's first volunteer fire companies in Philadelphia in 1736." },
      { label: "Harry Potter", correctSlot: "S3", logicNote: "Harry Potter is a fictional hero, but he fights with a wand and glasses, never a mask.", fact: "J.K. Rowling has said the idea for Harry Potter came to her fully formed on a delayed train from Manchester to London in 1990." },
      { label: "Zorro", correctSlot: "S4", logicNote: "Zorro is a fictional hero who hides his face behind a black mask.", fact: "Zorro first appeared in a 1919 magazine serial, and his masked double life helped inspire the creation of Batman two decades later." },
      { label: "Hockey Goalie", correctSlot: null },
      { label: "Rosa Parks", correctSlot: null },
      { label: "Captain Hook", correctSlot: null },
      { label: "Garden Gnome", correctSlot: null }
    ]
  },
  hard: {
    title: "Has Fangs + Venomous + Nocturnal",
    difficultyEstimate: 36,
    labels: { A: "Has Fangs", B: "Venomous", C: "Nocturnal" },
    tiles: [
      { label: "King Cobra", correctSlot: "S1", logicNote: "A king cobra has fangs and a venomous bite, but it hunts by day, so it is not nocturnal.", fact: "The king cobra is the longest venomous snake in the world and is the only snake known to build a nest for its eggs." },
      { label: "Vampire", correctSlot: "S2", logicNote: "A vampire has fangs and only comes out at night, but its bite is not venomous; it just drinks your blood.", fact: "Bram Stoker's Dracula never actually turns to dust in sunlight in the novel; that weakness was invented by the 1922 silent film Nosferatu." },
      { label: "Scorpion", correctSlot: "S3", logicNote: "A scorpion is venomous and nocturnal, but its venom comes from a tail stinger, not fangs.", fact: "Scorpions glow blue-green under ultraviolet light, which is how researchers find them in the desert at night." },
      { label: "Black Widow", correctSlot: "S4", logicNote: "A black widow spider bites with fangs, is venomous, and does its hunting at night.", fact: "Despite the name, female black widows only occasionally eat their mates, and the males often escape unharmed." },
      { label: "Owl", correctSlot: null },
      { label: "Jellyfish", correctSlot: null },
      { label: "Walrus", correctSlot: null },
      { label: "Garlic", correctSlot: null }
    ]
  }
},

  {
  date: "2026-10-28",
  easy: {
    title: "A Snack + Salty + Comes in a Bag",
    difficultyEstimate: 81,
    labels: { A: "A Snack", B: "Salty", C: "Comes in a Bag" },
    tiles: [
      { label: "Soft Pretzel", correctSlot: "S1", logicNote: "A soft pretzel is a salty snack, but it is handed over warm on a sheet of paper, not sold in a bag.", fact: "Legend says medieval monks shaped pretzels to look like arms folded in prayer." },
      { label: "Gummy Bears", correctSlot: "S2", logicNote: "Gummy bears are a snack that comes in a bag, but they are sweet, not salty.", fact: "Gummy bears were invented in Germany in 1922 by Hans Riegel, whose company name, Haribo, comes from HAns RIegel BOnn." },
      { label: "Rock Salt", correctSlot: "S3", logicNote: "Rock salt is salty and comes in a bag, but it is for melting ice on the driveway, not for snacking.", fact: "Road salt lowers the freezing point of water, which is why it stops working in bitter cold, below about 15 degrees Fahrenheit." },
      { label: "Potato Chips", correctSlot: "S4", logicNote: "Potato chips are a salty snack sold in a bag.", fact: "Potato chips were reportedly invented in 1853 in Saratoga Springs, New York, by a cook fed up with a customer complaining his fries were too thick." },
      { label: "Ice Cream Cone", correctSlot: null },
      { label: "Ocean", correctSlot: null },
      { label: "Mulch", correctSlot: null },
      { label: "Piano", correctSlot: null }
    ]
  },
  medium: {
    title: "A Country + Starts and Ends With the Same Letter + In Africa",
    difficultyEstimate: 51,
    labels: { A: "A Country", B: "Starts and Ends With the Same Letter", C: "In Africa" },
    tiles: [
      { label: "Australia", correctSlot: "S1", logicNote: "Australia is a country that starts and ends with A, but it is its own continent, nowhere near Africa.", fact: "Australia is the only country that is also a continent." },
      { label: "Kenya", correctSlot: "S2", logicNote: "Kenya is a country in Africa, but it starts with K and ends with A.", fact: "Kenya is named after Mount Kenya, the second-highest peak in Africa." },
      { label: "Addis Ababa", correctSlot: "S3", logicNote: "Addis Ababa is in Africa and starts and ends with A, but it is Ethiopia's capital city, not a country.", fact: "Addis Ababa means 'new flower' in Amharic, and at about 7,700 feet it is one of the highest capitals in the world." },
      { label: "Algeria", correctSlot: "S4", logicNote: "Algeria is an African country that starts and ends with the letter A.", fact: "Algeria is the largest country in Africa by area, and more than 80 percent of it is Sahara desert." },
      { label: "Brazil", correctSlot: null },
      { label: "Alaska", correctSlot: null },
      { label: "Cairo", correctSlot: null },
      { label: "Pencil", correctSlot: null }
    ]
  },
  hard: {
    title: "Comes After the Word 'Great' + Found in the Ocean + A Living Thing",
    difficultyEstimate: 36,
    labels: { A: "Comes After the Word 'Great'", B: "Found in the Ocean", C: "A Living Thing" },
    tiles: [
      { label: "Great Pacific Garbage Patch", correctSlot: "S1", logicNote: "The Great Pacific Garbage Patch follows 'Great' and floats in the ocean, but it is a mass of plastic, not a living thing.", fact: "The Great Pacific Garbage Patch is mostly tiny plastic fragments rather than a floating island, which is why it is hard to spot from a boat." },
      { label: "Great Dane", correctSlot: "S2", logicNote: "A Great Dane follows 'Great' and is very much alive, but it is a dog, not an ocean dweller.", fact: "The tallest dog ever recorded was a Great Dane named Zeus, who stood 44 inches at the shoulder." },
      { label: "Dolphin", correctSlot: "S3", logicNote: "A dolphin is a living thing found in the ocean, but nobody calls it a 'Great Dolphin.'", fact: "Dolphins sleep with one half of their brain at a time so they can keep surfacing to breathe." },
      { label: "Great Barrier Reef", correctSlot: "S4", logicNote: "The Great Barrier Reef follows 'Great,' sits in the ocean, and is built from living coral.", fact: "The Great Barrier Reef is the largest structure on Earth built by living organisms, and it can be seen from space." },
      { label: "The Great Gatsby", correctSlot: null },
      { label: "Titanic", correctSlot: null },
      { label: "Oak Tree", correctSlot: null },
      { label: "Typewriter", correctSlot: null }
    ]
  }
},
  {
  date: "2026-10-27",
  easy: {
    title: "Yellow + An Animal + Found on a Farm",
    difficultyEstimate: 84,
    labels: { A: "Yellow", B: "An Animal", C: "Found on a Farm" },
    tiles: [
      { label: "Canary", correctSlot: "S1", logicNote: "A canary is a bright yellow animal, but it is a pet songbird, not a farm animal.", fact: "Canaries were carried into coal mines because they showed signs of gas poisoning long before the miners did." },
      { label: "Hay Bale", correctSlot: "S2", logicNote: "A hay bale is yellow and found on every farm, but it is dried grass, not an animal.", fact: "A single round hay bale can weigh more than 1,000 pounds, far too heavy to lift by hand." },
      { label: "Cow", correctSlot: "S3", logicNote: "A cow is a farm animal, but cows come in black, brown, and white, not yellow.", fact: "Researchers have found that cows have best friends and get stressed when separated from them." },
      { label: "Chick", correctSlot: "S4", logicNote: "A chick is a fluffy yellow animal found on the farm.", fact: "A chick uses a tiny 'egg tooth' on its beak to crack out of the shell, and the tooth falls off a few days later." },
      { label: "School Bus", correctSlot: null },
      { label: "Shark", correctSlot: null },
      { label: "Barn", correctSlot: null },
      { label: "Keyboard", correctSlot: null }
    ]
  },
  medium: {
    title: "A Color + A Flower + A Girl's Name",
    difficultyEstimate: 50,
    labels: { A: "A Color", B: "A Flower", C: "A Girl's Name" },
    tiles: [
      { label: "Lilac", correctSlot: "S1", logicNote: "Lilac is a color and a flower, but it is almost never used as a girl's name.", fact: "Lilacs belong to the olive family and can live for more than 100 years." },
      { label: "Amber", correctSlot: "S2", logicNote: "Amber is a color and a popular girl's name, but it is fossilized tree resin, not a flower.", fact: "Some pieces of amber hold insects that were trapped in sticky resin tens of millions of years ago." },
      { label: "Daisy", correctSlot: "S3", logicNote: "Daisy is a flower and a girl's name, but there is no color called daisy.", fact: "The name 'daisy' comes from 'day's eye,' because the flower opens at dawn and closes at night." },
      { label: "Violet", correctSlot: "S4", logicNote: "Violet is a color, a flower, and a girl's name.", fact: "Violets are edible, and candied violets have decorated cakes and desserts since at least the 1600s." },
      { label: "Maroon", correctSlot: null },
      { label: "Tulip", correctSlot: null },
      { label: "Rebecca", correctSlot: null },
      { label: "Spatula", correctSlot: null }
    ]
  },
  hard: {
    title: "A Beatles Song Title + Contains a Color + Contains an Animal",
    difficultyEstimate: 37,
    labels: { A: "A Beatles Song Title", B: "Contains a Color", C: "Contains an Animal" },
    tiles: [
      { label: "Yellow Submarine", correctSlot: "S1", logicNote: "'Yellow Submarine' is a Beatles title with a color in it, but a submarine is not an animal.", fact: "Paul McCartney wrote 'Yellow Submarine' mainly as a children's song for Ringo to sing." },
      { label: "I Am the Walrus", correctSlot: "S2", logicNote: "'I Am the Walrus' is a Beatles title with an animal in it, but no color.", fact: "John Lennon's walrus came from Lewis Carroll's poem 'The Walrus and the Carpenter.'" },
      { label: "The Pink Panther", correctSlot: "S3", logicNote: "The Pink Panther has a color and an animal in its name, but it is a film and cartoon, not a Beatles song.", fact: "The Pink Panther was originally a diamond in the 1963 film; the cartoon cat was created for the opening credits." },
      { label: "Blackbird", correctSlot: "S4", logicNote: "'Blackbird' is a Beatles title that hides both a color and an animal in a single word.", fact: "Paul McCartney has said 'Blackbird' was inspired by the civil rights struggle in the American South, with 'bird' being British slang for a girl." },
      { label: "Hey Jude", correctSlot: null },
      { label: "Purple Rain", correctSlot: null },
      { label: "Eye of the Tiger", correctSlot: null },
      { label: "Stairway to Heaven", correctSlot: null }
    ]
  }
},
  {
  date: "2026-10-26",
  easy: {
    title: "Made of Metal + Fits in Your Pocket + Round",
    difficultyEstimate: 81,
    labels: { A: "Made of Metal", B: "Fits in Your Pocket", C: "Round" },
    tiles: [
      { label: "Keys", correctSlot: "S1", logicNote: "Keys are metal and live in your pocket, but they are jagged, not round.", fact: "The pin tumbler lock that most house keys open was patented by Linus Yale Jr. in the 1860s, and the basic design has barely changed since." },
      { label: "Manhole Cover", correctSlot: "S2", logicNote: "A manhole cover is a round slab of metal, but it weighs far too much to fit in any pocket.", fact: "Manhole covers are round so they can never fall through their own opening, no matter which way they are turned." },
      { label: "Marble", correctSlot: "S3", logicNote: "A marble is round and fits in your pocket, but it is made of glass, not metal.", fact: "Marbles were once actually carved from marble and other stone; nearly all modern ones are glass." },
      { label: "Quarter", correctSlot: "S4", logicNote: "A quarter is a round metal coin that fits in your pocket.", fact: "A U.S. quarter has 119 ridges around its edge, a design originally added to stop people from shaving off slivers of silver." },
      { label: "Anchor", correctSlot: null },
      { label: "Wallet", correctSlot: null },
      { label: "Pizza", correctSlot: null },
      { label: "Rainbow", correctSlot: null }
    ]
  },
  medium: {
    title: "Nursery Rhyme Character + An Animal + Water Plays a Part",
    difficultyEstimate: 49,
    labels: { A: "Nursery Rhyme Character", B: "An Animal", C: "Water Plays a Part" },
    tiles: [
      { label: "Black Sheep", correctSlot: "S1", logicNote: "The black sheep of 'Baa Baa Black Sheep' is a nursery rhyme animal, but the rhyme is about wool, with no water in sight.", fact: "'Baa Baa Black Sheep' dates to at least 1744 and is sung to the same tune as 'Twinkle, Twinkle, Little Star.'" },
      { label: "Jack and Jill", correctSlot: "S2", logicNote: "Jack and Jill went up the hill to fetch a pail of water, but they are children, not animals.", fact: "One popular theory holds that Jack and Jill were named for two old English liquid measures, the jack and the gill." },
      { label: "Otter", correctSlot: "S3", logicNote: "An otter is an animal that spends its life in the water, but it has no nursery rhyme of its own.", fact: "Sea otters hold hands while they sleep so they do not drift apart." },
      { label: "Itsy Bitsy Spider", correctSlot: "S4", logicNote: "The itsy bitsy spider is a nursery rhyme animal that gets washed out by the rain.", fact: "In Britain and Australia the same rhyme is sung as 'Incy Wincy Spider.'" },
      { label: "Humpty Dumpty", correctSlot: null },
      { label: "Camel", correctSlot: null },
      { label: "Garden Hose", correctSlot: null },
      { label: "Stapler", correctSlot: null }
    ]
  },
  hard: {
    title: "A Horse + Fictional + Won a Famous Race",
    difficultyEstimate: 37,
    labels: { A: "A Horse", B: "Fictional", C: "Won a Famous Race" },
    tiles: [
      { label: "Black Beauty", correctSlot: "S1", logicNote: "Black Beauty is a fictional horse, but his story is about hard work and kindness, with no big race to win.", fact: "Anna Sewell wrote Black Beauty in 1877 as a plea for kinder treatment of horses, and died just five months after it was published." },
      { label: "Secretariat", correctSlot: "S2", logicNote: "Secretariat is a horse that won the Triple Crown, but he was very real, not fictional.", fact: "Secretariat won the 1973 Belmont Stakes by 31 lengths, a record that still stands." },
      { label: "Aesop's Tortoise", correctSlot: "S3", logicNote: "The tortoise is fictional and famously won his race against the hare, but he is a tortoise, not a horse.", fact: "Aesop's fables are more than 2,500 years old, and 'slow and steady wins the race' remains their most famous moral." },
      { label: "The Black Stallion", correctSlot: "S4", logicNote: "The Black Stallion is a fictional horse who wins a famous match race at the climax of his story.", fact: "Walter Farley began writing The Black Stallion as a teenager, published it in 1941, and saw it become a 1979 film produced by Francis Ford Coppola." },
      { label: "Clydesdale", correctSlot: null },
      { label: "Sherlock Holmes", correctSlot: null },
      { label: "Usain Bolt", correctSlot: null },
      { label: "Horseshoe", correctSlot: null }
    ]
  }
},
  {
  date: "2026-10-25",
  easy: {
    title: "Kitchen Appliance + Gets Hot + Has a Door",
    difficultyEstimate: 82,
    labels: { A: "Kitchen Appliance", B: "Gets Hot", C: "Has a Door" },
    tiles: [
      { label: "Toaster", correctSlot: "S1", logicNote: "A toaster is a kitchen appliance that gets hot, but the bread drops in from the top; there is no door.", fact: "The pop-up toaster was patented in 1921, seven years before sliced bread reached store shelves." },
      { label: "Refrigerator", correctSlot: "S2", logicNote: "A refrigerator is a kitchen appliance with a door, but its whole job is to stay cold.", fact: "Before electric refrigerators, the 'iceman' delivered blocks of ice to homes for their iceboxes." },
      { label: "Clothes Dryer", correctSlot: "S3", logicNote: "A clothes dryer gets hot and has a door, but it lives in the laundry room, not the kitchen.", fact: "Dryer lint is so flammable that campers use it as fire starter, and clogged dryer vents cause thousands of house fires a year." },
      { label: "Oven", correctSlot: "S4", logicNote: "An oven is a kitchen appliance that gets hot and has a door.", fact: "The word 'oven' is one of the oldest in English, going back more than a thousand years to the Old English 'ofen.'" },
      { label: "Blender", correctSlot: null },
      { label: "Candle", correctSlot: null },
      { label: "Mailbox", correctSlot: null },
      { label: "Snowman", correctSlot: null }
    ]
  },
  medium: {
    title: "A Famous Duo + Animals + Cartoon",
    difficultyEstimate: 52,
    labels: { A: "A Famous Duo", B: "Animals", C: "Cartoon" },
    tiles: [
      { label: "Kermit and Miss Piggy", correctSlot: "S1", logicNote: "Kermit and Miss Piggy are a famous duo and a frog and a pig, but they are puppets, not cartoons.", fact: "Jim Henson built the very first Kermit in 1955 out of his mother's old coat and halves of a ping-pong ball." },
      { label: "Rick and Morty", correctSlot: "S2", logicNote: "Rick and Morty are a famous cartoon duo, but they are a grandfather and grandson, not animals.", fact: "Rick and Morty started out as a crude parody of Doc Brown and Marty McFly from Back to the Future." },
      { label: "The Lion King", correctSlot: "S3", logicNote: "The Lion King is a cartoon full of animals, but it has a whole cast, not a duo.", fact: "The Lion King is still the highest-grossing hand-drawn animated film ever made." },
      { label: "Tom and Jerry", correctSlot: "S4", logicNote: "Tom and Jerry are a famous duo, a cat and a mouse, and a cartoon.", fact: "Tom and Jerry shorts won seven Academy Awards, tying Disney's Silly Symphonies for the most ever." },
      { label: "Simon & Garfunkel", correctSlot: null },
      { label: "Giraffe", correctSlot: null },
      { label: "Homer Simpson", correctSlot: null },
      { label: "Skateboard", correctSlot: null }
    ]
  },
  hard: {
    title: "A Planet + Has at Least One Moon + Smaller Than Earth",
    difficultyEstimate: 38,
    labels: { A: "A Planet", B: "Has at Least One Moon", C: "Smaller Than Earth" },
    tiles: [
      { label: "Jupiter", correctSlot: "S1", logicNote: "Jupiter is a planet with dozens of moons, but it is the biggest planet in the solar system, not smaller than Earth.", fact: "Jupiter has more than 90 known moons, and its largest, Ganymede, is bigger than the planet Mercury." },
      { label: "Mercury", correctSlot: "S2", logicNote: "Mercury is a planet smaller than Earth, but it has no moons at all.", fact: "Mercury has no moons and almost no atmosphere, yet it is not the hottest planet; Venus is." },
      { label: "Pluto", correctSlot: "S3", logicNote: "Pluto has five moons and is far smaller than Earth, but it was demoted from planet to dwarf planet in 2006.", fact: "Pluto is smaller than Earth's Moon, and its largest moon, Charon, is about half Pluto's size." },
      { label: "Mars", correctSlot: "S4", logicNote: "Mars is a planet, it has two moons, and it is about half the size of Earth.", fact: "Mars's two moons, Phobos and Deimos, are named after the Greek words for fear and panic." },
      { label: "The Sun", correctSlot: null },
      { label: "The Moon", correctSlot: null },
      { label: "Halley's Comet", correctSlot: null },
      { label: "Milky Way", correctSlot: null }
    ]
  }
},
  {
  date: "2026-10-24",
  easy: {
    title: "In the Sky + Gives Off Light + Seen Only at Night",
    difficultyEstimate: 83,
    labels: { A: "In the Sky", B: "Gives Off Light", C: "Seen Only at Night" },
    tiles: [
      { label: "Sun", correctSlot: "S1", logicNote: "The Sun is in the sky and gives off light, but it is the one thing you only see in the daytime.", fact: "Light from the Sun takes about eight minutes to reach Earth." },
      { label: "Bat", correctSlot: "S2", logicNote: "A bat flies through the night sky, but it gives off no light of its own.", fact: "Bats are the only mammals capable of true, sustained flight." },
      { label: "Firefly", correctSlot: "S3", logicNote: "A firefly glows and comes out only after dark, but it hovers low over lawns and meadows, not up in the sky.", fact: "A firefly's glow is nearly 100 percent efficient, giving off almost no heat, unlike a light bulb." },
      { label: "Stars", correctSlot: "S4", logicNote: "Stars are in the sky, shine with their own light, and only come out at night.", fact: "On a clear, dark night you can see a few thousand stars with the naked eye, out of hundreds of billions in our galaxy." },
      { label: "Kite", correctSlot: null },
      { label: "Flashlight", correctSlot: null },
      { label: "Pajamas", correctSlot: null },
      { label: "Sandwich", correctSlot: null }
    ]
  },
  medium: {
    title: "Ice Cream Flavor + A Color + A Fruit",
    difficultyEstimate: 50,
    labels: { A: "Ice Cream Flavor", B: "A Color", C: "A Fruit" },
    tiles: [
      { label: "Mint", correctSlot: "S1", logicNote: "Mint is an ice cream flavor and a color, but it is an herb, not a fruit.", fact: "Mint chocolate chip was reportedly created in 1973 by a British culinary student for Princess Anne's wedding." },
      { label: "Banana", correctSlot: "S2", logicNote: "Banana is an ice cream flavor and a fruit, but 'banana' is not a color name.", fact: "Botanically speaking, bananas are berries, while strawberries are not." },
      { label: "Olive", correctSlot: "S3", logicNote: "Olive is a color and, botanically, a fruit, but nobody scoops olive ice cream.", fact: "Olives straight off the tree are so bitter that they have to be cured before anyone can eat them." },
      { label: "Peach", correctSlot: "S4", logicNote: "Peach is an ice cream flavor, a color, and a fruit.", fact: "Georgia is the Peach State, but California grows far more peaches than Georgia does." },
      { label: "Rocky Road", correctSlot: null },
      { label: "Teal", correctSlot: null },
      { label: "Kiwi", correctSlot: null },
      { label: "Bicycle", correctSlot: null }
    ]
  },
  hard: {
    title: "Capital City + Named After a Real Person + In the Americas",
    difficultyEstimate: 37,
    labels: { A: "Capital City", B: "Named After a Real Person", C: "In the Americas" },
    tiles: [
      { label: "Wellington", correctSlot: "S1", logicNote: "Wellington is a capital named after the Duke of Wellington, but it is in New Zealand, not the Americas.", fact: "Wellington is the southernmost national capital in the world." },
      { label: "Ottawa", correctSlot: "S2", logicNote: "Ottawa is a capital in the Americas, but its name comes from an Algonquin word for trade, not a person.", fact: "Each winter Ottawa's Rideau Canal freezes into the world's largest skating rink, nearly five miles long." },
      { label: "Bolivia", correctSlot: "S3", logicNote: "Bolivia is in the Americas and named after Simón Bolívar, but it is a country, not a capital city.", fact: "Bolivia has two capitals: Sucre is the constitutional capital and La Paz is the seat of government." },
      { label: "Washington, D.C.", correctSlot: "S4", logicNote: "Washington, D.C. is a capital in the Americas named after George Washington.", fact: "By law, no building in Washington, D.C. may be taller than the width of the street in front of it plus 20 feet." },
      { label: "Paris", correctSlot: null },
      { label: "Ferris Wheel", correctSlot: null },
      { label: "Amazon River", correctSlot: null },
      { label: "Snowflake", correctSlot: null }
    ]
  }
},
  {
  date: "2026-10-23",
  easy: {
    title: "Furniture + You Sit On It + Found in a Classroom",
    difficultyEstimate: 80,
    labels: { A: "Furniture", B: "You Sit On It", C: "Found in a Classroom" },
    tiles: [
      { label: "Sofa", correctSlot: "S1", logicNote: "A sofa is furniture you sit on, but you will not find one in a typical classroom.", fact: "The word 'sofa' comes from the Arabic 'suffah,' a raised bench covered with cushions." },
      { label: "Bookshelf", correctSlot: "S2", logicNote: "A bookshelf is furniture found in classrooms, but nobody sits on it.", fact: "Before the printing press, books were so precious that medieval libraries chained them to the shelves." },
      { label: "Rug", correctSlot: "S3", logicNote: "Kids sit on the classroom rug for story time, but a rug is a floor covering, not furniture.", fact: "The oldest surviving rug, the Pazyryk carpet, was found frozen in a Siberian tomb and is about 2,500 years old." },
      { label: "Chair", correctSlot: "S4", logicNote: "A chair is furniture, you sit on it, and every classroom is full of them.", fact: "For most of history chairs were reserved for the powerful, which is why someone still 'chairs' a meeting." },
      { label: "Dresser", correctSlot: null },
      { label: "Chalk", correctSlot: null },
      { label: "Saddle", correctSlot: null },
      { label: "Umbrella", correctSlot: null }
    ]
  },
  medium: {
    title: "Body Part + Also a Verb + Part of a Shoe",
    difficultyEstimate: 51,
    labels: { A: "Body Part", B: "Also a Verb", C: "Part of a Shoe" },
    tiles: [
      { label: "Elbow", correctSlot: "S1", logicNote: "An elbow is a body part and you can elbow your way through a crowd, but shoes have no elbows.", fact: "'Elbow grease' has been slang for hard physical work since the 1600s." },
      { label: "Sole", correctSlot: "S2", logicNote: "The sole of your foot and the sole of your shoe, but you do not 'sole' anything.", fact: "The skin on the sole of your foot is among the thickest on the body, yet it is packed with nerve endings." },
      { label: "Lace", correctSlot: "S3", logicNote: "You lace up your shoes and a lace is part of a shoe, but a lace is not a body part.", fact: "The little plastic tips on shoelaces are called aglets, from the French word for 'little needle.'" },
      { label: "Toe", correctSlot: "S4", logicNote: "A toe is a body part, you can toe the line, and a shoe has a toe.", fact: "'Toe the line' is thought to come from sailors lining up with their toes on a deck seam for inspection." },
      { label: "Ear", correctSlot: null },
      { label: "Jump", correctSlot: null },
      { label: "Cleat", correctSlot: null },
      { label: "Window", correctSlot: null }
    ]
  },
  hard: {
    title: "Country + Flag Is Only Red and White + An Island",
    difficultyEstimate: 38,
    labels: { A: "Country", B: "Flag Is Only Red and White", C: "An Island" },
    tiles: [
      { label: "Switzerland", correctSlot: "S1", logicNote: "Switzerland is a country with a flag of only red and white, but it is landlocked in the Alps, not an island.", fact: "Switzerland's flag is one of only two square national flags in the world; the other belongs to Vatican City." },
      { label: "Cuba", correctSlot: "S2", logicNote: "Cuba is an island country, but its flag has blue stripes along with the red and white.", fact: "Cuba is the largest island in the Caribbean, close to the size of Pennsylvania." },
      { label: "Greenland", correctSlot: "S3", logicNote: "Greenland is an island with a red-and-white flag, but it is a territory of Denmark, not a country.", fact: "Greenland is the world's largest island, yet fewer than 60,000 people live there." },
      { label: "Japan", correctSlot: "S4", logicNote: "Japan is an island country whose flag is a red circle on a white field.", fact: "Japan's flag is officially the Nisshoki, but most people call it the Hinomaru, 'circle of the sun.'" },
      { label: "France", correctSlot: null },
      { label: "Manhattan", correctSlot: null },
      { label: "Candy Cane", correctSlot: null },
      { label: "Zebra", correctSlot: null }
    ]
  }
},
  {
  date: "2026-10-22",
  easy: {
    title: "Round + You Eat It + Has a Hole in the Middle",
    difficultyEstimate: 82,
    labels: { A: "Round", B: "You Eat It", C: "Has a Hole in the Middle" },
    tiles: [
      { label: "Meatball", correctSlot: "S1", logicNote: "A meatball is round and you eat it, but it is solid all the way through with no hole.", fact: "IKEA sells roughly one billion meatballs a year worldwide." },
      { label: "Hula Hoop", correctSlot: "S2", logicNote: "A hula hoop is round with a big hole in the middle, but nobody eats one.", fact: "Wham-O sold about 25 million hula hoops in the first four months after launching them in 1958." },
      { label: "Penne", correctSlot: "S3", logicNote: "Penne is food with a hole running through the middle, but it is a straight tube, not round.", fact: "Penne takes its name from the Italian word for 'quill' or 'pen,' because of its angled, pen-nib ends." },
      { label: "Donut", correctSlot: "S4", logicNote: "A donut is round, edible, and famous for the hole in its middle.", fact: "The donut hole is often credited to 19th-century sea captain Hanson Gregory, who said he punched out the soggy center." },
      { label: "Steak", correctSlot: null },
      { label: "Basketball", correctSlot: null },
      { label: "Tunnel", correctSlot: null },
      { label: "Ladder", correctSlot: null }
    ]
  },
  medium: {
    title: "Can Follow 'Fire' + Can Follow 'Water' + You Can Hold It in Your Hand",
    difficultyEstimate: 50,
    labels: { A: "Can Follow 'Fire'", B: "Can Follow 'Water'", C: "You Can Hold It in Your Hand" },
    tiles: [
      { label: "Proof", correctSlot: "S1", logicNote: "Fireproof and waterproof are both everyday words, but 'proof' is not a thing you can hold in your hand.", fact: "Waterproof watches got their start with the 1926 Rolex Oyster, which made headlines when a swimmer wore one across the English Channel." },
      { label: "Ball", correctSlot: "S2", logicNote: "Fireball is a word and you can hold a ball, but 'waterball' is not a thing.", fact: "A fireball brighter than Venus is called a bolide, and thousands of them streak through Earth's atmosphere every year." },
      { label: "Melon", correctSlot: "S3", logicNote: "Watermelon is a word and you can hold a melon, but there is no such thing as a 'firemelon.'", fact: "Watermelons are about 92 percent water, which is exactly how they earned their name." },
      { label: "Hose", correctSlot: "S4", logicNote: "Fire hose, water hose, and a hose is something you hold in your hand.", fact: "A charged fire hose is so stiff and heavy that it often takes two firefighters just to hold it steady." },
      { label: "Place", correctSlot: null },
      { label: "Park", correctSlot: null },
      { label: "Spoon", correctSlot: null },
      { label: "Cloud", correctSlot: null }
    ]
  },
  hard: {
    title: "Greek Letter + Everyday English Word + A Well-Known Brand",
    difficultyEstimate: 37,
    labels: { A: "Greek Letter", B: "Everyday English Word", C: "A Well-Known Brand" },
    tiles: [
      { label: "Iota", correctSlot: "S1", logicNote: "Iota is a Greek letter and an everyday English word, as in 'not one iota,' but it is not a brand.", fact: "'Not one iota' traces back to a fourth-century church dispute over a single Greek letter in one word." },
      { label: "Omega", correctSlot: "S2", logicNote: "Omega is a Greek letter and a famous Swiss watch brand, but outside of 'omega-3' it is not an everyday English word.", fact: "An Omega Speedmaster was the first watch worn on the Moon, on Buzz Aldrin's wrist in 1969." },
      { label: "Apple", correctSlot: "S3", logicNote: "Apple is an everyday word and a giant brand, but it is not a Greek letter.", fact: "Apple's very first logo, from 1976, showed Isaac Newton sitting under an apple tree." },
      { label: "Delta", correctSlot: "S4", logicNote: "Delta is a Greek letter, an everyday word for a river mouth, and the name of a major airline.", fact: "Delta Air Lines began in the 1920s as a crop-dusting outfit fighting boll weevils over the Mississippi Delta." },
      { label: "Theta", correctSlot: null },
      { label: "Nike", correctSlot: null },
      { label: "Hammock", correctSlot: null },
      { label: "Tesla", correctSlot: null }
    ]
  }
},
  {
  date: "2026-10-21",
  easy: {
    title: "Animal + Slow + Green",
    difficultyEstimate: 82,
    labels: { A: "Animal", B: "Slow", C: "Green" },
    tiles: [
      { label: "Sloth", correctSlot: "S1", logicNote: "A sloth is a famously slow animal, but its fur is brownish-gray rather than green.", fact: "Sloths can take up to a month to fully digest a single meal." },
      { label: "Frog", correctSlot: "S2", logicNote: "A frog is a green animal, but it is a quick little jumper, not a slow mover.", fact: "A group of frogs is called an army." },
      { label: "Grass", correctSlot: "S3", logicNote: "Grass is green and grows so slowly that 'watching grass grow' means boredom, but it is a plant, not an animal.", fact: "Lawns cover so much ground that grass is one of the largest irrigated 'crops' in the United States." },
      { label: "Turtle", correctSlot: "S4", logicNote: "A turtle is a slow-moving animal, and green turtles are among the best-known of all.", fact: "Sea turtles have roamed the oceans for more than 100 million years, since the age of the dinosaurs." },
      { label: "Shark", correctSlot: null },
      { label: "Dial-Up Internet", correctSlot: null },
      { label: "Lime", correctSlot: null },
      { label: "Bookshelf", correctSlot: null }
    ]
  },
  medium: {
    title: "Famous Landmark + In the United States + Made of Stone",
    difficultyEstimate: 48,
    labels: { A: "Famous Landmark", B: "In the United States", C: "Made of Stone" },
    tiles: [
      { label: "Golden Gate Bridge", correctSlot: "S1", logicNote: "The Golden Gate Bridge is a famous American landmark, but it is built of steel, not stone.", fact: "The Golden Gate Bridge's color is officially called international orange, chosen partly so it stays visible in fog." },
      { label: "Great Sphinx", correctSlot: "S2", logicNote: "The Great Sphinx is a famous landmark carved from stone, but it stands in Egypt, not the United States.", fact: "The Great Sphinx was carved from a single mass of limestone around 4,500 years ago." },
      { label: "Pet Rock", correctSlot: "S3", logicNote: "The Pet Rock was an American fad and is literally made of stone, but it is a novelty toy, not a landmark.", fact: "The Pet Rock craze of 1975 made its creator, Gary Dahl, a millionaire in about six months." },
      { label: "Mount Rushmore", correctSlot: "S4", logicNote: "Mount Rushmore is a famous American landmark carved directly into stone.", fact: "Workers removed about 450,000 tons of granite to carve Mount Rushmore, and not a single worker died during the project." },
      { label: "Eiffel Tower", correctSlot: null },
      { label: "Bald Eagle", correctSlot: null },
      { label: "Marble", correctSlot: null },
      { label: "Passport", correctSlot: null }
    ]
  },
  hard: {
    title: "Author + Known by a Pen or Stage Name + British",
    difficultyEstimate: 36,
    labels: { A: "Author", B: "Known by a Pen or Stage Name", C: "British" },
    tiles: [
      { label: "Mark Twain", correctSlot: "S1", logicNote: "Mark Twain was an author known by a pen name — his real name was Samuel Clemens — but he was American, not British.", fact: "'Mark twain' was a riverboat call meaning two fathoms deep, in other words safe water for a steamboat." },
      { label: "J.R.R. Tolkien", correctSlot: "S2", logicNote: "Tolkien was a British author, but he wrote under his real name rather than a pen name.", fact: "Before The Hobbit, Tolkien worked on the Oxford English Dictionary, researching words beginning with W." },
      { label: "Sting", correctSlot: "S3", logicNote: "Sting is British and known by a stage name — he was born Gordon Sumner — but he is a musician, not an author.", fact: "Sting got his nickname from a black-and-yellow striped sweater that made bandmates say he looked like a bee." },
      { label: "George Orwell", correctSlot: "S4", logicNote: "George Orwell was a British author known by a pen name — his real name was Eric Blair.", fact: "Eric Blair reportedly chose 'Orwell' after the River Orwell in the English county of Suffolk." },
      { label: "Ernest Hemingway", correctSlot: null },
      { label: "Lady Gaga", correctSlot: null },
      { label: "David Beckham", correctSlot: null },
      { label: "Typewriter", correctSlot: null }
    ]
  }
},
  {
  date: "2026-10-20",
  easy: {
    title: "You Wear It + For Your Head + Keeps You Dry",
    difficultyEstimate: 79,
    labels: { A: "You Wear It", B: "For Your Head", C: "Keeps You Dry" },
    tiles: [
      { label: "Party Hat", correctSlot: "S1", logicNote: "A party hat is worn on your head, but it will not keep you dry in the rain.", fact: "Cone-shaped celebration hats go back centuries — pointed hats appear in European festival art from the Middle Ages." },
      { label: "Rubber Boots", correctSlot: "S2", logicNote: "Rubber boots are worn and keep you dry, but they go on your feet, not your head.", fact: "In Britain rubber boots are called wellies, after the Duke of Wellington, who made the style famous." },
      { label: "Umbrella", correctSlot: "S3", logicNote: "An umbrella goes over your head and keeps you dry, but you hold it rather than wear it.", fact: "Umbrellas were used in ancient Egypt and China mostly for shade — the word comes from the Latin for shadow." },
      { label: "Hood", correctSlot: "S4", logicNote: "A hood is worn, covers your head, and keeps the rain off.", fact: "Hooded garments go back to medieval monks' robes, but the word 'hoodie' only entered dictionaries in the 1990s." },
      { label: "Necklace", correctSlot: null },
      { label: "Shampoo", correctSlot: null },
      { label: "Towel", correctSlot: null },
      { label: "Calendar", correctSlot: null }
    ]
  },
  medium: {
    title: "Holiday + Candy Plays a Big Role + Happens in the Fall",
    difficultyEstimate: 54,
    labels: { A: "Holiday", B: "Candy Plays a Big Role", C: "Happens in the Fall" },
    tiles: [
      { label: "Easter", correctSlot: "S1", logicNote: "Easter is a holiday full of candy baskets, but it comes in the spring, not the fall.", fact: "Americans buy tens of millions of chocolate bunnies each Easter — and surveys say most people bite the ears off first." },
      { label: "Thanksgiving", correctSlot: "S2", logicNote: "Thanksgiving is a fall holiday, but it is about the feast — candy is not the star.", fact: "Thanksgiving's date was fixed by Congress in 1941 as the fourth Thursday of November." },
      { label: "Caramel Apple", correctSlot: "S3", logicNote: "A caramel apple is a candy-coated fall treat, but it is a snack, not a holiday.", fact: "Caramel apples were popularized by a Kraft employee experimenting with leftover Halloween caramels in the 1950s." },
      { label: "Halloween", correctSlot: "S4", logicNote: "Halloween is a fall holiday where candy is the whole point of the night.", fact: "Halloween traces back to Samhain, an ancient Celtic festival marking the end of the harvest." },
      { label: "Fourth of July", correctSlot: null },
      { label: "Pumpkin", correctSlot: null },
      { label: "Chocolate Bar", correctSlot: null },
      { label: "Snowman", correctSlot: null }
    ]
  },
  hard: {
    title: "Famous Prison + On an Island + Major Tourist Attraction",
    difficultyEstimate: 37,
    labels: { A: "Famous Prison", B: "On an Island", C: "Major Tourist Attraction" },
    tiles: [
      { label: "Rikers", correctSlot: "S1", logicNote: "Rikers is a famous jail complex on an island in New York's East River, but it is an active facility, not a tourist stop.", fact: "Rikers sits so close to LaGuardia Airport that planes pass low over the jail on approach." },
      { label: "Tower of London", correctSlot: "S2", logicNote: "The Tower of London was a famous prison and is a major tourist attraction, but it sits on the bank of the Thames, not on an island.", fact: "The Tower's prisoners ranged from future queens to the Kray twins, who were among the last people held there in 1952." },
      { label: "Statue of Liberty", correctSlot: "S3", logicNote: "The Statue of Liberty stands on an island and draws millions of tourists, but it was never a prison.", fact: "The Statue of Liberty crossed the Atlantic from France in 350 pieces packed into more than 200 crates." },
      { label: "Alcatraz", correctSlot: "S4", logicNote: "Alcatraz was a famous prison on an island, and today it is one of San Francisco's biggest tourist attractions.", fact: "No Alcatraz escapee was ever confirmed to survive, though three men who vanished in 1962 were never found." },
      { label: "Sing Sing", correctSlot: null },
      { label: "Madagascar", correctSlot: null },
      { label: "Disney World", correctSlot: null },
      { label: "Handcuffs", correctSlot: null }
    ]
  }
},
  {
  date: "2026-10-19",
  easy: {
    title: "Weather + Wet + Makes Noise",
    difficultyEstimate: 84,
    labels: { A: "Weather", B: "Wet", C: "Makes Noise" },
    tiles: [
      { label: "Drizzle", correctSlot: "S1", logicNote: "Drizzle is wet weather, but it falls so lightly you can barely hear it.", fact: "Meteorologists only call it drizzle when the drops are smaller than about half a millimeter." },
      { label: "Wind", correctSlot: "S2", logicNote: "Wind is weather that howls and whistles, but wind itself is not wet.", fact: "The fastest wind gust ever recorded at the Earth's surface was 253 miles per hour, during a cyclone in Australia." },
      { label: "Waterfall", correctSlot: "S3", logicNote: "A waterfall is wet and roars loudly, but it is a landform, not weather.", fact: "Angel Falls in Venezuela drops so far that much of its water turns to mist before reaching the bottom." },
      { label: "Thunderstorm", correctSlot: "S4", logicNote: "A thunderstorm is wet, noisy weather.", fact: "You can estimate a storm's distance by counting seconds between lightning and thunder — about five seconds per mile." },
      { label: "Sunshine", correctSlot: null },
      { label: "Sponge", correctSlot: null },
      { label: "Fire Alarm", correctSlot: null },
      { label: "Pillow", correctSlot: null }
    ]
  },
  medium: {
    title: "TV Show + Animated + Set in the Future",
    difficultyEstimate: 49,
    labels: { A: "TV Show", B: "Animated", C: "Set in the Future" },
    tiles: [
      { label: "The Simpsons", correctSlot: "S1", logicNote: "The Simpsons is an animated TV show, but Springfield is set in the present day, not the future.", fact: "The Simpsons is the longest-running American scripted prime-time TV series." },
      { label: "Star Trek", correctSlot: "S2", logicNote: "Star Trek is a TV show set in the future, but it is live-action rather than animated.", fact: "The original Star Trek was nearly canceled after two seasons, but a fan letter-writing campaign helped win it a third." },
      { label: "WALL-E", correctSlot: "S3", logicNote: "WALL-E is animated and set in the future, but it is a movie, not a TV show.", fact: "WALL-E's robot 'voice' was created by Ben Burtt, the same sound designer who gave R2-D2 its beeps." },
      { label: "The Jetsons", correctSlot: "S4", logicNote: "The Jetsons is an animated TV show set in a future of flying cars and robot maids.", fact: "The Jetsons originally ran for just one season in 1962-63, yet it shaped how generations picture the future." },
      { label: "Jeopardy!", correctSlot: null },
      { label: "Shrek", correctSlot: null },
      { label: "Flying Car", correctSlot: null },
      { label: "Remote Control", correctSlot: null }
    ]
  },
  hard: {
    title: "Food + Named After a Real Person + Italian",
    difficultyEstimate: 38,
    labels: { A: "Food", B: "Named After a Real Person", C: "Italian" },
    tiles: [
      { label: "Granny Smith Apple", correctSlot: "S1", logicNote: "The Granny Smith is a food named after a real person, but she was Australian, not Italian.", fact: "Granny Smith apples really come from a granny — Maria Ann Smith, who found the first seedling in her Australian orchard in the 1860s." },
      { label: "Spaghetti", correctSlot: "S2", logicNote: "Spaghetti is an Italian food, but its name means 'little strings,' not a person's name.", fact: "In 1957 the BBC fooled viewers with an April Fools' report showing Swiss farmers harvesting spaghetti from trees." },
      { label: "Ferrari", correctSlot: "S3", logicNote: "Ferrari is Italian and named after a real person, Enzo Ferrari, but it is a car company, not a food.", fact: "Enzo Ferrari raced for Alfa Romeo for years before building cars under his own name." },
      { label: "Margherita Pizza", correctSlot: "S4", logicNote: "The Margherita is an Italian food named after a real person, Queen Margherita of Italy.", fact: "Legend says the Margherita was created in 1889, its tomato, mozzarella, and basil chosen to match the Italian flag." },
      { label: "Sushi", correctSlot: null },
      { label: "Leaning Tower of Pisa", correctSlot: null },
      { label: "Ford", correctSlot: null },
      { label: "Telescope", correctSlot: null }
    ]
  }
},
  {
  date: "2026-10-18",
  easy: {
    title: "A Drink + Served Hot + Made from Beans",
    difficultyEstimate: 83,
    labels: { A: "A Drink", B: "Served Hot", C: "Made from Beans" },
    tiles: [
      { label: "Tea", correctSlot: "S1", logicNote: "Tea is a hot drink, but it is brewed from leaves, not beans.", fact: "After plain water, tea is the most-consumed drink in the world." },
      { label: "Soy Milk", correctSlot: "S2", logicNote: "Soy milk is a drink made from soybeans, but it is usually served cold.", fact: "Soy milk has been made in China for centuries, long before it showed up in modern coffee shops." },
      { label: "Chili", correctSlot: "S3", logicNote: "Chili is hot and full of beans, but you eat it with a spoon — it is not a drink.", fact: "Chili con carne is the official state dish of Texas." },
      { label: "Cocoa", correctSlot: "S4", logicNote: "Cocoa is a hot drink made from cocoa beans.", fact: "The Aztecs prized cacao beans so highly that they used them as money." },
      { label: "Lemonade", correctSlot: null },
      { label: "Sauna", correctSlot: null },
      { label: "Hummus", correctSlot: null },
      { label: "Stapler", correctSlot: null }
    ]
  },
  medium: {
    title: "Superhero + From DC Comics + Has No Superpowers",
    difficultyEstimate: 51,
    labels: { A: "Superhero", B: "From DC Comics", C: "Has No Superpowers" },
    tiles: [
      { label: "Superman", correctSlot: "S1", logicNote: "Superman is a DC superhero, but he is packed with superpowers, from flight to heat vision.", fact: "Superman's creators, two teenagers from Cleveland, sold the rights to the character in 1938 for $130." },
      { label: "Iron Man", correctSlot: "S2", logicNote: "Iron Man is a superhero with no actual superpowers — his abilities come from a high-tech suit — but he belongs to Marvel, not DC.", fact: "Robert Downey Jr. improvised the 'I am Iron Man' line that ends the 2008 movie." },
      { label: "The Joker", correctSlot: "S3", logicNote: "The Joker is a DC character with no superpowers, but he is a villain, not a superhero.", fact: "The Joker was supposed to die in his very first 1940 comic, but an editor changed the ending and kept him around." },
      { label: "Batman", correctSlot: "S4", logicNote: "Batman is a DC superhero whose only 'powers' are training, gadgets, and money.", fact: "Batman debuted in Detective Comics #27 in 1939 — and 'DC' itself comes from the name Detective Comics." },
      { label: "Spider-Man", correctSlot: null },
      { label: "Krypton", correctSlot: null },
      { label: "Magician", correctSlot: null },
      { label: "Cape", correctSlot: null }
    ]
  },
  hard: {
    title: "Shakespeare Title Character + Royalty + Real Historical Person",
    difficultyEstimate: 39,
    labels: { A: "Shakespeare Title Character", B: "Royalty", C: "Real Historical Person" },
    tiles: [
      { label: "Hamlet", correctSlot: "S1", logicNote: "Hamlet is a Shakespeare title character and a prince, but he comes from legend rather than documented history.", fact: "Hamlet is Shakespeare's longest play — performed uncut, it runs about four hours." },
      { label: "Julius Caesar", correctSlot: "S2", logicNote: "Julius Caesar is a Shakespeare title character and a real historical person, but he was a Roman dictator who famously refused a crown — not royalty.", fact: "'Et tu, Brute?' is Shakespeare's invention — ancient sources suggest Caesar said nothing, or possibly a Greek phrase." },
      { label: "Queen Victoria", correctSlot: "S3", logicNote: "Queen Victoria was real royalty, but Shakespeare never wrote a play about her — she lived centuries after him.", fact: "Queen Victoria reigned nearly 64 years, a record among British monarchs until Elizabeth II passed it." },
      { label: "Macbeth", correctSlot: "S4", logicNote: "Macbeth is a Shakespeare title character, a king, and a real historical person.", fact: "The real Macbeth ruled Scotland for 17 years in the 11th century and was regarded as a reasonably good king." },
      { label: "Othello", correctSlot: null },
      { label: "William Shakespeare", correctSlot: null },
      { label: "Princess Leia", correctSlot: null },
      { label: "Globe Theatre", correctSlot: null }
    ]
  }
},
  {
  date: "2026-10-17",
  easy: {
    title: "Dessert + Baked + Has Frosting",
    difficultyEstimate: 80,
    labels: { A: "Dessert", B: "Baked", C: "Has Frosting" },
    tiles: [
      { label: "Apple Pie", correctSlot: "S1", logicNote: "Apple pie is a baked dessert, but it has a crust on top, not frosting.", fact: "'As American as apple pie' aside, apple pie recipes go back to medieval England." },
      { label: "Ice Cream Cake", correctSlot: "S2", logicNote: "An ice cream cake is a frosted dessert, but it is frozen, not baked.", fact: "Ice cream cakes trace back to fancy Victorian molded desserts called bombes." },
      { label: "Cinnamon Roll", correctSlot: "S3", logicNote: "A cinnamon roll is baked and topped with icing, but it is eaten as a breakfast treat more than a dessert.", fact: "Sweden takes cinnamon rolls so seriously that it celebrates Cinnamon Bun Day every October 4." },
      { label: "Birthday Cake", correctSlot: "S4", logicNote: "A birthday cake is a baked dessert covered in frosting.", fact: "Lighting candles on round cakes may go back to the ancient Greeks, who honored Artemis, goddess of the moon." },
      { label: "Jello", correctSlot: null },
      { label: "Croissant", correctSlot: null },
      { label: "Pickle", correctSlot: null },
      { label: "Watermelon", correctSlot: null }
    ]
  },
  medium: {
    title: "A Dance + From Latin America + Also a Food",
    difficultyEstimate: 53,
    labels: { A: "A Dance", B: "From Latin America", C: "Also a Food" },
    tiles: [
      { label: "Tango", correctSlot: "S1", logicNote: "The tango is a dance from Latin America, but tango is not something you eat.", fact: "The tango began in the working-class ports of Argentina and Uruguay and is now on UNESCO's cultural heritage list." },
      { label: "Mashed Potato", correctSlot: "S2", logicNote: "The Mashed Potato is a dance and a food, but the dance craze came from 1960s America, not Latin America.", fact: "The Mashed Potato dance took off in 1962 alongside Dee Dee Sharp's hit 'Mashed Potato Time.'" },
      { label: "Taco", correctSlot: "S3", logicNote: "The taco is a Latin American food, but there is no taco dance.", fact: "The word 'taco' originally referred to the paper-wrapped gunpowder charges used by Mexican silver miners." },
      { label: "Salsa", correctSlot: "S4", logicNote: "Salsa is a dance with Latin American roots, and salsa is also a food.", fact: "In the 1990s, salsa famously overtook ketchup as America's best-selling condiment." },
      { label: "Waltz", correctSlot: null },
      { label: "Sombrero", correctSlot: null },
      { label: "Pancake", correctSlot: null },
      { label: "Trophy", correctSlot: null }
    ]
  },
  hard: {
    title: "Famous Painting + Has Been Stolen + Housed in the Louvre",
    difficultyEstimate: 36,
    labels: { A: "Famous Painting", B: "Has Been Stolen", C: "Housed in the Louvre" },
    tiles: [
      { label: "The Scream", correctSlot: "S1", logicNote: "The Scream is a famous painting that has been stolen — twice — but it hangs in Oslo, not the Louvre.", fact: "Versions of The Scream were stolen from Oslo museums in 1994 and 2004, and recovered both times." },
      { label: "Liberty Leading the People", correctSlot: "S2", logicNote: "Delacroix's Liberty Leading the People is a famous Louvre painting, but it has never been stolen.", fact: "Liberty Leading the People has appeared on French banknotes, postage stamps, and even a Coldplay album cover." },
      { label: "French Crown Jewels", correctSlot: "S3", logicNote: "The French crown jewels were stolen from the Louvre, but they are jewelry, not a painting.", fact: "In October 2025, thieves used a lift truck to reach the Louvre's Apollo Gallery in daylight and escaped with crown jewels in under eight minutes." },
      { label: "Mona Lisa", correctSlot: "S4", logicNote: "The Mona Lisa is a famous Louvre painting that was once stolen.", fact: "The Mona Lisa was stolen in 1911 by a former Louvre worker, Vincenzo Peruggia — the theft helped make it the world's most famous painting." },
      { label: "Starry Night", correctSlot: null },
      { label: "Venus de Milo", correctSlot: null },
      { label: "Hope Diamond", correctSlot: null },
      { label: "Easel", correctSlot: null }
    ]
  }
},
  {
  date: "2026-10-16",
  easy: {
    title: "Toy + Made of Plastic + You Build With It",
    difficultyEstimate: 81,
    labels: { A: "Toy", B: "Made of Plastic", C: "You Build With It" },
    tiles: [
      { label: "Barbie", correctSlot: "S1", logicNote: "Barbie is a plastic toy, but she is for dressing and posing, not building.", fact: "Barbie's full name is Barbara Millicent Roberts." },
      { label: "Lincoln Logs", correctSlot: "S2", logicNote: "Lincoln Logs are a building toy, but they are made of wood rather than plastic.", fact: "Lincoln Logs were invented by John Lloyd Wright, son of the architect Frank Lloyd Wright." },
      { label: "PVC Pipe", correctSlot: "S3", logicNote: "PVC pipe is plastic and used for building, but it is plumbing material, not a toy.", fact: "PVC is one of the world's most-produced plastics — vinyl records are made from it too." },
      { label: "Lego", correctSlot: "S4", logicNote: "Lego is a plastic toy made for building.", fact: "The name Lego comes from the Danish phrase 'leg godt,' meaning 'play well.'" },
      { label: "Teddy Bear", correctSlot: null },
      { label: "Credit Card", correctSlot: null },
      { label: "Hammer", correctSlot: null },
      { label: "Cloud", correctSlot: null }
    ]
  },
  medium: {
    title: "Dog Breed + Small + Originated in Germany",
    difficultyEstimate: 52,
    labels: { A: "Dog Breed", B: "Small", C: "Originated in Germany" },
    tiles: [
      { label: "Chihuahua", correctSlot: "S1", logicNote: "The Chihuahua is a small dog breed, but it comes from Mexico, not Germany.", fact: "The Chihuahua is named after the Mexican state of Chihuahua." },
      { label: "Great Dane", correctSlot: "S2", logicNote: "Despite the name, the Great Dane is a German breed — but small it is not.", fact: "In Germany the Great Dane is called the Deutsche Dogge, or German mastiff — Denmark had little to do with it." },
      { label: "Gummy Bear", correctSlot: "S3", logicNote: "Gummy bears are small and were invented in Germany, but they are candy, not a dog breed.", fact: "Gummy bears were created in the 1920s by Hans Riegel, the German founder of Haribo." },
      { label: "Dachshund", correctSlot: "S4", logicNote: "The Dachshund is a small dog breed that originated in Germany.", fact: "Dachshund means 'badger dog' in German — they were bred to tunnel into badger burrows." },
      { label: "Golden Retriever", correctSlot: null },
      { label: "Hamster", correctSlot: null },
      { label: "BMW", correctSlot: null },
      { label: "Surfboard", correctSlot: null }
    ]
  },
  hard: {
    title: "Fictional Detective + Created by Agatha Christie + British",
    difficultyEstimate: 37,
    labels: { A: "Fictional Detective", B: "Created by Agatha Christie", C: "British" },
    tiles: [
      { label: "Hercule Poirot", correctSlot: "S1", logicNote: "Poirot is a fictional detective created by Agatha Christie, but he is famously Belgian, not British.", fact: "Christie grew so tired of Poirot that she privately called him 'a detestable, bombastic, tiresome little creature' — but kept writing him because readers loved him." },
      { label: "Sherlock Holmes", correctSlot: "S2", logicNote: "Sherlock Holmes is a British fictional detective, but he was created by Arthur Conan Doyle, not Agatha Christie.", fact: "Holmes never says 'Elementary, my dear Watson' in any of Conan Doyle's original stories." },
      { label: "The Mousetrap", correctSlot: "S3", logicNote: "The Mousetrap is an Agatha Christie work and a British institution, but it is a play, not a detective.", fact: "The Mousetrap has been running in London's West End since 1952 — the longest run of any play in history." },
      { label: "Miss Marple", correctSlot: "S4", logicNote: "Miss Marple is a British fictional detective created by Agatha Christie.", fact: "Christie said Miss Marple was inspired partly by her own grandmother's circle of sharp-eyed village friends." },
      { label: "Nancy Drew", correctSlot: null },
      { label: "Paddington Bear", correctSlot: null },
      { label: "Clue", correctSlot: null },
      { label: "Magnifying Glass", correctSlot: null }
    ]
  }
},
  {
  date: "2026-10-15",
  easy: {
    title: "Red + A Fruit + A Pizza Topping",
    difficultyEstimate: 82,
    labels: { A: "Red", B: "A Fruit", C: "A Pizza Topping" },
    tiles: [
      { label: "Cherry", correctSlot: "S1", logicNote: "A cherry is a red fruit, but you will not find cherries on a pizza.", fact: "George Washington's cherry tree story was invented by a biographer after his death." },
      { label: "Pepperoni", correctSlot: "S2", logicNote: "Pepperoni is red and a classic pizza topping, but it is meat, not fruit.", fact: "Pepperoni is an American invention — ask for 'peperoni' in Italy and you will get bell peppers." },
      { label: "Pineapple", correctSlot: "S3", logicNote: "Pineapple is a fruit and a famous (and controversial) pizza topping, but it is yellow, not red.", fact: "Hawaiian pizza, the pineapple-topped kind, was invented in Canada by a Greek immigrant in 1962." },
      { label: "Tomato", correctSlot: "S4", logicNote: "A tomato is red, botanically a fruit, and tops nearly every pizza as sauce or slices.", fact: "In 1893 the U.S. Supreme Court ruled tomatoes count as vegetables for tariff purposes, even though botanically they are fruits." },
      { label: "Mushroom", correctSlot: null },
      { label: "Banana", correctSlot: null },
      { label: "Fire Hydrant", correctSlot: null },
      { label: "Guitar", correctSlot: null }
    ]
  },
  medium: {
    title: "Fictional Character + Lives Underwater + Wears Clothes",
    difficultyEstimate: 50,
    labels: { A: "Fictional Character", B: "Lives Underwater", C: "Wears Clothes" },
    tiles: [
      { label: "Nemo", correctSlot: "S1", logicNote: "Nemo is a fictional character who lives underwater, but as a clownfish he wears nothing at all.", fact: "Finding Nemo was the first Pixar film to win the Oscar for Best Animated Feature." },
      { label: "Mickey Mouse", correctSlot: "S2", logicNote: "Mickey Mouse is a fictional character who wears clothes, but he lives on dry land.", fact: "Walt Disney himself was the voice of Mickey Mouse for nearly two decades." },
      { label: "Scuba Diver", correctSlot: "S3", logicNote: "A scuba diver spends time underwater wearing a wetsuit, but divers are real people, not fictional characters.", fact: "The word scuba started as an acronym: self-contained underwater breathing apparatus." },
      { label: "SpongeBob", correctSlot: "S4", logicNote: "SpongeBob is a fictional character who lives underwater and famously wears square pants.", fact: "SpongeBob was created by Stephen Hillenburg, a former marine biology teacher." },
      { label: "Garfield", correctSlot: null },
      { label: "Coral", correctSlot: null },
      { label: "Mannequin", correctSlot: null },
      { label: "Toaster", correctSlot: null }
    ]
  },
  hard: {
    title: "Musician + Goes by One Name + 1980s Icon",
    difficultyEstimate: 38,
    labels: { A: "Musician", B: "Goes by One Name", C: "1980s Icon" },
    tiles: [
      { label: "Adele", correctSlot: "S1", logicNote: "Adele is a musician who goes by one name, but she rose to fame in the 2010s, long after the 1980s.", fact: "Adele titled her albums 19, 21, 25, and 30 after the ages she was when she wrote them." },
      { label: "Michael Jackson", correctSlot: "S2", logicNote: "Michael Jackson was a defining musician of the 1980s, but he went by his full name, not a single one.", fact: "Michael Jackson's Thriller remains the best-selling studio album of all time." },
      { label: "Mr. T", correctSlot: "S3", logicNote: "Mr. T is a one-name 1980s icon from The A-Team and Rocky III, but he is an actor, not a musician.", fact: "Mr. T has said he chose his name so that the first word anyone said to him would be 'Mister.'" },
      { label: "Madonna", correctSlot: "S4", logicNote: "Madonna is a musician, goes by one name, and defined 1980s pop.", fact: "Madonna is her real first name — she was born Madonna Louise Ciccone." },
      { label: "Taylor Swift", correctSlot: null },
      { label: "Pelé", correctSlot: null },
      { label: "Rubik's Cube", correctSlot: null },
      { label: "Lighthouse", correctSlot: null }
    ]
  }
},
  {
  date: "2026-07-10",
  easy: {
    title: "Animal + Can Fly + Active at Night",
    difficultyEstimate: 82,
    labels: { A: "Animal", B: "Can Fly", C: "Active at Night" },
    tiles: [
      { label: "Butterfly", correctSlot: "S1", logicNote: "A butterfly is an animal that can fly, but most butterflies are active during the day rather than at night.", fact: "Butterflies taste with their feet, using chemical sensors to decide whether a leaf is the right place to lay eggs." },
      { label: "Raccoon", correctSlot: "S2", logicNote: "A raccoon is an animal that is active at night, but it cannot fly.", fact: "Raccoons have unusually sensitive front paws and often dunk food in water because wet paws help them feel texture better." },
      { label: "Red-Eye Flight", correctSlot: "S3", logicNote: "A red-eye flight flies at night, but it is an airplane trip rather than an animal.", fact: "Red-eye flights get their name from the tired, bloodshot eyes passengers may have after flying overnight instead of sleeping in a bed." },
      { label: "Bat", correctSlot: "S4", logicNote: "A bat is an animal that can fly and is active at night.", fact: "Bats are the only mammals capable of true powered flight; flying squirrels only glide." },
      { label: "Dog", correctSlot: null },
      { label: "Kite", correctSlot: null },
      { label: "Moon", correctSlot: null },
      { label: "Chair", correctSlot: null }
    ]
  },
  medium: {
    title: "Company + Car-Related + Founded in Germany",
    difficultyEstimate: 48,
    labels: { A: "Company", B: "Car-Related", C: "Founded in Germany" },
    tiles: [
      { label: "Toyota", correctSlot: "S1", logicNote: "Toyota is a car-related company, but it was founded in Japan rather than Germany.", fact: "Toyota began as part of a loom-making business before becoming one of the world's largest automakers." },
      { label: "Adidas", correctSlot: "S2", logicNote: "Adidas is a company founded in Germany, but it is known for athletic gear rather than cars.", fact: "Adidas and Puma were founded by feuding brothers from the same small German town, Herzogenaurach." },
      { label: "Autobahn", correctSlot: "S3", logicNote: "The Autobahn is car-related and German, but it is a highway system rather than a company.", fact: "Some Autobahn stretches have no general speed limit, but they still have strict rules about passing and lane discipline." },
      { label: "Volkswagen", correctSlot: "S4", logicNote: "Volkswagen is a car-related company founded in Germany.", fact: "Volkswagen means 'people's car' in German, and the Beetle became one of the most-produced car designs in history." },
      { label: "Nike", correctSlot: null },
      { label: "Steering Wheel", correctSlot: null },
      { label: "Berlin Wall", correctSlot: null },
      { label: "Coffee Mug", correctSlot: null }
    ]
  },
  hard: {
    title: "Country + Hosted Summer Olympics + Southern Hemisphere",
    difficultyEstimate: 36,
    labels: { A: "Country", B: "Hosted Summer Olympics", C: "Southern Hemisphere" },
    tiles: [
      { label: "Greece", correctSlot: "S1", logicNote: "Greece is a country that has hosted the Summer Olympics, but it is in the Northern Hemisphere.", fact: "Athens hosted the first modern Olympics in 1896 and hosted again in 2004." },
      { label: "New Zealand", correctSlot: "S2", logicNote: "New Zealand is a country in the Southern Hemisphere, but it has not hosted the Summer Olympics.", fact: "New Zealand has won Olympic medals in sports as varied as rowing, sailing, rugby sevens, and trampolining." },
      { label: "Sydney", correctSlot: "S3", logicNote: "Sydney is in the Southern Hemisphere and hosted the Summer Olympics, but it is a city rather than a country.", fact: "The 2000 Sydney Olympics opened with a celebration of Australia's Indigenous history and featured Cathy Freeman lighting the cauldron." },
      { label: "Australia", correctSlot: "S4", logicNote: "Australia is a country in the Southern Hemisphere that has hosted the Summer Olympics.", fact: "Australia has hosted the Summer Olympics twice, in Melbourne in 1956 and Sydney in 2000, with Brisbane scheduled for 2032." },
      { label: "Norway", correctSlot: null },
      { label: "Olympic Torch", correctSlot: null },
      { label: "Antarctica", correctSlot: null },
      { label: "Backpack", correctSlot: null }
    ]
  }
},
  {
  date: "2026-07-09",
  easy: {
    title: "Fruit + Red + Grows on Trees",
    difficultyEstimate: 82,
    labels: { A: "Fruit", B: "Red", C: "Grows on Trees" },
    tiles: [
      { label: "Strawberry", correctSlot: "S1", logicNote: "A strawberry is a red fruit, but it grows on low plants rather than trees.", fact: "Strawberries are the only common fruit with seeds on the outside, and each berry can carry about 200 seeds." },
      { label: "Pear", correctSlot: "S2", logicNote: "A pear is a fruit that grows on trees, but most pears are green, yellow, or brown rather than red.", fact: "Pears ripen best off the tree; if left to soften on the branch, they often turn mushy from the inside out." },
      { label: "Maple Leaf", correctSlot: "S3", logicNote: "A maple leaf can be red and grows on trees, but it is a leaf rather than a fruit.", fact: "The red maple leaf became Canada's official flag symbol in 1965, after nearly 6,000 flag designs were considered." },
      { label: "Apple", correctSlot: "S4", logicNote: "An apple is a red fruit that grows on trees.", fact: "There are more than 7,500 named apple varieties, but grocery stores usually sell only a small handful because they ship and store well." },
      { label: "Blueberry", correctSlot: null },
      { label: "Stop Sign", correctSlot: null },
      { label: "Basket", correctSlot: null },
      { label: "Notebook", correctSlot: null }
    ]
  },
  medium: {
    title: "Song + Disney Movie-Related + About Snow or Ice",
    difficultyEstimate: 47,
    labels: { A: "Song", B: "Disney Movie-Related", C: "About Snow or Ice" },
    tiles: [
      { label: "Circle of Life", correctSlot: "S1", logicNote: "Circle of Life is a song from a Disney movie, but it is not about snow or ice.", fact: "Circle of Life opens The Lion King with Zulu lyrics written by South African composer Lebo M." },
      { label: "Winter Wonderland", correctSlot: "S2", logicNote: "Winter Wonderland is a song about snow and winter, but it was not written for a Disney movie.", fact: "Winter Wonderland was written in 1934 after lyricist Dick Smith looked out from a Pennsylvania tuberculosis sanatorium at a snowy park." },
      { label: "Frozen", correctSlot: "S3", logicNote: "Frozen is Disney movie-related and about snow and ice, but the tile is the movie rather than a song.", fact: "Frozen was loosely inspired by Hans Christian Andersen's fairy tale The Snow Queen, though Disney changed nearly everything about the plot." },
      { label: "Let It Go", correctSlot: "S4", logicNote: "Let It Go is a song from the Disney movie Frozen and is about ice powers.", fact: "Let It Go changed Elsa from a villain into a sympathetic character after the songwriters gave her a defiant, self-accepting anthem." },
      { label: "Radio", correctSlot: null },
      { label: "Mickey Mouse", correctSlot: null },
      { label: "Snowman", correctSlot: null },
      { label: "Pencil", correctSlot: null }
    ]
  },
  hard: {
    title: "Novel + Written by Woman + Set During War",
    difficultyEstimate: 36,
    labels: { A: "Novel", B: "Written by Woman", C: "Set During War" },
    tiles: [
      { label: "Catch-22", correctSlot: "S2", logicNote: "Catch-22 is a novel set during war, but it was written by Joseph Heller rather than by a woman.", fact: "Catch-22 gave English a new phrase: a 'catch-22' is a trap where the rules make escape impossible." },
      { label: "Pride and Prejudice", correctSlot: "S1", logicNote: "Pride and Prejudice is a novel written by Jane Austen, but it is not set during war.", fact: "Jane Austen originally titled Pride and Prejudice First Impressions before revising and publishing it in 1813." },
      { label: "Anne Frank's Diary", correctSlot: "S3", logicNote: "Anne Frank's Diary was written by a girl during World War II, but it is a real diary rather than a novel.", fact: "Anne Frank got the diary as a 13th birthday present on June 12, 1942, three weeks before her family went into hiding — the last entry was written just three days before their arrest." },
      { label: "Gone with the Wind", correctSlot: "S4", logicNote: "Gone with the Wind is a novel written by Margaret Mitchell and set during the Civil War era.", fact: "Margaret Mitchell wrote Gone with the Wind while recovering from an ankle injury and kept the manuscript hidden around her apartment for years." },
      { label: "Moby-Dick", correctSlot: null },
      { label: "Queen Victoria", correctSlot: null },
      { label: "Battlefield", correctSlot: null },
      { label: "Coffee Mug", correctSlot: null }
    ]
  }
},
  {
  date: "2026-07-08",
  easy: {
    title: "Food + Made from Apples + Served Hot",
    difficultyEstimate: 82,
    labels: { A: "Food", B: "Made from Apples", C: "Served Hot" },
    tiles: [
      { label: "Applesauce", correctSlot: "S1", logicNote: "Applesauce is food made from apples, but it is usually served cold or at room temperature.", fact: "Applesauce was once a practical way to preserve apples through winter before refrigeration was common." },
      { label: "Soup", correctSlot: "S2", logicNote: "Soup is food often served hot, but it is not usually made from apples.", fact: "The oldest known soup evidence comes from pottery in China dating back about 20,000 years." },
      { label: "Mulled Cider", correctSlot: "S3", logicNote: "Mulled cider is made from apples and warmed with spices, but it is a drink rather than food.", fact: "Mulling cider by warming it with cinnamon, cloves, and orange peel dates back centuries in England, where the drink was believed to ward off winter chills and bad spirits." },
      { label: "Apple Pie", correctSlot: "S4", logicNote: "Apple pie is food made from apples and is often served hot.", fact: "The phrase 'as American as apple pie' is funny historically: apple pie recipes existed in England centuries before the United States." },
      { label: "Bread", correctSlot: null },
      { label: "Orchard", correctSlot: null },
      { label: "Fireplace", correctSlot: null },
      { label: "Fork", correctSlot: null }
    ]
  },
  medium: {
    title: "Company + Phone-Related + South Korean",
    difficultyEstimate: 47,
    labels: { A: "Company", B: "Phone-Related", C: "South Korean" },
    tiles: [
      { label: "Apple", correctSlot: "S1", logicNote: "Apple is a company strongly linked to phones, but it is American rather than South Korean.", fact: "The first iPhone in 2007 had no App Store; third-party apps arrived a year later with iPhone OS 2." },
      { label: "Hyundai", correctSlot: "S2", logicNote: "Hyundai is a South Korean company, but it is best known for cars rather than phones.", fact: "Hyundai began as a construction company in 1947 before becoming a major automaker." },
      { label: "Galaxy S", correctSlot: "S3", logicNote: "Galaxy S is a South Korean phone line, but it is a product line rather than a company.", fact: "Samsung's first Galaxy S phone launched in 2010 and helped turn Android into a true iPhone rival." },
      { label: "Samsung", correctSlot: "S4", logicNote: "Samsung is a South Korean company strongly linked to phones.", fact: "Samsung began in 1938 as a trading company selling dried fish, noodles, and groceries before moving into electronics decades later." },
      { label: "Toyota", correctSlot: null },
      { label: "Smartphone", correctSlot: null },
      { label: "Seoul", correctSlot: null },
      { label: "Pillow", correctSlot: null }
    ]
  },
  hard: {
    title: "Nobel Prize Winner + Scientist + Woman",
    difficultyEstimate: 35,
    labels: { A: "Nobel Prize Winner", B: "Scientist", C: "Woman" },
    tiles: [
      { label: "Albert Einstein", correctSlot: "S1", logicNote: "Albert Einstein was a Nobel Prize-winning scientist, but he was not a woman.", fact: "Einstein won the Nobel Prize for explaining the photoelectric effect, not for relativity." },
      { label: "Malala Yousafzai", correctSlot: "S2", logicNote: "Malala Yousafzai is a woman who won a Nobel Prize, but she is an education activist rather than a scientist.", fact: "Malala was 17 when she received the Nobel Peace Prize, making her the youngest Nobel laureate ever." },
      { label: "Rosalind Franklin", correctSlot: "S3", logicNote: "Rosalind Franklin was a woman scientist, but she did not receive a Nobel Prize.", fact: "Franklin's X-ray image known as Photo 51 helped reveal DNA's double-helix structure, but she died before the Nobel Prize for the discovery was awarded." },
      { label: "Marie Curie", correctSlot: "S4", logicNote: "Marie Curie was a woman scientist who won Nobel Prizes.", fact: "Marie Curie is still the only person to win Nobel Prizes in two different sciences: physics and chemistry." },
      { label: "Isaac Newton", correctSlot: null },
      { label: "Peace Medal", correctSlot: null },
      { label: "Queen Victoria", correctSlot: null },
      { label: "Microscope", correctSlot: null }
    ]
  }
},
  {
  date: "2026-07-07",
  easy: {
    title: "Food + Frozen + Served on a Stick",
    difficultyEstimate: 82,
    labels: { A: "Food", B: "Frozen", C: "Served on a Stick" },
    tiles: [
      { label: "Ice Cream Scoop", correctSlot: "S1", logicNote: "An ice cream scoop is frozen food, but it is usually served in a cone or bowl rather than on a stick.", fact: "The first ice cream cones became famous at the 1904 St. Louis World's Fair, where vendors reportedly improvised cones when dishes ran short." },
      { label: "Corn Dog", correctSlot: "S2", logicNote: "A corn dog is food served on a stick, but it is served hot rather than frozen.", fact: "Corn dogs became a fairground staple because the stick made them easy to eat while walking." },
      { label: "Icicle", correctSlot: "S3", logicNote: "An icicle is frozen and shaped like a stick, but it is not food.", fact: "Icicles form when melting snow refreezes at the roof edge, which can signal poor insulation in a house." },
      { label: "Fudgesicle", correctSlot: "S4", logicNote: "A Fudgesicle is frozen chocolate food served on a stick.", fact: "The Fudgsicle debuted in 1928 when Popsicle Corp. added a chocolate variety to its lineup — it uses cocoa and milk solids instead of fruit syrup, giving it a softer, creamier bite than a fruit popsicle." },
      { label: "Salad", correctSlot: null },
      { label: "Ice Cube", correctSlot: null },
      { label: "Toothpick", correctSlot: null },
      { label: "Notebook", correctSlot: null }
    ]
  },
  medium: {
    title: "Movie + Involves Shakespeare + High School-Related",
    difficultyEstimate: 47,
    labels: { A: "Movie", B: "Involves Shakespeare", C: "High School-Related" },
    tiles: [
      { label: "Romeo + Juliet", correctSlot: "S1", logicNote: "Romeo + Juliet is a movie that adapts Shakespeare's play, but it is not set in a high school.", fact: "Baz Luhrmann kept Shakespeare's original dialogue in Romeo + Juliet while moving the story to a neon, gun-filled modern city." },
      { label: "Mean Girls", correctSlot: "S2", logicNote: "Mean Girls is a high school-related movie, but it does not involve Shakespeare.", fact: "Mean Girls was partly inspired by a nonfiction parenting book called Queen Bees and Wannabes." },
      { label: "Freshman English Class", correctSlot: "S3", logicNote: "Freshman English classes routinely involve Shakespeare and happen in high school, but a class is not a movie.", fact: "Romeo and Juliet became a standard freshman English text partly because the play's teenage protagonists and short length let students finish it in a single term." },
      { label: "10 Things I Hate About You", correctSlot: "S4", logicNote: "10 Things I Hate About You is a high-school movie that involves Shakespeare — it retells The Taming of the Shrew.", fact: "10 Things I Hate About You filmed at a real public high school in Tacoma, Washington, whose castle-like building became part of the movie's look." },
      { label: "Popcorn", correctSlot: null },
      { label: "Hamlet", correctSlot: null },
      { label: "Locker", correctSlot: null },
      { label: "Calculator", correctSlot: null }
    ]
  },
  hard: {
    title: "Country + Uses Dollar Currency + In the Caribbean",
    difficultyEstimate: 36,
    labels: { A: "Country", B: "Uses Dollar Currency", C: "In the Caribbean" },
    tiles: [
      { label: "United States", correctSlot: "S1", logicNote: "The United States is a country that uses a dollar currency, but it is not in the Caribbean.", fact: "The U.S. dollar's green color was chosen partly because green ink resisted chemical changes and made counterfeiting harder in the 1800s." },
      { label: "Cuba", correctSlot: "S2", logicNote: "Cuba is a country in the Caribbean, but it uses the Cuban peso rather than a dollar currency.", fact: "Cuba is the largest island in the Caribbean and sits only about 90 miles from Florida." },
      { label: "Puerto Rico", correctSlot: "S3", logicNote: "Puerto Rico is in the Caribbean and uses the U.S. dollar, but it is a U.S. territory rather than a country.", fact: "Puerto Rico has its own Olympic team even though Puerto Ricans are U.S. citizens." },
      { label: "Jamaica", correctSlot: "S4", logicNote: "Jamaica is a Caribbean country that uses a dollar currency, the Jamaican dollar.", fact: "Jamaica's dollar symbol is J$, used to distinguish it from other dollar currencies around the world." },
      { label: "Mexico", correctSlot: null },
      { label: "Dollar Bill", correctSlot: null },
      { label: "Island Beach", correctSlot: null },
      { label: "Stapler", correctSlot: null }
    ]
  }
},
  {
  date: "2026-07-06",
  easy: {
    title: "Vehicle + Has Wheels + Powered by Human",
    difficultyEstimate: 82,
    labels: { A: "Vehicle", B: "Has Wheels", C: "Powered by Human" },
    tiles: [
      { label: "Car", correctSlot: "S1", logicNote: "A car is a vehicle with wheels, but it is powered by an engine rather than by a human.", fact: "The first long-distance automobile trip was made in 1888 by Bertha Benz, who drove about 65 miles to prove her husband's car was practical." },
      { label: "Kayak", correctSlot: "S2", logicNote: "A kayak is a vehicle powered by a human paddler, but it does not have wheels.", fact: "Traditional kayaks were developed by Arctic Indigenous peoples and often used seal skins stretched over a driftwood or whalebone frame." },
      { label: "Shopping Cart", correctSlot: "S3", logicNote: "A shopping cart has wheels and is pushed by a person, but it is not a vehicle.", fact: "The shopping cart was invented in 1937 by Oklahoma grocer Sylvan Goldman, who first had to hire models to push them so customers would not feel embarrassed using one." },
      { label: "Bicycle", correctSlot: "S4", logicNote: "A bicycle is a vehicle with wheels that is powered by a human.", fact: "Early bicycles with giant front wheels were called penny-farthings because the two wheels looked like a large penny beside a tiny farthing coin." },
      { label: "Boat", correctSlot: null },
      { label: "Wheel", correctSlot: null },
      { label: "Jogger", correctSlot: null },
      { label: "Chair", correctSlot: null }
    ]
  },
  medium: {
    title: "Capital City + Starts With B + In South America",
    difficultyEstimate: 47,
    labels: { A: "Capital City", B: "Starts With B", C: "In South America" },
    tiles: [
      { label: "Lima", correctSlot: "S2", logicNote: "Lima is a capital city in South America, but it does not start with B.", fact: "Lima is one of the driest capital cities in the world, despite sitting beside the Pacific Ocean." },
      { label: "Berlin", correctSlot: "S1", logicNote: "Berlin is a capital city that starts with B, but it is in Europe rather than South America.", fact: "Berlin has more bridges than Venice, thanks to its rivers, canals, and lakes." },
      { label: "Brazil", correctSlot: "S3", logicNote: "Brazil starts with B and is in South America, but it is a country rather than a capital city.", fact: "Brazil is so large that it borders every South American country except Chile and Ecuador." },
      { label: "Bogota", correctSlot: "S4", logicNote: "Bogota is a capital city in South America that starts with B.", fact: "Bogota sits high in the Andes at about 8,660 feet above sea level, making it one of the world's highest major capitals." },
      { label: "Paris", correctSlot: null },
      { label: "Book", correctSlot: null },
      { label: "Andes Mountains", correctSlot: null },
      { label: "Notebook", correctSlot: null }
    ]
  },
  hard: {
    title: "Country + Constitutional Monarchy + In Europe",
    difficultyEstimate: 36,
    labels: { A: "Country", B: "Constitutional Monarchy", C: "In Europe" },
    tiles: [
      { label: "Japan", correctSlot: "S1", logicNote: "Japan is a country with a constitutional monarchy, but it is in Asia rather than Europe.", fact: "Japan's emperor is often described as the world's oldest continuous hereditary monarchy, with traditional origins stretching back more than 2,000 years." },
      { label: "France", correctSlot: "S2", logicNote: "France is a country in Europe, but it is a republic rather than a constitutional monarchy.", fact: "France's last monarch, Napoleon III, was overthrown in 1870 after defeat in the Franco-Prussian War." },
      { label: "Buckingham Palace", correctSlot: "S3", logicNote: "Buckingham Palace is tied to a constitutional monarchy and is in Europe, but it is a building rather than a country.", fact: "Buckingham Palace has 775 rooms, including 78 bathrooms, and the Royal Standard flies above it when the monarch is inside." },
      { label: "United Kingdom", correctSlot: "S4", logicNote: "The United Kingdom is a European country with a constitutional monarchy.", fact: "Britain's monarch reigns but does not rule; the elected Parliament and prime minister hold political power." },
      { label: "Brazil", correctSlot: null },
      { label: "Crown", correctSlot: null },
      { label: "Eiffel Tower", correctSlot: null },
      { label: "Desk", correctSlot: null }
    ]
  }
},
  {
  date: "2026-07-05",
  easy: {
    title: "Food + Yellow + Long",
    difficultyEstimate: 82,
    labels: { A: "Food", B: "Yellow", C: "Long" },
    tiles: [
      { label: "Lemon", correctSlot: "S1", logicNote: "A lemon is yellow food, but it is round or oval rather than long.", fact: "British sailors were nicknamed 'limeys' because citrus fruit helped prevent scurvy on long voyages." },
      { label: "Celery Stick", correctSlot: "S2", logicNote: "A celery stick is long food, but it is green rather than yellow.", fact: "Celery has been found in ancient Egyptian tombs, but it became a fashionable crunchy table vegetable in Europe much later." },
      { label: "Pencil", correctSlot: "S3", logicNote: "A pencil is yellow and long, but it is not food.", fact: "Yellow pencils became popular in the 1890s because yellow paint signaled high-quality graphite from China, where yellow was associated with royalty." },
      { label: "Banana", correctSlot: "S4", logicNote: "A banana is yellow, long food.", fact: "Bananas are technically berries, and the plants they grow on are giant herbs rather than trees." },
      { label: "Apple", correctSlot: null },
      { label: "Sun", correctSlot: null },
      { label: "Rope", correctSlot: null },
      { label: "Chair", correctSlot: null }
    ]
  },
  medium: {
    title: "TV Show + Set in Workplace + Mockumentary",
    difficultyEstimate: 48,
    labels: { A: "TV Show", B: "Set in Workplace", C: "Mockumentary" },
    tiles: [
      { label: "Grey's Anatomy", correctSlot: "S1", logicNote: "Grey's Anatomy is a TV show set in a workplace, but it is not a mockumentary.", fact: "Grey's Anatomy was named after both the medical textbook Gray's Anatomy and lead character Meredith Grey." },
      { label: "Modern Family", correctSlot: "S2", logicNote: "Modern Family is a TV mockumentary, but it is mainly about home and family life rather than a workplace.", fact: "Modern Family never explains who the characters are supposedly speaking to in its documentary-style interviews." },
      { label: "Dunder Mifflin", correctSlot: "S3", logicNote: "Dunder Mifflin is a workplace presented in a mockumentary style, but it is a fictional company rather than a TV show.", fact: "The Dunder Mifflin paper company was named after two imaginary founders; neither Dunder nor Mifflin ever appears on The Office." },
      { label: "The Office", correctSlot: "S4", logicNote: "The Office is a TV show set in a workplace and filmed as a mockumentary.", fact: "The Office used a real documentary camera style so actors could make eye contact with the camera after awkward moments, turning silent reactions into punchlines." },
      { label: "Friends", correctSlot: null },
      { label: "Cubicle", correctSlot: null },
      { label: "Camera Crew", correctSlot: null },
      { label: "Lamp", correctSlot: null }
    ]
  },
  hard: {
    title: "Capital City + On an Island + In Europe",
    difficultyEstimate: 36,
    labels: { A: "Capital City", B: "On an Island", C: "In Europe" },
    tiles: [
      { label: "Havana", correctSlot: "S1", logicNote: "Havana is a capital city on an island, but it is in the Caribbean rather than Europe.", fact: "Havana's old city still contains Spanish colonial fortresses built to protect ships carrying silver across the Atlantic." },
      { label: "Paris", correctSlot: "S2", logicNote: "Paris is a capital city in Europe, but it is not on an island.", fact: "Paris began on the Ile de la Cite, a small island in the Seine, but the modern capital spreads far beyond it." },
      { label: "Iceland", correctSlot: "S3", logicNote: "Iceland is an island in Europe, but it is a country rather than a capital city.", fact: "Iceland runs almost entirely on renewable electricity, mainly hydropower and geothermal energy." },
      { label: "Reykjavik", correctSlot: "S4", logicNote: "Reykjavik is a capital city on an island in Europe.", fact: "Reykjavik means 'smoky bay,' a name tied to the steam early settlers saw rising from nearby geothermal hot springs." },
      { label: "Cairo", correctSlot: null },
      { label: "Madagascar", correctSlot: null },
      { label: "Euro Coin", correctSlot: null },
      { label: "Backpack", correctSlot: null }
    ]
  }
},
  {
  date: "2026-07-04",
  easy: {
    title: "Food + Cookout Item + Served Hot",
    difficultyEstimate: 82,
    labels: { A: "Food", B: "Cookout Item", C: "Served Hot" },
    tiles: [
      { label: "Potato Salad", correctSlot: "S1", logicNote: "Potato salad is food served at cookouts, but it is usually served cold.", fact: "American potato salad became popular through German immigrant communities, who brought vinegar-and-potato dishes to the United States." },
      { label: "Soup", correctSlot: "S2", logicNote: "Soup is food that is served hot, but it is not a typical cookout item.", fact: "Archaeologists have found evidence of soup-making in pottery from China dating back about 20,000 years." },
      { label: "Grill", correctSlot: "S3", logicNote: "A grill is a cookout item that gets hot, but it is not food.", fact: "Charcoal grilling gets its smoky flavor from wood compounds that vaporize and settle back onto the food as it cooks." },
      { label: "Hot Dog", correctSlot: "S4", logicNote: "A hot dog is food, a cookout item, and served hot.", fact: "Americans eat an estimated 150 million hot dogs on the Fourth of July alone, enough to stretch from Washington, D.C. to Los Angeles several times." },
      { label: "Apple", correctSlot: null },
      { label: "Picnic Blanket", correctSlot: null },
      { label: "Campfire", correctSlot: null },
      { label: "Sunglasses", correctSlot: null }
    ]
  },
  medium: {
    title: "Movie + Set in New York + Christmas",
    difficultyEstimate: 47,
    labels: { A: "Movie", B: "Set in New York", C: "Christmas" },
    tiles: [
      { label: "Taxi Driver", correctSlot: "S1", logicNote: "Taxi Driver is a movie set in New York, but it is not a Christmas story.", fact: "Taxi Driver captured a grittier 1970s New York, with Robert De Niro actually getting a cab license to prepare for the role." },
      { label: "The Polar Express", correctSlot: "S2", logicNote: "The Polar Express is a Christmas movie, but it is not set in New York.", fact: "The Polar Express was one of the first major films made entirely with motion-capture performance technology." },
      { label: "Rockefeller Center Tree", correctSlot: "S3", logicNote: "The Rockefeller Center Tree is in New York and tied to Christmas, but it is not a movie.", fact: "The first Rockefeller Center Christmas tree was put up by construction workers in 1931 during the Great Depression." },
      { label: "Miracle on 34th Street", correctSlot: "S4", logicNote: "Miracle on 34th Street is a Christmas movie set in New York.", fact: "Miracle on 34th Street was released in May, not December, because the studio thought more people went to movies in warm weather." },
      { label: "Casablanca", correctSlot: null },
      { label: "Times Square", correctSlot: null },
      { label: "Santa Hat", correctSlot: null },
      { label: "Fork", correctSlot: null }
    ]
  },
  hard: {
    title: "U.S. State + Atlantic Coast + Starts With N",
    difficultyEstimate: 36,
    labels: { A: "U.S. State", B: "Atlantic Coast", C: "Starts With N" },
    tiles: [
      { label: "Florida", correctSlot: "S1", logicNote: "Florida is a U.S. state on the Atlantic Coast, but it does not start with N.", fact: "Florida has the longest coastline in the contiguous United States, stretching along both the Atlantic Ocean and the Gulf of Mexico." },
      { label: "Nebraska", correctSlot: "S2", logicNote: "Nebraska is a U.S. state that starts with N, but it has no Atlantic Coast.", fact: "Nebraska is the only triply landlocked U.S. state, meaning you must cross at least three states to reach an ocean." },
      { label: "New York City", correctSlot: "S3", logicNote: "New York City starts with N and sits on the Atlantic Coast, but it is a city rather than a U.S. state.", fact: "New York Harbor was once protected by giant oyster reefs; before pollution and overharvesting, the harbor held roughly half the world's oysters." },
      { label: "New Jersey", correctSlot: "S4", logicNote: "New Jersey is a U.S. state on the Atlantic Coast that starts with N.", fact: "New Jersey has more than 130 miles of Atlantic shoreline, and its boardwalk in Atlantic City opened in 1870 to keep beach sand out of hotel lobbies." },
      { label: "California", correctSlot: null },
      { label: "Beach Umbrella", correctSlot: null },
      { label: "Notebook", correctSlot: null },
      { label: "Spoon", correctSlot: null }
    ]
  }
},
  {
  date: "2026-07-03",
  easy: {
    title: "Plant + Yellow in Color + Eaten as Food",
    difficultyEstimate: 82,
    labels: { A: "Plant", B: "Yellow in Color", C: "Eaten as Food" },
    tiles: [
      { label: "Daffodil", correctSlot: "S1", logicNote: "A daffodil is a yellow plant, but it is grown for its flowers rather than eaten as food.", fact: "Daffodil bulbs contain toxic compounds that taste so bitter that squirrels and deer almost always leave spring gardens alone after one bite." },
      { label: "Spinach", correctSlot: "S2", logicNote: "Spinach is a plant eaten as food, but it is green rather than yellow.", fact: "Spinach was Catherine de Medici's favorite vegetable — when she became queen of France in the 1500s, dishes served on a bed of spinach were named 'Florentine' in her honor." },
      { label: "Cheddar Cheese", correctSlot: "S3", logicNote: "Cheddar cheese is yellow and eaten as food, but it is a dairy product rather than a plant.", fact: "Cheddar's familiar orange-yellow color comes from a flavorless dye called annatto, made from the seeds of a tropical Latin American tree." },
      { label: "Corn", correctSlot: "S4", logicNote: "Corn is a yellow plant that is eaten as food.", fact: "Modern corn was bred from a wild grass called teosinte over thousands of years — early teosinte ears were less than an inch long and held only a few hard kernels." },
      { label: "Oak Tree", correctSlot: null },
      { label: "Sun", correctSlot: null },
      { label: "Hamburger", correctSlot: null },
      { label: "Stapler", correctSlot: null }
    ]
  },
  medium: {
    title: "Famous Person + From Italy + From Before 1600",
    difficultyEstimate: 47,
    labels: { A: "Famous Person", B: "From Italy", C: "From Before 1600" },
    tiles: [
      { label: "Sophia Loren", correctSlot: "S1", logicNote: "Sophia Loren is a famous person from Italy, but she was born in 1934 — long after 1600.", fact: "Sophia Loren was the first actress to win an Academy Award for a role in a non-English-language film, for the 1960 Italian drama Two Women." },
      { label: "Genghis Khan", correctSlot: "S2", logicNote: "Genghis Khan was a famous person from before 1600, but he was a Mongol leader rather than an Italian.", fact: "Genghis Khan's Mongol empire became the largest contiguous land empire in history — at its peak it stretched from the Pacific Ocean to Eastern Europe." },
      { label: "Roman Colosseum", correctSlot: "S3", logicNote: "The Roman Colosseum is in Italy and dates from before 1600, but it is a building rather than a person.", fact: "The Roman Colosseum could hold up to 80,000 spectators and was even flooded for staged naval battles in its earliest years." },
      { label: "Leonardo da Vinci", correctSlot: "S4", logicNote: "Leonardo da Vinci was a famous person from Italy who lived from 1452 to 1519 — well before 1600.", fact: "Da Vinci's notebooks contain designs for flying machines, tanks, parachutes, and even contact lenses centuries before any of them were actually invented." },
      { label: "Pablo Picasso", correctSlot: null },
      { label: "Ferrari", correctSlot: null },
      { label: "Pyramids of Giza", correctSlot: null },
      { label: "Stapler", correctSlot: null }
    ]
  },
  hard: {
    title: "Country + In the European Union + Borders the Mediterranean Sea",
    difficultyEstimate: 37,
    labels: { A: "Country", B: "In the European Union", C: "Borders the Mediterranean Sea" },
    tiles: [
      { label: "Germany", correctSlot: "S1", logicNote: "Germany is a country in the European Union, but it does not border the Mediterranean Sea.", fact: "Germany's coastlines only reach the North Sea and the Baltic Sea — to get to the Mediterranean from Berlin, you would have to cross at least one other country." },
      { label: "Tunisia", correctSlot: "S2", logicNote: "Tunisia is a country with Mediterranean coastline, but it is not in the European Union.", fact: "Tunisia's capital Tunis sits across the Mediterranean from Sicily, less than 100 miles away — closer than New York City is to Boston." },
      { label: "Sicily", correctSlot: "S3", logicNote: "Sicily borders the Mediterranean and is in the European Union as part of Italy, but it is a region rather than its own country.", fact: "Sicily is the largest island in the Mediterranean and home to Mount Etna, Europe's most active volcano." },
      { label: "Italy", correctSlot: "S4", logicNote: "Italy is a European Union country with a long Mediterranean coastline.", fact: "Italy's boot-shaped peninsula juts so far south into the Mediterranean that Sicily is actually closer to Tunisia than to Rome." },
      { label: "Norway", correctSlot: null },
      { label: "Olive Tree", correctSlot: null },
      { label: "Euro Coin", correctSlot: null },
      { label: "Pencil", correctSlot: null }
    ]
  }
},
  {
  date: "2026-07-02",
  easy: {
    title: "Sport + Uses a Stick + Involves Ice",
    difficultyEstimate: 81,
    labels: { A: "Sport", B: "Uses a Stick", C: "Involves Ice" },
    tiles: [
      { label: "Lacrosse", correctSlot: "S1", logicNote: "Lacrosse is a sport played with a long stick, but it is played on grass and does not involve ice.", fact: "Lacrosse is one of North America's oldest sports — it was invented and refined by Indigenous nations centuries before European contact, sometimes with games involving hundreds of players." },
      { label: "Speed Skating", correctSlot: "S2", logicNote: "Speed skating is a sport that involves ice, but it does not use a stick.", fact: "Top speed skaters can reach over 35 miles per hour — fast enough to outrun most house cats and roughly the speed limit on a city street." },
      { label: "Popsicle", correctSlot: "S3", logicNote: "A popsicle is held by a stick and is made of frozen ice, but eating one is not a sport.", fact: "The popsicle was invented by accident in 1905 by an 11-year-old who left a cup of sugary soda with a stirring stick outside on a freezing night." },
      { label: "Ice Hockey", correctSlot: "S4", logicNote: "Ice hockey is a sport played with a stick that involves ice.", fact: "Pucks are frozen to about minus 14 degrees Fahrenheit before games — a frozen puck slides cleanly on the ice, while a warm one would bounce unpredictably." },
      { label: "Tennis", correctSlot: null },
      { label: "Walking Cane", correctSlot: null },
      { label: "Ice Cube", correctSlot: null },
      { label: "Pillow", correctSlot: null }
    ]
  },
  medium: {
    title: "Movie + Space + Released in 1970s",
    difficultyEstimate: 46,
    labels: { A: "Movie", B: "Space", C: "Released in 1970s" },
    tiles: [
      { label: "Apollo 13", correctSlot: "S1", logicNote: "Apollo 13 is a movie about space, but it was released in the 1990s rather than the 1970s.", fact: "Apollo 13 dramatizes the real NASA mission that suffered an oxygen tank explosion in 1970." },
      { label: "Rocky", correctSlot: "S2", logicNote: "Rocky is a movie released in the 1970s, but it is about boxing rather than space.", fact: "Rocky won Best Picture for films released in 1976." },
      { label: "Voyager 1", correctSlot: "S3", logicNote: "Voyager 1 is space-related and launched in the 1970s, but it is not a movie.", fact: "Voyager 1 launched in 1977 and later became the first human-made object to enter interstellar space." },
      { label: "Star Wars", correctSlot: "S4", logicNote: "Star Wars is a space movie released in the 1970s.", fact: "The original Star Wars opened in 1977 and became one of the most influential blockbusters ever made." },
      { label: "Movie Ticket", correctSlot: null },
      { label: "Moon", correctSlot: null },
      { label: "Disco Ball", correctSlot: null },
      { label: "Notebook", correctSlot: null }
    ]
  },
  hard: {
    title: "Country + Speaks Spanish + In South America",
    difficultyEstimate: 37,
    labels: { A: "Country", B: "Speaks Spanish", C: "In South America" },
    tiles: [
      { label: "Mexico", correctSlot: "S1", logicNote: "Mexico is a Spanish-speaking country, but it is in North America rather than South America.", fact: "Mexico is the world's most populous Spanish-speaking country." },
      { label: "Brazil", correctSlot: "S2", logicNote: "Brazil is a country in South America, but Portuguese is its official language rather than Spanish.", fact: "Brazil is the largest country in South America by both area and population." },
      { label: "Buenos Aires", correctSlot: "S3", logicNote: "Buenos Aires is Spanish-speaking and in South America, but it is a city rather than a country.", fact: "Buenos Aires is the capital of Argentina and one of the largest cities in the Americas." },
      { label: "Argentina", correctSlot: "S4", logicNote: "Argentina is a Spanish-speaking country in South America.", fact: "Argentina stretches from subtropical regions in the north to Patagonia near Antarctica in the south." },
      { label: "Canada", correctSlot: null },
      { label: "Spanish Dictionary", correctSlot: null },
      { label: "Amazon River", correctSlot: null },
      { label: "Stapler", correctSlot: null }
    ]
  }
},
  {
  date: "2026-07-01",
  easy: {
    title: "Food + Red + Round",
    difficultyEstimate: 82,
    labels: { A: "Food", B: "Red", C: "Round" },
    tiles: [
      { label: "Strawberry", correctSlot: "S1", logicNote: "A strawberry is red food, but it is usually heart-shaped rather than round.", fact: "Strawberries are the only fruits with seeds on the outside." },
      { label: "Bagel", correctSlot: "S2", logicNote: "A bagel is round food, but it is not red.", fact: "Bagels are boiled before they are baked, which gives them their chewy crust." },
      { label: "Christmas Ornament", correctSlot: "S3", logicNote: "Many Christmas ornaments are red and round, but they are decorations rather than food.", fact: "Hand-blown glass Christmas ornaments first became popular in 1840s Germany, where families hung them on evergreen trees lit by real wax candles." },
      { label: "Tomato", correctSlot: "S4", logicNote: "A tomato is red, round food.", fact: "Tomatoes are botanically fruits, but they are usually treated as vegetables in cooking." },
      { label: "Bread", correctSlot: null },
      { label: "Firetruck", correctSlot: null },
      { label: "Plate", correctSlot: null },
      { label: "Shoe", correctSlot: null }
    ]
  },
  medium: {
    title: "Famous Painter + Known for Landscapes + From the Netherlands",
    difficultyEstimate: 47,
    labels: { A: "Famous Painter", B: "Known for Landscapes", C: "From the Netherlands" },
    tiles: [
      { label: "Bob Ross", correctSlot: "S1", logicNote: "Bob Ross was a famous painter known for landscapes, but he was American rather than Dutch.", fact: "Bob Ross painted three versions of every scene on The Joy of Painting — one before filming, one during the show, and one detailed reference for his teaching books." },
      { label: "Johannes Vermeer", correctSlot: "S2", logicNote: "Johannes Vermeer was a famous Dutch painter, but he is best known for quiet interior scenes rather than landscapes.", fact: "Vermeer painted only about 35 known works in his lifetime — partly because he ground his own pigments from rare materials like ground-up lapis lazuli stone." },
      { label: "Tulip Field", correctSlot: "S3", logicNote: "A tulip field is a classic Dutch landscape, but a field of flowers is not itself a painter.", fact: "Tulip mania in 1630s Holland sent a single rare bulb's price above the cost of a townhouse, before the bubble suddenly collapsed and bankrupted many families." },
      { label: "Vincent van Gogh", correctSlot: "S4", logicNote: "Vincent van Gogh was a famous Dutch painter known for landscapes like Starry Night and Wheatfield with Crows.", fact: "Van Gogh sold only one painting during his lifetime — The Red Vineyard, which sold for about 400 francs to a fellow artist the year before he died." },
      { label: "Pablo Picasso", correctSlot: null },
      { label: "Wooden Clog", correctSlot: null },
      { label: "Easel", correctSlot: null },
      { label: "Calculator", correctSlot: null }
    ]
  },
  hard: {
    title: "Country + British Colonial History + Island",
    difficultyEstimate: 35,
    labels: { A: "Country", B: "British Colonial History", C: "Island" },
    tiles: [
      { label: "India", correctSlot: "S1", logicNote: "India is a country with British colonial history, but the mainland is not an island.", fact: "India became independent from British rule in 1947." },
      { label: "Iceland", correctSlot: "S2", logicNote: "Iceland is a country and an island, but it does not have British colonial history.", fact: "Iceland sits on the Mid-Atlantic Ridge, where the North American and Eurasian tectonic plates meet." },
      { label: "Bermuda", correctSlot: "S3", logicNote: "Bermuda is an island with British colonial history, but it is a British Overseas Territory rather than a country.", fact: "Bermuda's first English settlers arrived by accident in 1609 when their ship Sea Venture wrecked en route to Virginia — survivors built two new ships from the wreckage, an event believed to have partly inspired Shakespeare's The Tempest." },
      { label: "Jamaica", correctSlot: "S4", logicNote: "Jamaica is a country, an island, and has British colonial history.", fact: "Jamaica became independent from Britain in 1962." },
      { label: "Brazil", correctSlot: null },
      { label: "Island Map", correctSlot: null },
      { label: "Crown", correctSlot: null },
      { label: "Lamp", correctSlot: null }
    ]
  }
},
  {
  date: "2026-06-30",
  easy: {
    title: "Game + Uses a Deck of Cards + Played at Casinos",
    difficultyEstimate: 82,
    labels: { A: "Game", B: "Uses a Deck of Cards", C: "Played at Casinos" },
    tiles: [
      { label: "Solitaire", correctSlot: "S1", logicNote: "Solitaire is a game played with a deck of cards, but it is played alone at home rather than at casinos.", fact: "Solitaire became one of the most-played computer games in history after Microsoft bundled it with Windows in 1990 — partly to teach new users how to drag and drop with a mouse." },
      { label: "Roulette", correctSlot: "S2", logicNote: "Roulette is a game played at casinos, but it uses a spinning wheel and a ball rather than cards.", fact: "The numbers on a standard roulette wheel add up to exactly 666, which is why the game is sometimes nicknamed 'The Devil's Wheel.'" },
      { label: "Blackjack Table", correctSlot: "S3", logicNote: "A blackjack table uses a deck of cards and is a fixture at casinos, but the table itself is furniture rather than a game.", fact: "Blackjack tables are laid out in a half-circle with the dealer on the flat edge — the design lets one dealer reach and manage cards for up to seven players at once." },
      { label: "Poker", correctSlot: "S4", logicNote: "Poker is a game played with a deck of cards and is widely played at casinos.", fact: "The largest poker prize ever awarded was over $18 million, won by Hossein Ensan at the 2019 World Series of Poker Main Event in Las Vegas." },
      { label: "Chess", correctSlot: null },
      { label: "Slot Machine", correctSlot: null },
      { label: "Tarot Cards", correctSlot: null },
      { label: "Stapler", correctSlot: null }
    ]
  },
  medium: {
    title: "Country + Has Hosted the FIFA World Cup + In Europe",
    difficultyEstimate: 46,
    labels: { A: "Country", B: "Has Hosted the FIFA World Cup", C: "In Europe" },
    tiles: [
      { label: "Brazil", correctSlot: "S1", logicNote: "Brazil is a country that has hosted the FIFA World Cup, but it is in South America rather than Europe.", fact: "Brazil hosted the World Cup in 1950 and again in 2014 — the 2014 tournament ended with a stunning 7-1 semifinal loss to Germany, the worst defeat in Brazil's World Cup history." },
      { label: "Norway", correctSlot: "S2", logicNote: "Norway is a European country, but it has never hosted the FIFA World Cup.", fact: "Norway's only trip to a World Cup quarterfinal came in 1938 — the team hasn't gotten past the round of 16 in any tournament since." },
      { label: "Wembley Stadium", correctSlot: "S3", logicNote: "Wembley Stadium has hosted a World Cup final and is in Europe, but it is a stadium rather than a country.", fact: "Wembley Stadium hosted the 1966 World Cup Final, where England's controversial third goal — which may not have fully crossed the line — helped them beat West Germany 4-2." },
      { label: "Germany", correctSlot: "S4", logicNote: "Germany is a European country that has hosted the FIFA World Cup.", fact: "Germany has hosted the World Cup twice — as West Germany in 1974 and again as a reunified country in 2006, which is remembered for the 'Summer Fairy Tale' festival atmosphere across the country." },
      { label: "Australia", correctSlot: null },
      { label: "Soccer Ball", correctSlot: null },
      { label: "Eiffel Tower", correctSlot: null },
      { label: "Notebook", correctSlot: null }
    ]
  },
  hard: {
    title: "U.S. State + Great Lakes Shoreline + Starts With M",
    difficultyEstimate: 36,
    labels: { A: "U.S. State", B: "Great Lakes Shoreline", C: "Starts With M" },
    tiles: [
      { label: "Ohio", correctSlot: "S1", logicNote: "Ohio is a U.S. state with Great Lakes shoreline, but it does not start with M.", fact: "Ohio borders Lake Erie along its northern edge." },
      { label: "Missouri", correctSlot: "S2", logicNote: "Missouri is a U.S. state that starts with M, but it has no Great Lakes shoreline.", fact: "Missouri is named after the Missouri River, the longest river in North America." },
      { label: "Milwaukee", correctSlot: "S3", logicNote: "Milwaukee starts with M and sits on a Great Lake, but it is a city rather than a U.S. state.", fact: "Milwaukee was once known as the beer capital of America — Miller, Schlitz, Pabst, and Blatz were all headquartered there at the same time during the city's brewing boom." },
      { label: "Michigan", correctSlot: "S4", logicNote: "Michigan is a U.S. state that starts with M and has Great Lakes shoreline.", fact: "Michigan touches four of the five Great Lakes." },
      { label: "Texas", correctSlot: null },
      { label: "Lake Erie", correctSlot: null },
      { label: "Magazine", correctSlot: null },
      { label: "Spoon", correctSlot: null }
    ]
  }
},
  {
  date: "2026-06-29",
  easy: {
    title: "Instrument + Uses Strings + Used in Rock Music",
    difficultyEstimate: 82,
    labels: { A: "Instrument", B: "Uses Strings", C: "Used in Rock Music" },
    tiles: [
      { label: "Violin", correctSlot: "S1", logicNote: "A violin is a string instrument, but it is used mainly in classical music rather than rock.", fact: "Violins built by 17th-century maker Antonio Stradivari can sell for tens of millions of dollars — and no modern luthier has fully replicated his sound, despite centuries of trying." },
      { label: "Drums", correctSlot: "S2", logicNote: "Drums are instruments used in rock music, but they do not use strings.", fact: "Led Zeppelin's John Bonham played so loudly that producers once recorded his drum kit in a stairwell, with mics three stories up, to capture the natural echo." },
      { label: "Guitar Pick", correctSlot: "S3", logicNote: "A guitar pick is used to play strings in rock music, but it is an accessory rather than an instrument.", fact: "Picks were originally made from tortoise shell until international trade in it was banned in 1973 — most modern picks are made from celluloid or nylon." },
      { label: "Electric Guitar", correctSlot: "S4", logicNote: "An electric guitar is a string instrument that is central to rock music.", fact: "The electric guitar was invented in the 1930s so guitar players in big-band orchestras could finally be heard over the loud horns." },
      { label: "Tuba", correctSlot: null },
      { label: "Microphone", correctSlot: null },
      { label: "Triangle", correctSlot: null },
      { label: "Stapler", correctSlot: null }
    ]
  },
  medium: {
    title: "Actor + Superhero Role + First Name Starts With C",
    difficultyEstimate: 47,
    labels: { A: "Actor", B: "Superhero Role", C: "First Name Starts With C" },
    tiles: [
      { label: "Robert Downey Jr.", correctSlot: "S1", logicNote: "Robert Downey Jr. is an actor famous for a superhero role, but his first name does not start with C.", fact: "Marvel executives initially refused to cast Robert Downey Jr. as Iron Man because of his past struggles with addiction — director Jon Favreau had to fight the studio to give him the role." },
      { label: "Cameron Diaz", correctSlot: "S2", logicNote: "Cameron Diaz is an actor whose first name starts with C, but she has not taken a comic-book superhero role.", fact: "Cameron Diaz landed her first acting role in The Mask at age 21 — even though she had no acting experience, having modeled high fashion since age 17." },
      { label: "Captain America", correctSlot: "S3", logicNote: "Captain America is a superhero role whose name starts with C, but the character is played by an actor rather than being an actor himself.", fact: "Captain America was created in 1941 — the cover of his first comic showed him punching Adolf Hitler in the face, almost a year before the U.S. entered World War II." },
      { label: "Chris Evans", correctSlot: "S4", logicNote: "Chris Evans is an actor whose first name starts with C and who has famously taken on a superhero role.", fact: "Chris Evans turned down the role of Captain America three times before director Joe Johnston convinced him to accept, fearing the long contract would consume his career." },
      { label: "Tom Hanks", correctSlot: null },
      { label: "Spider-Man", correctSlot: null },
      { label: "Cactus", correctSlot: null },
      { label: "Wallet", correctSlot: null }
    ]
  },
  hard: {
    title: "Country + Where French is Widely Spoken + In Africa",
    difficultyEstimate: 36,
    labels: { A: "Country", B: "Where French is Widely Spoken", C: "In Africa" },
    tiles: [
      { label: "France", correctSlot: "S1", logicNote: "France is a country where French is the main language, but it is in Europe rather than Africa.", fact: "France has been a republic five different times — the current Fifth Republic has lasted since 1958, the longest of all five." },
      { label: "Egypt", correctSlot: "S2", logicNote: "Egypt is an African country, but its main language is Arabic rather than French.", fact: "Modern Egyptians still farm along the same Nile floodplain that fed the pharaohs' civilization more than 5,000 years ago." },
      { label: "Marrakech", correctSlot: "S3", logicNote: "Marrakech is in Africa and French is widely spoken there, but it is a city rather than a country.", fact: "Marrakech's central square Jemaa el-Fnaa transforms every evening into one of the world's largest open-air food markets, with storytellers and snake charmers among the cooks." },
      { label: "Senegal", correctSlot: "S4", logicNote: "Senegal is an African country where French is the main and administrative language.", fact: "Senegal's first president, Leopold Sedar Senghor, was a celebrated French-language poet — and the first African elected to the Academie Francaise, France's elite literary council." },
      { label: "Brazil", correctSlot: null },
      { label: "Eiffel Tower", correctSlot: null },
      { label: "Sahara Desert", correctSlot: null },
      { label: "Pencil", correctSlot: null }
    ]
  }
},
  {
  date: "2026-06-28",
  easy: {
    title: "Vehicle + Travels on Water + Used for Recreation",
    difficultyEstimate: 81,
    labels: { A: "Vehicle", B: "Travels on Water", C: "Used for Recreation" },
    tiles: [
      { label: "Cargo Ship", correctSlot: "S1", logicNote: "A cargo ship is a vehicle that travels on water, but it carries shipping containers rather than vacationers.", fact: "The largest cargo ships can carry over 24,000 shipping containers at once — stacked end to end, those containers would stretch more than 90 miles." },
      { label: "Roller Coaster", correctSlot: "S2", logicNote: "A roller coaster is a vehicle used for recreation, but it runs on rails rather than water.", fact: "The world's fastest roller coaster, Formula Rossa in Abu Dhabi, accelerates from 0 to 149 miles per hour in under five seconds — riders must wear safety goggles to protect their eyes from the wind." },
      { label: "Surfboard", correctSlot: "S3", logicNote: "A surfboard travels across the water and is used for recreation, but it is equipment ridden by a person rather than a vehicle that carries one.", fact: "The longest recorded ride on a surfboard lasted three hours and twenty minutes — set on a perpetual river wave in the Amazon called the pororoca, which rolls inland up the river twice a day at the spring tides." },
      { label: "Jet Ski", correctSlot: "S4", logicNote: "A jet ski is a vehicle that travels on water and is used for recreation.", fact: "The first commercially successful Jet Ski was released by Kawasaki in 1972 — riders had to stand up to operate it, with the sit-down model not arriving for another decade." },
      { label: "Forklift", correctSlot: null },
      { label: "Aquarium", correctSlot: null },
      { label: "Movie Theater", correctSlot: null },
      { label: "Calculator", correctSlot: null }
    ]
  },
  medium: {
    title: "Famous Person + Associated with Soccer + From Brazil",
    difficultyEstimate: 47,
    labels: { A: "Famous Person", B: "Associated with Soccer", C: "From Brazil" },
    tiles: [
      { label: "Cristiano Ronaldo", correctSlot: "S1", logicNote: "Cristiano Ronaldo is a famous soccer player, but he is from Portugal rather than Brazil.", fact: "Cristiano Ronaldo was named after Ronald Reagan — his father was a big fan of the former U.S. president's films from years before Reagan entered politics." },
      { label: "Gisele Bundchen", correctSlot: "S2", logicNote: "Gisele Bundchen is a famous person from Brazil, but she is best known as a supermodel and has no strong ties to soccer.", fact: "At her peak, Gisele Bundchen earned more than any other model in the world for over a decade straight — once making more than the top ten male models combined." },
      { label: "Maracana Stadium", correctSlot: "S3", logicNote: "Maracana Stadium is closely tied to Brazilian soccer and sits in Brazil, but it is a stadium rather than a person.", fact: "Maracana Stadium hosted the 1950 World Cup Final with an estimated crowd of 200,000 fans — still the largest attendance for any soccer match in history." },
      { label: "Pele", correctSlot: "S4", logicNote: "Pele is a famous person from Brazil and the most celebrated soccer player in the country's history.", fact: "Pele is the only player to win three FIFA World Cups — for Brazil in 1958, 1962, and 1970 — and scored more than 1,000 career goals across his playing days." },
      { label: "LeBron James", correctSlot: null },
      { label: "Soccer Cleat", correctSlot: null },
      { label: "Amazon Rainforest", correctSlot: null },
      { label: "Stapler", correctSlot: null }
    ]
  },
  hard: {
    title: "Country + Former Spanish Colony + In Asia",
    difficultyEstimate: 35,
    labels: { A: "Country", B: "Former Spanish Colony", C: "In Asia" },
    tiles: [
      { label: "Mexico", correctSlot: "S1", logicNote: "Mexico is a country that was a Spanish colony, but it is in North America rather than Asia.", fact: "Mexico's independence movement began on September 16, 1810 with a rallying call from a priest named Hidalgo — still celebrated as Mexico's Independence Day, and often confused by outsiders with Cinco de Mayo." },
      { label: "Thailand", correctSlot: "S2", logicNote: "Thailand is a country in Asia, but it was not a Spanish colony.", fact: "Thailand was historically called Siam — the name was changed in 1939, and the word 'Thai' itself means 'free,' a nod to the country's history of avoiding direct European colonization." },
      { label: "Manila", correctSlot: "S3", logicNote: "Manila is in Asia and has Spanish colonial history, but it is a city rather than a country.", fact: "For 250 years the Manila Galleons sailed across the Pacific each year, carrying silk and spices from Asia to Mexico — one of the world's first regular intercontinental trade routes." },
      { label: "Philippines", correctSlot: "S4", logicNote: "The Philippines is a country in Asia that was a Spanish colony.", fact: "The Philippines was named in 1543 for Spain's then-prince Philip — who later became King Philip II and ruled over an empire so vast that the sun never set on it." },
      { label: "Spain", correctSlot: null },
      { label: "Spanish Language", correctSlot: null },
      { label: "Great Wall", correctSlot: null },
      { label: "Notebook", correctSlot: null }
    ]
  }
},
  {
  date: "2026-06-27",
  easy: {
    title: "Animal + Farm-Related + Has a Horn",
    difficultyEstimate: 82,
    labels: { A: "Animal", B: "Farm-Related", C: "Has a Horn" },
    tiles: [
      { label: "Chicken", correctSlot: "S1", logicNote: "A chicken is an animal found on farms, but it does not have a horn.", fact: "Chickens can recognize dozens of other chickens in their flock." },
      { label: "Rhino", correctSlot: "S2", logicNote: "A rhino is an animal with a horn, but it is not farm-related.", fact: "A rhinoceros horn is made of keratin, the same protein found in hair and fingernails." },
      { label: "Tractor", correctSlot: "S3", logicNote: "A tractor is farm-related and has a horn, but it is not an animal.", fact: "Modern tractors can use GPS guidance to help farmers plant and harvest more precisely." },
      { label: "Goat", correctSlot: "S4", logicNote: "A goat is a farm animal that can have horns.", fact: "Goats have horizontal, rectangular pupils that give them nearly 320-degree vision — useful for spotting predators sneaking up from almost any direction." },
      { label: "Penguin", correctSlot: null },
      { label: "Barn", correctSlot: null },
      { label: "Trumpet", correctSlot: null },
      { label: "Pillow", correctSlot: null }
    ]
  },
  medium: {
    title: "Company + Car-Related + Japanese",
    difficultyEstimate: 46,
    labels: { A: "Company", B: "Car-Related", C: "Japanese" },
    tiles: [
      { label: "Ford", correctSlot: "S1", logicNote: "Ford is a car-related company, but it is American rather than Japanese.", fact: "Ford introduced the Model T in 1908, helping make cars affordable to many Americans." },
      { label: "Sony", correctSlot: "S2", logicNote: "Sony is a Japanese company, but it is not mainly car-related.", fact: "Sony began in postwar Tokyo and became famous for electronics like the Walkman." },
      { label: "Prius", correctSlot: "S3", logicNote: "The Prius is Japanese and car-related, but it is a model rather than a company.", fact: "The Toyota Prius helped popularize hybrid cars around the world." },
      { label: "Toyota", correctSlot: "S4", logicNote: "Toyota is a Japanese company and is car-related.", fact: "Toyota grew from a loom-making business into one of the world's largest automakers." },
      { label: "Apple", correctSlot: null },
      { label: "Steering Wheel", correctSlot: null },
      { label: "Sushi", correctSlot: null },
      { label: "Lamp", correctSlot: null }
    ]
  },
  hard: {
    title: "Capital City + Borders the Sea + In Europe",
    difficultyEstimate: 36,
    labels: { A: "Capital City", B: "Borders the Sea", C: "In Europe" },
    tiles: [
      { label: "Beirut", correctSlot: "S1", logicNote: "Beirut is a capital city on the Mediterranean coast, but it sits in the Middle East rather than Europe.", fact: "Beirut has been continuously inhabited for at least 5,000 years and has been destroyed and rebuilt at least seven times across its history." },
      { label: "Madrid", correctSlot: "S2", logicNote: "Madrid is a European capital city, but it sits inland on a high plateau and does not border any sea.", fact: "Madrid is the highest capital city in the European Union, sitting about 2,200 feet above sea level — a quirk that gives it noticeably cooler summer nights than coastal Spain." },
      { label: "Naples", correctSlot: "S3", logicNote: "Naples sits on the Mediterranean coast in Europe, but Rome is Italy's capital — not Naples.", fact: "The Bay of Naples sits in the shadow of Mount Vesuvius — still classified as an active volcano almost 2,000 years after it buried Pompeii in 79 AD." },
      { label: "Athens", correctSlot: "S4", logicNote: "Athens is the capital of Greece, borders the Mediterranean, and is in Europe.", fact: "The marathon's 26.2-mile distance is based on the legendary run from the town of Marathon to Athens — made by a Greek soldier in 490 BC to announce the Greeks' surprise victory over the Persians." },
      { label: "Beijing", correctSlot: null },
      { label: "Eiffel Tower", correctSlot: null },
      { label: "Sailboat", correctSlot: null },
      { label: "Toaster", correctSlot: null }
    ]
  }
},
  {
  date: "2026-06-26",
  easy: {
    title: "Food + Round + Morning",
    difficultyEstimate: 82,
    labels: { A: "Food", B: "Round", C: "Morning" },
    tiles: [
      { label: "Pizza", correctSlot: "S1", logicNote: "Pizza is round food, but it is not mainly associated with morning.", fact: "Pizza was an Italian street food until soldiers returning from World War II brought back a taste for it — turning it into one of America's most popular foods within a decade." },
      { label: "Bacon", correctSlot: "S2", logicNote: "Bacon is food associated with morning, but it is not round.", fact: "Bacon and eggs became a classic American breakfast partly through 20th-century advertising." },
      { label: "Alarm Clock", correctSlot: "S3", logicNote: "An alarm clock is round and associated with morning, but it is not food.", fact: "Mechanical alarm clocks became common household items in the 1800s." },
      { label: "Bagel", correctSlot: "S4", logicNote: "A bagel is round food often eaten in the morning.", fact: "Bagels are boiled before baking, which helps create their chewy texture." },
      { label: "Broccoli", correctSlot: null },
      { label: "Dinner Plate", correctSlot: null },
      { label: "Sunrise", correctSlot: null },
      { label: "Shoelace", correctSlot: null }
    ]
  },
  medium: {
    title: "TV Show + Medical + Set in Seattle",
    difficultyEstimate: 46,
    labels: { A: "TV Show", B: "Medical", C: "Set in Seattle" },
    tiles: [
      { label: "House", correctSlot: "S1", logicNote: "House is a medical TV show, but it is set in New Jersey, not Seattle.", fact: "House was inspired by Sherlock Holmes — both characters live at 221B, use deductive reasoning, fight addiction, and rely on a 'Watson' (Dr. Wilson) as their closest confidant." },
      { label: "Frasier", correctSlot: "S2", logicNote: "Frasier is a TV show set in Seattle, but it is not a medical drama.", fact: "Frasier was a Cheers spinoff and won many Emmy Awards." },
      { label: "Grey Sloan Memorial", correctSlot: "S3", logicNote: "Grey Sloan Memorial is medical and set in Seattle, but it is a fictional hospital rather than the TV show itself.", fact: "Grey Sloan Memorial Hospital is the central workplace in Grey's Anatomy." },
      { label: "Grey's Anatomy", correctSlot: "S4", logicNote: "Grey's Anatomy is a medical TV show set in Seattle.", fact: "Grey's Anatomy was named after Gray's Anatomy, the famous 1858 medical textbook by Henry Gray — still used by medical students today, more than 160 years and 41 editions later." },
      { label: "The Office", correctSlot: null },
      { label: "Stethoscope", correctSlot: null },
      { label: "Space Needle", correctSlot: null },
      { label: "Baseball Cap", correctSlot: null }
    ]
  },
  hard: {
    title: "U.S. State + Famous for Wine + In the West",
    difficultyEstimate: 36,
    labels: { A: "U.S. State", B: "Famous for Wine", C: "In the West" },
    tiles: [
      { label: "New York", correctSlot: "S1", logicNote: "New York is a U.S. state famous for wine from the Finger Lakes and Long Island, but it is on the East Coast rather than in the West.", fact: "New York is the third-largest wine-producing state in the U.S., and its Finger Lakes region grows Riesling that often beats European labels in international tastings." },
      { label: "Nevada", correctSlot: "S2", logicNote: "Nevada is a U.S. state in the West, but it is more famous for deserts and casinos than for wine.", fact: "Nevada is the driest state in the U.S., averaging just nine inches of rain per year — too little for most traditional vineyards to thrive without irrigation." },
      { label: "Napa Valley", correctSlot: "S3", logicNote: "Napa Valley is famous for wine and sits in the western U.S., but it is a region within California rather than its own state.", fact: "Napa Valley produces only about four percent of California's wine but accounts for over a quarter of the state's wine sales by value — its luxury bottles command premium prices." },
      { label: "California", correctSlot: "S4", logicNote: "California is a U.S. state in the West that is famous for wine.", fact: "California produces nearly 90 percent of all wine made in the U.S., and if it were a country, it would rank as the world's fourth-largest wine producer." },
      { label: "Florida", correctSlot: null },
      { label: "Wine Cellar", correctSlot: null },
      { label: "Pacific Ocean", correctSlot: null },
      { label: "Stapler", correctSlot: null }
    ]
  }
},
  {
  date: "2026-06-25",
  easy: {
    title: "Animal + Ocean + Large",
    difficultyEstimate: 82,
    labels: { A: "Animal", B: "Ocean", C: "Large" },
    tiles: [
      { label: "Clownfish", correctSlot: "S1", logicNote: "A clownfish is an ocean animal, but it is not large.", fact: "Clownfish can live safely among sea anemones because a mucus coating protects them from stings." },
      { label: "Elephant", correctSlot: "S2", logicNote: "An elephant is a large animal, but it does not live in the ocean.", fact: "Elephants can recognize themselves in mirrors and have been observed visiting the bones of dead family members — behaviors that suggest a deep awareness of self and of loss." },
      { label: "Cruise Ship", correctSlot: "S3", logicNote: "A cruise ship is large and travels on the ocean, but it is not an animal.", fact: "The largest cruise ships are longer than three football fields." },
      { label: "Whale", correctSlot: "S4", logicNote: "A whale is a large ocean animal.", fact: "Blue whales are the largest animals ever known to have lived." },
      { label: "Cat", correctSlot: null },
      { label: "Seashell", correctSlot: null },
      { label: "Boulder", correctSlot: null },
      { label: "Pencil", correctSlot: null }
    ]
  },
  medium: {
    title: "Movie + Set in England + Has Magic",
    difficultyEstimate: 46,
    labels: { A: "Movie", B: "Set in England", C: "Has Magic" },
    tiles: [
      { label: "Notting Hill", correctSlot: "S1", logicNote: "Notting Hill is a movie set in England, but it does not have magic.", fact: "Notting Hill's iconic blue door at 280 Westbourne Park Road became so famous after the 1999 film that the original was eventually sold at auction for charity — and a replacement door was installed in its place." },
      { label: "The Wizard of Oz", correctSlot: "S2", logicNote: "The Wizard of Oz is a movie with magic, but it is not set in England.", fact: "The Wizard of Oz was released in 1939 and became famous for its switch from sepia-toned Kansas to Technicolor Oz." },
      { label: "Merlin", correctSlot: "S3", logicNote: "Merlin is tied to English legend and magic, but he is a character rather than a movie.", fact: "Merlin is the legendary wizard connected to King Arthur stories." },
      { label: "Harry Potter", correctSlot: "S4", logicNote: "Harry Potter is a movie series set largely in England and centered on magic.", fact: "The first Harry Potter film was released in 2001." },
      { label: "Titanic", correctSlot: null },
      { label: "Big Ben", correctSlot: null },
      { label: "Magic Wand", correctSlot: null },
      { label: "Notebook", correctSlot: null }
    ]
  },
  hard: {
    title: "U.S. President + Nobel Peace Prize + Democrat",
    difficultyEstimate: 35,
    labels: { A: "U.S. President", B: "Nobel Peace Prize", C: "Democrat" },
    tiles: [
      { label: "Theodore Roosevelt", correctSlot: "S1", logicNote: "Theodore Roosevelt was a U.S. president and Nobel Peace Prize winner, but he was a Republican rather than a Democrat.", fact: "Theodore Roosevelt won the Nobel Peace Prize for helping negotiate the end of the Russo-Japanese War." },
      { label: "Franklin D. Roosevelt", correctSlot: "S2", logicNote: "Franklin D. Roosevelt was a Democratic U.S. president, but he did not win the Nobel Peace Prize.", fact: "Franklin D. Roosevelt was elected president four times." },
      { label: "Al Gore", correctSlot: "S3", logicNote: "Al Gore is a Democrat and Nobel Peace Prize winner, but he was vice president rather than president.", fact: "Al Gore shared the 2007 Nobel Peace Prize for climate-change advocacy." },
      { label: "Barack Obama", correctSlot: "S4", logicNote: "Barack Obama was a Democratic U.S. president and won the Nobel Peace Prize.", fact: "Barack Obama received the Nobel Peace Prize in 2009." },
      { label: "George Washington", correctSlot: null },
      { label: "Nobel Medal", correctSlot: null },
      { label: "Democratic Donkey", correctSlot: null },
      { label: "Microscope", correctSlot: null }
    ]
  }
},
  {
  date: "2026-06-24",
  easy: {
    title: "Animal + Lives in Water + Has a Tail",
    difficultyEstimate: 80,
    labels: { A: "Animal", B: "Lives in Water", C: "Has a Tail" },
    tiles: [
      { label: "Octopus", correctSlot: "S1", logicNote: "An octopus is an animal that lives in water, but it has eight arms rather than a tail.", fact: "Octopuses have three hearts and blue blood, and can squeeze through any opening larger than their hard beak." },
      { label: "Lion", correctSlot: "S2", logicNote: "A lion is an animal with a long tail, but it lives on the African savanna rather than in water.", fact: "A male lion's roar can be heard up to five miles away and is used to mark territory and call the pride back together." },
      { label: "Mermaid", correctSlot: "S3", logicNote: "A mermaid lives in water and has a long fish tail, but mermaids are mythical rather than real animals.", fact: "Christopher Columbus reported spotting three mermaids during his 1493 voyage — most historians now think he was actually looking at manatees." },
      { label: "Whale", correctSlot: "S4", logicNote: "A whale is an animal that lives in water and has a powerful tail.", fact: "Blue whales are the largest animals ever known to have existed — even bigger than the largest dinosaurs — and their hearts are the size of small cars." },
      { label: "Spider", correctSlot: null },
      { label: "Kite", correctSlot: null },
      { label: "Sailboat", correctSlot: null },
      { label: "Pillow", correctSlot: null }
    ]
  },
  medium: {
    title: "U.S. City + Hosted Olympics + Starts With L",
    difficultyEstimate: 49,
    labels: { A: "U.S. City", B: "Hosted Olympics", C: "Starts With L" },
    tiles: [
      { label: "Atlanta", correctSlot: "S1", logicNote: "Atlanta is a U.S. city that hosted the Olympics, but it does not start with L.", fact: "Atlanta hosted the 1996 Summer Olympics." },
      { label: "Las Vegas", correctSlot: "S2", logicNote: "Las Vegas is a U.S. city that starts with L, but it has not hosted the Olympics.", fact: "Las Vegas is known for its casinos, shows, and large convention industry." },
      { label: "London", correctSlot: "S3", logicNote: "London starts with L and has hosted the Olympics, but it is not a U.S. city.", fact: "London hosted the Summer Olympics in 1908, 1948, and 2012." },
      { label: "Los Angeles", correctSlot: "S4", logicNote: "Los Angeles is a U.S. city that starts with L and has hosted the Olympics.", fact: "Los Angeles hosted the Summer Olympics in 1932 and 1984 and is scheduled for 2028." },
      { label: "Philadelphia", correctSlot: null },
      { label: "Athens", correctSlot: null },
      { label: "Lemon", correctSlot: null },
      { label: "Suitcase", correctSlot: null }
    ]
  },
  hard: {
    title: "Country + Has Been Communist + In Europe",
    difficultyEstimate: 38,
    labels: { A: "Country", B: "Has Been Communist", C: "In Europe" },
    tiles: [
      { label: "Cuba", correctSlot: "S1", logicNote: "Cuba is a country with a communist government, but it sits in the Caribbean rather than Europe.", fact: "Cuba's communist government, established by Fidel Castro after the 1959 revolution, is the only Soviet-era one-party communist state still standing in the Americas." },
      { label: "Sweden", correctSlot: "S2", logicNote: "Sweden is a European country, but it has stayed a parliamentary democracy and has never had a communist government.", fact: "Sweden has not been at war since 1814, the longest streak of any country in modern Europe." },
      { label: "Berlin Wall", correctSlot: "S3", logicNote: "The Berlin Wall stood in communist Europe, but it was a wall rather than a country.", fact: "The Berlin Wall stood for 28 years before crowds tore it down on the night of November 9, 1989, ending the most visible symbol of the Cold War." },
      { label: "Poland", correctSlot: "S4", logicNote: "Poland is a European country that was communist from the end of World War II until 1989.", fact: "Poland's Solidarity movement, started in 1980 by shipyard electrician Lech Walesa, helped bring down communism across Eastern Europe." },
      { label: "Brazil", correctSlot: null },
      { label: "Hammer and Sickle", correctSlot: null },
      { label: "Eiffel Tower", correctSlot: null },
      { label: "Picture Frame", correctSlot: null }
    ]
  }
},
  {
  date: "2026-06-23",
  easy: {
    title: "Vegetable + Orange in Color + Eaten Raw",
    difficultyEstimate: 80,
    labels: { A: "Vegetable", B: "Orange in Color", C: "Eaten Raw" },
    tiles: [
      { label: "Pumpkin", correctSlot: "S1", logicNote: "A pumpkin is an orange vegetable, but its flesh is almost always cooked rather than eaten raw.", fact: "Pumpkins are technically fruits in botanical terms — they are very large berries from the same family as cucumbers and watermelons." },
      { label: "Cucumber", correctSlot: "S2", logicNote: "A cucumber is a vegetable eaten raw in salads, but it is green rather than orange.", fact: "Cucumbers are about 95 percent water and were first cultivated in India over 3,000 years ago." },
      { label: "Cantaloupe", correctSlot: "S3", logicNote: "Cantaloupe has bright orange flesh and is eaten raw, but it is a fruit rather than a vegetable.", fact: "Cantaloupes get their name from Cantalupo, a town near Rome where Italian growers first cultivated the melons in Europe in the 1700s." },
      { label: "Carrot", correctSlot: "S4", logicNote: "A carrot is an orange vegetable that is commonly eaten raw.", fact: "Carrots were originally purple, white, or yellow — the orange carrot only became common in the 1600s, possibly bred by Dutch growers to honor the House of Orange." },
      { label: "Strawberry", correctSlot: null },
      { label: "Basketball", correctSlot: null },
      { label: "Pencil", correctSlot: null },
      { label: "Notebook", correctSlot: null }
    ]
  },
  medium: {
    title: "Company + In the Tech Industry + Founded in California",
    difficultyEstimate: 50,
    labels: { A: "Company", B: "In the Tech Industry", C: "Founded in California" },
    tiles: [
      { label: "IBM", correctSlot: "S1", logicNote: "IBM is a tech company, but it was founded in New York rather than California.", fact: "IBM started in 1911 as the Computing-Tabulating-Recording Company in New York and became one of the original giants of the computer industry." },
      { label: "Levi's", correctSlot: "S2", logicNote: "Levi's is a company founded in California, but it makes blue jeans rather than tech products.", fact: "Levi Strauss patented the riveted blue jean in 1873 to sell sturdier work pants to California gold-rush miners." },
      { label: "Stanford", correctSlot: "S3", logicNote: "Stanford is a major tech-research hub in California, but the institution itself is a university rather than a company.", fact: "Stanford alumni and faculty have founded thousands of companies — including Google, HP, Nike, and Netflix — with combined value estimated in the trillions of dollars." },
      { label: "Google", correctSlot: "S4", logicNote: "Google is a tech company founded in California.", fact: "Google started as a Stanford research project called 'BackRub' before being renamed and incorporated in a Menlo Park garage in 1998." },
      { label: "Toyota", correctSlot: null },
      { label: "Smartphone", correctSlot: null },
      { label: "Hollywood Sign", correctSlot: null },
      { label: "Wastebasket", correctSlot: null }
    ]
  },
  hard: {
    title: "Capital City + South of the Equator + In Africa",
    difficultyEstimate: 38,
    labels: { A: "Capital City", B: "South of the Equator", C: "In Africa" },
    tiles: [
      { label: "Buenos Aires", correctSlot: "S1", logicNote: "Buenos Aires is a capital city well south of the equator, but it is in South America rather than Africa.", fact: "Buenos Aires translates as 'good airs' — a nod to the fair winds that helped colonial sailors reach its port." },
      { label: "Cairo", correctSlot: "S2", logicNote: "Cairo is a capital city in Africa, but it sits north of the equator near the Mediterranean.", fact: "Cairo is one of the oldest continuously inhabited capital cities in the world, founded next to the Nile more than a thousand years ago." },
      { label: "Mount Kilimanjaro", correctSlot: "S3", logicNote: "Mount Kilimanjaro is in Africa just south of the equator, but it is a mountain rather than a capital city.", fact: "Mount Kilimanjaro is the world's tallest free-standing mountain at 19,341 feet, and even though it stands near the equator, its summit holds glaciers." },
      { label: "Nairobi", correctSlot: "S4", logicNote: "Nairobi is the capital of Kenya, sits just south of the equator, and is in Africa.", fact: "Nairobi is the only capital city in the world with a major national park inside its city limits, where lions and rhinos roam within sight of the skyline." },
      { label: "London", correctSlot: null },
      { label: "Antarctica", correctSlot: null },
      { label: "Sahara Desert", correctSlot: null },
      { label: "Soccer Cleat", correctSlot: null }
    ]
  }
},
  {
  date: "2026-06-22",
  easy: {
    title: "Food + Breakfast + Served Hot",
    difficultyEstimate: 82,
    labels: { A: "Food", B: "Breakfast", C: "Served Hot" },
    tiles: [
      { label: "Cereal", correctSlot: "S1", logicNote: "Cereal is breakfast food, but it is usually served cold.", fact: "Ready-to-eat breakfast cereal became popular in the United States in the early 1900s." },
      { label: "Soup", correctSlot: "S2", logicNote: "Soup is hot food, but it is not mainly thought of as breakfast.", fact: "Soup is eaten for breakfast in some cuisines, but not usually in the classic American breakfast lineup." },
      { label: "Coffee", correctSlot: "S3", logicNote: "Coffee is hot and strongly associated with breakfast, but it is a drink rather than food.", fact: "Coffee beans are seeds from the fruit of coffee plants." },
      { label: "Pancakes", correctSlot: "S4", logicNote: "Pancakes are hot breakfast food.", fact: "Pancakes are cooked on a hot griddle or pan." },
      { label: "Salad", correctSlot: null },
      { label: "Rooster", correctSlot: null },
      { label: "Fireplace", correctSlot: null },
      { label: "Envelope", correctSlot: null }
    ]
  },
  medium: {
    title: "Singer + Actor + First Name Starts With J",
    difficultyEstimate: 49,
    labels: { A: "Singer", B: "Actor", C: "First Name Starts With J" },
    tiles: [
      { label: "Lady Gaga", correctSlot: "S1", logicNote: "Lady Gaga is a singer and actor, but her first name is Stefani, not a J-name.", fact: "Lady Gaga was nominated for an acting Oscar for A Star Is Born." },
      { label: "Justin Bieber", correctSlot: "S2", logicNote: "Justin Bieber is a singer whose first name starts with J, but he is not mainly known as an actor.", fact: "Justin Bieber became famous as a teenager after videos of him singing spread online." },
      { label: "Jennifer Aniston", correctSlot: "S3", logicNote: "Jennifer Aniston is an actor whose first name starts with J, but she is not mainly known as a singer.", fact: "Jennifer Aniston played Rachel Green on Friends." },
      { label: "Jennifer Lopez", correctSlot: "S4", logicNote: "Jennifer Lopez is a singer and actor whose first name starts with J.", fact: "Jennifer Lopez has had major careers in pop music, film, and television." },
      { label: "Adele", correctSlot: null },
      { label: "Tom Hanks", correctSlot: null },
      { label: "Jupiter", correctSlot: null },
      { label: "Telescope", correctSlot: null }
    ]
  },
  hard: {
    title: "Country + Has a Royal Family + In Europe",
    difficultyEstimate: 38,
    labels: { A: "Country", B: "Has a Royal Family", C: "In Europe" },
    tiles: [
      { label: "Saudi Arabia", correctSlot: "S1", logicNote: "Saudi Arabia is a country ruled by a royal family, but it sits in the Middle East rather than Europe.", fact: "The House of Saud is one of the largest royal families in the world — an estimated 15,000 descendants of founder Ibn Saud carry the title prince or princess." },
      { label: "France", correctSlot: "S2", logicNote: "France is a country in Europe, but it abolished its monarchy and has been a republic for over 150 years.", fact: "France's last monarch, Napoleon III, was driven from power in 1870, ending more than a thousand years of French kings and emperors." },
      { label: "Buckingham Palace", correctSlot: "S3", logicNote: "Buckingham Palace is in Europe and is the home of a royal family, but it is a building rather than a country.", fact: "Buckingham Palace has 775 rooms, including 78 bathrooms, and the Royal Standard flies above the roof whenever the British monarch is inside." },
      { label: "United Kingdom", correctSlot: "S4", logicNote: "The United Kingdom is a country in Europe with a famous royal family.", fact: "Queen Elizabeth II reigned for 70 years — longer than any other British monarch and the second-longest verified reign in world history." },
      { label: "Brazil", correctSlot: null },
      { label: "Crown", correctSlot: null },
      { label: "Eiffel Tower", correctSlot: null },
      { label: "Lampshade", correctSlot: null }
    ]
  }
},
  {
  date: "2026-06-21",
  easy: {
    title: "Animal + Black and White + Lives in the Cold",
    difficultyEstimate: 80,
    labels: { A: "Animal", B: "Black and White", C: "Lives in the Cold" },
    tiles: [
      { label: "Skunk", correctSlot: "S1", logicNote: "A skunk is a black-and-white animal, but it lives in temperate forests rather than cold polar regions.", fact: "Skunks can accurately spray their defensive scent up to ten feet, and the smell can drift for over a mile downwind." },
      { label: "Polar Bear", correctSlot: "S2", logicNote: "A polar bear is an animal that lives in the cold Arctic, but its fur is all white rather than black and white.", fact: "Polar bears actually have black skin under their fur, which helps them absorb the sun's warmth in freezing climates." },
      { label: "Snowman", correctSlot: "S3", logicNote: "A snowman has black-and-white coloring from snow, coal, and a hat, and lives in the cold, but it is not an animal.", fact: "The world-record snowman, built in Bethel, Maine in 2008, stood over 122 feet tall and was named Olympia after a real-life Maine senator." },
      { label: "Penguin", correctSlot: "S4", logicNote: "A penguin is a black-and-white animal that lives in the cold.", fact: "Emperor penguins are the only animals known to breed during the Antarctic winter, when temperatures can drop below minus 40 degrees." },
      { label: "Lion", correctSlot: null },
      { label: "Soccer Ball", correctSlot: null },
      { label: "Sunshine", correctSlot: null },
      { label: "Lampshade", correctSlot: null }
    ]
  },
  medium: {
    title: "Country + Southern Hemisphere + Starts With A",
    difficultyEstimate: 50,
    labels: { A: "Country", B: "Southern Hemisphere", C: "Starts With A" },
    tiles: [
      { label: "South Africa", correctSlot: "S1", logicNote: "South Africa is a country in the Southern Hemisphere, but it does not start with A.", fact: "South Africa is the southernmost country on the African mainland." },
      { label: "Austria", correctSlot: "S2", logicNote: "Austria is a country that starts with A, but it is in the Northern Hemisphere.", fact: "Austria is a landlocked country in central Europe." },
      { label: "Antarctica", correctSlot: "S3", logicNote: "Antarctica is in the Southern Hemisphere and starts with A, but it is a continent rather than a country.", fact: "Antarctica contains the geographic South Pole." },
      { label: "Australia", correctSlot: "S4", logicNote: "Australia is a country in the Southern Hemisphere that starts with A.", fact: "Australia is both a country and a continent in common geographic usage." },
      { label: "Norway", correctSlot: null },
      { label: "Penguin", correctSlot: null },
      { label: "Aardvark", correctSlot: null },
      { label: "Pencil", correctSlot: null }
    ]
  },
  hard: {
    title: "Country + Has an Active Volcano + In the Americas",
    difficultyEstimate: 38,
    labels: { A: "Country", B: "Has an Active Volcano", C: "In the Americas" },
    tiles: [
      { label: "Italy", correctSlot: "S1", logicNote: "Italy is a country with active volcanoes like Etna and Vesuvius, but it sits in Europe rather than the Americas.", fact: "Mount Etna on Sicily is Europe's most active volcano and has been erupting in some form for at least 2,700 years." },
      { label: "Canada", correctSlot: "S2", logicNote: "Canada is a country in the Americas, but its volcanic peaks have been dormant for thousands of years.", fact: "Canada has more than 200 volcanic vents, yet has never recorded a deadly volcanic eruption in its history." },
      { label: "Mount St. Helens", correctSlot: "S3", logicNote: "Mount St. Helens is an active volcano in the Americas, but it is a mountain rather than a country.", fact: "Mount St. Helens' 1980 eruption blew off the top 1,300 feet of the mountain in a single morning." },
      { label: "Mexico", correctSlot: "S4", logicNote: "Mexico is a country in the Americas with active volcanoes, including Popocatepetl near Mexico City.", fact: "Popocatepetl is so active that roughly 25 million people now live within sight of its smoking summit." },
      { label: "France", correctSlot: null },
      { label: "Mount Fuji", correctSlot: null },
      { label: "Bald Eagle", correctSlot: null },
      { label: "Toaster", correctSlot: null }
    ]
  }
},
  {
  date: "2026-06-20",
  easy: {
    title: "Animal + Pet + Small",
    difficultyEstimate: 82,
    labels: { A: "Animal", B: "Pet", C: "Small" },
    tiles: [
      { label: "Golden Retriever", correctSlot: "S1", logicNote: "A golden retriever is an animal kept as a pet, but it is not small.", fact: "Golden retrievers were first bred in Scotland as hunting dogs." },
      { label: "Ant", correctSlot: "S2", logicNote: "An ant is a small animal, but it is not a pet.", fact: "Ant colonies can include thousands or even millions of ants." },
      { label: "Pet Rock", correctSlot: "S3", logicNote: "A pet rock is a small novelty pet, but it is not an animal.", fact: "Pet Rocks became a brief toy craze in the 1970s." },
      { label: "Hamster", correctSlot: "S4", logicNote: "A hamster is a small animal often kept as a pet.", fact: "Hamsters store food in expandable cheek pouches." },
      { label: "Giraffe", correctSlot: null },
      { label: "Fish Tank", correctSlot: null },
      { label: "Thumbtack", correctSlot: null },
      { label: "Sofa", correctSlot: null }
    ]
  },
  medium: {
    title: "Movie + True Story + Sports",
    difficultyEstimate: 48,
    labels: { A: "Movie", B: "True Story", C: "Sports" },
    tiles: [
      { label: "Apollo 13", correctSlot: "S1", logicNote: "Apollo 13 is a movie based on a true story, but it is not about sports.", fact: "Apollo 13 dramatizes the real NASA mission that suffered an oxygen tank explosion." },
      { label: "Rocky", correctSlot: "S2", logicNote: "Rocky is a sports movie, but it is a fictional story rather than a true one.", fact: "Rocky won the Academy Award for Best Picture." },
      { label: "1980 U.S. Hockey Team", correctSlot: "S3", logicNote: "The 1980 U.S. hockey team is a true sports story, but the tile is the team rather than a movie.", fact: "The team's win over the Soviet Union became known as the Miracle on Ice." },
      { label: "Remember the Titans", correctSlot: "S4", logicNote: "Remember the Titans is a sports movie based on a true story.", fact: "Remember the Titans is based on a Virginia high school football team in the early 1970s." },
      { label: "Star Wars", correctSlot: null },
      { label: "Biography", correctSlot: null },
      { label: "Tennis Ball", correctSlot: null },
      { label: "Desk", correctSlot: null }
    ]
  },
  hard: {
    title: "Country + Former British Colony + Drives on Left",
    difficultyEstimate: 36,
    labels: { A: "Country", B: "Former British Colony", C: "Drives on Left" },
    tiles: [
      { label: "United States", correctSlot: "S1", logicNote: "The United States is a country formed from former British colonies, but it drives on the right, not the left.", fact: "The original thirteen U.S. states were formerly British colonies." },
      { label: "Japan", correctSlot: "S2", logicNote: "Japan is a country that drives on the left, but it was not a British colony.", fact: "Japan is one of several countries outside the former British Empire that drives on the left." },
      { label: "Hong Kong", correctSlot: "S3", logicNote: "Hong Kong was a British colony and drives on the left, but it is not a country.", fact: "Hong Kong was handed from Britain to China in 1997." },
      { label: "India", correctSlot: "S4", logicNote: "India is a country, was a British colony, and drives on the left.", fact: "India became independent from British rule in 1947." },
      { label: "Mexico", correctSlot: null },
      { label: "Crown", correctSlot: null },
      { label: "Skateboard", correctSlot: null },
      { label: "Notebook", correctSlot: null }
    ]
  }
},
  {
  date: "2026-06-19",
  easy: {
    title: "Fruit + Red + Small",
    difficultyEstimate: 82,
    labels: { A: "Fruit", B: "Red", C: "Small" },
    tiles: [
      { label: "Apple", correctSlot: "S1", logicNote: "An apple is a red fruit, but it is not especially small.", fact: "Apple trees are part of the rose family." },
      { label: "Blueberry", correctSlot: "S2", logicNote: "A blueberry is a small fruit, but it is blue rather than red.", fact: "Blueberries are native to North America." },
      { label: "Fire Ant", correctSlot: "S3", logicNote: "A fire ant is red and small, but it is not a fruit.", fact: "Fire ants are named for their painful stings." },
      { label: "Cherry", correctSlot: "S4", logicNote: "A cherry is a small red fruit.", fact: "Cherries are related to peaches, plums, and almonds." },
      { label: "Banana", correctSlot: null },
      { label: "Stop Sign", correctSlot: null },
      { label: "Button", correctSlot: null },
      { label: "Ladder", correctSlot: null }
    ]
  },
  medium: {
    title: "Brand + Founded in Seattle + Coffee",
    difficultyEstimate: 50,
    labels: { A: "Brand", B: "Founded in Seattle", C: "Coffee" },
    tiles: [
      { label: "Amazon", correctSlot: "S1", logicNote: "Amazon is a brand founded in Seattle, but it is not a coffee brand.", fact: "Amazon began as an online bookstore in the 1990s." },
      { label: "Dunkin'", correctSlot: "S2", logicNote: "Dunkin' is a brand strongly associated with coffee, but it was founded in Massachusetts rather than Seattle.", fact: "Dunkin' began as a doughnut shop in Quincy, Massachusetts." },
      { label: "Pike Place Roast", correctSlot: "S3", logicNote: "Pike Place Roast is coffee connected to Seattle, but it is a product rather than the brand.", fact: "Pike Place Roast is named for Seattle's Pike Place Market area." },
      { label: "Starbucks", correctSlot: "S4", logicNote: "Starbucks is a coffee brand founded in Seattle.", fact: "The first Starbucks opened near Seattle's Pike Place Market in 1971." },
      { label: "Nike", correctSlot: null },
      { label: "Space Needle", correctSlot: null },
      { label: "Espresso", correctSlot: null },
      { label: "Chair", correctSlot: null }
    ]
  },
  hard: {
    title: "U.S. Author + Nobel Prize + Novelist",
    difficultyEstimate: 37,
    labels: { A: "U.S. Author", B: "Nobel Prize", C: "Novelist" },
    tiles: [
      { label: "Toni Morrison", correctSlot: "S4", logicNote: "Toni Morrison was a U.S. author, Nobel Prize winner, and novelist.", fact: "Toni Morrison won the Nobel Prize in Literature in 1993." },
      { label: "Jimmy Carter", correctSlot: "S1", logicNote: "Jimmy Carter was a U.S. author and Nobel Prize winner, but he is not mainly known as a novelist.", fact: "Jimmy Carter won the Nobel Peace Prize in 2002." },
      { label: "Mark Twain", correctSlot: "S2", logicNote: "Mark Twain was a U.S. author and novelist, but he did not win a Nobel Prize.", fact: "Mark Twain wrote The Adventures of Tom Sawyer and Adventures of Huckleberry Finn." },
      { label: "Gabriel Garcia Marquez", correctSlot: "S3", logicNote: "Gabriel Garcia Marquez was a Nobel-winning novelist, but he was Colombian rather than a U.S. author.", fact: "Gabriel Garcia Marquez won the Nobel Prize in Literature in 1982." },
      { label: "Poetry Book", correctSlot: null },
      { label: "Peace Medal", correctSlot: null },
      { label: "Novel Shelf", correctSlot: null },
      { label: "Soccer Ball", correctSlot: null }
    ]
  }
},
  {
  date: "2026-06-18",
  easy: {
    title: "Animal + Has Wings + Cannot Fly",
    difficultyEstimate: 82,
    labels: { A: "Animal", B: "Has Wings", C: "Cannot Fly" },
    tiles: [
      { label: "Eagle", correctSlot: "S1", logicNote: "An eagle is an animal with wings, but it can fly.", fact: "Eagles are known for excellent eyesight and powerful talons." },
      { label: "Elephant", correctSlot: "S2", logicNote: "An elephant is an animal that cannot fly, but it does not have wings.", fact: "Elephants are the largest living land animals." },
      { label: "Broken Airplane", correctSlot: "S3", logicNote: "A broken airplane has wings and cannot fly, but it is not an animal.", fact: "Airplanes rely on wings to generate lift as air moves over them." },
      { label: "Ostrich", correctSlot: "S4", logicNote: "An ostrich is an animal with wings that cannot fly.", fact: "Ostriches are the world's largest birds and can run very fast." },
      { label: "Helicopter", correctSlot: null },
      { label: "Kite", correctSlot: null },
      { label: "Rock", correctSlot: null },
      { label: "Spoon", correctSlot: null }
    ]
  },
  medium: {
    title: "Capital City + In Asia + On a Coast",
    difficultyEstimate: 50,
    labels: { A: "Capital City", B: "In Asia", C: "On a Coast" },
    tiles: [
      { label: "New Delhi", correctSlot: "S1", logicNote: "New Delhi is a capital city in Asia, but it sits well inland rather than on a coast.", fact: "New Delhi was purpose-built as a planned capital in the 1920s and sits more than 600 miles from India's nearest shoreline." },
      { label: "Lisbon", correctSlot: "S2", logicNote: "Lisbon is a coastal capital city, but it is in Europe rather than Asia.", fact: "From Lisbon's Atlantic harbor, Portuguese sailors set out on many of the great Age of Discovery voyages." },
      { label: "Mumbai", correctSlot: "S3", logicNote: "Mumbai is a coastal city in Asia, but it is not India's capital — New Delhi is.", fact: "Mumbai was originally seven separate islands that were gradually joined together with landfill into the single coastal city seen today." },
      { label: "Tokyo", correctSlot: "S4", logicNote: "Tokyo is the capital of Japan, sits in Asia, and lies on the coast of Tokyo Bay.", fact: "Tokyo became the first Asian city to host the Summer Olympics in 1964, and hosted again in 2020." },
      { label: "Berlin", correctSlot: null },
      { label: "Mount Everest", correctSlot: null },
      { label: "Lighthouse", correctSlot: null },
      { label: "Stapler", correctSlot: null }
    ]
  },
  hard: {
    title: "Musical + Movie + Set in New York",
    difficultyEstimate: 38,
    labels: { A: "Musical", B: "Movie", C: "Set in New York" },
    tiles: [
      { label: "Chicago", correctSlot: "S1", logicNote: "Chicago is a musical and a movie, but it is set in Chicago rather than New York.", fact: "The film version of Chicago won Best Picture at the Academy Awards." },
      { label: "Taxi Driver", correctSlot: "S3", logicNote: "Taxi Driver is a movie set in New York, but it is not a musical.", fact: "Taxi Driver follows a New York City cab driver played by Robert De Niro." },
      { label: "Avenue Q", correctSlot: "S2", logicNote: "Avenue Q is a musical set in New York, but it is not a movie.", fact: "Avenue Q won the Tony Award for Best Musical." },
      { label: "West Side Story", correctSlot: "S4", logicNote: "West Side Story is a musical, a movie, and set in New York.", fact: "West Side Story reimagines Romeo and Juliet among rival gangs in New York City." },
      { label: "Broadway Ticket", correctSlot: null },
      { label: "Movie Poster", correctSlot: null },
      { label: "Times Square", correctSlot: null },
      { label: "Baseball Glove", correctSlot: null }
    ]
  }
},
  {
  date: "2026-06-17",
  easy: {
    title: "Food + Green + Comes in Bunches",
    difficultyEstimate: 80,
    labels: { A: "Food", B: "Green", C: "Comes in Bunches" },
    tiles: [
      { label: "Avocado", correctSlot: "S1", logicNote: "An avocado is a green food, but avocados are sold one at a time rather than in bunches.", fact: "Avocados do not ripen on the tree — they only begin to soften after they are picked." },
      { label: "Carrots", correctSlot: "S2", logicNote: "Carrots are food classically sold in bunches, but the carrots themselves are orange, not green.", fact: "Centuries ago most carrots were purple or yellow; the orange carrot was popularized by Dutch growers." },
      { label: "Cash", correctSlot: "S3", logicNote: "Cash is green and comes in bunches, but you cannot eat it.", fact: "U.S. bills are printed on a blend of cotton and linen rather than regular paper." },
      { label: "Grapes", correctSlot: "S4", logicNote: "Grapes are food, the green variety fills supermarket shelves, and they grow in bunches.", fact: "A single grapevine can produce enough grapes each year to make dozens of bottles of wine." },
      { label: "Steak", correctSlot: null },
      { label: "Emerald", correctSlot: null },
      { label: "Keys", correctSlot: null },
      { label: "Bicycle", correctSlot: null }
    ]
  },
  medium: {
    title: "Country + Capital Starts With B + South America",
    difficultyEstimate: 50,
    labels: { A: "Country", B: "Capital Starts With B", C: "South America" },
    tiles: [
      { label: "Germany", correctSlot: "S1", logicNote: "Germany is a country whose capital, Berlin, starts with B, but it is not in South America.", fact: "Berlin became the capital of reunified Germany after the Cold War." },
      { label: "Peru", correctSlot: "S2", logicNote: "Peru is a South American country, but its capital is Lima, not a B-name.", fact: "Peru is home to Machu Picchu, one of the best-known Inca sites." },
      { label: "Buenos Aires", correctSlot: "S3", logicNote: "Buenos Aires is a South American capital that starts with B, but it is a city rather than a country.", fact: "Buenos Aires is the capital of Argentina and one of South America's largest cities." },
      { label: "Brazil", correctSlot: "S4", logicNote: "Brazil is a South American country whose capital, Brasilia, starts with B.", fact: "Brasilia was built inland and became Brazil's capital in 1960." },
      { label: "France", correctSlot: null },
      { label: "Berlin", correctSlot: null },
      { label: "Patagonia", correctSlot: null },
      { label: "Sofa", correctSlot: null }
    ]
  },
  hard: {
    title: "Book + Movie + Color in Title",
    difficultyEstimate: 37,
    labels: { A: "Book", B: "Movie", C: "Color in Title" },
    tiles: [
      { label: "The Godfather", correctSlot: "S1", logicNote: "The Godfather is both a book and a movie, but its title does not contain a color.", fact: "Mario Puzo's novel The Godfather was adapted into Francis Ford Coppola's 1972 film." },
      { label: "Green Eggs and Ham", correctSlot: "S2", logicNote: "Green Eggs and Ham is a book with a color in the title, but it is not mainly known as a movie.", fact: "Dr. Seuss wrote Green Eggs and Ham using only 50 different words." },
      { label: "The Pink Panther", correctSlot: "S3", logicNote: "The Pink Panther is a movie with a color in the title, but it began on screen rather than on the page.", fact: "In the original 1963 film, the Pink Panther is actually a diamond with a panther-shaped flaw — the cartoon cat came from the title sequence." },
      { label: "A Clockwork Orange", correctSlot: "S4", logicNote: "A Clockwork Orange is a novel and a movie, and its title sneaks in a color where you expect a fruit.", fact: "Anthony Burgess published the novel in 1962, and Stanley Kubrick's film adaptation arrived in 1971." },
      { label: "Paperback", correctSlot: null },
      { label: "Movie Ticket", correctSlot: null },
      { label: "Red Paint", correctSlot: null },
      { label: "Lamp", correctSlot: null }
    ]
  }
},
  {
  date: "2026-06-16",
  easy: {
    title: "Animal + Striped + Fast",
    difficultyEstimate: 80,
    labels: { A: "Animal", B: "Striped", C: "Fast" },
    tiles: [
      { label: "Skunk", correctSlot: "S1", logicNote: "A skunk is a striped animal, but it is not known for speed.", fact: "Skunks are better known for their strong defensive spray than for running fast." },
      { label: "Cheetah", correctSlot: "S2", logicNote: "A cheetah is a fast animal, but it is spotted rather than striped.", fact: "Cheetahs are the fastest land animals over short distances." },
      { label: "Race Car", correctSlot: "S3", logicNote: "A race car can be fast and have stripes, but it is not an animal.", fact: "Racing stripes became famous on cars partly because they helped teams identify cars quickly on the track." },
      { label: "Tiger", correctSlot: "S4", logicNote: "A tiger is a fast animal with stripes.", fact: "No two tigers have exactly the same stripe pattern." },
      { label: "Elephant", correctSlot: null },
      { label: "Barcode", correctSlot: null },
      { label: "Rocket", correctSlot: null },
      { label: "Envelope", correctSlot: null }
    ]
  },
  medium: {
    title: "TV Show + Workplace + 2000s",
    difficultyEstimate: 51,
    labels: { A: "TV Show", B: "Workplace", C: "2000s" },
    tiles: [
      { label: "Cheers", correctSlot: "S1", logicNote: "Cheers is a workplace TV show, but it is mainly an 1980s and early 1990s show, not a 2000s show.", fact: "Cheers is set in a Boston bar where much of the action happens at work." },
      { label: "Lost", correctSlot: "S2", logicNote: "Lost is a 2000s TV show, but its island setting is not a workplace.", fact: "Lost premiered in 2004 and became one of ABC's biggest dramas." },
      { label: "Dunder Mifflin", correctSlot: "S3", logicNote: "Dunder Mifflin is a workplace tied to 2000s pop culture, but it is a fictional company rather than the TV show itself.", fact: "Dunder Mifflin is the paper company at the center of The Office." },
      { label: "The Office", correctSlot: "S4", logicNote: "The Office is a 2000s TV show set largely in a workplace.", fact: "The U.S. version of The Office premiered in 2005." },
      { label: "Seinfeld", correctSlot: null },
      { label: "Cubicle", correctSlot: null },
      { label: "Flip Phone", correctSlot: null },
      { label: "Cookbook", correctSlot: null }
    ]
  },
  hard: {
    title: "Country + Island + Caribbean",
    difficultyEstimate: 38,
    labels: { A: "Country", B: "Island", C: "Caribbean" },
    tiles: [
      { label: "Japan", correctSlot: "S1", logicNote: "Japan is an island country, but it is in Asia rather than the Caribbean.", fact: "Japan is an archipelago made up of thousands of islands." },
      { label: "Mexico", correctSlot: "S2", logicNote: "Mexico is a country with Caribbean coastline, but it is not an island.", fact: "Mexico's Caribbean coast includes Cancun and the Riviera Maya." },
      { label: "Puerto Rico", correctSlot: "S3", logicNote: "Puerto Rico is a Caribbean island, but it is a U.S. territory rather than a country.", fact: "Puerto Rico became a U.S. territory after the Spanish-American War." },
      { label: "Jamaica", correctSlot: "S4", logicNote: "Jamaica is a Caribbean island country.", fact: "Jamaica gained independence from the United Kingdom in 1962." },
      { label: "Canada", correctSlot: null },
      { label: "Greenland", correctSlot: null },
      { label: "Bermuda", correctSlot: null },
      { label: "Coffee Mug", correctSlot: null }
    ]
  }
},
  {
  date: "2026-06-15",
  easy: {
    title: "Clothing + Has Buttons + Keeps You Warm",
    difficultyEstimate: 78,
    labels: { A: "Clothing", B: "Has Buttons", C: "Keeps You Warm" },
    tiles: [
      { label: "Hawaiian Shirt", correctSlot: "S1", logicNote: "A Hawaiian shirt is clothing that fastens with buttons, but it is made for staying cool, not warm.", fact: "Hawaiian shirts, also called aloha shirts, became popular in the 1930s and are accepted business wear in Hawaii on Aloha Fridays." },
      { label: "Scarf", correctSlot: "S2", logicNote: "A scarf is clothing that keeps you warm, but it simply wraps around you, no buttons needed.", fact: "During both World Wars, volunteers knitted scarves by the thousands to send to soldiers overseas." },
      { label: "Space Heater", correctSlot: "S3", logicNote: "A space heater has buttons and keeps you warm, but you cannot wear it.", fact: "Portable electric heaters became common in homes in the early 20th century as household wiring spread." },
      { label: "Cardigan", correctSlot: "S4", logicNote: "A cardigan is warm clothing that fastens with a row of buttons.", fact: "The cardigan is named after the 7th Earl of Cardigan, a British officer from the era of the Charge of the Light Brigade." },
      { label: "Flip-Flops", correctSlot: null },
      { label: "Calculator", correctSlot: null },
      { label: "Campfire", correctSlot: null },
      { label: "Sunglasses", correctSlot: null }
    ]
  },
  medium: {
    title: "U.S. State + Has Coastline + Starts With N",
    difficultyEstimate: 49,
    labels: { A: "U.S. State", B: "Has Coastline", C: "Starts With N" },
    tiles: [
      { label: "California", correctSlot: "S1", logicNote: "California is a U.S. state with coastline, but it does not start with N.", fact: "California has more than 800 miles of Pacific coastline." },
      { label: "Nebraska", correctSlot: "S2", logicNote: "Nebraska is a U.S. state that starts with N, but it has no coastline.", fact: "Nebraska is one of the Great Plains states and is landlocked." },
      { label: "Newport", correctSlot: "S3", logicNote: "Newport starts with N and has coastline, but it is a city rather than a U.S. state.", fact: "Newport, Rhode Island, is famous for its harbor and Gilded Age mansions." },
      { label: "North Carolina", correctSlot: "S4", logicNote: "North Carolina is a U.S. state with coastline and starts with N.", fact: "North Carolina's Outer Banks are a chain of barrier islands along the Atlantic." },
      { label: "Colorado", correctSlot: null },
      { label: "Island", correctSlot: null },
      { label: "Nickel", correctSlot: null },
      { label: "Flashlight", correctSlot: null }
    ]
  },
  hard: {
    title: "Can Follow Black + Can Follow White + Food",
    difficultyEstimate: 36,
    labels: { A: "Can Follow Black", B: "Can Follow White", C: "Food" },
    tiles: [
      { label: "Berry", correctSlot: "S2", logicNote: "Berry can follow black in blackberry and is food, but whiteberry is not a common term.", fact: "Blackberries are aggregate fruits, meaning each berry is made of many tiny drupelets." },
      { label: "Chocolate", correctSlot: "S3", logicNote: "Chocolate can follow white in white chocolate and is food, but black chocolate is not the usual phrase — we say dark chocolate.", fact: "White chocolate contains cocoa butter but not cocoa solids." },
      { label: "Board", correctSlot: "S1", logicNote: "Board can follow both black and white in blackboard and whiteboard, but it is not food.", fact: "Whiteboards became common in classrooms and offices as dry-erase markers improved." },
      { label: "Pepper", correctSlot: "S4", logicNote: "Pepper can follow both black and white, and both black pepper and white pepper are foods or spices.", fact: "Black and white pepper both come from the same pepper plant, processed at different stages." },
      { label: "Hole", correctSlot: null },
      { label: "House", correctSlot: null },
      { label: "Banana", correctSlot: null },
      { label: "Ladder", correctSlot: null }
    ]
  }
},
  {
  date: "2026-06-14",
  easy: {
    title: "Sport + Ball + Played Indoors",
    difficultyEstimate: 81,
    labels: { A: "Sport", B: "Ball", C: "Played Indoors" },
    tiles: [
      { label: "Golf", correctSlot: "S1", logicNote: "Golf is a sport played with a ball, but it is played outdoors on open courses.", fact: "Golf grew up on the coastal links of Scotland, where the Old Course at St Andrews is known as the home of golf." },
      { label: "Boxing", correctSlot: "S2", logicNote: "Boxing is a sport usually held indoors in arenas, but it is not played with a ball.", fact: "Modern boxing rules trace to the Queensberry rules of the 1860s, which required gloves and timed rounds." },
      { label: "Globe", correctSlot: "S3", logicNote: "A globe is a ball you keep indoors, but spinning one is not a sport.", fact: "The oldest surviving globe was made in 1492, just before news of Columbus's voyage spread, so the Americas are missing from it." },
      { label: "Bowling", correctSlot: "S4", logicNote: "Bowling is a sport played with a ball inside bowling alleys.", fact: "A perfect game in bowling is 12 strikes in a row for a score of exactly 300." },
      { label: "Marathon", correctSlot: null },
      { label: "Beach Ball", correctSlot: null },
      { label: "Elevator", correctSlot: null },
      { label: "Cactus", correctSlot: null }
    ]
  },
  medium: {
    title: "Candy + Chocolate + Contains Peanuts",
    difficultyEstimate: 50,
    labels: { A: "Candy", B: "Chocolate", C: "Contains Peanuts" },
    tiles: [
      { label: "Kit Kat", correctSlot: "S1", logicNote: "A Kit Kat is a chocolate candy, but its crunch comes from wafers rather than peanuts.", fact: "Japan has released hundreds of Kit Kat flavors, partly because the name sounds like 'kitto katsu,' a phrase meaning 'surely win.'" },
      { label: "PayDay", correctSlot: "S2", logicNote: "A PayDay is a candy bar loaded with peanuts, but it famously contains no chocolate.", fact: "The PayDay bar debuted in 1932, reportedly named because it hit shelves around the day workers got paid." },
      { label: "Reese's Puffs", correctSlot: "S3", logicNote: "Reese's Puffs combine chocolate and peanut butter, but they are a breakfast cereal rather than a candy.", fact: "Reese's Puffs cereal arrived in the 1990s, nearly 70 years after the original peanut butter cup debuted in 1928." },
      { label: "Snickers", correctSlot: "S4", logicNote: "A Snickers is a chocolate candy bar packed with peanuts.", fact: "Snickers was named after a beloved horse owned by the Mars family." },
      { label: "Skittles", correctSlot: null },
      { label: "Brownie", correctSlot: null },
      { label: "PB&J Sandwich", correctSlot: null },
      { label: "Pretzel", correctSlot: null }
    ]
  },
  hard: {
    title: "Founding Father + On U.S. Paper Money + Served as President",
    difficultyEstimate: 37,
    labels: { A: "Founding Father", B: "On U.S. Paper Money", C: "Served as President" },
    tiles: [
      { label: "Benjamin Franklin", correctSlot: "S1", logicNote: "Franklin was a Founding Father whose face is on the $100 bill, but despite a common misconception, he was never president.", fact: "Franklin is the only Founding Father who signed the Declaration of Independence, the Treaty of Paris, and the Constitution." },
      { label: "John Adams", correctSlot: "S2", logicNote: "Adams was a Founding Father who became the second president, but his face has never appeared on U.S. paper money.", fact: "John Adams and Thomas Jefferson both died on July 4, 1826, the 50th anniversary of the Declaration of Independence." },
      { label: "Abraham Lincoln", correctSlot: "S3", logicNote: "Lincoln is a president on the $5 bill, but he was born decades after the founding era, so he was not a Founding Father.", fact: "Lincoln is the only U.S. president to hold a patent, for a device to lift boats over shallow water." },
      { label: "George Washington", correctSlot: "S4", logicNote: "Washington was a Founding Father and the first president, and his portrait anchors the $1 bill.", fact: "Washington's face on the $1 bill is based on the same unfinished Gilbert Stuart portrait that hangs in many classrooms." },
      { label: "John Hancock", correctSlot: null },
      { label: "Theodore Roosevelt", correctSlot: null },
      { label: "Susan B. Anthony", correctSlot: null },
      { label: "Betsy Ross", correctSlot: null }
    ]
  }
},
  {
  date: "2026-06-13",
  easy: {
    title: "Food + Round + Has Hole",
    difficultyEstimate: 82,
    labels: { A: "Food", B: "Round", C: "Has Hole" },
    tiles: [
      { label: "Pancake", correctSlot: "S1", logicNote: "A pancake is round food, but it does not have a hole.", fact: "Pancake-like flat cakes appear in many ancient food traditions." },
      { label: "Swiss Cheese", correctSlot: "S2", logicNote: "Swiss cheese is food with holes, but it is not usually thought of as round.", fact: "The holes in Swiss cheese are often called eyes." },
      { label: "Tire", correctSlot: "S3", logicNote: "A tire is round and has a hole, but it is not food.", fact: "Pneumatic rubber tires became common as bicycles and cars grew popular." },
      { label: "Bagel", correctSlot: "S4", logicNote: "A bagel is round food with a hole.", fact: "Bagels are boiled before baking, which helps give them their chewy crust." },
      { label: "Spaghetti", correctSlot: null },
      { label: "Coin", correctSlot: null },
      { label: "Keyhole", correctSlot: null },
      { label: "Book", correctSlot: null }
    ]
  },
  medium: {
    title: "Board Game + Uses Dice + Involves Money",
    difficultyEstimate: 50,
    labels: { A: "Board Game", B: "Uses Dice", C: "Involves Money" },
    tiles: [
      { label: "Risk", correctSlot: "S1", logicNote: "Risk is a board game played with dice, but its armies battle for territory rather than money.", fact: "Risk was invented by French filmmaker Albert Lamorisse, who also directed the classic short film The Red Balloon." },
      { label: "The Game of Life", correctSlot: "S2", logicNote: "The Game of Life is a board game full of paydays and cash, but players move using a spinner rather than dice.", fact: "The Game of Life dates to 1860, when Milton Bradley sold it as The Checkered Game of Life." },
      { label: "Craps", correctSlot: "S3", logicNote: "Craps is played with dice for money, but it is a casino table game rather than a board game.", fact: "Craps evolved from an old English dice game called hazard, which is mentioned in Chaucer's Canterbury Tales." },
      { label: "Monopoly", correctSlot: "S4", logicNote: "Monopoly is a board game where players roll dice and chase money.", fact: "Monopoly traces back to The Landlord's Game, patented by Lizzie Magie in 1904 as a critique of monopolists." },
      { label: "Chess", correctSlot: null },
      { label: "Yahtzee", correctSlot: null },
      { label: "Poker", correctSlot: null },
      { label: "Dominoes", correctSlot: null }
    ]
  },
  hard: {
    title: "U.S. State + Has Been an Independent Country + Borders Mexico",
    difficultyEstimate: 38,
    labels: { A: "U.S. State", B: "Has Been an Independent Country", C: "Borders Mexico" },
    tiles: [
      { label: "Hawaii", correctSlot: "S1", logicNote: "Hawaii is a U.S. state that was once an independent kingdom, but it sits in the middle of the Pacific, nowhere near Mexico.", fact: "Iolani Palace in Honolulu, home of Hawaii's former monarchs, is the only royal palace on U.S. soil." },
      { label: "Arizona", correctSlot: "S2", logicNote: "Arizona is a U.S. state that borders Mexico, but it was never an independent country.", fact: "Arizona was the last of the contiguous 48 states to join the Union, in 1912." },
      { label: "Guatemala", correctSlot: "S3", logicNote: "Guatemala is an independent country that borders Mexico, but it is not a U.S. state.", fact: "Guatemala's border with Mexico stretches for more than 500 miles." },
      { label: "Texas", correctSlot: "S4", logicNote: "Texas is a U.S. state that borders Mexico and spent nearly a decade as the independent Republic of Texas.", fact: "Texas was its own country from 1836 to 1845, complete with presidents, embassies, and its own currency." },
      { label: "Alaska", correctSlot: null },
      { label: "Cuba", correctSlot: null },
      { label: "Rio Grande", correctSlot: null },
      { label: "Ontario", correctSlot: null }
    ]
  }
},
  {
  date: "2026-06-12",
  easy: {
    title: "Animal + Farm + Flies",
    difficultyEstimate: 82,
    labels: { A: "Animal", B: "Farm", C: "Flies" },
    tiles: [
      { label: "Cow", correctSlot: "S1", logicNote: "A cow is an animal found on farms, but it does not fly.", fact: "Cows have four-chambered stomachs that help them digest grass." },
      { label: "Eagle", correctSlot: "S2", logicNote: "An eagle is an animal that flies, but it is not a farm animal.", fact: "Bald eagles build some of the largest nests of any North American bird." },
      { label: "Crop Duster", correctSlot: "S3", logicNote: "A crop duster is connected to farms and flies, but it is a plane rather than an animal.", fact: "Crop-dusting planes are used to spread seed, fertilizer, or pest control over fields." },
      { label: "Duck", correctSlot: "S4", logicNote: "A duck is an animal that can live on a farm and fly.", fact: "Domestic ducks are descended mostly from mallards." },
      { label: "Lion", correctSlot: null },
      { label: "Barn", correctSlot: null },
      { label: "Kite", correctSlot: null },
      { label: "Sandwich", correctSlot: null }
    ]
  },
  medium: {
    title: "Movie + Sequel + Number in Title",
    difficultyEstimate: 54,
    labels: { A: "Movie", B: "Sequel", C: "Number in Title" },
    tiles: [
      { label: "The Dark Knight", correctSlot: "S1", logicNote: "The Dark Knight is a movie sequel, but its title does not contain a number.", fact: "The Dark Knight followed Batman Begins and became one of the defining superhero films of the 2000s." },
      { label: "1917", correctSlot: "S2", logicNote: "1917 is a movie with a number in the title, but it is not a sequel.", fact: "1917 was filmed to look like it unfolds in a small number of very long takes." },
      { label: "Super Mario Bros. 3", correctSlot: "S3", logicNote: "Super Mario Bros. 3 is a sequel with a number in the title, but it is a video game rather than a movie.", fact: "Super Mario Bros. 3 was one of the best-selling games on the original Nintendo Entertainment System." },
      { label: "Toy Story 2", correctSlot: "S4", logicNote: "Toy Story 2 is a movie sequel with a number in its title.", fact: "Toy Story 2 began as a direct-to-video project before becoming a theatrical Pixar release." },
      { label: "Casablanca", correctSlot: null },
      { label: "Chapter 7", correctSlot: null },
      { label: "Paperback Book", correctSlot: null },
      { label: "Movie Poster", correctSlot: null }
    ]
  },
  hard: {
    title: "Country + Hosted Summer Olympics + Starts And Ends With A",
    difficultyEstimate: 39,
    labels: { A: "Country", B: "Hosted Summer Olympics", C: "Starts And Ends With A" },
    tiles: [
      { label: "Greece", correctSlot: "S1", logicNote: "Greece is a country that has hosted the Summer Olympics, but it does not start and end with A.", fact: "Athens hosted the first modern Olympic Games in 1896 and again in 2004." },
      { label: "Algeria", correctSlot: "S2", logicNote: "Algeria is a country whose name starts and ends with A, but it has not hosted the Summer Olympics.", fact: "Algeria is the largest country in Africa by area." },
      { label: "Atlanta", correctSlot: "S3", logicNote: "Atlanta hosted the Summer Olympics and starts and ends with A, but it is a city rather than a country.", fact: "Atlanta hosted the 1996 Summer Olympics." },
      { label: "Australia", correctSlot: "S4", logicNote: "Australia is a country that has hosted the Summer Olympics and starts and ends with A.", fact: "Australia hosted the Summer Olympics in Melbourne in 1956, Sydney in 2000, and Brisbane is scheduled for 2032." },
      { label: "Denmark", correctSlot: null },
      { label: "Rome", correctSlot: null },
      { label: "Arena", correctSlot: null },
      { label: "Notebook", correctSlot: null }
    ]
  }
},
  {
  date: "2026-06-11",
  easy: {
    title: "Breakfast + Hot + Drink",
    difficultyEstimate: 85,
    labels: { A: "Breakfast", B: "Hot", C: "Drink" },
    tiles: [
      { label: "Pancakes", correctSlot: "S1", logicNote: "Pancakes are a hot breakfast food, but they are not a drink.", fact: "Pancake-like flatbreads show up in ancient cooking traditions around the world." },
      { label: "Orange Juice", correctSlot: "S2", logicNote: "Orange juice is a breakfast drink, but it is usually served cold rather than hot.", fact: "A small glass of orange juice became a classic American breakfast item in the 20th century." },
      { label: "Hot Chocolate", correctSlot: "S3", logicNote: "Hot chocolate is a hot drink, but it is not mainly thought of as breakfast.", fact: "Chocolate drinks were enjoyed in Mesoamerica long before chocolate bars existed." },
      { label: "Coffee", correctSlot: "S4", logicNote: "Coffee is a hot drink strongly associated with breakfast.", fact: "Coffee beans are seeds from the fruit of coffee plants." },
      { label: "Cereal Bowl", correctSlot: null },
      { label: "Fireplace", correctSlot: null },
      { label: "Soda Can", correctSlot: null },
      { label: "Notebook", correctSlot: null }
    ]
  },
  medium: {
    title: "Movie + Sports + 1990s",
    difficultyEstimate: 60,
    labels: { A: "Movie", B: "Sports", C: "1990s" },
    tiles: [
      { label: "Hoosiers", correctSlot: "S1", logicNote: "Hoosiers is a sports movie, but it was released in the 1980s rather than the 1990s.", fact: "Hoosiers is loosely inspired by a real Indiana high school basketball championship run." },
      { label: "Titanic", correctSlot: "S2", logicNote: "Titanic is a 1990s movie, but it is not a sports story.", fact: "Titanic was released in 1997 and won 11 Academy Awards." },
      { label: "Michael Jordan", correctSlot: "S3", logicNote: "Michael Jordan dominated 1990s sports, but he is a person rather than a movie.", fact: "Jordan led the Chicago Bulls to six NBA championships in the 1990s." },
      { label: "Space Jam", correctSlot: "S4", logicNote: "Space Jam is a 1990s movie built around basketball.", fact: "Space Jam paired Michael Jordan with Bugs Bunny and the Looney Tunes in 1996." },
      { label: "Baseball Glove", correctSlot: null },
      { label: "VHS Tape", correctSlot: null },
      { label: "Popcorn Bucket", correctSlot: null },
      { label: "The Godfather", correctSlot: null }
    ]
  },
  hard: {
    title: "Actor + Oscar Winner + Superhero",
    difficultyEstimate: 46,
    labels: { A: "Actor", B: "Oscar Winner", C: "Superhero" },
    tiles: [
      { label: "Tom Hanks", correctSlot: "S1", logicNote: "Tom Hanks is an actor and Oscar winner, but he is not known for playing a superhero.", fact: "Tom Hanks won back-to-back Best Actor Oscars for Philadelphia and Forrest Gump." },
      { label: "Chris Evans", correctSlot: "S2", logicNote: "Chris Evans is an actor who played Captain America, but he has not won an Oscar.", fact: "Evans first played Captain America in 2011's Captain America: The First Avenger." },
      { label: "Spider-Verse", correctSlot: "S3", logicNote: "Spider-Man: Into the Spider-Verse is an Oscar-winning superhero movie, but it is not an actor.", fact: "Spider-Man: Into the Spider-Verse won the Oscar for Best Animated Feature." },
      { label: "Halle Berry", correctSlot: "S4", logicNote: "Halle Berry is an Oscar-winning actor who played the superhero Storm in X-Men.", fact: "Halle Berry won Best Actress for Monster's Ball in 2002." },
      { label: "Oscar Statue", correctSlot: null },
      { label: "Captain America Shield", correctSlot: null },
      { label: "Movie Ticket", correctSlot: null },
      { label: "Director's Chair", correctSlot: null }
    ]
  }
},
  {
  date: "2026-06-10",
  easy: {
    title: "Animal + Black + White",
    difficultyEstimate: 86,
    labels: { A: "Animal", B: "Black", C: "White" },
    tiles: [
      { label: "Crow", correctSlot: "S1", logicNote: "A crow is an animal with jet-black feathers, but it is not white.", fact: "Crows are among the smartest birds, capable of using tools, recognizing individual human faces, and gathering around dead members of their flock in what scientists describe as 'funerals.'" },
      { label: "Polar Bear", correctSlot: "S2", logicNote: "A polar bear is a white animal, but it is not black.", fact: "Polar bear fur looks white because it reflects visible light." },
      { label: "Piano Keys", correctSlot: "S3", logicNote: "Piano keys are black and white, but they are not an animal.", fact: "Modern pianos usually have 88 keys." },
      { label: "Panda", correctSlot: "S4", logicNote: "A panda is an animal with black-and-white coloring.", fact: "Giant pandas spend much of the day eating bamboo." },
      { label: "Tiger", correctSlot: null },
      { label: "Coal", correctSlot: null },
      { label: "Milk", correctSlot: null },
      { label: "Basketball", correctSlot: null }
    ]
  },
  medium: {
    title: "City + In USA + Starts With New",
    difficultyEstimate: 61,
    labels: { A: "City", B: "In USA", C: "Starts With New" },
    tiles: [
      { label: "Chicago", correctSlot: "S1", logicNote: "Chicago is a city in the United States, but it does not start with New.", fact: "Chicago sits on Lake Michigan and is famous for its architecture and deep-dish pizza." },
      { label: "New Delhi", correctSlot: "S2", logicNote: "New Delhi is a city that starts with New, but it is in India rather than the United States.", fact: "New Delhi is the capital of India." },
      { label: "New Jersey", correctSlot: "S3", logicNote: "New Jersey is in the United States and starts with New, but it is a state rather than a city.", fact: "New Jersey is nicknamed the Garden State." },
      { label: "New York City", correctSlot: "S4", logicNote: "New York City is a U.S. city whose name starts with New.", fact: "New York City has five boroughs: Manhattan, Brooklyn, Queens, the Bronx, and Staten Island." },
      { label: "Paris", correctSlot: null },
      { label: "Bald Eagle", correctSlot: null },
      { label: "New Shoes", correctSlot: null },
      { label: "Coffee Cup", correctSlot: null }
    ]
  },
  hard: {
    title: "TV Show + Animated + 1990s",
    difficultyEstimate: 48,
    labels: { A: "TV Show", B: "Animated", C: "1990s" },
    tiles: [
      { label: "The Flintstones", correctSlot: "S1", logicNote: "The Flintstones is an animated TV show, but it first aired in the 1960s rather than the 1990s.", fact: "The Flintstones was one of prime-time television's first major animated sitcoms." },
      { label: "Friends", correctSlot: "S2", logicNote: "Friends is a 1990s TV show, but it is live-action rather than animated.", fact: "Friends premiered in 1994 and ran for ten seasons." },
      { label: "Toy Story", correctSlot: "S3", logicNote: "Toy Story is animated and from the 1990s, but it is a movie rather than a TV show.", fact: "Toy Story was the first feature-length film made entirely with computer animation." },
      { label: "Rugrats", correctSlot: "S4", logicNote: "Rugrats is an animated TV show from the 1990s.", fact: "Rugrats became one of Nickelodeon's defining cartoons of the 1990s." },
      { label: "Remote Control", correctSlot: null },
      { label: "Cartoon Pencil", correctSlot: null },
      { label: "Flannel Shirt", correctSlot: null },
      { label: "Cookbook", correctSlot: null }
    ]
  }
},
  {
  date: "2026-06-09",
  easy: {
    title: "Water + Cold + Food",
    difficultyEstimate: 84,
    labels: { A: "Water", B: "Cold", C: "Food" },
    tiles: [
      { label: "Iceberg", correctSlot: "S1", logicNote: "An iceberg is frozen water and cold, but it is not food.", fact: "Most of an iceberg sits below the surface of the water." },
      { label: "Soup", correctSlot: "S2", logicNote: "Soup is food made with water, but it is usually served hot rather than cold.", fact: "Chicken noodle soup became a pantry staple after canned soups became popular in the 20th century." },
      { label: "Ice Cream", correctSlot: "S3", logicNote: "Ice cream is cold food, but it is not mainly thought of as water.", fact: "Ice cream needs air mixed in during freezing to get its smooth texture." },
      { label: "Popsicle", correctSlot: "S4", logicNote: "A popsicle is frozen water-based food.", fact: "The Popsicle brand traces its origin to a frozen drink on a stick made by an 11-year-old in 1905." },
      { label: "Lake", correctSlot: null },
      { label: "Mittens", correctSlot: null },
      { label: "Sandwich", correctSlot: null },
      { label: "Chair", correctSlot: null }
    ]
  },
  medium: {
    title: "Famous Person + Basketball + Chicago",
    difficultyEstimate: 59,
    labels: { A: "Famous Person", B: "Basketball", C: "Chicago" },
    tiles: [
      { label: "LeBron James", correctSlot: "S1", logicNote: "LeBron James is a famous basketball player, but he is not chiefly associated with Chicago.", fact: "LeBron James entered the NBA straight from high school in 2003." },
      { label: "Oprah Winfrey", correctSlot: "S2", logicNote: "Oprah Winfrey is a famous person strongly tied to Chicago, but she is not known for basketball.", fact: "The Oprah Winfrey Show was taped in Chicago for most of its run." },
      { label: "United Center", correctSlot: "S3", logicNote: "The United Center has been the home arena for basketball in Chicago since 1994, but it is a building rather than a famous person.", fact: "The United Center opened in 1994 to replace the old Chicago Stadium, and a 12-foot bronze statue of a leaping Michael Jordan that stood outside its main entrance for years became one of the most-photographed landmarks in the city." },
      { label: "Michael Jordan", correctSlot: "S4", logicNote: "Michael Jordan is a famous basketball figure forever linked with the Chicago Bulls.", fact: "Jordan won six Finals MVP awards with Chicago." },
      { label: "Basketball Hoop", correctSlot: null },
      { label: "Windy City Sign", correctSlot: null },
      { label: "Celebrity Magazine", correctSlot: null },
      { label: "Baseball Glove", correctSlot: null }
    ]
  },
  hard: {
    title: "Holiday + Spring + American",
    difficultyEstimate: 47,
    labels: { A: "Holiday", B: "Spring", C: "American" },
    tiles: [
      { label: "Easter", correctSlot: "S1", logicNote: "Easter is a spring holiday, but it is a global Christian observance rather than something specifically American.", fact: "Easter does not fall on a fixed date — it lands on the first Sunday after the first full moon following the spring equinox, which is why it can move by more than a month between years." },
      { label: "Thanksgiving", correctSlot: "S2", logicNote: "Thanksgiving is an American holiday, but it falls on the fourth Thursday of November rather than in spring.", fact: "President Abraham Lincoln declared the first national Thanksgiving in 1863, asking Americans to set aside the last Thursday in November even as the Civil War was still being fought." },
      { label: "Kentucky Derby", correctSlot: "S3", logicNote: "The Kentucky Derby is a quintessentially American spring tradition, but it is a horse race rather than a holiday.", fact: "The Kentucky Derby has been run every year at Churchill Downs in Louisville since 1875, making it the longest continuously held major sporting event in the United States." },
      { label: "Memorial Day", correctSlot: "S4", logicNote: "Memorial Day is an American holiday that falls in late May, so it fits all three categories.", fact: "Memorial Day grew out of post-Civil War remembrance ceremonies called Decoration Day, and Congress moved it to the last Monday in May in 1971 to create a reliable three-day weekend." },
      { label: "Christmas", correctSlot: null },
      { label: "Daffodils", correctSlot: null },
      { label: "Apple Pie", correctSlot: null },
      { label: "Calculator", correctSlot: null }
    ]
  }
},
  {
  date: "2026-06-08",
  easy: {
    title: "Bird + Yellow + Cartoon",
    difficultyEstimate: 85,
    labels: { A: "Bird", B: "Yellow", C: "Cartoon" },
    tiles: [
      { label: "Canary", correctSlot: "S1", logicNote: "A canary is a small bird with bright yellow plumage, but it is a real animal rather than a cartoon character.", fact: "Coal miners famously carried caged canaries into mines through the early 1900s because the birds' fast metabolism made them collapse from carbon monoxide long before humans noticed the gas — a low-tech warning system still in use in some British mines until 1986." },
      { label: "Daffy Duck", correctSlot: "S2", logicNote: "Daffy Duck is a cartoon duck, but his feathers are clearly drawn as black rather than yellow.", fact: "Daffy debuted in the 1937 Looney Tunes short 'Porky's Duck Hunt,' where his manic, screwball antics shocked audiences used to tamer cartoon characters and helped redefine what an animated star could be." },
      { label: "SpongeBob SquarePants", correctSlot: "S3", logicNote: "SpongeBob is a bright yellow cartoon star, but he is a sea sponge rather than a bird.", fact: "SpongeBob was created by marine biologist and animator Stephen Hillenburg, who based the character on a real sea sponge — and his Nickelodeon series, which premiered in 1999, has become one of the longest-running and highest-grossing animated franchises in television history." },
      { label: "Woodstock", correctSlot: "S4", logicNote: "Woodstock is the tiny yellow bird from the Peanuts comic strip, so he is a bird, yellow, and a cartoon all at once.", fact: "Charles Schulz first introduced the little bird in 1967 and gave him the name Woodstock in 1970 — a nod to the famous 1969 music festival — and Snoopy and Woodstock's friendship became one of the most beloved pairings in American comic strip history." },
      { label: "Bald Eagle", correctSlot: null },
      { label: "Lemon", correctSlot: null },
      { label: "Mickey Mouse", correctSlot: null },
      { label: "Notebook", correctSlot: null }
    ]
  },
  medium: {
    title: "Food + Italian + Round",
    difficultyEstimate: 60,
    labels: { A: "Food", B: "Italian", C: "Round" },
    tiles: [
      { label: "Lasagna", correctSlot: "S1", logicNote: "Lasagna is Italian food, but it is usually baked in a rectangular pan rather than round.", fact: "Lasagna is made by layering pasta sheets with sauce, cheese, and fillings." },
      { label: "Bagel", correctSlot: "S2", logicNote: "A bagel is round food, but it is not Italian.", fact: "Bagels are closely associated with Jewish communities in Poland and later New York." },
      { label: "Colosseum", correctSlot: "S3", logicNote: "The Colosseum is an Italian landmark with a round or oval shape, but it is not food.", fact: "The Colosseum in Rome could hold tens of thousands of spectators." },
      { label: "Pizza", correctSlot: "S4", logicNote: "Pizza is Italian food that is often round.", fact: "Modern pizza is strongly associated with Naples, Italy." },
      { label: "Pasta Fork", correctSlot: null },
      { label: "Basketball", correctSlot: null },
      { label: "Salad Bowl", correctSlot: null },
      { label: "Road Map", correctSlot: null }
    ]
  },
  hard: {
    title: "Band + British + 1960s",
    difficultyEstimate: 46,
    labels: { A: "Band", B: "British", C: "1960s" },
    tiles: [
      { label: "Queen", correctSlot: "S1", logicNote: "Queen is a celebrated British rock band, but the group came together in 1970 and broke through in the 1970s rather than the 1960s.", fact: "Queen formed in London in 1970 when guitarist Brian May and drummer Roger Taylor recruited a flamboyant art student named Farrokh Bulsara — better known to the world as Freddie Mercury — with bassist John Deacon joining the following year to complete the lineup." },
      { label: "The Beach Boys", correctSlot: "S2", logicNote: "The Beach Boys are a band whose harmonies helped define mid-1960s music, but they are a California group rather than a British one.", fact: "Formed in Hawthorne, California in 1961 by the three Wilson brothers and their cousin Mike Love, the Beach Boys spent the 1960s in a friendly rivalry with the Beatles — and Brian Wilson's 1966 album 'Pet Sounds' is often credited with directly inspiring 'Sgt. Pepper's Lonely Hearts Club Band' the following year." },
      { label: "Julie Andrews", correctSlot: "S3", logicNote: "Julie Andrews became one of the biggest British stars of the 1960s, but she is a solo actress and singer rather than a member of a band.", fact: "Andrews won the Academy Award for Best Actress for 'Mary Poppins' in 1964 and starred in 'The Sound of Music' the following year, which became the highest-grossing film in history at the time and held that record until it was overtaken by 'Gone with the Wind' on rerelease." },
      { label: "The Beatles", correctSlot: "S4", logicNote: "The Beatles are a British band formed in Liverpool in 1960, so they fit all three categories.", fact: "The Beatles' February 1964 appearance on The Ed Sullivan Show drew an estimated 73 million American viewers — about 40 percent of the U.S. population — and is widely credited with kicking off the 'British Invasion' that reshaped popular music for the rest of the decade." },
      { label: "ABBA", correctSlot: null },
      { label: "Big Ben", correctSlot: null },
      { label: "Apollo 11", correctSlot: null },
      { label: "Cookbook", correctSlot: null }
    ]
  }
},
  {
  date: "2026-06-07",
  easy: {
    title: "Toy + Made of Plastic + Has Wheels",
    difficultyEstimate: 85,
    labels: { A: "Toy", B: "Made of Plastic", C: "Has Wheels" },
    tiles: [
      { label: "Lego Brick", correctSlot: "S1", logicNote: "A Lego brick is a plastic toy, but a single brick doesn't roll around on wheels of its own.", fact: "Lego bricks are molded from ABS plastic to such tight tolerances that two bricks made decades apart still snap together cleanly." },
      { label: "Red Wagon", correctSlot: "S2", logicNote: "A classic little red wagon is a kids' toy that rolls on four sturdy wheels, but it's built from steel rather than plastic.", fact: "The original Radio Flyer wagon was designed in 1920s Chicago by Italian immigrant Antonio Pasin, who named it after Marconi's radio and the era's fascination with flight." },
      { label: "Suitcase", correctSlot: "S3", logicNote: "A modern roller suitcase has a hard plastic shell that rolls on built-in wheels, but it's a travel bag rather than a toy.", fact: "Suitcase wheels didn't become standard until 1987, when a Northwest Airlines pilot named Robert Plath bolted casters and a retractable handle onto his own bag, then turned the idea into the Travelpro brand." },
      { label: "Tricycle", correctSlot: "S4", logicNote: "A modern kids' tricycle is a toy made mostly of plastic that rolls along on three wheels.", fact: "Tricycles took off in the early 1900s as a safer alternative to the towering penny-farthing bicycles of the 1870s, which were notorious for sending riders flying head-first over the handlebars." },
      { label: "Teddy Bear", correctSlot: null },
      { label: "Credit Card", correctSlot: null },
      { label: "Newspaper", correctSlot: null },
      { label: "Banana", correctSlot: null }
    ]
  },
  medium: {
    title: "Country + Starts With C + Pacific Coast",
    difficultyEstimate: 60,
    labels: { A: "Country", B: "Starts With C", C: "Pacific Coast" },
    tiles: [
      { label: "Cuba", correctSlot: "S1", logicNote: "Cuba is a country whose name starts with C, but it sits in the Caribbean Sea — not on the Pacific Ocean.", fact: "Cuba is the largest island in the Caribbean — roughly the same length as the U.S. East Coast from Boston down to Washington, D.C." },
      { label: "Japan", correctSlot: "S2", logicNote: "Japan is a country with a long Pacific coastline, but its name doesn't start with the letter C.", fact: "Japan is an archipelago of nearly 7,000 islands, though most of its population lives on just four — Honshu, Hokkaido, Kyushu, and Shikoku." },
      { label: "California", correctSlot: "S3", logicNote: "California's name starts with C and it stretches along the Pacific Ocean, but it's a U.S. state rather than a country.", fact: "California's economy is so large — powered by tech, agriculture, and entertainment — that if it stood alone as a nation it would rank among the top five in the world by GDP." },
      { label: "Chile", correctSlot: "S4", logicNote: "Chile is a country whose name starts with C and that runs along the Pacific coast of South America.", fact: "Chile stretches more than 2,600 miles from desert in the north to glaciers and fjords in the south, yet averages only about 110 miles wide — one of the longest, narrowest countries on Earth." },
      { label: "Brazil", correctSlot: null },
      { label: "Champagne", correctSlot: null },
      { label: "Mt. Fuji", correctSlot: null },
      { label: "Statue of Liberty", correctSlot: null }
    ]
  },
  hard: {
    title: "U.S. President + 20th Century + Won Re-election",
    difficultyEstimate: 46,
    labels: { A: "U.S. President", B: "20th Century", C: "Won Re-election" },
    tiles: [
      { label: "Jimmy Carter", correctSlot: "S1", logicNote: "Jimmy Carter was a U.S. president who served in the 20th century, but he lost his 1980 re-election bid to Ronald Reagan.", fact: "After leaving the White House, Carter built one of the most active post-presidencies in American history, founding global health and election-monitoring programs and winning the Nobel Peace Prize in 2002." },
      { label: "Abraham Lincoln", correctSlot: "S2", logicNote: "Abraham Lincoln won re-election as U.S. president, but he served in the 19th century — well before the 1900s began.", fact: "Lincoln won his 1864 re-election in the middle of the Civil War, defeating his former general George McClellan and carrying 22 of the 25 states that took part in the vote." },
      { label: "Margaret Thatcher", correctSlot: "S3", logicNote: "Margaret Thatcher was a 20th-century leader who won re-election repeatedly, but she led Britain as prime minister rather than the United States.", fact: "Thatcher won three consecutive general elections — in 1979, 1983, and 1987 — making her the longest continuously serving British prime minister of the 20th century." },
      { label: "Ronald Reagan", correctSlot: "S4", logicNote: "Ronald Reagan was a 20th-century U.S. president who won a landslide re-election in 1984.", fact: "Reagan's 1984 victory over Walter Mondale carried 49 of 50 states — one of the most lopsided electoral wins in American history, with Minnesota narrowly the only state Mondale managed to hold." },
      { label: "Mt. Rushmore", correctSlot: null },
      { label: "Napoleon", correctSlot: null },
      { label: "Eiffel Tower", correctSlot: null },
      { label: "Air Force One", correctSlot: null }
    ]
  }
},
  {
  date: "2026-06-06",
  easy: {
    title: "Sport + Ball + Water",
    difficultyEstimate: 84,
    labels: { A: "Sport", B: "Ball", C: "Water" },
    tiles: [
      { label: "Basketball", correctSlot: "S1", logicNote: "Basketball is a sport played with a ball, but it is not played in water.", fact: "A regulation basketball hoop is 10 feet high." },
      { label: "Swimming", correctSlot: "S2", logicNote: "Swimming is a water sport, but it does not use a ball.", fact: "Swimming has been part of the modern Olympics since 1896." },
      { label: "Beach Ball", correctSlot: "S3", logicNote: "A beach ball is a ball often used around water, but it is not a sport by itself.", fact: "Beach balls became popular lightweight toys in the 20th century." },
      { label: "Water Polo", correctSlot: "S4", logicNote: "Water polo is a sport played in water with a ball.", fact: "Water polo is one of the oldest Olympic team sports." },
      { label: "Tennis Racket", correctSlot: null },
      { label: "Marble", correctSlot: null },
      { label: "Lake", correctSlot: null },
      { label: "Sandwich", correctSlot: null }
    ]
  },
  medium: {
    title: "City + Olympics + Greece",
    difficultyEstimate: 58,
    labels: { A: "City", B: "Olympics", C: "Greece" },
    tiles: [
      { label: "Paris", correctSlot: "S1", logicNote: "Paris is a city that has hosted the Olympics, but it is in France rather than Greece.", fact: "Paris hosted the Summer Olympics in 1900, 1924, and 2024." },
      { label: "Sparta", correctSlot: "S2", logicNote: "Sparta is a Greek city, but it is not the main city associated with the modern Olympics.", fact: "Ancient Sparta was famous for its military culture." },
      { label: "Olive Wreath", correctSlot: "S3", logicNote: "The olive wreath was the original prize awarded to victors at the ancient Greek games at Olympia and was revived at the Athens 2004 Olympics, but a wreath is a symbolic crown rather than a city.", fact: "Ancient champions at Olympia were crowned with the kotinos — a wreath cut with a golden sickle from a sacred wild olive tree said to have been planted by Hercules — and the tradition was honored again at the Athens 2004 Games, where every medalist was presented with an olive wreath alongside their medal." },
      { label: "Athens", correctSlot: "S4", logicNote: "Athens is a Greek city that hosted the modern Olympics.", fact: "Athens hosted the first modern Olympic Games in 1896." },
      { label: "Volleyball", correctSlot: null },
      { label: "Greek Salad", correctSlot: null },
      { label: "City Hall", correctSlot: null },
      { label: "Ski Jacket", correctSlot: null }
    ]
  },
  hard: {
    title: "Actor + Comedy + Canadian",
    difficultyEstimate: 47,
    labels: { A: "Actor", B: "Comedy", C: "Canadian" },
    tiles: [
      { label: "Steve Carell", correctSlot: "S1", logicNote: "Steve Carell is an actor known for comedy, but he is American rather than Canadian.", fact: "Carell played Michael Scott on the U.S. version of The Office." },
      { label: "Ryan Gosling", correctSlot: "S2", logicNote: "Ryan Gosling is a Canadian actor, but he is not mainly known as a comedy performer.", fact: "Gosling began as a child performer on The Mickey Mouse Club." },
      { label: "SCTV", correctSlot: "S3", logicNote: "SCTV was a Canadian comedy show, but it is a program rather than an actor.", fact: "SCTV launched the careers of comedians including Eugene Levy and Catherine O'Hara." },
      { label: "Jim Carrey", correctSlot: "S4", logicNote: "Jim Carrey is a Canadian actor famous for comedy.", fact: "Carrey starred in Ace Ventura, The Mask, and Dumb and Dumber in the same year, 1994." },
      { label: "Movie Script", correctSlot: null },
      { label: "Maple Leaf", correctSlot: null },
      { label: "Laugh Track", correctSlot: null },
      { label: "Hockey Puck", correctSlot: null }
    ]
  }
},
  {
  date: "2026-06-05",
  easy: {
    title: "Food + Yellow + Long",
    difficultyEstimate: 85,
    labels: { A: "Food", B: "Yellow", C: "Long" },
    tiles: [
      { label: "Lemon", correctSlot: "S1", logicNote: "A lemon is yellow food, but it is not long.", fact: "Lemons are high in vitamin C and are used in both sweet and savory cooking." },
      { label: "Hot Dog", correctSlot: "S2", logicNote: "A hot dog is long food, but it is not yellow.", fact: "Hot dogs became closely tied to baseball parks and summer cookouts in the United States." },
      { label: "Pencil", correctSlot: "S3", logicNote: "A pencil is often yellow and long, but it is not food.", fact: "The classic yellow pencil color became popular in the late 1800s." },
      { label: "Banana", correctSlot: "S4", logicNote: "A banana is yellow, long, and food.", fact: "Bananas grow in clusters called hands." },
      { label: "Apple", correctSlot: null },
      { label: "Sunshine", correctSlot: null },
      { label: "Rope", correctSlot: null },
      { label: "Desk", correctSlot: null }
    ]
  },
  medium: {
    title: "TV Show + Family + Animated",
    difficultyEstimate: 60,
    labels: { A: "TV Show", B: "Family", C: "Animated" },
    tiles: [
      { label: "Full House", correctSlot: "S1", logicNote: "Full House is a TV show centered on the Tanner household, but it is live-action rather than animated.", fact: "Full House aired on ABC from 1987 to 1995, following a widowed dad raising three daughters in San Francisco with help from his brother-in-law and best friend, and was popular enough to spawn the Netflix sequel 'Fuller House' in 2016." },
      { label: "Looney Tunes", correctSlot: "S2", logicNote: "Looney Tunes is animated television entertainment, but it is not mainly about one family.", fact: "Bugs Bunny became one of the most recognizable cartoon characters in American pop culture." },
      { label: "The Incredibles", correctSlot: "S3", logicNote: "The Incredibles is about an animated family, but it is a movie rather than a TV show.", fact: "The Incredibles follows a family of superheroes trying to live normal lives." },
      { label: "The Simpsons", correctSlot: "S4", logicNote: "The Simpsons is an animated TV show about a family.", fact: "The Simpsons is one of the longest-running scripted shows in television history." },
      { label: "Remote Control", correctSlot: null },
      { label: "Family Photo", correctSlot: null },
      { label: "Animation Desk", correctSlot: null },
      { label: "Baseball Bat", correctSlot: null }
    ]
  },
  hard: {
    title: "Painter + 20th Century + Spanish",
    difficultyEstimate: 45,
    labels: { A: "Painter", B: "20th Century", C: "Spanish" },
    tiles: [
      { label: "Jackson Pollock", correctSlot: "S1", logicNote: "Jackson Pollock was a celebrated painter who worked in the mid-20th century, but he was American — born in Wyoming — rather than Spanish.", fact: "Pollock pioneered the 'drip' technique in the late 1940s, laying his canvases on the floor of a Long Island barn and flinging paint from sticks and hardened brushes; his 1948 work 'Number 1A' helped make Abstract Expressionism the first American art movement to gain global influence." },
      { label: "Francisco Goya", correctSlot: "S2", logicNote: "Francisco Goya was one of Spain's most celebrated painters, but he worked from the late 1700s into the early 1800s rather than during the 20th century.", fact: "Goya served as court painter to four Spanish kings, and his haunting 'Black Paintings' — created directly on the plaster walls of his farmhouse outside Madrid in the 1820s — were not transferred to canvas or shown to the public until decades after his death in 1828." },
      { label: "Antonio Banderas", correctSlot: "S3", logicNote: "Antonio Banderas is a Spanish star whose career took off in the late 20th century, but he is a film actor rather than a painter.", fact: "Banderas was born in Málaga in 1960 — the same coastal city as Pablo Picasso — and broke out in Pedro Almodóvar's films before crossing over to Hollywood roles like Zorro and the voice of Puss in Boots in the Shrek movies." },
      { label: "Pablo Picasso", correctSlot: "S4", logicNote: "Pablo Picasso was a Spanish painter whose career stretched across most of the 20th century, so he fits all three categories.", fact: "Picasso was so prolific that scholars estimate he produced more than 20,000 works across his 91-year life, and his 1907 painting 'Les Demoiselles d'Avignon' is widely credited with kicking off the Cubist revolution in modern art." },
      { label: "Beethoven", correctSlot: null },
      { label: "Mona Lisa", correctSlot: null },
      { label: "Don Quixote", correctSlot: null },
      { label: "Albert Einstein", correctSlot: null }
    ]
  }
},
  {
  date: "2026-06-04",
  easy: {
    title: "Clothing + Winter + Head",
    difficultyEstimate: 84,
    labels: { A: "Clothing", B: "Winter", C: "Head" },
    tiles: [
      { label: "Coat", correctSlot: "S1", logicNote: "A coat is winter clothing, but it is worn on the body rather than the head.", fact: "Wool coats stay warm partly because wool fibers trap air." },
      { label: "Baseball Cap", correctSlot: "S2", logicNote: "A baseball cap is clothing worn on the head, but it is not specifically winter gear.", fact: "Baseball caps became everyday fashion after starting as part of team uniforms." },
      { label: "Snowman's Head", correctSlot: "S3", logicNote: "A snowman's head connects winter and head, but it is not clothing.", fact: "Snowmen have appeared in European art for hundreds of years." },
      { label: "Beanie", correctSlot: "S4", logicNote: "A beanie is winter clothing worn on the head.", fact: "Knit caps are called by different names around the world, including beanies and toques." },
      { label: "Socks", correctSlot: null },
      { label: "Snowflake", correctSlot: null },
      { label: "Face", correctSlot: null },
      { label: "Spoon", correctSlot: null }
    ]
  },
  medium: {
    title: "Food + Mexican + Wrapped",
    difficultyEstimate: 59,
    labels: { A: "Food", B: "Mexican", C: "Wrapped" },
    tiles: [
      { label: "Salsa", correctSlot: "S1", logicNote: "Salsa is Mexican food, but it is served in a bowl or jar rather than wrapped.", fact: "Salsa simply means sauce in Spanish." },
      { label: "Sushi Roll", correctSlot: "S2", logicNote: "A sushi roll is wrapped food, but it is Japanese rather than Mexican.", fact: "Many sushi rolls use nori, a sheet of dried seaweed." },
      { label: "Serape", correctSlot: "S3", logicNote: "A serape is Mexican and can be wrapped around the body, but it is not food.", fact: "A serape is a colorful blanket-like garment associated with Mexican culture." },
      { label: "Burrito", correctSlot: "S4", logicNote: "A burrito is Mexican food wrapped in a tortilla.", fact: "Burrito means little donkey in Spanish, though the food's name origin is debated." },
      { label: "Tortilla Chip", correctSlot: null },
      { label: "Wrapping Paper", correctSlot: null },
      { label: "Sombrero", correctSlot: null },
      { label: "Pencil Case", correctSlot: null }
    ]
  },
  hard: {
    title: "Book + Movie + Fantasy",
    difficultyEstimate: 47,
    labels: { A: "Book", B: "Movie", C: "Fantasy" },
    tiles: [
      { label: "Pride and Prejudice", correctSlot: "S1", logicNote: "Pride and Prejudice is a famous book adapted into films many times, but it is a Regency-era romance rather than a fantasy.", fact: "Jane Austen's 1813 novel was first published anonymously as 'by the Author of Sense and Sensibility,' and the BBC's 1995 adaptation starring Colin Firth sparked a worldwide Austen revival." },
      { label: "Game of Thrones", correctSlot: "S2", logicNote: "George R.R. Martin's Game of Thrones books are a sweeping fantasy series, but their only screen version is HBO's TV show — not a theatrical movie.", fact: "The first novel, A Game of Thrones, was published in 1996, and HBO's TV adaptation went on to win 59 Emmy Awards, more than any other prime-time scripted series." },
      { label: "Pan's Labyrinth", correctSlot: "S3", logicNote: "Pan's Labyrinth is a dark fantasy movie, but it was an original screenplay by Guillermo del Toro rather than an adaptation of a book.", fact: "Set against the brutal aftermath of the Spanish Civil War in 1944, Pan's Labyrinth won three Academy Awards in 2007 for Cinematography, Art Direction, and Makeup." },
      { label: "The Lord of the Rings", correctSlot: "S4", logicNote: "The Lord of the Rings is a celebrated book trilogy and movie trilogy, and it is a foundational work of fantasy, so it fits all three categories.", fact: "J.R.R. Tolkien spent more than a decade writing the trilogy, first published in 1954–55, and Peter Jackson's films ended their run by sweeping all 11 Oscars The Return of the King was nominated for in 2004." },
      { label: "The Catcher in the Rye", correctSlot: null },
      { label: "Casablanca", correctSlot: null },
      { label: "Magic Wand", correctSlot: null },
      { label: "Soccer Jersey", correctSlot: null }
    ]
  }
},
  {
  date: "2026-06-03",
  easy: {
    title: "Animal + Big + Gray",
    difficultyEstimate: 86,
    labels: { A: "Animal", B: "Big", C: "Gray" },
    tiles: [
      { label: "Giraffe", correctSlot: "S1", logicNote: "A giraffe is a big animal, but it is not gray.", fact: "Giraffes are the tallest land animals." },
      { label: "Mouse", correctSlot: "S2", logicNote: "A mouse is a small animal that is typically gray, but it is the opposite of big.", fact: "House mice can squeeze through openings as narrow as a dime because their skeletons are flexible and their skulls are the widest part of their bodies." },
      { label: "Parking Garage", correctSlot: "S3", logicNote: "A parking garage is often big and gray, but it is not an animal.", fact: "Multi-level parking garages became common as cities grew around cars." },
      { label: "Elephant", correctSlot: "S4", logicNote: "An elephant is a big gray animal.", fact: "Elephants are the largest land animals alive today." },
      { label: "Ant", correctSlot: null },
      { label: "Skyscraper", correctSlot: null },
      { label: "Silver Coin", correctSlot: null },
      { label: "Toast", correctSlot: null }
    ]
  },
  medium: {
    title: "Movie + Animal + Ocean",
    difficultyEstimate: 59,
    labels: { A: "Movie", B: "Animal", C: "Ocean" },
    tiles: [
      { label: "The Lion King", correctSlot: "S1", logicNote: "The Lion King is a movie about animals, but it is set mostly on land rather than in the ocean.", fact: "The Lion King was released by Disney in 1994." },
      { label: "Titanic", correctSlot: "S2", logicNote: "Titanic is a movie set on the ocean, but it is not about animals.", fact: "Titanic won Best Picture at the Academy Awards." },
      { label: "Dolphin", correctSlot: "S3", logicNote: "A dolphin is an ocean animal, but it is not a movie.", fact: "Dolphins are mammals, not fish." },
      { label: "Finding Nemo", correctSlot: "S4", logicNote: "Finding Nemo is a movie about ocean animals.", fact: "Finding Nemo follows a clownfish searching across the ocean for his son." },
      { label: "Movie Ticket", correctSlot: null },
      { label: "Zoo Map", correctSlot: null },
      { label: "Surfboard", correctSlot: null },
      { label: "Baseball Cap", correctSlot: null }
    ]
  },
  hard: {
    title: "Newspaper + American + Founded Before 1900",
    difficultyEstimate: 46,
    labels: { A: "Newspaper", B: "American", C: "Founded Before 1900" },
    tiles: [
      { label: "New York Daily News", correctSlot: "S1", logicNote: "The New York Daily News is a famous American newspaper, but it was founded in 1919 rather than before 1900.", fact: "The Daily News was the first U.S. paper printed in the tabloid format, and its 1975 headline 'FORD TO CITY: DROP DEAD' is often credited with reshaping the federal bailout debate during New York City's near-bankruptcy." },
      { label: "The Times of London", correctSlot: "S2", logicNote: "The Times of London is a newspaper founded well before 1900, but it is British rather than American.", fact: "Founded in 1785, The Times of London was nicknamed 'The Thunderer' in the 19th century for its forceful editorials and has been one of Britain's papers of record ever since." },
      { label: "Statue of Liberty", correctSlot: "S3", logicNote: "The Statue of Liberty is an American landmark dedicated in 1886, but it is a monument rather than a newspaper.", fact: "The statue was a gift from France marking the centennial of American independence, and her copper skin — once shiny like a penny — turned green over about 30 years as it weathered into a protective patina." },
      { label: "The New York Times", correctSlot: "S4", logicNote: "The New York Times is an American newspaper founded in 1851, so it fits all three categories.", fact: "The Times has won more Pulitzer Prizes than any other news organization — well over 130 — and its motto 'All the News That's Fit to Print' has appeared on its front page since 1897." },
      { label: "Le Monde", correctSlot: null },
      { label: "Empire State Building", correctSlot: null },
      { label: "Mona Lisa", correctSlot: null },
      { label: "Coffee Mug", correctSlot: null }
    ]
  }
},
  {
  date: "2026-06-02",
  easy: {
    title: "Plant + Sharp + Desert",
    difficultyEstimate: 84,
    labels: { A: "Plant", B: "Sharp", C: "Desert" },
    tiles: [
      { label: "Rose Bush", correctSlot: "S1", logicNote: "A rose bush is a plant with sharp thorns, but it grows in temperate gardens rather than the desert.", fact: "Rose thorns are technically called prickles — outgrowths of the stem's outer layer, distinct from the true thorns of plants like hawthorn that grow from the wood itself." },
      { label: "Tumbleweed", correctSlot: "S2", logicNote: "A tumbleweed is a desert plant that rolls across dry land, but its dried branches are brittle rather than sharp.", fact: "The classic tumbleweed of Western movies is mostly Russian thistle, an invasive species that arrived in South Dakota around 1873, likely as a contaminant in flax seed shipments." },
      { label: "Scorpion Stinger", correctSlot: "S3", logicNote: "A scorpion's stinger is sharp and lives in deserts around the world, but it is part of an animal rather than a plant.", fact: "A scorpion's venom-tipped stinger is called a telson, and the deathstalker of North African deserts is considered one of the most dangerous species, though its sting is rarely fatal to healthy adults." },
      { label: "Cactus", correctSlot: "S4", logicNote: "A cactus is a plant covered in sharp spines that thrives in the desert, so it fits all three categories.", fact: "A saguaro cactus of the Sonoran Desert can live more than 150 years and grow over 40 feet tall, but a ten-year-old saguaro is often less than two inches high." },
      { label: "Houseplant", correctSlot: null },
      { label: "Kitchen Knife", correctSlot: null },
      { label: "Camel", correctSlot: null },
      { label: "Library Card", correctSlot: null }
    ]
  },
  medium: {
    title: "Movie + Disney + Princess",
    difficultyEstimate: 60,
    labels: { A: "Movie", B: "Disney", C: "Princess" },
    tiles: [
      { label: "Toy Story", correctSlot: "S1", logicNote: "Toy Story is a Disney/Pixar movie, but its leads are talking toys rather than a princess.", fact: "Toy Story was released in 1995 as the first feature film made entirely with computer animation, and its success helped cement Pixar as a major animation studio." },
      { label: "Shrek", correctSlot: "S2", logicNote: "Shrek is a movie featuring Princess Fiona, but it was made by DreamWorks rather than Disney.", fact: "Shrek opened in 2001 and won the very first Academy Award for Best Animated Feature, beating both Monsters, Inc. and Jimmy Neutron: Boy Genius." },
      { label: "Cinderella Castle", correctSlot: "S3", logicNote: "Cinderella Castle is a Disney landmark themed around a princess, but it is a building in the Magic Kingdom rather than a movie.", fact: "Cinderella Castle at Walt Disney World stands 189 feet tall and uses forced perspective — each upper story is built progressively smaller — to look taller than it really is." },
      { label: "Frozen", correctSlot: "S4", logicNote: "Frozen is a Disney movie centered on Princess Anna and her sister Queen Elsa, so it fits all three categories.", fact: "Released in 2013, Frozen became the highest-grossing animated film of its time, and its theme song 'Let It Go' won the Academy Award for Best Original Song." },
      { label: "Citizen Kane", correctSlot: null },
      { label: "Mickey Mouse Ears", correctSlot: null },
      { label: "Tiara", correctSlot: null },
      { label: "Bus Ticket", correctSlot: null }
    ]
  },
  hard: {
    title: "Singer + Country Music + Texas",
    difficultyEstimate: 44,
    labels: { A: "Singer", B: "Country Music", C: "Texas" },
    tiles: [
      { label: "Dolly Parton", correctSlot: "S1", logicNote: "Dolly Parton is a celebrated country singer, but she grew up in the Smoky Mountains of east Tennessee rather than in Texas.", fact: "Parton was born in Sevier County, Tennessee in 1946, and her Imagination Library — launched there in 1995 — has now mailed more than 200 million free books to children around the world." },
      { label: "Janis Joplin", correctSlot: "S2", logicNote: "Janis Joplin was a Texas-born singer, but her psychedelic rock and blues belt-outs were a world away from country music.", fact: "Joplin grew up in the oil refinery town of Port Arthur, Texas, and her brief, blazing career produced only four studio albums before her death in 1970 at age 27." },
      { label: "Austin City Limits", correctSlot: "S3", logicNote: "Austin City Limits is a Texas institution showcasing country and Americana acts, but it is a television program and festival rather than a singer.", fact: "Austin City Limits debuted on PBS in 1976 with Willie Nelson as its very first guest, and it is now the longest-running music program in American television history." },
      { label: "Willie Nelson", correctSlot: "S4", logicNote: "Willie Nelson is a country singer who was born and raised in Texas, so he fits all three categories.", fact: "Nelson was born in the tiny town of Abbott, Texas in 1933, and his trademark guitar, nicknamed 'Trigger,' has a hole worn through its top from decades of finger-picking." },
      { label: "Adele", correctSlot: null },
      { label: "Grand Ole Opry", correctSlot: null },
      { label: "The Alamo", correctSlot: null },
      { label: "Calculator", correctSlot: null }
    ]
  }
},
  {
  date: "2026-06-01",
  easy: {
    title: "Vehicle + Loud + Sky",
    difficultyEstimate: 84,
    labels: { A: "Vehicle", B: "Loud", C: "Sky" },
    tiles: [
      { label: "Motorcycle", correctSlot: "S1", logicNote: "A motorcycle is a loud vehicle, but it travels on the ground rather than through the sky.", fact: "The Harley-Davidson V-twin engine's distinctive uneven idle — the so-called 'potato-potato' sound — is so iconic the company once tried to register it as a trademarked sound mark." },
      { label: "Hot Air Balloon", correctSlot: "S2", logicNote: "A hot air balloon is a vehicle that travels through the sky, but it drifts almost silently rather than loudly.", fact: "The first manned hot air balloon flight lifted off near Paris in 1783, carrying two passengers for about 25 minutes — a public spectacle that reportedly drew a crowd of around 400,000 onlookers." },
      { label: "Thunder", correctSlot: "S3", logicNote: "Thunder is a loud sound that comes from the sky, but it is a weather phenomenon rather than a vehicle.", fact: "Thunder is the sound of air rapidly expanding along the path of a lightning bolt, which can briefly heat the surrounding atmosphere to about 50,000 degrees Fahrenheit — five times hotter than the surface of the Sun." },
      { label: "Helicopter", correctSlot: "S4", logicNote: "A helicopter is a loud flying vehicle, so it fits all three categories.", fact: "Igor Sikorsky's VS-300, which first hovered in 1939, became the template for modern single-rotor helicopters — though Leonardo da Vinci had sketched a vertical-flight machine more than 450 years earlier." },
      { label: "Bicycle", correctSlot: null },
      { label: "Cymbals", correctSlot: null },
      { label: "Cloud", correctSlot: null },
      { label: "Library", correctSlot: null }
    ]
  },
  medium: {
    title: "Drink + Coffee + Italian",
    difficultyEstimate: 60,
    labels: { A: "Drink", B: "Coffee", C: "Italian" },
    tiles: [
      { label: "Café au Lait", correctSlot: "S1", logicNote: "Café au lait is a coffee drink, but it is French rather than Italian.", fact: "Café au lait — literally 'coffee with milk' — became the standard Parisian breakfast in the 19th century, often served in shallow bowls wide enough to dunk a croissant in." },
      { label: "Limoncello", correctSlot: "S2", logicNote: "Limoncello is a classic Italian drink, but it is a lemon liqueur rather than a coffee.", fact: "Limoncello is traditionally made from Sorrento lemons grown along Italy's Amalfi Coast, where the rind is steeped in alcohol for weeks before sugar syrup is added." },
      { label: "Moka Pot", correctSlot: "S3", logicNote: "A Moka pot is an Italian device for brewing coffee, but it is a stovetop tool rather than a drink itself.", fact: "The eight-sided aluminum Moka pot was patented by Alfonso Bialetti in 1933, and one is reportedly still found in roughly 90 percent of Italian households." },
      { label: "Espresso", correctSlot: "S4", logicNote: "Espresso is an Italian coffee drink, so it fits all three categories.", fact: "An espresso is brewed by forcing nearly boiling water through finely ground beans at about nine atmospheres of pressure, producing a concentrated shot in roughly 25 seconds." },
      { label: "Tea", correctSlot: null },
      { label: "Vespa", correctSlot: null },
      { label: "French Press", correctSlot: null },
      { label: "Stapler", correctSlot: null }
    ]
  },
  hard: {
    title: "Author + Mystery + Female",
    difficultyEstimate: 44,
    labels: { A: "Author", B: "Mystery", C: "Female" },
    tiles: [
      { label: "Edgar Allan Poe", correctSlot: "S1", logicNote: "Edgar Allan Poe was an author who essentially invented the modern detective story, but he was not female.", fact: "Poe's 1841 tale 'The Murders in the Rue Morgue' introduced the detective C. Auguste Dupin and is widely credited as the first modern detective story, predating Sherlock Holmes by nearly half a century." },
      { label: "Jane Austen", correctSlot: "S2", logicNote: "Jane Austen was a celebrated female author, but she wrote social romances rather than mysteries.", fact: "Austen published her novels anonymously during her lifetime — the title pages credited only 'A Lady' — and her authorship was confirmed publicly only after her death in 1817." },
      { label: "Nancy Drew", correctSlot: "S3", logicNote: "Nancy Drew is a famous female mystery solver, but she is a fictional teenage detective rather than a real author.", fact: "Nancy Drew first appeared in 1930 and has been written over the decades by many different ghostwriters under the shared pen name Carolyn Keene, with the series selling more than 80 million copies worldwide." },
      { label: "Agatha Christie", correctSlot: "S4", logicNote: "Agatha Christie was a female author of mystery novels, so she fits all three categories.", fact: "Agatha Christie is the best-selling novelist in history, with about 2 billion copies of her roughly 66 detective novels sold in more than 100 languages." },
      { label: "Sherlock Holmes", correctSlot: null },
      { label: "J.R.R. Tolkien", correctSlot: null },
      { label: "Cleopatra", correctSlot: null },
      { label: "Mt. Everest", correctSlot: null }
    ]
  }
},
  {
  date: "2026-05-31",
  easy: {
    title: "Fruit + Red + Round",
    difficultyEstimate: 85,
    labels: { A: "Fruit", B: "Red", C: "Round" },
    tiles: [
      { label: "Strawberry", correctSlot: "S1", logicNote: "A strawberry is a red fruit, but it is heart-shaped with a pointy tip rather than round.", fact: "Strawberries are the only common fruit with their seeds on the outside — a single berry carries around 200 of them, which are technically the plant's true fruits." },
      { label: "Orange", correctSlot: "S2", logicNote: "An orange is a round fruit, but it is orange in color rather than red.", fact: "The color name 'orange' came from the fruit, not the other way around — before oranges spread through Europe, English speakers usually described the shade as 'yellow-red.'" },
      { label: "Christmas Ornament", correctSlot: "S3", logicNote: "A red Christmas ornament is red and round, but it is a decoration rather than a fruit.", fact: "Glass Christmas ornaments were first crafted in the German town of Lauscha in the 1840s by glassblowers who had previously made bottles and beads." },
      { label: "Cherry", correctSlot: "S4", logicNote: "A cherry is a red fruit and is round, so it fits all three categories.", fact: "Cherry trees bloom for only about two weeks in spring, and Washington, D.C.'s Tidal Basin holds roughly 3,800 of them — a gift from the city of Tokyo in 1912." },
      { label: "Banana", correctSlot: null },
      { label: "Soccer Ball", correctSlot: null },
      { label: "Carrot", correctSlot: null },
      { label: "Brick", correctSlot: null }
    ]
  },
  medium: {
    title: "Building + Famous + White",
    difficultyEstimate: 60,
    labels: { A: "Building", B: "Famous", C: "White" },
    tiles: [
      { label: "Burj Khalifa", correctSlot: "S1", logicNote: "The Burj Khalifa is a famous building, but its glass-and-steel facade reads as silver rather than white.", fact: "At 2,717 feet, the Burj Khalifa in Dubai has been the world's tallest building since it opened in 2010, with more than 160 occupied floors above ground." },
      { label: "Greek Villa", correctSlot: "S2", logicNote: "A Greek villa is a building traditionally painted bright white, but it is a vernacular style rather than a single famous landmark.", fact: "The whitewashed walls of the Cyclades, like those on Santorini, were widely required by Greek health regulations in the 1930s because lime wash acts as a natural disinfectant in hot weather." },
      { label: "Moby Dick", correctSlot: "S3", logicNote: "Moby Dick is a famous white whale from Herman Melville's novel, but a whale is not a building.", fact: "Melville based the white whale partly on Mocha Dick, a real albino sperm whale that survived dozens of harpoon attacks off the coast of Chile in the early 1800s." },
      { label: "Taj Mahal", correctSlot: "S4", logicNote: "The Taj Mahal is a building, it is world-famous, and it is made of gleaming white marble — so it fits all three categories.", fact: "The Taj Mahal was built by Mughal emperor Shah Jahan between 1632 and 1653 as a tomb for his wife Mumtaz Mahal, and its marble appears to shift color from pink at dawn to gold at dusk." },
      { label: "Mt. Rushmore", correctSlot: null },
      { label: "Snowflake", correctSlot: null },
      { label: "Garden Shed", correctSlot: null },
      { label: "Coffee Mug", correctSlot: null }
    ]
  },
  hard: {
    title: "Capital + European + Coastal",
    difficultyEstimate: 44,
    labels: { A: "Capital", B: "European", C: "Coastal" },
    tiles: [
      { label: "Madrid", correctSlot: "S1", logicNote: "Madrid is the European capital of Spain, but it sits inland on a high central plateau rather than on the coast.", fact: "At about 2,150 feet above sea level, Madrid is the highest capital city in the European Union, perched on the Meseta Central more than 200 miles from the nearest beach." },
      { label: "Tokyo", correctSlot: "S2", logicNote: "Tokyo is a capital city on a coast, but it is in Asia rather than Europe.", fact: "Tokyo sits on Tokyo Bay along the Pacific Ocean, and its greater metropolitan area is the most populous on Earth, with about 37 million residents." },
      { label: "Barcelona", correctSlot: "S3", logicNote: "Barcelona is a European city on the Mediterranean coast, but it is not a national capital — Spain's capital is Madrid.", fact: "Barcelona is the capital of the autonomous region of Catalonia, but not of Spain — a distinction at the heart of Catalan independence campaigns that flared repeatedly through the 2010s." },
      { label: "Lisbon", correctSlot: "S4", logicNote: "Lisbon is the European capital of Portugal and sits on the Atlantic coast, so it fits all three categories.", fact: "Lisbon is one of the oldest cities in Western Europe, predating London and Paris by centuries, and was almost destroyed by an enormous earthquake and tsunami on All Saints' Day in 1755." },
      { label: "Eiffel Tower", correctSlot: null },
      { label: "Sydney Opera House", correctSlot: null },
      { label: "Pyramid of Giza", correctSlot: null },
      { label: "Cuckoo Clock", correctSlot: null }
    ]
  }
},
  {
  date: "2026-05-30",
  easy: {
    title: "Camping + Food + Fire",
    difficultyEstimate: 83,
    labels: { A: "Camping", B: "Food", C: "Fire" },
    tiles: [
      { label: "Dehydrated Meal", correctSlot: "S1", logicNote: "A dehydrated meal is camping food, but it does not itself belong to fire." },
      { label: "Fire Ring", correctSlot: "S2", logicNote: "A fire ring is used at campsites and contains fire, but it is not food." },
      { label: "Charred Steak", correctSlot: "S3", logicNote: "Charred steak is food connected to fire, but it is not specifically a camping item." },
      { label: "Roasted Marshmallow", correctSlot: "S4", logicNote: "A roasted marshmallow is food, it is made with fire, and it is a classic camping treat." },
      { label: "Sleeping Bag", correctSlot: null },
      { label: "Lunch Menu", correctSlot: null },
      { label: "Matchbox", correctSlot: null },
      { label: "City Apartment", correctSlot: null }
    ]
  },
  medium: {
    title: "Bread + French + Long",
    difficultyEstimate: 60,
    labels: { A: "Bread", B: "French", C: "Long" },
    tiles: [
      { label: "Croissant", correctSlot: "S1", logicNote: "A croissant is a French bread, but it is shaped like a crescent rather than long.", fact: "The crescent shape of the croissant is often linked to a 1683 victory over Ottoman forces in Vienna, though most food historians credit Parisian bakers in the 1830s with creating the buttery, layered pastry we know today." },
      { label: "Submarine Roll", correctSlot: "S2", logicNote: "A submarine roll is a long type of bread, but it is associated with American sandwiches rather than France.", fact: "The submarine sandwich got its name from American dock workers in the early 1900s, who thought the long bread roll resembled the silhouette of a submarine." },
      { label: "Seine River", correctSlot: "S3", logicNote: "The Seine is a long French river, but it is a waterway rather than a kind of bread.", fact: "The Seine winds about 482 miles across northern France and passes under 37 bridges as it flows through Paris on its way to the English Channel." },
      { label: "Baguette", correctSlot: "S4", logicNote: "A baguette is a long French bread, so it fits all three categories.", fact: "UNESCO added the baguette to its list of intangible cultural heritage in 2022, recognizing the craft of the more than 30,000 French bakers who shape and score them by hand each morning." },
      { label: "Hamburger Bun", correctSlot: null },
      { label: "Camembert", correctSlot: null },
      { label: "Spaghetti", correctSlot: null },
      { label: "Cowboy Hat", correctSlot: null }
    ]
  },
  hard: {
    title: "Brand + Auto + German",
    difficultyEstimate: 45,
    labels: { A: "Brand", B: "Auto", C: "German" },
    tiles: [
      { label: "Ford", correctSlot: "S1", logicNote: "Ford is a well-known auto brand, but the company is American rather than German.", fact: "Henry Ford did not invent the automobile — he revolutionized how it was built, introducing the moving assembly line in 1913 and cutting the time to assemble a Model T from over 12 hours to about 90 minutes." },
      { label: "Adidas", correctSlot: "S2", logicNote: "Adidas is a German brand, but it makes athletic shoes and apparel rather than automobiles.", fact: "Adidas was founded in 1949 by Adolf 'Adi' Dassler in the Bavarian town of Herzogenaurach — the same village where his estranged brother Rudolf founded the rival sportswear company Puma." },
      { label: "Michael Schumacher", correctSlot: "S3", logicNote: "Michael Schumacher is a German figure of the auto world, but he is a racing driver rather than a brand.", fact: "Schumacher won seven Formula 1 world championships, a record held alone for 16 years until Britain's Lewis Hamilton matched it in 2020." },
      { label: "BMW", correctSlot: "S4", logicNote: "BMW is a German brand of automobiles, so it fits all three categories.", fact: "BMW's blue-and-white roundel is often described as a spinning propeller — a nod to the company's roots building aircraft engines in Bavaria during the First World War." },
      { label: "Bratwurst", correctSlot: null },
      { label: "Speedometer", correctSlot: null },
      { label: "Logo Design", correctSlot: null },
      { label: "Karaoke Mic", correctSlot: null }
    ]
  }
},
  {
  date: "2026-05-29",
  easy: {
    title: "Weather + White + Falling",
    difficultyEstimate: 84,
    labels: { A: "Weather", B: "White", C: "Falling" },
    tiles: [
      { label: "Cloud", correctSlot: "S1", logicNote: "A cloud is part of the weather and is typically pictured as white, but a cloud itself drifts on rising warm air rather than falling.", fact: "A medium cumulus cloud can weigh more than a million pounds, yet its water droplets are so tiny that rising warm air keeps them suspended in the sky." },
      { label: "Rain", correctSlot: "S2", logicNote: "Rain is a weather event that comes down from the sky, but it is clear rather than white.", fact: "Raindrops are not actually teardrop-shaped — small ones are nearly spherical, and larger ones flatten on the bottom as they push through the air on the way down." },
      { label: "Powdered Sugar", correctSlot: "S3", logicNote: "Powdered sugar is white and comes down in a soft shower when sifted onto food, but it is not a weather event.", fact: "Powdered sugar is regular granulated sugar ground into a fine dust, usually with a small amount of cornstarch mixed in to keep it from clumping." },
      { label: "Snow", correctSlot: "S4", logicNote: "Snow is white, it comes down from the sky, and it is a weather event — so it fits all three categories.", fact: "Snowflakes form their distinctive six-sided shapes because of how water molecules bond as they freeze, and the largest flakes ever reported fell in Montana in 1887 — about 15 inches across." },
      { label: "Heat Wave", correctSlot: null },
      { label: "Printer Paper", correctSlot: null },
      { label: "Dropped Keys", correctSlot: null },
      { label: "Library Book", correctSlot: null }
    ]
  },
  medium: {
    title: "Animal + Mythical + Sea",
    difficultyEstimate: 60,
    labels: { A: "Animal", B: "Mythical", C: "Sea" },
    tiles: [
      { label: "Unicorn", correctSlot: "S1", logicNote: "A unicorn is a mythical animal, but it is pictured in forests and meadows rather than the ocean.", fact: "Medieval apothecaries sold powdered 'unicorn horn' as a costly cure-all; the powder almost always came from narwhal tusks brought back by Arctic traders." },
      { label: "Octopus", correctSlot: "S2", logicNote: "An octopus is a sea-dwelling animal, but it is a real creature rather than a mythical one.", fact: "An octopus has three hearts and can change the color and texture of its skin in less than a second to match its surroundings." },
      { label: "Atlantis", correctSlot: "S3", logicNote: "Atlantis is a mythical place said to lie beneath the waves, but it is a city rather than an animal.", fact: "The story of Atlantis comes from the Greek philosopher Plato, who described the lost island in two dialogues around 360 BCE." },
      { label: "Kraken", correctSlot: "S4", logicNote: "The kraken is a mythical sea creature, so it fits all three categories.", fact: "Norwegian sailors in the 1700s described the kraken as a beast big enough to swallow ships whole, and modern scholars think the legend grew out of real encounters with giant squid." },
      { label: "Magic Wand", correctSlot: null },
      { label: "Pet Hamster", correctSlot: null },
      { label: "Cruise Ship", correctSlot: null },
      { label: "Office Chair", correctSlot: null }
    ]
  },
  hard: {
    title: "Invention + American + 1800s",
    difficultyEstimate: 44,
    labels: { A: "Invention", B: "American", C: "1800s" },
    tiles: [
      { label: "iPhone", correctSlot: "S1", logicNote: "The iPhone is an American invention, but it was released in 2007 — long after the 1800s.", fact: "Apple unveiled the original iPhone in January 2007, and it went on sale that June with no app store and no copy-paste function." },
      { label: "Bicycle", correctSlot: "S2", logicNote: "The bicycle was developed during the 1800s, but its earliest forms came from Germany and France rather than the United States.", fact: "Karl Drais of Germany patented the Draisine in 1817 — a two-wheeled push-along machine that historians consider the direct ancestor of the bicycle." },
      { label: "Mark Twain", correctSlot: "S3", logicNote: "Mark Twain was an American figure of the 1800s, but he was a writer rather than an invention.", fact: "Twain was born in 1835, the year Halley's Comet appeared, and died in 1910 when it returned — a coincidence he had publicly predicted." },
      { label: "Light Bulb", correctSlot: "S4", logicNote: "The light bulb is an American invention from the 1800s, so it fits all three categories.", fact: "Thomas Edison's 1879 design used a long-lasting carbonized bamboo filament, finally making electric lighting practical for ordinary homes." },
      { label: "Bald Eagle", correctSlot: null },
      { label: "Hoop Skirt", correctSlot: null },
      { label: "The Wheel", correctSlot: null },
      { label: "Sushi Roll", correctSlot: null }
    ]
  }
},
  {
  date: "2026-05-28",
  easy: {
    title: "Cold + Dessert + Stick",
    difficultyEstimate: 85,
    labels: { A: "Cold", B: "Dessert", C: "Stick" },
    tiles: [
      { label: "Sundae", correctSlot: "S1", logicNote: "A sundae is a cold dessert, but it is not served on a stick.", fact: "The ice cream sundae was invented in the late 1800s, with several American towns still arguing over which one served it first." },
      { label: "Icicle", correctSlot: "S2", logicNote: "An icicle is cold and stick-like, but it is not dessert." },
      { label: "Cake Pop", correctSlot: "S3", logicNote: "A cake pop is dessert on a stick, but it is not usually cold." },
      { label: "Popsicle", correctSlot: "S4", logicNote: "A popsicle is cold, it is dessert, and it comes on a stick." },
      { label: "Freezer Door", correctSlot: null },
      { label: "Pie Tin", correctSlot: null },
      { label: "Twig", correctSlot: null },
      { label: "Soup Spoon", correctSlot: null }
    ]
  },
  medium: {
    title: "Country + Mountain + Asia",
    difficultyEstimate: 59,
    labels: { A: "Country", B: "Mountain", C: "Asia" },
    tiles: [
      { label: "Switzerland", correctSlot: "S1", logicNote: "Switzerland is a country famous for mountains, but it is not in Asia." },
      { label: "Singapore", correctSlot: "S2", logicNote: "Singapore is a country in Asia, but it is not known as a mountain place." },
      { label: "Himalayas", correctSlot: "S3", logicNote: "The Himalayas are mountains in Asia, but they are not a country.", fact: "The Himalayas include Mount Everest, the highest mountain above sea level." },
      { label: "Nepal", correctSlot: "S4", logicNote: "Nepal is an Asian country strongly associated with mountains." },
      { label: "National Anthem", correctSlot: null },
      { label: "Climbing Rope", correctSlot: null },
      { label: "Bamboo Forest", correctSlot: null },
      { label: "Coastal Lighthouse", correctSlot: null }
    ]
  },
  hard: {
    title: "Painter + Spanish + 20th Century",
    difficultyEstimate: 44,
    labels: { A: "Painter", B: "Spanish", C: "20th Century" },
    tiles: [
      { label: "Francisco Goya", correctSlot: "S1", logicNote: "Goya was a Spanish painter, but he worked in the late 1700s and early 1800s — well before the 20th century.", fact: "Goya's haunting 'Black Paintings' were originally murals he applied directly to the walls of his own home outside Madrid, and were only later transferred to canvas after his death." },
      { label: "Jackson Pollock", correctSlot: "S2", logicNote: "Pollock was a famous 20th-century painter, but he was American rather than Spanish.", fact: "Pollock pioneered the 'drip technique,' laying huge canvases flat on the floor and flinging or pouring paint across them from above." },
      { label: "Antoni Gaudi", correctSlot: "S3", logicNote: "Gaudi was a celebrated Spanish creative figure working into the early 20th century, but he was an architect rather than a painter.", fact: "Gaudi spent more than 40 years on Barcelona's Sagrada Familia basilica, which is still under construction more than a century after his death." },
      { label: "Salvador Dali", correctSlot: "S4", logicNote: "Dali was a Spanish painter whose most famous works belong to the 20th century, so he fits all three categories.", fact: "Dali's iconic 'The Persistence of Memory,' with its melting clocks draped across a desolate landscape, was completed in 1931." },
      { label: "Rembrandt", correctSlot: null },
      { label: "Don Quixote", correctSlot: null },
      { label: "Charlie Chaplin", correctSlot: null },
      { label: "Houseplant", correctSlot: null }
    ]
  }
},
  {
  date: "2026-05-27",
  easy: {
    title: "Vegetable + Green + Leafy",
    difficultyEstimate: 84,
    labels: { A: "Vegetable", B: "Green", C: "Leafy" },
    tiles: [
      { label: "Broccoli", correctSlot: "S1", logicNote: "Broccoli is a green vegetable, but its edible part is clusters of florets rather than leaves.", fact: "Broccoli belongs to the cabbage family and was first cultivated in the Mediterranean over 2,000 years ago." },
      { label: "Red Cabbage", correctSlot: "S2", logicNote: "Red cabbage is a leafy vegetable, but it is purple-red rather than green.", fact: "Red cabbage gets its deep color from anthocyanins, the same pigments that color blueberries." },
      { label: "Fern", correctSlot: "S3", logicNote: "A fern is green and leafy, but it is grown as a plant rather than eaten as a vegetable.", fact: "Ferns are one of the oldest plant groups on Earth, predating dinosaurs by more than 100 million years." },
      { label: "Spinach", correctSlot: "S4", logicNote: "Spinach is a green vegetable made of leaves, so it belongs in all three groups.", fact: "Popeye's love of spinach is often credited with boosting American spinach sales by a third in the 1930s." },
      { label: "Carrot", correctSlot: null },
      { label: "Garden Hose", correctSlot: null },
      { label: "Pine Cone", correctSlot: null },
      { label: "Brick Wall", correctSlot: null }
    ]
  },
  medium: {
    title: "Book + Magic + British",
    difficultyEstimate: 58,
    labels: { A: "Book", B: "Magic", C: "British" },
    tiles: [
      { label: "The Wizard of Oz", correctSlot: "S1", logicNote: "The Wizard of Oz is a book with magic, but it is American rather than British." },
      { label: "Jane Eyre", correctSlot: "S2", logicNote: "Jane Eyre is a British book, but it is not a magic story." },
      { label: "Merlin", correctSlot: "S3", logicNote: "Merlin is a British-linked magic figure, but he is not a book himself." },
      { label: "Harry Potter", correctSlot: "S4", logicNote: "Harry Potter is a British book series centered on magic." },
      { label: "Library Ladder", correctSlot: null },
      { label: "Rabbit Hat", correctSlot: null },
      { label: "Red Phone Box", correctSlot: null },
      { label: "Quill Pen", correctSlot: null }
    ]
  },
  hard: {
    title: "Athlete + Basketball + American",
    difficultyEstimate: 44,
    labels: { A: "Athlete", B: "Basketball", C: "American" },
    tiles: [
      { label: "Yao Ming", correctSlot: "S1", logicNote: "Yao Ming was a star basketball athlete, but he is Chinese rather than American.", fact: "Yao Ming was the first international player without U.S. college experience to be selected first overall in the NBA Draft, going to the Houston Rockets in 2002." },
      { label: "Tom Brady", correctSlot: "S2", logicNote: "Tom Brady is an American athlete, but his sport is football rather than basketball.", fact: "Tom Brady won seven Super Bowl titles, more than any other player in NFL history." },
      { label: "March Madness", correctSlot: "S3", logicNote: "March Madness is an American basketball event, but it is a tournament rather than an athlete.", fact: "The NCAA's March Madness bracket spans 68 teams and draws an audience that rivals the Super Bowl across its three-week run." },
      { label: "Michael Jordan", correctSlot: "S4", logicNote: "Michael Jordan is an American athlete who played basketball, so he fits all three categories.", fact: "Michael Jordan led the Chicago Bulls to six NBA championships in the 1990s and never lost in the Finals." },
      { label: "Bald Eagle", correctSlot: null },
      { label: "Backboard", correctSlot: null },
      { label: "Tennis Racket", correctSlot: null },
      { label: "Cricket Bat", correctSlot: null }
    ]
  }
},
  {
  date: "2026-05-26",
  easy: {
    title: "Animal + Pet + Small",
    difficultyEstimate: 83,
    labels: { A: "Animal", B: "Pet", C: "Small" },
    tiles: [
      { label: "Horse", correctSlot: "S1", logicNote: "A horse is an animal that can be a pet, but it is not small." },
      { label: "Ant", correctSlot: "S2", logicNote: "An ant is a small animal, but it is not normally a pet." },
      { label: "Tamagotchi", correctSlot: "S3", logicNote: "A Tamagotchi is a small handheld pet, but it is a digital toy rather than a living animal.", fact: "Tamagotchis launched in Japan in 1996 and sold over 80 million units worldwide." },
      { label: "Hamster", correctSlot: "S4", logicNote: "A hamster is a small animal commonly kept as a pet." },
      { label: "Barn Door", correctSlot: null },
      { label: "Dog Bed", correctSlot: null },
      { label: "Pebble Pile", correctSlot: null },
      { label: "Elephant Statue", correctSlot: null }
    ]
  },
  medium: {
    title: "Movie + New York + Music",
    difficultyEstimate: 60,
    labels: { A: "Movie", B: "New York", C: "Music" },
    tiles: [
      { label: "You've Got Mail", correctSlot: "S1", logicNote: "You've Got Mail is a movie set in New York, but it is not a music movie." },
      { label: "La La Land", correctSlot: "S2", logicNote: "La La Land is a movie musical, but it is not set in New York." },
      { label: "Carnegie Hall", correctSlot: "S3", logicNote: "Carnegie Hall is a New York music venue, but it is not a movie.", fact: "Carnegie Hall opened in 1891." },
      { label: "West Side Story", correctSlot: "S4", logicNote: "West Side Story is a New York-set musical movie." },
      { label: "Cinema Marquee", correctSlot: null },
      { label: "Subway Token", correctSlot: null },
      { label: "Sheet Music", correctSlot: null },
      { label: "Beach Resort", correctSlot: null }
    ]
  },
  hard: {
    title: "President + General + World War II",
    difficultyEstimate: 43,
    labels: { A: "President", B: "General", C: "World War II" },
    tiles: [
      { label: "Ulysses S. Grant", correctSlot: "S1", logicNote: "Ulysses S. Grant was both a president and a general, but he was not part of World War II." },
      { label: "Franklin D. Roosevelt", correctSlot: "S2", logicNote: "Franklin D. Roosevelt was a president during World War II, but he was not a general." },
      { label: "George Patton", correctSlot: "S3", logicNote: "George Patton was a World War II general, but he was not president." },
      { label: "Dwight D. Eisenhower", correctSlot: "S4", logicNote: "Dwight D. Eisenhower was a World War II general who later became president.", fact: "Eisenhower was Supreme Allied Commander in Europe during World War II." },
      { label: "Oval Desk", correctSlot: null },
      { label: "Four-Star Insignia", correctSlot: null },
      { label: "Ration Book", correctSlot: null },
      { label: "Battle Map", correctSlot: null }
    ]
  }
},
  {
  date: "2026-05-25",
  easy: {
    title: "School + Yellow + Writing",
    difficultyEstimate: 85,
    labels: { A: "School", B: "Yellow", C: "Writing" },
    tiles: [
      { label: "Crossing Guard Vest", correctSlot: "S1", logicNote: "A crossing guard vest is school-related and bright yellow, but it is not used for writing." },
      { label: "Essay Exam", correctSlot: "S2", logicNote: "An essay exam is school-related and involves writing, but it is not yellow." },
      { label: "Legal Pad", correctSlot: "S3", logicNote: "A legal pad is yellow paper used for writing, but it belongs to law offices rather than schools.", fact: "Legal pads are dyed yellow by tradition; one popular story credits an 1888 paper-mill worker who bound scraps of yellow paper for lawyers." },
      { label: "No. 2 Pencil", correctSlot: "S4", logicNote: "A No. 2 pencil is a yellow school tool used for writing.", fact: "Pencils were painted yellow starting in the 1890s to signal premium graphite from China, where yellow was an imperial color." },
      { label: "Sun Lamp", correctSlot: null },
      { label: "Chalkboard Eraser", correctSlot: null },
      { label: "Signature Line", correctSlot: null },
      { label: "Mountain Lake", correctSlot: null }
    ]
  },
  medium: {
    title: "Singer + Actor + Canadian",
    difficultyEstimate: 59,
    labels: { A: "Singer", B: "Actor", C: "Canadian" },
    tiles: [
      { label: "Lady Gaga", correctSlot: "S1", logicNote: "Lady Gaga is both a singer and an actor, but she is American rather than Canadian." },
      { label: "Celine Dion", correctSlot: "S2", logicNote: "Celine Dion is a Canadian singer, but she is not known primarily as an actor." },
      { label: "Ryan Reynolds", correctSlot: "S3", logicNote: "Ryan Reynolds is a Canadian actor, but not a singer." },
      { label: "Drake", correctSlot: "S4", logicNote: "Drake is a Canadian singer/rapper who also acted on Degrassi.", fact: "Before his music career, Drake played Jimmy Brooks on Degrassi: The Next Generation." },
      { label: "Concert Ticket", correctSlot: null },
      { label: "Casting Call", correctSlot: null },
      { label: "Maple Cookie", correctSlot: null },
      { label: "Tour Bus", correctSlot: null }
    ]
  },
  hard: {
    title: "Founder + Tech + Woman",
    difficultyEstimate: 42,
    labels: { A: "Founder", B: "Tech", C: "Woman" },
    tiles: [
      { label: "Steve Jobs", correctSlot: "S1", logicNote: "Steve Jobs was a tech founder, but he was not a woman." },
      { label: "Madam C.J. Walker", correctSlot: "S2", logicNote: "Madam C.J. Walker was a woman founder, but not a tech figure.", fact: "Walker is often cited as one of America's first self-made female millionaires." },
      { label: "Grace Hopper", correctSlot: "S3", logicNote: "Grace Hopper was a woman in computing technology, but she is not known as a company founder." },
      { label: "Whitney Wolfe Herd", correctSlot: "S4", logicNote: "Whitney Wolfe Herd is a woman tech founder, best known for Bumble.", fact: "Whitney Wolfe Herd became one of the youngest female CEOs to take a company public." },
      { label: "Launch Deck", correctSlot: null },
      { label: "Circuit Board", correctSlot: null },
      { label: "Pearl Necklace", correctSlot: null },
      { label: "Office Lease", correctSlot: null }
    ]
  }
},
  {
  date: "2026-05-24",
  easy: {
    title: "Water + Sport + Winter",
    difficultyEstimate: 84,
    labels: { A: "Water", B: "Sport", C: "Winter" },
    tiles: [
      { label: "Competitive Swimming", correctSlot: "S1", logicNote: "Competitive swimming is a water sport, but it is not a winter activity." },
      { label: "Frozen Pond", correctSlot: "S2", logicNote: "A frozen pond is water in winter, but it is not a sport." },
      { label: "Alpine Skiing", correctSlot: "S3", logicNote: "Alpine skiing is a winter sport, but it does not happen on water." },
      { label: "Ice Hockey", correctSlot: "S4", logicNote: "Ice hockey is a winter sport played on frozen water." },
      { label: "Water Bottle", correctSlot: null },
      { label: "Scoreboard Light", correctSlot: null },
      { label: "Wool Mittens", correctSlot: null },
      { label: "Summer Picnic", correctSlot: null }
    ]
  },
  medium: {
    title: "TV Show + Lawyer + Chicago",
    difficultyEstimate: 58,
    labels: { A: "TV Show", B: "Lawyer", C: "Chicago" },
    tiles: [
      { label: "Ally McBeal", correctSlot: "S1", logicNote: "Ally McBeal is a TV show about lawyers, but it is set in Boston rather than Chicago." },
      { label: "The Bear", correctSlot: "S2", logicNote: "The Bear is a TV show set in Chicago, but it is not about lawyers." },
      { label: "Chicago Bar Association", correctSlot: "S3", logicNote: "The Chicago Bar Association connects lawyers and Chicago, but it is not a TV show." },
      { label: "The Good Fight", correctSlot: "S4", logicNote: "The Good Fight is a TV legal drama set in Chicago." },
      { label: "Streaming Queue", correctSlot: null },
      { label: "Court Brief", correctSlot: null },
      { label: "Deep Dish Pan", correctSlot: null },
      { label: "Boston Common", correctSlot: null }
    ]
  },
  hard: {
    title: "Scientist + Woman + Astronaut",
    difficultyEstimate: 44,
    labels: { A: "Scientist", B: "Woman", C: "Astronaut" },
    tiles: [
      { label: "Jane Goodall", correctSlot: "S1", logicNote: "Jane Goodall is a woman scientist, but she is not an astronaut.", fact: "Goodall is famous for her long-term study of chimpanzees." },
      { label: "Harrison Schmitt", correctSlot: "S2", logicNote: "Harrison Schmitt was a scientist astronaut, but he is not a woman.", fact: "Schmitt was a geologist and walked on the Moon during Apollo 17." },
      { label: "Eileen Collins", correctSlot: "S3", logicNote: "Eileen Collins is a woman astronaut, but she is not primarily known as a scientist.", fact: "Collins was the first woman to command a Space Shuttle mission." },
      { label: "Mae Jemison", correctSlot: "S4", logicNote: "Mae Jemison is a woman, a physician-scientist, and a former astronaut.", fact: "Mae Jemison became the first Black woman to travel in space." },
      { label: "Microscope Slide", correctSlot: null },
      { label: "Space Capsule", correctSlot: null },
      { label: "Evening Gown", correctSlot: null },
      { label: "Mission Patch", correctSlot: null }
    ]
  }
},

  {
  date: "2026-05-23",
  easy: {
    title: "Red + Animal + Farm",
    difficultyEstimate: 84,
    labels: { A: "Red", B: "Animal", C: "Farm" },
    tiles: [
      { label: "Ladybug", correctSlot: "S1", logicNote: "A ladybug is an animal and is often red, but it is not a farm item.", fact: "Some ladybugs can eat dozens of aphids in a single day, which is why gardeners like having them around." },
      { label: "Strawberry Patch", correctSlot: "S2", logicNote: "A strawberry patch is red and farm-related, but the patch itself is not an animal." },
      { label: "Pig", correctSlot: "S3", logicNote: "A pig is an animal commonly found on farms, but it is not usually red." },
      { label: "Hereford Cow", correctSlot: "S4", logicNote: "A Hereford cow is a red-and-white farm animal, so it belongs in all three groups.", fact: "Hereford cattle are named for Herefordshire, England, where the breed was developed." },
      { label: "Fire Hydrant", correctSlot: null },
      { label: "Tractor Seat", correctSlot: null },
      { label: "House Cat", correctSlot: null },
      { label: "Mailbox", correctSlot: null }
    ]
  },
  medium: {
    title: "Movie + Ocean + 1970s",
    difficultyEstimate: 59,
    labels: { A: "Movie", B: "Ocean", C: "1970s" },
    tiles: [
      { label: "Moana", correctSlot: "S1", logicNote: "Moana is a movie with ocean travel at its center, but it was not released in the 1970s." },
      { label: "Rocky", correctSlot: "S2", logicNote: "Rocky is a 1970s movie, but it is not an ocean story.", fact: "Rocky won Best Picture for films released in 1976." },
      { label: "The Love Boat", correctSlot: "S3", logicNote: "The Love Boat is a 1970s ocean-set TV show, but it is not a movie." },
      { label: "Jaws (1975)", correctSlot: "S4", logicNote: "Jaws is a 1970s movie built around the ocean, so it hits all three categories.", fact: "Jaws helped create the modern summer blockbuster." },
      { label: "Ticket Stub", correctSlot: null },
      { label: "Harbor Light", correctSlot: null },
      { label: "Bell-Bottom Shirt", correctSlot: null },
      { label: "Mountain Cabin", correctSlot: null }
    ]
  },
  hard: {
    title: "Actor + Martial Artist + Hong Kong",
    difficultyEstimate: 42,
    labels: { A: "Actor", B: "Martial Artist", C: "Hong Kong" },
    tiles: [
      { label: "Chuck Norris", correctSlot: "S1", logicNote: "Chuck Norris is both an actor and a martial artist, but he is not from Hong Kong." },
      { label: "Tony Leung", correctSlot: "S2", logicNote: "Tony Leung is an actor strongly associated with Hong Kong cinema, but he is not known primarily as a martial artist.", fact: "Tony Leung won Best Actor at Cannes for In the Mood for Love." },
      { label: "Ip Man", correctSlot: "S3", logicNote: "Ip Man was a Hong Kong martial artist, but he was not primarily an actor." },
      { label: "Jackie Chan", correctSlot: "S4", logicNote: "Jackie Chan is a Hong Kong actor famous for martial arts action, so he belongs in all three groups.", fact: "Jackie Chan is known for doing many of his own stunts." },
      { label: "Movie Set", correctSlot: null },
      { label: "Karate Belt", correctSlot: null },
      { label: "Victoria Harbour", correctSlot: null },
      { label: "Stunt Double", correctSlot: null }
    ]
  }
},
  {
  date: "2026-05-22",
  easy: {
    title: "Morning + Drink + Hot",
    difficultyEstimate: 82,
    labels: { A: "Morning", B: "Drink", C: "Hot" },
    tiles: [
      { label: "Orange Juice", correctSlot: "S1", logicNote: "Orange juice is a morning drink, but it is not hot." },
      { label: "Toaster", correctSlot: "S2", logicNote: "A toaster is associated with morning and gets hot, but it is not a drink." },
      { label: "Mulled Wine", correctSlot: "S3", logicNote: "Mulled wine is a hot drink, but it is not a typical morning item." },
      { label: "Coffee", correctSlot: "S4", logicNote: "Coffee is a hot drink strongly associated with morning.", fact: "Coffee beans are seeds from the fruit of coffee plants." },
      { label: "Rooster", correctSlot: null },
      { label: "Soda Can", correctSlot: null },
      { label: "Fireplace Poker", correctSlot: null },
      { label: "Nightlight", correctSlot: null }
    ]
  },
  medium: {
    title: "City + In USA + On a River",
    difficultyEstimate: 58,
    labels: { A: "City", B: "In USA", C: "On a River" },
    tiles: [
      { label: "Las Vegas", correctSlot: "S1", logicNote: "Las Vegas is a city in the United States, but it is not known as a river city." },
      { label: "Budapest", correctSlot: "S2", logicNote: "Budapest is a city on the Danube River, but it is not in the United States.", fact: "Budapest was formed in 1873 by uniting Buda, Pest, and Obuda." },
      { label: "Hoover Dam", correctSlot: "S3", logicNote: "Hoover Dam is in the United States and sits on the Colorado River, but it is not a city.", fact: "Hoover Dam creates Lake Mead, one of the largest reservoirs in the United States." },
      { label: "New Orleans", correctSlot: "S4", logicNote: "New Orleans is a U.S. city located on the Mississippi River." },
      { label: "Reykjavik", correctSlot: null },
      { label: "Mount Rushmore", correctSlot: null },
      { label: "Fly Fishing", correctSlot: null },
      { label: "Antarctica", correctSlot: null }
    ]
  },
  hard: {
    title: "Novel + Dystopian + British",
    difficultyEstimate: 43,
    labels: { A: "Novel", B: "Dystopian", C: "British" },
    tiles: [
      { label: "Fahrenheit 451", correctSlot: "S1", logicNote: "Fahrenheit 451 is a dystopian novel, but it is American rather than British.", fact: "Fahrenheit 451 was first published in 1953." },
      { label: "Pride and Prejudice", correctSlot: "S2", logicNote: "Pride and Prejudice is a British novel, but it is not dystopian." },
      { label: "Black Mirror", correctSlot: "S3", logicNote: "Black Mirror is British and often dystopian, but it is a TV series rather than a novel." },
      { label: "1984", correctSlot: "S4", logicNote: "1984 is a British dystopian novel, so it fits all three categories.", fact: "George Orwell's 1984 was published in 1949." },
      { label: "Book Cart",
        correctSlot: null },
      { label: "Warning Siren", correctSlot: null },
      { label: "Union Jack", correctSlot: null },
      { label: "Ink Bottle", correctSlot: null }
    ]
  }
},
  {
  date: "2026-05-21",
  easy: {
    title: "Outdoor + Wooden + Toy",
    difficultyEstimate: 84,
    labels: { A: "Outdoor", B: "Wooden", C: "Toy" },
    tiles: [
      { label: "Picnic Table", correctSlot: "S1" },
      { label: "Beach Ball", correctSlot: "S2" },
      { label: "Rocking Horse", correctSlot: "S3" },
      { label: "Treehouse", correctSlot: "S4" },
      { label: "Hiking Trail", correctSlot: null },
      { label: "Antique Dresser", correctSlot: null },
      { label: "Stuffed Teddy Bear", correctSlot: null },
      { label: "Refrigerator", correctSlot: null }
    ]
  },
  medium: {
    title: "Music + Computer + Apple",
    difficultyEstimate: 60,
    labels: { A: "Music", B: "Computer", C: "Apple" },
    tiles: [
      { label: "Spotify", correctSlot: "S1" },
      { label: "The Beatles", correctSlot: "S2" },
      { label: "Macintosh", correctSlot: "S3" },
      { label: "iTunes", correctSlot: "S4" },
      { label: "Guitar Amp", correctSlot: null },
      { label: "Linux", correctSlot: null },
      { label: "Granny Smith", correctSlot: null },
      { label: "Coffee Bean", correctSlot: null }
    ]
  },
  hard: {
    title: "King + French + Beheaded",
    difficultyEstimate: 45,
    labels: { A: "King", B: "French", C: "Beheaded" },
    tiles: [
      { label: "Louis XIV", correctSlot: "S1" },
      { label: "Charles I", correctSlot: "S2" },
      { label: "Marie Antoinette", correctSlot: "S3" },
      { label: "Louis XVI", correctSlot: "S4" },
      { label: "Henry VIII", correctSlot: null },
      { label: "Joan of Arc", correctSlot: null },
      { label: "Anne Boleyn", correctSlot: null },
      { label: "Robin Hood", correctSlot: null }
    ]
  }
},
  {
  date: "2026-05-20",
  easy: {
    title: "Yellow + Vehicle + Children",
    difficultyEstimate: 84,
    labels: { A: "Yellow", B: "Vehicle", C: "Children" },
    tiles: [
      { label: "NYC Cab", correctSlot: "S1" },
      { label: "Big Bird", correctSlot: "S2" },
      { label: "Tricycle", correctSlot: "S3" },
      { label: "School Bus", correctSlot: "S4" },
      { label: "Banana", correctSlot: null },
      { label: "Bicycle", correctSlot: null },
      { label: "Crayon Box", correctSlot: null },
      { label: "Parking Meter", correctSlot: null }
    ]
  },
  medium: {
    title: "Inventor + Italian + Renaissance",
    difficultyEstimate: 55,
    labels: { A: "Inventor", B: "Italian", C: "Renaissance" },
    tiles: [
      { label: "Alessandro Volta", correctSlot: "S1" },
      { label: "Johannes Gutenberg", correctSlot: "S2" },
      { label: "Michelangelo", correctSlot: "S3" },
      { label: "Leonardo da Vinci", correctSlot: "S4" },
      { label: "Thomas Edison", correctSlot: null },
      { label: "Gelato", correctSlot: null },
      { label: "William Shakespeare", correctSlot: null },
      { label: "Beethoven", correctSlot: null }
    ]
  },
  hard: {
    title: "Robot + Sci-Fi + Friendly",
    difficultyEstimate: 52,
    labels: { A: "Robot", B: "Sci-Fi", C: "Friendly" },
    tiles: [
      { label: "Terminator T-1000", correctSlot: "S1" },
      { label: "Roomba", correctSlot: "S2" },
      { label: "Yoda", correctSlot: "S3" },
      { label: "WALL-E", correctSlot: "S4" },
      { label: "Drone", correctSlot: null },
      { label: "Alien", correctSlot: null },
      { label: "Cuddly Teddy Bear", correctSlot: null },
      { label: "Coffee Maker", correctSlot: null }
    ]
  }
},
  {
  date: "2026-05-19",
  easy: {
    title: "Dog + Big + Fluffy",
    difficultyEstimate: 84,
    labels: { A: "Dog", B: "Big", C: "Fluffy" },
    tiles: [
      { label: "Great Dane", correctSlot: "S1" },
      { label: "Pomeranian", correctSlot: "S2" },
      { label: "Polar Bear", correctSlot: "S3" },
      { label: "Saint Bernard", correctSlot: "S4" },
      { label: "Pug", correctSlot: null },
      { label: "Elephant", correctSlot: null },
      { label: "Cotton Ball", correctSlot: null },
      { label: "Lizard", correctSlot: null }
    ]
  },
  medium: {
    title: "Video Game + Animal + Blue",
    difficultyEstimate: 61,
    labels: { A: "Video Game", B: "Animal", C: "Blue" },
    tiles: [
      { label: "Donkey Kong", correctSlot: "S1" },
      { label: "Mega Man", correctSlot: "S2" },
      { label: "Peacock", correctSlot: "S3" },
      { label: "Sonic the Hedgehog", correctSlot: "S4" },
      { label: "Game Controller", correctSlot: null },
      { label: "Safari Hat", correctSlot: null },
      { label: "Denim Jeans", correctSlot: null },
      { label: "Speed Shoes", correctSlot: null }
    ]
  },
  hard: {
    title: "Poet + Female + Civil Rights",
    difficultyEstimate: 53,
    labels: { A: "Poet", B: "Female", C: "Civil Rights" },
    tiles: [
      { label: "Sylvia Plath", correctSlot: "S1" },
      { label: "Langston Hughes", correctSlot: "S2" },
      { label: "Rosa Parks", correctSlot: "S3" },
      { label: "Maya Angelou", correctSlot: "S4" },
      { label: "Walt Whitman", correctSlot: null },
      { label: "Marilyn Monroe", correctSlot: null },
      { label: "Martin Luther King Jr.", correctSlot: null },
      { label: "Library Card", correctSlot: null }
    ]
  }
},
  {
  date: "2026-05-18",
  easy: {
    title: "Cold + Food + White",
    difficultyEstimate: 84,
    labels: { A: "Cold", B: "Food", C: "White" },
    tiles: [
      { label: "Ice Pop", correctSlot: "S1" },
      { label: "Snowball", correctSlot: "S2" },
      { label: "Rice", correctSlot: "S3" },
      { label: "Vanilla Ice Cream", correctSlot: "S4" },
      { label: "Winter Coat", correctSlot: null },
      { label: "Dinner Plate", correctSlot: null },
      { label: "Chalk Dust", correctSlot: null },
      { label: "Candle", correctSlot: null }
    ]
  },
  medium: {
    title: "Country + Desert + Africa",
    difficultyEstimate: 59,
    labels: { A: "Country", B: "Desert", C: "Africa" },
    tiles: [
      { label: "Saudi Arabia", correctSlot: "S1" },
      { label: "Nigeria", correctSlot: "S2" },
      { label: "Kalahari Desert", correctSlot: "S3" },
      { label: "Egypt", correctSlot: "S4" },
      { label: "Flagpole", correctSlot: null },
      { label: "Cactus Garden", correctSlot: null },
      { label: "Safari Jeep", correctSlot: null },
      { label: "Ocean Reef", correctSlot: null }
    ]
  },
  hard: {
    title: "Sitcom + NYC + 90s",
    difficultyEstimate: 52,
    labels: { A: "Sitcom", B: "NYC", C: "90s" },
    tiles: [
      { label: "How I Met Your Mother", correctSlot: "S1" },
      { label: "Frasier", correctSlot: "S2" },
      { label: "Rudy Giuliani", correctSlot: "S3" },
      { label: "Friends", correctSlot: "S4" },
      { label: "Studio Audience", correctSlot: null },
      { label: "Yellow Cab", correctSlot: null },
      { label: "Tamagotchi", correctSlot: null },
      { label: "Coffee Mug", correctSlot: null }
    ]
  }
},
  {
  date: "2026-05-17",
  easy: {
    title: "Round + Food + Hole",
    difficultyEstimate: 83,
    labels: { A: "Round", B: "Food", C: "Hole" },
    tiles: [
      { label: "Meatball", correctSlot: "S1" },
      { label: "Tire", correctSlot: "S2" },
      { label: "Honeycomb", correctSlot: "S3" },
      { label: "Donut", correctSlot: "S4" },
      { label: "Clock Face", correctSlot: null },
      { label: "Hot Dog", correctSlot: null },
      { label: "Cave", correctSlot: null },
      { label: "Paper Square", correctSlot: null }
    ]
  },
  medium: {
    title: "Game + Card + Magic",
    difficultyEstimate: 58,
    labels: { A: "Game", B: "Card", C: "Magic" },
    tiles: [
      { label: "Poker", correctSlot: "S1" },
      { label: "Dungeons & Dragons", correctSlot: "S2" },
      { label: "Tarot Deck", correctSlot: "S3" },
      { label: "Yu-Gi-Oh", correctSlot: "S4" },
      { label: "Dice Tower", correctSlot: null },
      { label: "Greeting Card", correctSlot: null },
      { label: "Top Hat", correctSlot: null },
      { label: "Bookmark", correctSlot: null }
    ]
  },
  hard: {
    title: "Painter + Spanish + Surrealist",
    difficultyEstimate: 46,
    labels: { A: "Painter", B: "Spanish", C: "Surrealist" },
    tiles: [
      { label: "Francisco Goya", correctSlot: "S1" },
      { label: "René Magritte", correctSlot: "S2" },
      { label: "Luis Buñuel", correctSlot: "S3" },
      { label: "Salvador Dalí", correctSlot: "S4" },
      { label: "Andy Warhol", correctSlot: null },
      { label: "Flamenco Dance", correctSlot: null },
      { label: "Daydream", correctSlot: null },
      { label: "Lighthouse", correctSlot: null }
    ]
  }
},
  {
  date: "2026-05-16",
  easy: {
    title: "Sports + Ball + Orange",
    difficultyEstimate: 85,
    labels: { A: "Sports", B: "Ball", C: "Orange" },
    tiles: [
      { label: "Soccer", correctSlot: "S1" },
      { label: "Hunter Vest", correctSlot: "S2" },
      { label: "Cheese Ball", correctSlot: "S3" },
      { label: "Basketball", correctSlot: "S4" },
      { label: "Referee Shirt", correctSlot: null },
      { label: "Crystal Ball", correctSlot: null },
      { label: "Carrot", correctSlot: null },
      { label: "Score Sheet", correctSlot: null }
    ]
  },
  medium: {
    title: "Book + Dragon + Movie",
    difficultyEstimate: 58,
    labels: { A: "Book", B: "Dragon", C: "Movie" },
    tiles: [
      { label: "A Song of Ice and Fire", correctSlot: "S1" },
      { label: "The Great Gatsby", correctSlot: "S2" },
      { label: "Reign of Fire", correctSlot: "S3" },
      { label: "The Hobbit", correctSlot: "S4" },
      { label: "Bookmark Tassel", correctSlot: null },
      { label: "Castle Tower", correctSlot: null },
      { label: "Cinema Pass", correctSlot: null },
      { label: "Knight Helmet", correctSlot: null }
    ]
  },
  hard: {
    title: "Dinosaur + Carnivore + Cretaceous",
    difficultyEstimate: 48,
    labels: { A: "Dinosaur", B: "Carnivore", C: "Cretaceous" },
    tiles: [
      { label: "Allosaurus", correctSlot: "S1" },
      { label: "Triceratops", correctSlot: "S2" },
      { label: "Mosasaurus", correctSlot: "S3" },
      { label: "Tyrannosaurus Rex", correctSlot: "S4" },
      { label: "Apatosaurus", correctSlot: null },
      { label: "Saber-Tooth Cat", correctSlot: null },
      { label: "Asteroid Impact", correctSlot: null },
      { label: "Fossil Footprint", correctSlot: null }
    ]
  }
},
  {
  date: "2026-05-15",
  easy: {
    title: "Striped + Black + Animal",
    difficultyEstimate: 84,
    labels: { A: "Striped", B: "Black", C: "Animal" },
    tiles: [
      { label: "Referee Shirt", correctSlot: "S1" },
      { label: "Chipmunk", correctSlot: "S2" },
      { label: "Raven", correctSlot: "S3" },
      { label: "Skunk", correctSlot: "S4" },
      { label: "Candy Cane", correctSlot: null },
      { label: "Tuxedo", correctSlot: null },
      { label: "Brown Bear", correctSlot: null },
      { label: "American Flag", correctSlot: null }
    ]
  },
  medium: {
    title: "Cheese + French + Soft",
    difficultyEstimate: 60,
    labels: { A: "Cheese", B: "French", C: "Soft" },
    tiles: [
      { label: "Comté", correctSlot: "S1" },
      { label: "Mozzarella", correctSlot: "S2" },
      { label: "Croissant", correctSlot: "S3" },
      { label: "Brie", correctSlot: "S4" },
      { label: "Cheddar", correctSlot: null },
      { label: "Eiffel Tower", correctSlot: null },
      { label: "Marshmallow", correctSlot: null },
      { label: "Pillow", correctSlot: null }
    ]
  },
  hard: {
    title: "Director + Horror + Canadian",
    difficultyEstimate: 43,
    labels: { A: "Director", B: "Horror", C: "Canadian" },
    tiles: [
      { label: "John Carpenter", correctSlot: "S1" },
      { label: "Denis Villeneuve", correctSlot: "S2" },
      { label: "Ginger Snaps", correctSlot: "S3" },
      { label: "David Cronenberg", correctSlot: "S4" },
      { label: "Maple Leaf", correctSlot: null },
      { label: "Camera Lens", correctSlot: null },
      { label: "Haunted Mask", correctSlot: null },
      { label: "Film Festival", correctSlot: null }
    ]
  }
},
  {
  date: "2026-05-14",
  easy: {
    title: "Red + Fruit + Small",
    difficultyEstimate: 86,
    labels: { A: "Red", B: "Fruit", C: "Small" },
    tiles: [
      { label: "Pomegranate", correctSlot: "S1" },
      { label: "Ruby", correctSlot: "S2" },
      { label: "Blueberry", correctSlot: "S3" },
      { label: "Cherry", correctSlot: "S4" },
      { label: "Fire Truck", correctSlot: null },
      { label: "Coconut", correctSlot: null },
      { label: "Pebble", correctSlot: null },
      { label: "Coffee Mug", correctSlot: null }
    ]
  },
  medium: {
    title: "Office + Digital + Message",
    difficultyEstimate: 62,
    labels: { A: "Office", B: "Digital", C: "Message" },
    tiles: [
      { label: "Spreadsheet", correctSlot: "S1" },
      { label: "Memo Pad", correctSlot: "S2" },
      { label: "Snapchat", correctSlot: "S3" },
      { label: "Email", correctSlot: "S4" },
      { label: "Filing Cabinet", correctSlot: null },
      { label: "Bitcoin", correctSlot: null },
      { label: "Carrier Pigeon", correctSlot: null },
      { label: "Houseplant", correctSlot: null }
    ]
  },
  hard: {
    title: "Singer + One-Name + American",
    difficultyEstimate: 48,
    labels: { A: "Singer", B: "One-Name", C: "American" },
    tiles: [
      { label: "Adele", correctSlot: "S1" },
      { label: "Taylor Swift", correctSlot: "S2" },
      { label: "Oprah", correctSlot: "S3" },
      { label: "Beyoncé", correctSlot: "S4" },
      { label: "Justin Bieber", correctSlot: null },
      { label: "Statue of Liberty", correctSlot: null },
      { label: "Cleopatra", correctSlot: null },
      { label: "Tour Bus", correctSlot: null }
    ]
  }
},

  {
  date: "2026-05-13",
  easy: {
    title: "Bird + Can Fly + Tropical",
    difficultyEstimate: 82,
    labels: {
      A: "Bird",
      B: "Can Fly",
      C: "Tropical"
    },
    tiles: [
      {
        label: "Bald Eagle",
        correctSlot: "S1"
      },
      {
        label: "Cassowary",
        correctSlot: "S2"
      },
      {
        label: "Blue Morpho Butterfly",
        correctSlot: "S3"
      },
      {
        label: "Toucan",
        correctSlot: "S4"
      },
      {
        label: "Penguin",
        correctSlot: null
      },
      {
        label: "Airplane",
        correctSlot: null
      },
      {
        label: "Palm Tree",
        correctSlot: null
      },
      {
        label: "Pyramids of Giza",
        correctSlot: null
      }
    ]
  },
  medium: {
    title: "Country + Island + In Europe",
    difficultyEstimate: 60,
    labels: {
      A: "Country",
      B: "Island",
      C: "In Europe"
    },
    tiles: [
      {
        label: "Madagascar",
        correctSlot: "S1"
      },
      {
        label: "Spain",
        correctSlot: "S2"
      },
      {
        label: "Sicily",
        correctSlot: "S3"
      },
      {
        label: "Iceland",
        correctSlot: "S4"
      },
      {
        label: "Mongolia",
        correctSlot: null
      },
      {
        label: "Hawaii",
        correctSlot: null
      },
      {
        label: "Athens",
        correctSlot: null
      },
      {
        label: "Sahara Desert",
        correctSlot: null
      }
    ]
  },
  hard: {
    title: "Author + Russian + 19th Century",
    difficultyEstimate: 43,
    labels: {
      A: "Author",
      B: "Russian",
      C: "19th Century"
    },
    tiles: [
      {
        label: "Aleksandr Solzhenitsyn",
        correctSlot: "S1"
      },
      {
        label: "Charles Dickens",
        correctSlot: "S2"
      },
      {
        label: "Tchaikovsky",
        correctSlot: "S3"
      },
      {
        label: "Leo Tolstoy",
        correctSlot: "S4"
      },
      {
        label: "William Shakespeare",
        correctSlot: null
      },
      {
        label: "Vladimir Putin",
        correctSlot: null
      },
      {
        label: "Napoleon Bonaparte",
        correctSlot: null
      },
      {
        label: "Albert Einstein",
        correctSlot: null
      }
    ]
  }
},
  {
  date: "2026-05-12",
  easy: {
    title: "Cartoon + Yellow + Has Tail",
    difficultyEstimate: 82,
    labels: {
      A: "Cartoon",
      B: "Yellow",
      C: "Has Tail"
    },
    tiles: [
      {
        label: "Bart Simpson",
        correctSlot: "S1"
      },
      {
        label: "Scooby-Doo",
        correctSlot: "S2"
      },
      {
        label: "Canary",
        correctSlot: "S3"
      },
      {
        label: "Pikachu",
        correctSlot: "S4"
      },
      {
        label: "Lemon",
        correctSlot: null
      },
      {
        label: "Hello Kitty",
        correctSlot: null
      },
      {
        label: "Squirrel",
        correctSlot: null
      },
      {
        label: "Stop Sign",
        correctSlot: null
      }
    ]
  },
  medium: {
    title: "Coffee + Italian + Machine",
    difficultyEstimate: 62,
    labels: {
      A: "Coffee",
      B: "Italian",
      C: "Machine"
    },
    tiles: [
      {
        label: "Cappuccino",
        correctSlot: "S1"
      },
      {
        label: "Keurig",
        correctSlot: "S2"
      },
      {
        label: "Vespa Scooter",
        correctSlot: "S3"
      },
      {
        label: "Moka Pot",
        correctSlot: "S4"
      },
      {
        label: "Tea Bag",
        correctSlot: null
      },
      {
        label: "Pasta Fork",
        correctSlot: null
      },
      {
        label: "Gearbox",
        correctSlot: null
      },
      {
        label: "Cafe Table",
        correctSlot: null
      }
    ]
  },
  hard: {
    title: "Mythology + Music + Underworld",
    difficultyEstimate: 42,
    labels: {
      A: "Mythology",
      B: "Music",
      C: "Underworld"
    },
    tiles: [
      {
        label: "Pan's Pipes",
        correctSlot: "S1"
      },
      {
        label: "Persephone",
        correctSlot: "S2"
      },
      {
        label: "Funeral March",
        correctSlot: "S3"
      },
      {
        label: "Orpheus",
        correctSlot: "S4"
      },
      {
        label: "Bagpipes",
        correctSlot: null
      },
      {
        label: "Cemetery Gate",
        correctSlot: null
      },
      {
        label: "Zeus",
        correctSlot: null
      },
      {
        label: "Rock Concert",
        correctSlot: null
      }
    ]
  }
},
  {
  date: "2026-05-11",
  easy: {
    title: "Tool + Sharp + Kitchen",
    difficultyEstimate: 82,
    labels: {
      A: "Tool",
      B: "Sharp",
      C: "Kitchen"
    },
    tiles: [
      {
        label: "Hedge Shears",
        correctSlot: "S1"
      },
      {
        label: "Whisk",
        correctSlot: "S2"
      },
      {
        label: "Horseradish",
        correctSlot: "S3"
      },
      {
        label: "Chef's Knife",
        correctSlot: "S4"
      },
      {
        label: "Hammer",
        correctSlot: null
      },
      {
        label: "Cookbook",
        correctSlot: null
      },
      {
        label: "Cactus Spike",
        correctSlot: null
      },
      {
        label: "Beach Ball",
        correctSlot: null
      }
    ]
  },
  medium: {
    title: "Ocean + Music + 1960s",
    difficultyEstimate: 59,
    labels: {
      A: "Ocean",
      B: "Music",
      C: "1960s"
    },
    tiles: [
      {
        label: "Sea Shanty",
        correctSlot: "S1"
      },
      {
        label: "Apollo 11 Splashdown",
        correctSlot: "S2"
      },
      {
        label: "Motown",
        correctSlot: "S3"
      },
      {
        label: "The Beach Boys",
        correctSlot: "S4"
      },
      {
        label: "Harbor Buoy",
        correctSlot: null
      },
      {
        label: "Go-Go Boots",
        correctSlot: null
      },
      {
        label: "Tie-Dye Shirt",
        correctSlot: null
      },
      {
        label: "Coral",
        correctSlot: null
      }
    ]
  },
  hard: {
    title: "Poet + Doctor + American",
    difficultyEstimate: 44,
    labels: {
      A: "Poet",
      B: "Doctor",
      C: "American"
    },
    tiles: [
      {
        label: "John Keats",
        correctSlot: "S1"
      },
      {
        label: "Emily Dickinson",
        correctSlot: "S2"
      },
      {
        label: "Benjamin Rush",
        correctSlot: "S3"
      },
      {
        label: "William Carlos Williams",
        correctSlot: "S4"
      },
      {
        label: "Stanza",
        correctSlot: null
      },
      {
        label: "Prescription Pad",
        correctSlot: null
      },
      {
        label: "Fourth of July",
        correctSlot: null
      },
      {
        label: "Hospital Bracelet",
        correctSlot: null
      }
    ]
  }
},
  {
  date: "2026-05-10",
  easy: {
    title: "Weather + Clothing + Waterproof",
    difficultyEstimate: 83,
    labels: {
      A: "Weather",
      B: "Clothing",
      C: "Waterproof"
    },
    tiles: [
      {
        label: "Scarf",
        correctSlot: "S1"
      },
      {
        label: "Storm Window",
        correctSlot: "S2"
      },
      {
        label: "Wetsuit",
        correctSlot: "S3"
      },
      {
        label: "Raincoat",
        correctSlot: "S4"
      },
      {
        label: "Cloud Icon",
        correctSlot: null
      },
      {
        label: "T-Shirt",
        correctSlot: null
      },
      {
        label: "Plastic Wrap",
        correctSlot: null
      },
      {
        label: "Thermostat",
        correctSlot: null
      }
    ]
  },
  medium: {
    title: "TV Show + Hospital + Comedy",
    difficultyEstimate: 58,
    labels: {
      A: "TV Show",
      B: "Hospital",
      C: "Comedy"
    },
    tiles: [
      {
        label: "ER",
        correctSlot: "S1"
      },
      {
        label: "Parks and Recreation",
        correctSlot: "S2"
      },
      {
        label: "Clown Doctor",
        correctSlot: "S3"
      },
      {
        label: "Scrubs",
        correctSlot: "S4"
      },
      {
        label: "Episode List",
        correctSlot: null
      },
      {
        label: "Medical Chart",
        correctSlot: null
      },
      {
        label: "Punchline",
        correctSlot: null
      },
      {
        label: "Waiting Room",
        correctSlot: null
      }
    ]
  },
  hard: {
    title: "President + Lawyer + Illinois",
    difficultyEstimate: 43,
    labels: {
      A: "President",
      B: "Lawyer",
      C: "Illinois"
    },
    tiles: [
      {
        label: "Bill Clinton",
        correctSlot: "S1"
      },
      {
        label: "Ronald Reagan",
        correctSlot: "S2"
      },
      {
        label: "Clarence Darrow",
        correctSlot: "S3"
      },
      {
        label: "Barack Obama",
        correctSlot: "S4"
      },
      {
        label: "White House",
        correctSlot: null
      },
      {
        label: "Law School",
        correctSlot: null
      },
      {
        label: "Chicago Flag",
        correctSlot: null
      },
      {
        label: "Debate Podium",
        correctSlot: null
      }
    ]
  }
},
  {
  date: "2026-05-09",
  easy: {
    title: "Dog + Small + Asia",
    difficultyEstimate: 80,
    labels: {
      A: "Dog",
      B: "Small",
      C: "Asia"
    },
    tiles: [
      {
        label: "Chihuahua",
        correctSlot: "S1"
      },
      {
        label: "Akita",
        correctSlot: "S2"
      },
      {
        label: "Bonsai Tree",
        correctSlot: "S3"
      },
      {
        label: "Shih Tzu",
        correctSlot: "S4"
      },
      {
        label: "Great Dane",
        correctSlot: null
      },
      {
        label: "Mount Fuji",
        correctSlot: null
      },
      {
        label: "Mouse",
        correctSlot: null
      },
      {
        label: "Pyramid",
        correctSlot: null
      }
    ]
  },
  medium: {
    title: "Beverage + Fermented + Asian",
    difficultyEstimate: 58,
    labels: {
      A: "Beverage",
      B: "Fermented",
      C: "Asian"
    },
    tiles: [
      {
        label: "Beer",
        correctSlot: "S1"
      },
      {
        label: "Bubble Tea",
        correctSlot: "S2"
      },
      {
        label: "Kimchi",
        correctSlot: "S3"
      },
      {
        label: "Sake",
        correctSlot: "S4"
      },
      {
        label: "Soda Pop",
        correctSlot: null
      },
      {
        label: "Sourdough Bread",
        correctSlot: null
      },
      {
        label: "Chopsticks",
        correctSlot: null
      },
      {
        label: "Glass Mug",
        correctSlot: null
      }
    ]
  },
  hard: {
    title: "Spanish + Painter + Surrealist",
    difficultyEstimate: 42,
    labels: {
      A: "Spanish",
      B: "Painter",
      C: "Surrealist"
    },
    tiles: [
      {
        label: "Diego Velázquez",
        correctSlot: "S1"
      },
      {
        label: "Luis Buñuel",
        correctSlot: "S2"
      },
      {
        label: "René Magritte",
        correctSlot: "S3"
      },
      {
        label: "Salvador Dalí",
        correctSlot: "S4"
      },
      {
        label: "Diego Rivera",
        correctSlot: null
      },
      {
        label: "André Breton",
        correctSlot: null
      },
      {
        label: "Flamenco Dancer",
        correctSlot: null
      },
      {
        label: "Sigmund Freud",
        correctSlot: null
      }
    ]
  }
},
  {
  date: "2026-05-08",
  easy: {
    title: "Green + Vegetable + Long",
    difficultyEstimate: 85,
    labels: {
      A: "Green",
      B: "Vegetable",
      C: "Long"
    },
    tiles: [
      {
        label: "Broccoli",
        correctSlot: "S1"
      },
      {
        label: "Green Snake",
        correctSlot: "S2"
      },
      {
        label: "Parsnip",
        correctSlot: "S3"
      },
      {
        label: "Cucumber",
        correctSlot: "S4"
      },
      {
        label: "Grass",
        correctSlot: null
      },
      {
        label: "Potato",
        correctSlot: null
      },
      {
        label: "Measuring Tape",
        correctSlot: null
      },
      {
        label: "Stoplight",
        correctSlot: null
      }
    ]
  },
  medium: {
    title: "Movie + Christmas + Ghost",
    difficultyEstimate: 57,
    labels: {
      A: "Movie",
      B: "Christmas",
      C: "Ghost"
    },
    tiles: [
      {
        label: "The Polar Express",
        correctSlot: "S1"
      },
      {
        label: "The Sixth Sense",
        correctSlot: "S2"
      },
      {
        label: "Ghost of Christmas Past",
        correctSlot: "S3"
      },
      {
        label: "A Christmas Carol",
        correctSlot: "S4"
      },
      {
        label: "Tinsel Garland",
        correctSlot: null
      },
      {
        label: "Haunted House",
        correctSlot: null
      },
      {
        label: "Cinema Seat",
        correctSlot: null
      },
      {
        label: "Snow Globe",
        correctSlot: null
      }
    ]
  },
  hard: {
    title: "Dish + Spicy + Mexican",
    difficultyEstimate: 45,
    labels: {
      A: "Dish",
      B: "Spicy",
      C: "Mexican"
    },
    tiles: [
      {
        label: "Vindaloo",
        correctSlot: "S1"
      },
      {
        label: "Cheese Quesadilla",
        correctSlot: "S2"
      },
      {
        label: "Habanero Pepper",
        correctSlot: "S3"
      },
      {
        label: "Mole Poblano",
        correctSlot: "S4"
      },
      {
        label: "Mac and Cheese",
        correctSlot: null
      },
      {
        label: "Sombrero",
        correctSlot: null
      },
      {
        label: "Wasabi Paste",
        correctSlot: null
      },
      {
        label: "Mariachi Band",
        correctSlot: null
      }
    ]
  }
},
  {
  date: "2026-05-07",
  easy: {
    title: "Wood + Furniture + Has Legs",
    difficultyEstimate: 83,
    labels: {
      A: "Wood",
      B: "Furniture",
      C: "Has Legs"
    },
    tiles: [
      {
        label: "Wooden Bookshelf",
        correctSlot: "S1"
      },
      {
        label: "Wooden Stilts",
        correctSlot: "S2"
      },
      {
        label: "Metal Bar Stool",
        correctSlot: "S3"
      },
      {
        label: "Wooden Dining Table",
        correctSlot: "S4"
      },
      {
        label: "Pencil",
        correctSlot: null
      },
      {
        label: "Beanbag Chair",
        correctSlot: null
      },
      {
        label: "Camera Tripod",
        correctSlot: null
      },
      {
        label: "Cardboard Box",
        correctSlot: null
      }
    ]
  },
  medium: {
    title: "Pixar + Sequel + Animal",
    difficultyEstimate: 60,
    labels: {
      A: "Pixar",
      B: "Sequel",
      C: "Animal"
    },
    tiles: [
      {
        label: "Toy Story 2",
        correctSlot: "S1"
      },
      {
        label: "Ratatouille",
        correctSlot: "S2"
      },
      {
        label: "Madagascar 2",
        correctSlot: "S3"
      },
      {
        label: "Finding Dory",
        correctSlot: "S4"
      },
      {
        label: "Steve Jobs",
        correctSlot: null
      },
      {
        label: "The Godfather Part II",
        correctSlot: null
      },
      {
        label: "The Lion King (1994)",
        correctSlot: null
      },
      {
        label: "Coco",
        correctSlot: null
      }
    ]
  },
  hard: {
    title: "Composer + Deaf + German",
    difficultyEstimate: 43,
    labels: {
      A: "Composer",
      B: "Deaf",
      C: "German"
    },
    tiles: [
      {
        label: "Bedrich Smetana",
        correctSlot: "S1"
      },
      {
        label: "Johannes Brahms",
        correctSlot: "S2"
      },
      {
        label: "German Sign Language",
        correctSlot: "S3"
      },
      {
        label: "Beethoven",
        correctSlot: "S4"
      },
      {
        label: "Piano Bench",
        correctSlot: null
      },
      {
        label: "Ear Trumpet",
        correctSlot: null
      },
      {
        label: "Bavarian Flag",
        correctSlot: null
      },
      {
        label: "Symphony Hall",
        correctSlot: null
      }
    ]
  }
},
  {
  date: "2026-05-06",
  easy: {
    title: "Blue + Water + Animal",
    difficultyEstimate: 84,
    labels: {
      A: "Blue",
      B: "Water",
      C: "Animal"
    },
    tiles: [
      {
        label: "Blue Lagoon",
        correctSlot: "S1"
      },
      {
        label: "Blue Jay",
        correctSlot: "S2"
      },
      {
        label: "River Otter",
        correctSlot: "S3"
      },
      {
        label: "Blue Whale",
        correctSlot: "S4"
      },
      {
        label: "Indigo Dye",
        correctSlot: null
      },
      {
        label: "Drinking Fountain",
        correctSlot: null
      },
      {
        label: "Puppy",
        correctSlot: null
      },
      {
        label: "Paper Clip",
        correctSlot: null
      }
    ]
  },
  medium: {
    title: "School + Paper + Sticky",
    difficultyEstimate: 63,
    labels: {
      A: "School",
      B: "Paper",
      C: "Sticky"
    },
    tiles: [
      {
        label: "Composition Book",
        correctSlot: "S1"
      },
      {
        label: "Glue Stick",
        correctSlot: "S2"
      },
      {
        label: "Post-it Note",
        correctSlot: "S3"
      },
      {
        label: "Sticker Book",
        correctSlot: "S4"
      },
      {
        label: "Chalkboard",
        correctSlot: null
      },
      {
        label: "Origami Crane",
        correctSlot: null
      },
      {
        label: "Honey Jar",
        correctSlot: null
      },
      {
        label: "Locker Key",
        correctSlot: null
      }
    ]
  },
  hard: {
    title: "Scientist + Nobel + Jewish",
    difficultyEstimate: 42,
    labels: {
      A: "Scientist",
      B: "Nobel",
      C: "Jewish"
    },
    tiles: [
      {
        label: "Marie Curie",
        correctSlot: "S1"
      },
      {
        label: "Rosalind Franklin",
        correctSlot: "S2"
      },
      {
        label: "Saul Bellow",
        correctSlot: "S3"
      },
      {
        label: "Albert Einstein",
        correctSlot: "S4"
      },
      {
        label: "Lab Notebook",
        correctSlot: null
      },
      {
        label: "Torah Scroll",
        correctSlot: null
      },
      {
        label: "Peace Medal",
        correctSlot: null
      },
      {
        label: "Telescope Lens",
        correctSlot: null
      }
    ]
  }
},

  {
  date: "2026-05-05",
  easy: {
    title: "Sweet + Drink + Hot",
    difficultyEstimate: 82,
    labels: {
      A: "Sweet",
      B: "Drink",
      C: "Hot"
    },
    tiles: [
      {
        label: "Lemonade",
        correctSlot: "S1"
      },
      {
        label: "Apple Pie",
        correctSlot: "S2"
      },
      {
        label: "Black Coffee",
        correctSlot: "S3"
      },
      {
        label: "Hot Chocolate",
        correctSlot: "S4"
      },
      {
        label: "Sugar Cube",
        correctSlot: null
      },
      {
        label: "Unsweetened Iced Tea",
        correctSlot: null
      },
      {
        label: "Sauna",
        correctSlot: null
      },
      {
        label: "Salt Shaker",
        correctSlot: null
      }
    ]
  },
  medium: {
    title: "Superhero + Has Powers + Marvel",
    difficultyEstimate: 60,
    labels: {
      A: "Superhero",
      B: "Has Powers",
      C: "Marvel"
    },
    tiles: [
      {
        label: "Wonder Woman",
        correctSlot: "S1"
      },
      {
        label: "Hawkeye",
        correctSlot: "S2"
      },
      {
        label: "Magneto",
        correctSlot: "S3"
      },
      {
        label: "Spider-Man",
        correctSlot: "S4"
      },
      {
        label: "Batman",
        correctSlot: null
      },
      {
        label: "Gandalf",
        correctSlot: null
      },
      {
        label: "Stan Lee",
        correctSlot: null
      },
      {
        label: "The Joker",
        correctSlot: null
      }
    ]
  },
  hard: {
    title: "Capital + Has Metro + South America",
    difficultyEstimate: 44,
    labels: {
      A: "Capital",
      B: "Has Metro",
      C: "South America"
    },
    tiles: [
      {
        label: "London",
        correctSlot: "S1"
      },
      {
        label: "Asunción",
        correctSlot: "S2"
      },
      {
        label: "Medellín",
        correctSlot: "S3"
      },
      {
        label: "Buenos Aires",
        correctSlot: "S4"
      },
      {
        label: "New York City",
        correctSlot: null
      },
      {
        label: "Iguazu Falls",
        correctSlot: null
      },
      {
        label: "Sahara Desert",
        correctSlot: null
      },
      {
        label: "Eiffel Tower",
        correctSlot: null
      }
    ]
  }
},
  {
  date: "2026-05-04",
  easy: {
    title: "Space + Movie + Robot",
    difficultyEstimate: 80,
    labels: {
      A: "Space",
      B: "Movie",
      C: "Robot"
    },
    tiles: [
      {
        label: "Gravity",
        correctSlot: "S1"
      },
      {
        label: "Mars Rover",
        correctSlot: "S2"
      },
      {
        label: "Big Hero 6",
        correctSlot: "S3"
      },
      {
        label: "R2-D2",
        correctSlot: "S4"
      },
      {
        label: "Telescope",
        correctSlot: null
      },
      {
        label: "Clapperboard",
        correctSlot: null
      },
      {
        label: "Vacuum Cleaner",
        correctSlot: null
      },
      {
        label: "Astronaut Glove",
        correctSlot: null
      }
    ]
  },
  medium: {
    title: "Paris + Art + Museum",
    difficultyEstimate: 61,
    labels: {
      A: "Paris",
      B: "Art",
      C: "Museum"
    },
    tiles: [
      {
        label: "Montmartre",
        correctSlot: "S1"
      },
      {
        label: "Paris Sewer Museum",
        correctSlot: "S2"
      },
      {
        label: "MoMA",
        correctSlot: "S3"
      },
      {
        label: "Louvre",
        correctSlot: "S4"
      },
      {
        label: "Metro Ticket",
        correctSlot: null
      },
      {
        label: "Paintbrush",
        correctSlot: null
      },
      {
        label: "Gift Shop",
        correctSlot: null
      },
      {
        label: "Croque Monsieur",
        correctSlot: null
      }
    ]
  },
  hard: {
    title: "Reptile + Venomous + Australia",
    difficultyEstimate: 44,
    labels: {
      A: "Reptile",
      B: "Venomous",
      C: "Australia"
    },
    tiles: [
      {
        label: "King Cobra",
        correctSlot: "S1"
      },
      {
        label: "Frilled Lizard",
        correctSlot: "S2"
      },
      {
        label: "Box Jellyfish",
        correctSlot: "S3"
      },
      {
        label: "Inland Taipan",
        correctSlot: "S4"
      },
      {
        label: "Iguana",
        correctSlot: null
      },
      {
        label: "Dingo",
        correctSlot: null
      },
      {
        label: "Black Widow Spider",
        correctSlot: null
      },
      {
        label: "Wombat",
        correctSlot: null
      }
    ]
  }
},
  {
  date: "2026-05-03",
  easy: {
    title: "Halloween + Orange + Round",
    difficultyEstimate: 84,
    labels: {
      A: "Halloween",
      B: "Orange",
      C: "Round"
    },
    tiles: [
      {
        label: "Candy Corn",
        correctSlot: "S1"
      },
      {
        label: "Witch's Cauldron",
        correctSlot: "S2"
      },
      {
        label: "Basketball",
        correctSlot: "S3"
      },
      {
        label: "Pumpkin",
        correctSlot: "S4"
      },
      {
        label: "Spider Web",
        correctSlot: null
      },
      {
        label: "Carrot",
        correctSlot: null
      },
      {
        label: "Frisbee",
        correctSlot: null
      },
      {
        label: "Skateboard",
        correctSlot: null
      }
    ]
  },
  medium: {
    title: "Cartoon + Talking Animal + 1990s",
    difficultyEstimate: 60,
    labels: {
      A: "Cartoon",
      B: "Talking Animal",
      C: "1990s"
    },
    tiles: [
      {
        label: "Bugs Bunny",
        correctSlot: "S1"
      },
      {
        label: "The Simpsons",
        correctSlot: "S2"
      },
      {
        label: "Babe (the movie)",
        correctSlot: "S3"
      },
      {
        label: "The Lion King",
        correctSlot: "S4"
      },
      {
        label: "Tamagotchi",
        correctSlot: null
      },
      {
        label: "Charlie Brown",
        correctSlot: null
      },
      {
        label: "Parrot",
        correctSlot: null
      },
      {
        label: "Crayon",
        correctSlot: null
      }
    ]
  },
  hard: {
    title: "Renaissance + Italian + Inventor",
    difficultyEstimate: 45,
    labels: {
      A: "Renaissance",
      B: "Italian",
      C: "Inventor"
    },
    tiles: [
      {
        label: "Raphael",
        correctSlot: "S1"
      },
      {
        label: "Gutenberg",
        correctSlot: "S2"
      },
      {
        label: "Marconi",
        correctSlot: "S3"
      },
      {
        label: "Leonardo da Vinci",
        correctSlot: "S4"
      },
      {
        label: "Pizza",
        correctSlot: null
      },
      {
        label: "Espresso",
        correctSlot: null
      },
      {
        label: "Smartphone",
        correctSlot: null
      },
      {
        label: "Renaissance Fair",
        correctSlot: null
      }
    ]
  }
},
  {
  date: "2026-05-02",
  easy: {
    title: "Beach + Rubber + Footwear",
    difficultyEstimate: 83,
    labels: {
      A: "Beach",
      B: "Rubber",
      C: "Footwear"
    },
    tiles: [
      {
        label: "Rubber Raft",
        correctSlot: "S1"
      },
      {
        label: "Espadrille",
        correctSlot: "S2"
      },
      {
        label: "Rain Boot",
        correctSlot: "S3"
      },
      {
        label: "Flip-Flop",
        correctSlot: "S4"
      },
      {
        label: "Beach Umbrella",
        correctSlot: null
      },
      {
        label: "Pencil Eraser",
        correctSlot: null
      },
      {
        label: "Sneaker",
        correctSlot: null
      },
      {
        label: "Sand Pail",
        correctSlot: null
      }
    ]
  },
  medium: {
    title: "Capital + River + Europe",
    difficultyEstimate: 60,
    labels: {
      A: "Capital",
      B: "River",
      C: "Europe"
    },
    tiles: [
      {
        label: "Cairo",
        correctSlot: "S1"
      },
      {
        label: "Madrid",
        correctSlot: "S2"
      },
      {
        label: "Rhine",
        correctSlot: "S3"
      },
      {
        label: "Vienna",
        correctSlot: "S4"
      },
      {
        label: "Riyadh",
        correctSlot: null
      },
      {
        label: "Mississippi River",
        correctSlot: null
      },
      {
        label: "Alps",
        correctSlot: null
      },
      {
        label: "Sahara",
        correctSlot: null
      }
    ]
  },
  hard: {
    title: "Astronaut + Female + Russian",
    difficultyEstimate: 43,
    labels: {
      A: "Astronaut",
      B: "Female",
      C: "Russian"
    },
    tiles: [
      {
        label: "Sally Ride",
        correctSlot: "S1"
      },
      {
        label: "Yuri Gagarin",
        correctSlot: "S2"
      },
      {
        label: "Catherine the Great",
        correctSlot: "S3"
      },
      {
        label: "Valentina Tereshkova",
        correctSlot: "S4"
      },
      {
        label: "Neil Armstrong",
        correctSlot: null
      },
      {
        label: "Princess Diana",
        correctSlot: null
      },
      {
        label: "Vodka",
        correctSlot: null
      },
      {
        label: "Mount Everest",
        correctSlot: null
      }
    ]
  }
},
  {
  date: "2026-05-01",
  easy: {
    title: "Spring + Flower + Pink",
    difficultyEstimate: 82,
    labels: {
      A: "Spring",
      B: "Flower",
      C: "Pink"
    },
    tiles: [
      {
        label: "Yellow Daffodil",
        correctSlot: "S1"
      },
      {
        label: "Pink Easter Egg",
        correctSlot: "S2"
      },
      {
        label: "Pink Chrysanthemum",
        correctSlot: "S3"
      },
      {
        label: "Pink Cherry Blossom",
        correctSlot: "S4"
      },
      {
        label: "April Showers",
        correctSlot: null
      },
      {
        label: "Sunflower",
        correctSlot: null
      },
      {
        label: "Pink Bubblegum",
        correctSlot: null
      },
      {
        label: "Skyscraper",
        correctSlot: null
      }
    ]
  },
  medium: {
    title: "Music + Female + 2010s",
    difficultyEstimate: 58,
    labels: {
      A: "Music",
      B: "Female",
      C: "2010s"
    },
    tiles: [
      {
        label: "Aretha Franklin's Respect",
        correctSlot: "S1"
      },
      {
        label: "Drake's Hotline Bling",
        correctSlot: "S2"
      },
      {
        label: "Greta Thunberg's UN Speech",
        correctSlot: "S3"
      },
      {
        label: "Beyoncé's Lemonade",
        correctSlot: "S4"
      },
      {
        label: "Frank Sinatra's My Way",
        correctSlot: null
      },
      {
        label: "Cleopatra",
        correctSlot: null
      },
      {
        label: "iPhone 5 Launch",
        correctSlot: null
      },
      {
        label: "Library Card",
        correctSlot: null
      }
    ]
  },
  hard: {
    title: "Pulitzer + Novel + Southern",
    difficultyEstimate: 45,
    labels: {
      A: "Pulitzer",
      B: "Novel",
      C: "Southern"
    },
    tiles: [
      {
        label: "The Goldfinch",
        correctSlot: "S1"
      },
      {
        label: "A Streetcar Named Desire",
        correctSlot: "S2"
      },
      {
        label: "The Help",
        correctSlot: "S3"
      },
      {
        label: "To Kill a Mockingbird",
        correctSlot: "S4"
      },
      {
        label: "Journalism Prize",
        correctSlot: null
      },
      {
        label: "Book Club",
        correctSlot: null
      },
      {
        label: "Magnolia Tree",
        correctSlot: null
      },
      {
        label: "Reading Lamp",
        correctSlot: null
      }
    ]
  }
},
  {
  date: "2026-04-30",
  easy: {
    title: "Red + Vehicle + Emergency",
    difficultyEstimate: 84,
    labels: {
      A: "Red",
      B: "Vehicle",
      C: "Emergency"
    },
    tiles: [
      {
        label: "Red Bicycle",
        correctSlot: "S1"
      },
      {
        label: "Fire Alarm",
        correctSlot: "S2"
      },
      {
        label: "Ambulance",
        correctSlot: "S3"
      },
      {
        label: "Fire Engine",
        correctSlot: "S4"
      },
      {
        label: "Red Balloon",
        correctSlot: null
      },
      {
        label: "Skateboard",
        correctSlot: null
      },
      {
        label: "Siren",
        correctSlot: null
      },
      {
        label: "Paint Bucket",
        correctSlot: null
      }
    ]
  },
  medium: {
    title: "Camping + Fire + Food",
    difficultyEstimate: 63,
    labels: {
      A: "Camping",
      B: "Fire",
      C: "Food"
    },
    tiles: [
      {
        label: "Fire Pit",
        correctSlot: "S1"
      },
      {
        label: "Trail Mix",
        correctSlot: "S2"
      },
      {
        label: "Flambe",
        correctSlot: "S3"
      },
      {
        label: "S'more",
        correctSlot: "S4"
      },
      {
        label: "Tent",
        correctSlot: null
      },
      {
        label: "Fireplace",
        correctSlot: null
      },
      {
        label: "Microwave Dinner",
        correctSlot: null
      },
      {
        label: "Hiking Boots",
        correctSlot: null
      }
    ]
  },
  hard: {
    title: "Painter + Spanish + 20th Century",
    difficultyEstimate: 42,
    labels: {
      A: "Painter",
      B: "Spanish",
      C: "20th Century"
    },
    tiles: [
      {
        label: "Goya",
        correctSlot: "S1"
      },
      {
        label: "Andy Warhol",
        correctSlot: "S2"
      },
      {
        label: "Francisco Franco",
        correctSlot: "S3"
      },
      {
        label: "Picasso",
        correctSlot: "S4"
      },
      {
        label: "Mona Lisa",
        correctSlot: null
      },
      {
        label: "Don Quixote",
        correctSlot: null
      },
      {
        label: "Smartphone",
        correctSlot: null
      },
      {
        label: "Rembrandt",
        correctSlot: null
      }
    ]
  }
},
  {
  date: "2026-04-29",
  easy: {
    title: "Garden + Tool + Water",
    difficultyEstimate: 81,
    labels: {
      A: "Garden",
      B: "Tool",
      C: "Water"
    },
    tiles: [
      {
        label: "Pruning Shears",
        correctSlot: "S1"
      },
      {
        label: "Koi Pond",
        correctSlot: "S2"
      },
      {
        label: "Fire Hose",
        correctSlot: "S3"
      },
      {
        label: "Soaker Hose",
        correctSlot: "S4"
      },
      {
        label: "Flower Bed",
        correctSlot: null
      },
      {
        label: "Hammer",
        correctSlot: null
      },
      {
        label: "Rain Cloud",
        correctSlot: null
      },
      {
        label: "Lawn Chair",
        correctSlot: null
      }
    ]
  },
  medium: {
    title: "Board Game + Word + Tile",
    difficultyEstimate: 58,
    labels: {
      A: "Board Game",
      B: "Word",
      C: "Tile"
    },
    tiles: [
      {
        label: "Codenames",
        correctSlot: "S1"
      },
      {
        label: "Azul",
        correctSlot: "S2"
      },
      {
        label: "Letter Tile",
        correctSlot: "S3"
      },
      {
        label: "Scrabble",
        correctSlot: "S4"
      },
      {
        label: "Monopoly",
        correctSlot: null
      },
      {
        label: "Dictionary",
        correctSlot: null
      },
      {
        label: "Mosaic Tile",
        correctSlot: null
      },
      {
        label: "Playing Cards",
        correctSlot: null
      }
    ]
  },
  hard: {
    title: "Director + Actor + Oscar Winner",
    difficultyEstimate: 46,
    labels: {
      A: "Director",
      B: "Actor",
      C: "Oscar Winner"
    },
    tiles: [
      {
        label: "Rob Reiner",
        correctSlot: "S1"
      },
      {
        label: "Kathryn Bigelow",
        correctSlot: "S2"
      },
      {
        label: "Daniel Day-Lewis",
        correctSlot: "S3"
      },
      {
        label: "Clint Eastwood",
        correctSlot: "S4"
      },
      {
        label: "Shot List",
        correctSlot: null
      },
      {
        label: "Audition Tape",
        correctSlot: null
      },
      {
        label: "Academy Ballot",
        correctSlot: null
      },
      {
        label: "Theater Seat",
        correctSlot: null
      }
    ]
  }
},
  {
  date: "2026-04-28",
  easy: {
    title: "Yellow + Fruit + Sour",
    difficultyEstimate: 85,
    labels: {
      A: "Yellow",
      B: "Fruit",
      C: "Sour"
    },
    tiles: [
      {
        label: "Plantain",
        correctSlot: "S1"
      },
      {
        label: "Lemonade",
        correctSlot: "S2"
      },
      {
        label: "Granny Smith Apple",
        correctSlot: "S3"
      },
      {
        label: "Lemon",
        correctSlot: "S4"
      },
      {
        label: "Sunflower",
        correctSlot: null
      },
      {
        label: "Blueberry",
        correctSlot: null
      },
      {
        label: "Vinegar",
        correctSlot: null
      },
      {
        label: "Rubber Duck",
        correctSlot: null
      }
    ]
  },
  medium: {
    title: "Kitchen + Sharp + Electric",
    difficultyEstimate: 64,
    labels: {
      A: "Kitchen",
      B: "Sharp",
      C: "Electric"
    },
    tiles: [
      {
        label: "Chef's Knife",
        correctSlot: "S1"
      },
      {
        label: "Rice Cooker",
        correctSlot: "S2"
      },
      {
        label: "Electric Razor",
        correctSlot: "S3"
      },
      {
        label: "Food Processor",
        correctSlot: "S4"
      },
      {
        label: "Mixing Bowl",
        correctSlot: null
      },
      {
        label: "Butter Knife",
        correctSlot: null
      },
      {
        label: "Desk Lamp",
        correctSlot: null
      },
      {
        label: "Extension Cord",
        correctSlot: null
      }
    ]
  },
  hard: {
    title: "Greek Mythology + Sea + Monster",
    difficultyEstimate: 42,
    labels: {
      A: "Greek Mythology",
      B: "Sea",
      C: "Monster"
    },
    tiles: [
      {
        label: "Poseidon",
        correctSlot: "S1"
      },
      {
        label: "Medusa",
        correctSlot: "S2"
      },
      {
        label: "Kraken",
        correctSlot: "S3"
      },
      {
        label: "Scylla",
        correctSlot: "S4"
      },
      {
        label: "Apollo",
        correctSlot: null
      },
      {
        label: "Coral Reef",
        correctSlot: null
      },
      {
        label: "Bigfoot",
        correctSlot: null
      },
      {
        label: "Frankenstein",
        correctSlot: null
      }
    ]
  }
},

  {
  date: "2026-04-27",
  easy: {
    title: "French + Bread + Pastry",
    difficultyEstimate: 78,
    labels: {
      A: "French",
      B: "Bread",
      C: "Pastry"
    },
    tiles: [
      {
        label: "Baguette",
        correctSlot: "S1"
      },
      {
        label: "Macaron",
        correctSlot: "S2"
      },
      {
        label: "Cinnamon Roll",
        correctSlot: "S3"
      },
      {
        label: "Croissant",
        correctSlot: "S4"
      },
      {
        label: "Beret",
        correctSlot: null
      },
      {
        label: "Bagel",
        correctSlot: null
      },
      {
        label: "Apple Pie",
        correctSlot: null
      },
      {
        label: "Eiffel Tower",
        correctSlot: null
      }
    ]
  },
  medium: {
    title: "Author + Female + American",
    difficultyEstimate: 60,
    labels: {
      A: "Author",
      B: "Female",
      C: "American"
    },
    tiles: [
      {
        label: "Jane Austen",
        correctSlot: "S1"
      },
      {
        label: "Mark Twain",
        correctSlot: "S2"
      },
      {
        label: "Marilyn Monroe",
        correctSlot: "S3"
      },
      {
        label: "Toni Morrison",
        correctSlot: "S4"
      },
      {
        label: "Shakespeare",
        correctSlot: null
      },
      {
        label: "Statue of Liberty",
        correctSlot: null
      },
      {
        label: "Cleopatra",
        correctSlot: null
      },
      {
        label: "Library",
        correctSlot: null
      }
    ]
  },
  hard: {
    title: "Founding Father + President + Inventor",
    difficultyEstimate: 41,
    labels: {
      A: "Founding Father",
      B: "President",
      C: "Inventor"
    },
    tiles: [
      {
        label: "John Adams",
        correctSlot: "S1"
      },
      {
        label: "Benjamin Franklin",
        correctSlot: "S2"
      },
      {
        label: "Abraham Lincoln",
        correctSlot: "S3"
      },
      {
        label: "Thomas Jefferson",
        correctSlot: "S4"
      },
      {
        label: "Liberty Bell",
        correctSlot: null
      },
      {
        label: "Oval Office",
        correctSlot: null
      },
      {
        label: "Thomas Edison",
        correctSlot: null
      },
      {
        label: "Constitution",
        correctSlot: null
      }
    ]
  }
},
  {
  date: "2026-04-26",
  easy: {
    title: "Italian + Cheese + Pasta",
    difficultyEstimate: 81,
    labels: {
      A: "Italian",
      B: "Cheese",
      C: "Pasta"
    },
    tiles: [
      {
        label: "Mozzarella",
        correctSlot: "S1"
      },
      {
        label: "Spaghetti",
        correctSlot: "S2"
      },
      {
        label: "Mac and Cheese",
        correctSlot: "S3"
      },
      {
        label: "Lasagna",
        correctSlot: "S4"
      },
      {
        label: "Olive Oil",
        correctSlot: null
      },
      {
        label: "Cheddar",
        correctSlot: null
      },
      {
        label: "Ramen",
        correctSlot: null
      },
      {
        label: "Vespa",
        correctSlot: null
      }
    ]
  },
  medium: {
    title: "Album + Rock + 1970s",
    difficultyEstimate: 58,
    labels: {
      A: "Album",
      B: "Rock",
      C: "1970s"
    },
    tiles: [
      {
        label: "Nevermind",
        correctSlot: "S1"
      },
      {
        label: "Saturday Night Fever",
        correctSlot: "S2"
      },
      {
        label: "CBGB",
        correctSlot: "S3"
      },
      {
        label: "Dark Side of the Moon",
        correctSlot: "S4"
      },
      {
        label: "Compact Disc",
        correctSlot: null
      },
      {
        label: "Electric Guitar",
        correctSlot: null
      },
      {
        label: "Bell-Bottoms",
        correctSlot: null
      },
      {
        label: "Mosh Pit",
        correctSlot: null
      }
    ]
  },
  hard: {
    title: "TV Show + 1980s + Science",
    difficultyEstimate: 41,
    labels: {
      A: "TV Show",
      B: "1980s",
      C: "Science"
    },
    tiles: [
      {
        label: "Cheers",
        correctSlot: "S1"
      },
      {
        label: "MythBusters",
        correctSlot: "S2"
      },
      {
        label: "Cold Fusion",
        correctSlot: "S3"
      },
      {
        label: "MacGyver",
        correctSlot: "S4"
      },
      {
        label: "VHS Tape",
        correctSlot: null
      },
      {
        label: "Lab Coat",
        correctSlot: null
      },
      {
        label: "Remote Control",
        correctSlot: null
      },
      {
        label: "Rubik's Cube",
        correctSlot: null
      }
    ]
  }
},
  {
  date: "2026-04-25",
  easy: {
    title: "City + Canal + Italy",
    difficultyEstimate: 81,
    labels: {
      A: "City",
      B: "Canal",
      C: "Italy"
    },
    tiles: [
      {
        label: "Amsterdam",
        correctSlot: "S1"
      },
      {
        label: "Rome",
        correctSlot: "S2"
      },
      {
        label: "Grand Canal",
        correctSlot: "S3"
      },
      {
        label: "Venice",
        correctSlot: "S4"
      },
      {
        label: "Map",
        correctSlot: null
      },
      {
        label: "Gondola",
        correctSlot: null
      },
      {
        label: "Pizza Box",
        correctSlot: null
      },
      {
        label: "Bridge",
        correctSlot: null
      }
    ]
  },
  medium: {
    title: "Weather + Song + Dance",
    difficultyEstimate: 58,
    labels: {
      A: "Weather",
      B: "Song",
      C: "Dance"
    },
    tiles: [
      {
        label: "Thunder",
        correctSlot: "S1"
      },
      {
        label: "Rain Dance",
        correctSlot: "S2"
      },
      {
        label: "Macarena",
        correctSlot: "S3"
      },
      {
        label: "Singin' in the Rain",
        correctSlot: "S4"
      },
      {
        label: "Forecast",
        correctSlot: null
      },
      {
        label: "Vinyl Record",
        correctSlot: null
      },
      {
        label: "Ballet Slippers",
        correctSlot: null
      },
      {
        label: "Barometer",
        correctSlot: null
      }
    ]
  },
  hard: {
    title: "Place + Food + Movie",
    difficultyEstimate: 43,
    labels: {
      A: "Place",
      B: "Food",
      C: "Movie"
    },
    tiles: [
      {
        label: "Bologna",
        correctSlot: "S1"
      },
      {
        label: "Fargo",
        correctSlot: "S2"
      },
      {
        label: "Ratatouille",
        correctSlot: "S3"
      },
      {
        label: "Mystic Pizza",
        correctSlot: "S4"
      },
      {
        label: "Road Map",
        correctSlot: null
      },
      {
        label: "Fork",
        correctSlot: null
      },
      {
        label: "Film Reel",
        correctSlot: null
      },
      {
        label: "Postcard",
        correctSlot: null
      }
    ]
  }
},
  {
  date: "2026-04-24",
  easy: {
    title: "Baseball + Animal + Team",
    difficultyEstimate: 83,
    labels: {
      A: "Baseball",
      B: "Animal",
      C: "Team"
    },
    tiles: [
      {
        label: "Yankees",
        correctSlot: "S2"
      },
      {
        label: "Baseball Bat",
        correctSlot: "S1"
      },
      {
        label: "Detroit Lions",
        correctSlot: "S3"
      },
      {
        label: "Baltimore Orioles",
        correctSlot: "S4"
      },
      {
        label: "Glove",
        correctSlot: null
      },
      {
        label: "Zoo Map",
        correctSlot: null
      },
      {
        label: "Jersey",
        correctSlot: null
      },
      {
        label: "Mascot Head",
        correctSlot: null
      }
    ]
  },
  medium: {
    title: "Basketball + Movie + Animal",
    difficultyEstimate: 61,
    labels: {
      A: "Basketball",
      B: "Movie",
      C: "Animal"
    },
    tiles: [
      {
        label: "Chicago Bulls",
        correctSlot: "S2"
      },
      {
        label: "Hoosiers",
        correctSlot: "S1"
      },
      {
        label: "Happy Feet",
        correctSlot: "S3"
      },
      {
        label: "Air Bud",
        correctSlot: "S4"
      },
      {
        label: "Sneakers",
        correctSlot: null
      },
      {
        label: "Popcorn",
        correctSlot: null
      },
      {
        label: "Goldfish",
        correctSlot: null
      },
      {
        label: "Whistle",
        correctSlot: null
      }
    ]
  },
  hard: {
    title: "Sport + 1990s + Movie",
    difficultyEstimate: 40,
    labels: {
      A: "Sport",
      B: "1990s",
      C: "Movie"
    },
    tiles: [
      {
        label: "Dream Team",
        correctSlot: "S1"
      },
      {
        label: "Field of Dreams",
        correctSlot: "S2"
      },
      {
        label: "Titanic",
        correctSlot: "S3"
      },
      {
        label: "Space Jam",
        correctSlot: "S4"
      },
      {
        label: "Starter Jacket",
        correctSlot: null
      },
      {
        label: "Scoreboard",
        correctSlot: null
      },
      {
        label: "VHS Tape",
        correctSlot: null
      },
      {
        label: "Director's Chair",
        correctSlot: null
      }
    ]
  }
},
  {
  date: "2026-04-23",
  easy: {
    title: "Novel + Animal + Kids",
    difficultyEstimate: 80,
    labels: {
      A: "Novel",
      B: "Animal",
      C: "Kids"
    },
    tiles: [
      {
        label: "Life of Pi",
        correctSlot: "S1"
      },
      {
        label: "Diary of a Wimpy Kid",
        correctSlot: "S2"
      },
      {
        label: "Teddy Bear",
        correctSlot: "S3"
      },
      {
        label: "Charlotte's Web",
        correctSlot: "S4"
      },
      {
        label: "Library Card",
        correctSlot: null
      },
      {
        label: "Zoo Exhibit",
        correctSlot: null
      },
      {
        label: "Playground",
        correctSlot: null
      },
      {
        label: "Bookmark",
        correctSlot: null
      }
    ]
  },
  medium: {
    title: "Book + Detective + London",
    difficultyEstimate: 57,
    labels: {
      A: "Book",
      B: "Detective",
      C: "London"
    },
    tiles: [
      {
        label: "Nancy Drew",
        correctSlot: "S1"
      },
      {
        label: "Oliver Twist",
        correctSlot: "S2"
      },
      {
        label: "Scotland Yard",
        correctSlot: "S3"
      },
      {
        label: "Sherlock Holmes",
        correctSlot: "S4"
      },
      {
        label: "Tea Cup",
        correctSlot: null
      },
      {
        label: "Library Ladder",
        correctSlot: null
      },
      {
        label: "Police Tape",
        correctSlot: null
      },
      {
        label: "Double-Decker",
        correctSlot: null
      }
    ]
  },
  hard: {
    title: "Novel + Place Name + Person Name",
    difficultyEstimate: 38,
    labels: {
      A: "Novel",
      B: "Place Name",
      C: "Person Name"
    },
    tiles: [
      {
        label: "West Egg",
        correctSlot: "S1"
      },
      {
        label: "Emma",
        correctSlot: "S2"
      },
      {
        label: "Madison",
        correctSlot: "S3"
      },
      {
        label: "Orlando",
        correctSlot: "S4"
      },
      {
        label: "Hardcover",
        correctSlot: null
      },
      {
        label: "Map Pin",
        correctSlot: null
      },
      {
        label: "Name Tag",
        correctSlot: null
      },
      {
        label: "Chapter One",
        correctSlot: null
      }
    ]
  }
},
  {
  date: "2026-04-22",
  easy: {
    title: "Environment + Holiday + Animal",
    difficultyEstimate: 82,
    labels: {
      A: "Environment",
      B: "Holiday",
      C: "Animal"
    },
    tiles: [
      {
        label: "Earth Day",
        correctSlot: "S1"
      },
      {
        label: "Wildlife Rescue",
        correctSlot: "S2"
      },
      {
        label: "Groundhog Day",
        correctSlot: "S3"
      },
      {
        label: "World Wildlife Day",
        correctSlot: "S4"
      },
      {
        label: "Recycling Bin",
        correctSlot: null
      },
      {
        label: "Calendar",
        correctSlot: null
      },
      {
        label: "Squirrel",
        correctSlot: null
      },
      {
        label: "Party Hat",
        correctSlot: null
      }
    ]
  },
  medium: {
    title: "Ocean + Animal + Movie",
    difficultyEstimate: 63,
    labels: {
      A: "Ocean",
      B: "Animal",
      C: "Movie"
    },
    tiles: [
      {
        label: "Dolphin",
        correctSlot: "S1"
      },
      {
        label: "Titanic",
        correctSlot: "S2"
      },
      {
        label: "Zootopia",
        correctSlot: "S3"
      },
      {
        label: "Jaws",
        correctSlot: "S4"
      },
      {
        label: "Seashell",
        correctSlot: null
      },
      {
        label: "Popcorn",
        correctSlot: null
      },
      {
        label: "Zoo Map",
        correctSlot: null
      },
      {
        label: "Sailboat",
        correctSlot: null
      }
    ]
  },
  hard: {
    title: "Green + Energy + Company",
    difficultyEstimate: 45,
    labels: {
      A: "Green",
      B: "Energy",
      C: "Company"
    },
    tiles: [
      {
        label: "Green Energy",
        correctSlot: "S1"
      },
      {
        label: "Green Giant",
        correctSlot: "S2"
      },
      {
        label: "ExxonMobil",
        correctSlot: "S3"
      },
      {
        label: "Tesla",
        correctSlot: "S4"
      },
      {
        label: "Grass Stain",
        correctSlot: null
      },
      {
        label: "Battery Pack",
        correctSlot: null
      },
      {
        label: "Corporate Logo",
        correctSlot: null
      },
      {
        label: "Wind Turbine",
        correctSlot: null
      }
    ]
  }
},
  {
  date: "2026-04-21",
  easy: {
    title: "Music + Movie + Animal",
    difficultyEstimate: 81,
    labels: {
      A: "Music",
      B: "Movie",
      C: "Animal"
    },
    tiles: [
      {
        label: "The Sound of Music",
        correctSlot: "S1"
      },
      {
        label: "Songbird",
        correctSlot: "S2"
      },
      {
        label: "Babe",
        correctSlot: "S3"
      },
      {
        label: "The Lion King",
        correctSlot: "S4"
      },
      {
        label: "Headphones",
        correctSlot: null
      },
      {
        label: "Popcorn",
        correctSlot: null
      },
      {
        label: "Goldfish",
        correctSlot: null
      },
      {
        label: "Microphone",
        correctSlot: null
      }
    ]
  },
  medium: {
    title: "TV Show + New York + Crime",
    difficultyEstimate: 60,
    labels: {
      A: "TV Show",
      B: "New York",
      C: "Crime"
    },
    tiles: [
      {
        label: "Seinfeld",
        correctSlot: "S1"
      },
      {
        label: "Breaking Bad",
        correctSlot: "S2"
      },
      {
        label: "Times Square Heist",
        correctSlot: "S3"
      },
      {
        label: "Only Murders in the Building",
        correctSlot: "S4"
      },
      {
        label: "Remote Control",
        correctSlot: null
      },
      {
        label: "Subway Token",
        correctSlot: null
      },
      {
        label: "Handcuffs",
        correctSlot: null
      },
      {
        label: "Laugh Track",
        correctSlot: null
      }
    ]
  },
  hard: {
    title: "1990s + Animated + Movie",
    difficultyEstimate: 42,
    labels: {
      A: "1990s",
      B: "Animated",
      C: "Movie"
    },
    tiles: [
      {
        label: "Animaniacs",
        correctSlot: "S1"
      },
      {
        label: "Titanic",
        correctSlot: "S2"
      },
      {
        label: "Frozen",
        correctSlot: "S3"
      },
      {
        label: "The Lion King",
        correctSlot: "S4"
      },
      {
        label: "Tamagotchi",
        correctSlot: null
      },
      {
        label: "Storyboard",
        correctSlot: null
      },
      {
        label: "Popcorn Tub",
        correctSlot: null
      },
      {
        label: "Dial-Up Modem",
        correctSlot: null
      }
    ]
  }
},
  {
    date: "2026-04-20",
    easy: {
      title: "Movie + Ocean + Creature",
      difficultyEstimate: 76,
      labels: { A: "Movie", B: "Ocean", C: "Creature" },
      tiles: [
        { label: "Titanic", correctSlot: "S1" },
        { label: "Shrek", correctSlot: "S2" },
        { label: "Hermit Crab", correctSlot: "S3" },
        { label: "Finding Nemo", correctSlot: "S4" },
        { label: "Movie Poster", correctSlot: null },
        { label: "Life Preserver", correctSlot: null },
        { label: "Mascot Head", correctSlot: null },
        { label: "Beach Chair", correctSlot: null }
      ]
    },
    medium: {
      title: "Musician + Texas + Guitar",
      difficultyEstimate: 61,
      labels: { A: "Musician", B: "Texas", C: "Guitar" },
      tiles: [
        { label: "Beyonce", correctSlot: "S1" },
        { label: "Prince", correctSlot: "S2" },
        { label: "Austin Guitar Shop", correctSlot: "S3" },
        { label: "Stevie Ray Vaughan", correctSlot: "S4" },
        { label: "Microphone", correctSlot: null },
        { label: "Cowboy Hat", correctSlot: null },
        { label: "Amplifier", correctSlot: null },
        { label: "Space Center", correctSlot: null }
      ]
    },
    hard: {
      title: "Actor + Doctor + Time Travel",
      difficultyEstimate: 43,
      labels: { A: "Actor", B: "Doctor", C: "Time Travel" },
      tiles: [
        { label: "Hugh Laurie", correctSlot: "S1" },
        { label: "Michael J. Fox", correctSlot: "S2" },
        { label: "TARDIS", correctSlot: "S3" },
        { label: "David Tennant", correctSlot: "S4" },
        { label: "Red Carpet", correctSlot: null },
        { label: "Lab Coat", correctSlot: null },
        { label: "Stopwatch", correctSlot: null },
        { label: "Script Notes", correctSlot: null }
      ]
    }
  },
  {
    date: "2026-04-19",
    easy: {
      title: "Movie + Space + Toy",
      difficultyEstimate: 78,
      labels: { A: "Movie", B: "Space", C: "Toy" },
      tiles: [
        { label: "Apollo 13", correctSlot: "S1" },
        { label: "Barbie", correctSlot: "S2" },
        { label: "Moon Rover", correctSlot: "S3" },
        { label: "Buzz Lightyear", correctSlot: "S4" },
        { label: "Popcorn", correctSlot: null },
        { label: "Moon Rock", correctSlot: null },
        { label: "Action Figure", correctSlot: null },
        { label: "Board Game", correctSlot: null }
      ]
    },
    medium: {
      title: "TV Show + Lawyer + Boston",
      difficultyEstimate: 59,
      labels: { A: "TV Show", B: "Lawyer", C: "Boston" },
      tiles: [
        { label: "The Good Wife", correctSlot: "S1" },
        { label: "Cheers", correctSlot: "S2" },
        { label: "Boston Bar Association", correctSlot: "S3" },
        { label: "Boston Legal", correctSlot: "S4" },
        { label: "Remote Control", correctSlot: null },
        { label: "Briefcase", correctSlot: null },
        { label: "Fenway Park", correctSlot: null },
        { label: "Clam Chowder", correctSlot: null }
      ]
    },
    hard: {
      title: "Book + Witch + British",
      difficultyEstimate: 44,
      labels: { A: "Book", B: "Witch", C: "British" },
      tiles: [
        { label: "Wicked", correctSlot: "S1" },
        { label: "Paddington", correctSlot: "S2" },
        { label: "Pendle Witches", correctSlot: "S3" },
        { label: "Harry Potter", correctSlot: "S4" },
        { label: "Bookmark", correctSlot: null },
        { label: "Cauldron", correctSlot: null },
        { label: "Big Ben", correctSlot: null },
        { label: "Teacup", correctSlot: null }
      ]
    }
  },
  {
    date: "2026-04-18",
    easy: {
      title: "Movie + Animal + Family",
      difficultyEstimate: 80,
      labels: { A: "Movie", B: "Animal", C: "Family" },
      tiles: [
        { label: "Jaws", correctSlot: "S1" },
        { label: "Toy Story", correctSlot: "S2" },
        { label: "Zoo Trip", correctSlot: "S3" },
        { label: "The Lion King", correctSlot: "S4" },
        { label: "Popcorn", correctSlot: null },
        { label: "Goldfish", correctSlot: null },
        { label: "Family Photo", correctSlot: null },
        { label: "Movie Ticket", correctSlot: null }
      ]
    },
    medium: {
      title: "Movie + New York + Comedy",
      difficultyEstimate: 62,
      labels: { A: "Movie", B: "New York", C: "Comedy" },
      tiles: [
        { label: "King Kong", correctSlot: "S1" },
        { label: "Bridesmaids", correctSlot: "S2" },
        { label: "Comedy Cellar", correctSlot: "S3" },
        { label: "Ghostbusters", correctSlot: "S4" },
        { label: "Taxi Cab", correctSlot: null },
        { label: "Popcorn Tub", correctSlot: null },
        { label: "Laugh Track", correctSlot: null },
        { label: "Empire State", correctSlot: null }
      ]
    },
    hard: {
      title: "Movie + 1990s + Crime",
      difficultyEstimate: 41,
      labels: { A: "Movie", B: "1990s", C: "Crime" },
      tiles: [
        { label: "Titanic", correctSlot: "S1" },
        { label: "The Godfather", correctSlot: "S2" },
        { label: "O.J. Trial", correctSlot: "S3" },
        { label: "Pulp Fiction", correctSlot: "S4" },
        { label: "Dial-Up Modem", correctSlot: null },
        { label: "Courtroom", correctSlot: null },
        { label: "Red Carpet", correctSlot: null },
        { label: "Beeper", correctSlot: null }
      ]
    }
  },
  {
    date: "2026-04-17",
    easy: {
      title: "TV Show + New York + Comedy",
      difficultyEstimate: 74,
      labels: { A: "TV Show", B: "New York", C: "Comedy" },
      tiles: [
        { label: "Gossip Girl", correctSlot: "S1" },
        { label: "The Office", correctSlot: "S2" },
        { label: "Stand-Up Club", correctSlot: "S3" },
        { label: "Seinfeld", correctSlot: "S4" },
        { label: "Central Park", correctSlot: null },
        { label: "Microphone", correctSlot: null },
        { label: "Remote Control", correctSlot: null },
        { label: "Drama Class", correctSlot: null }
      ]
    },
    medium: {
      title: "2010s + Streaming + TV Show",
      difficultyEstimate: 58,
      labels: { A: "2010s", B: "Streaming", C: "TV Show" },
      tiles: [
        { label: "Netflix Original", correctSlot: "S1" },
        { label: "Game of Thrones", correctSlot: "S2" },
        { label: "Hulu Series", correctSlot: "S3" },
        { label: "Stranger Things", correctSlot: "S4" },
        { label: "DVR", correctSlot: null },
        { label: "Smartphone", correctSlot: null },
        { label: "Red Carpet", correctSlot: null },
        { label: "Channel Guide", correctSlot: null }
      ]
    },
    hard: {
      title: "TV Show + 2010s + Political",
      difficultyEstimate: 38,
      labels: { A: "TV Show", B: "2010s", C: "Political" },
      tiles: [
        { label: "Breaking Bad", correctSlot: "S1" },
        { label: "The West Wing", correctSlot: "S2" },
        { label: "Brexit", correctSlot: "S3" },
        { label: "House of Cards", correctSlot: "S4" },
        { label: "Campaign Sign", correctSlot: null },
        { label: "Netflix Queue", correctSlot: null },
        { label: "Oval Office", correctSlot: null },
        { label: "Reality Show", correctSlot: null }
      ]
    }
  },
  {
    date: "2026-04-16",
    easy: {
      title: "Country + Island + Vacation",
      difficultyEstimate: 78,
      labels: { A: "Country", B: "Island", C: "Vacation" },
      tiles: [
        { label: "Iceland", correctSlot: "S1" },
        { label: "Mexico", correctSlot: "S2" },
        { label: "Beach Resort", correctSlot: "S3" },
        { label: "Jamaica", correctSlot: "S4" },
        { label: "Atlas", correctSlot: null },
        { label: "Suitcase", correctSlot: null },
        { label: "Peninsula", correctSlot: null },
        { label: "Airport", correctSlot: null }
      ]
    },
    medium: {
      title: "Desert + City + Famous",
      difficultyEstimate: 65,
      labels: { A: "Desert", B: "City", C: "Famous" },
      tiles: [
        { label: "Phoenix", correctSlot: "S1" },
        { label: "Sahara", correctSlot: "S2" },
        { label: "Hollywood", correctSlot: "S3" },
        { label: "Las Vegas", correctSlot: "S4" },
        { label: "Cactus", correctSlot: null },
        { label: "Subway Map", correctSlot: null },
        { label: "Postcard", correctSlot: null },
        { label: "Sandcastle", correctSlot: null }
      ]
    },
    hard: {
      title: "Island + Prison + Movie",
      difficultyEstimate: 40,
      labels: { A: "Island", B: "Prison", C: "Movie" },
      tiles: [
        { label: "Alcatraz", correctSlot: "S1" },
        { label: "Shutter Island", correctSlot: "S2" },
        { label: "The Shawshank Redemption", correctSlot: "S3" },
        { label: "Escape from Alcatraz", correctSlot: "S4" },
        { label: "Treasure Map", correctSlot: null },
        { label: "Jail Cell", correctSlot: null },
        { label: "Hawaii", correctSlot: null },
        { label: "Movie Ticket", correctSlot: null }
      ]
    }
  },
  {
    date: "2026-04-15",
    easy: {
      title: "Toy + Vehicle + Movie",
      difficultyEstimate: 80,
      labels: { A: "Toy", B: "Vehicle", C: "Movie" },
      tiles: [
        { label: "Hot Wheels", correctSlot: "S1" },
        { label: "Barbie", correctSlot: "S2" },
        { label: "Batmobile", correctSlot: "S3" },
        { label: "Transformers", correctSlot: "S4" },
        { label: "Dollhouse", correctSlot: null },
        { label: "Bicycle", correctSlot: null },
        { label: "Popcorn", correctSlot: null },
        { label: "Board Game", correctSlot: null }
      ]
    },
    medium: {
      title: "Toy + Cartoon + Bear",
      difficultyEstimate: 61,
      labels: { A: "Toy", B: "Cartoon", C: "Bear" },
      tiles: [
        { label: "Mickey Mouse Plush", correctSlot: "S1" },
        { label: "Teddy Bear", correctSlot: "S2" },
        { label: "Yogi Bear", correctSlot: "S3" },
        { label: "Care Bears", correctSlot: "S4" },
        { label: "Robot", correctSlot: null },
        { label: "Dollhouse", correctSlot: null },
        { label: "Race Car", correctSlot: null },
        { label: "Crayon", correctSlot: null }
      ]
    },
    hard: {
      title: "Toy + Movie + Soldier",
      difficultyEstimate: 42,
      labels: { A: "Toy", B: "Movie", C: "Soldier" },
      tiles: [
        { label: "Toy Story", correctSlot: "S1" },
        { label: "G.I. Joe", correctSlot: "S2" },
        { label: "Saving Private Ryan", correctSlot: "S3" },
        { label: "Small Soldiers", correctSlot: "S4" },
        { label: "Barbie", correctSlot: null },
        { label: "Army Helmet", correctSlot: null },
        { label: "Cinema Ticket", correctSlot: null },
        { label: "Nerf Gun", correctSlot: null }
      ]
    }
  },
  {
    date: "2026-04-14",
    easy: {
      title: "1980s + Music + Movie",
      difficultyEstimate: 77,
      labels: { A: "1980s", B: "Music", C: "Movie" },
      tiles: [
        { label: "MTV", correctSlot: "S1" },
        { label: "The Breakfast Club", correctSlot: "S2" },
        { label: "Soundtrack", correctSlot: "S3" },
        { label: "Footloose", correctSlot: "S4" },
        { label: "Leg Warmers", correctSlot: null },
        { label: "Director's Chair", correctSlot: null },
        { label: "Guitar Pick", correctSlot: null },
        { label: "Popcorn Tub", correctSlot: null }
      ]
    },
    medium: {
      title: "1980s + Toy + Cartoon",
      difficultyEstimate: 58,
      labels: { A: "1980s", B: "Toy", C: "Cartoon" },
      tiles: [
        { label: "Cabbage Patch Kid", correctSlot: "S1" },
        { label: "The Smurfs", correctSlot: "S2" },
        { label: "Mickey Mouse Plush", correctSlot: "S3" },
        { label: "He-Man", correctSlot: "S4" },
        { label: "VHS Tape", correctSlot: null },
        { label: "Yo-Yo", correctSlot: null },
        { label: "Comic Strip", correctSlot: null },
        { label: "Crayon Box", correctSlot: null }
      ]
    },
    hard: {
      title: "1980s + Sci-Fi + Sequel",
      difficultyEstimate: 39,
      labels: { A: "1980s", B: "Sci-Fi", C: "Sequel" },
      tiles: [
        { label: "Blade Runner", correctSlot: "S1" },
        { label: "Rocky III", correctSlot: "S2" },
        { label: "Terminator 2", correctSlot: "S3" },
        { label: "Return of the Jedi", correctSlot: "S4" },
        { label: "Rubik's Cube", correctSlot: null },
        { label: "Boxing Glove", correctSlot: null },
        { label: "Laser Tag", correctSlot: null },
        { label: "Movie Poster", correctSlot: null }
      ]
    }
  },  {
    date: "2026-04-13",
    easy: {
      title: "Artisan + Metal + Fire",
      difficultyEstimate: 70,
      labels: { A: "Artisan", B: "Metal", C: "Fire" },
      tiles: [
        { label: "Machinist", correctSlot: "S1" },
        { label: "Glassblower", correctSlot: "S2" },
        { label: "Forging", correctSlot: "S3" },
        { label: "Blacksmith", correctSlot: "S4" },
        { label: "Pottery Wheel", correctSlot: null },
        { label: "Steel Beam", correctSlot: null },
        { label: "Campfire", correctSlot: null },
        { label: "Wood Chisel", correctSlot: null }
      ]
    },
    hard: {
      title: "Mobster + Movie + 1920s",
      difficultyEstimate: 44,
      labels: { A: "Mobster", B: "Movie", C: "1920s" },
      tiles: [
        { label: "The Godfather", correctSlot: "S1" },
        { label: "Bootlegger", correctSlot: "S2" },
        { label: "The Jazz Singer", correctSlot: "S3" },
        { label: "The Untouchables", correctSlot: "S4" },
        { label: "Tommy Gun", correctSlot: null },
        { label: "Flapper Dress", correctSlot: null },
        { label: "Popcorn", correctSlot: null },
        { label: "Cocktail Shaker", correctSlot: null }
      ]
    }
  },
  {
    date: "2026-04-12",
    easy: {
      title: "Golf + Sunday + Spring",
      difficultyEstimate: 71,
      labels: { A: "Golf", B: "Sunday", C: "Spring" },
      tiles: [
        { label: "Sunday Tee Time", correctSlot: "S1" },
        { label: "Spring Golf Trip", correctSlot: "S2" },
        { label: "Easter Sunday", correctSlot: "S3" },
        { label: "The Masters", correctSlot: "S4" },
        { label: "Scorecard", correctSlot: null },
        { label: "Clubhouse", correctSlot: null },
        { label: "Brunch", correctSlot: null },
        { label: "Tulip", correctSlot: null }
      ]
    },
    hard: {
      title: "Ireland + Pub + Celebration",
      difficultyEstimate: 48,
      labels: { A: "Ireland", B: "Pub", C: "Celebration" },
      tiles: [
        { label: "Guinness", correctSlot: "S1" },
        { label: "St. Patrick's Parade", correctSlot: "S2" },
        { label: "Round of Drinks", correctSlot: "S3" },
        { label: "Temple Bar", correctSlot: "S4" },
        { label: "Shamrock", correctSlot: null },
        { label: "Bartender", correctSlot: null },
        { label: "Birthday Cake", correctSlot: null },
        { label: "Whiskey Glass", correctSlot: null }
      ]
    }
  },
  {
    date: "2026-04-11",
    easy: {
      title: "Music + Protest + 1960s",
      difficultyEstimate: 72,
      labels: { A: "Music", B: "Protest", C: "1960s" },
      tiles: [
        { label: "Protest Anthem", correctSlot: "S1" },
        { label: "The Beatles", correctSlot: "S2" },
        { label: "Civil Rights Movement", correctSlot: "S3" },
        { label: "Bob Dylan", correctSlot: "S4" },
        { label: "Vinyl Record", correctSlot: null },
        { label: "Peace Necklace", correctSlot: null },
        { label: "Bell Bottoms", correctSlot: null },
        { label: "Television Set", correctSlot: null }
      ]
    },
    hard: {
      title: "Buddy Movie + Crime + Comedy",
      difficultyEstimate: 46,
      labels: { A: "Buddy Movie", B: "Crime", C: "Comedy" },
      tiles: [
        { label: "Lethal Weapon", correctSlot: "S1" },
        { label: "Wayne's World", correctSlot: "S2" },
        { label: "Fargo", correctSlot: "S3" },
        { label: "Rush Hour", correctSlot: "S4" },
        { label: "Top Gun", correctSlot: null },
        { label: "Pulp Fiction", correctSlot: null },
        { label: "The Godfather", correctSlot: null },
        { label: "Pretty Woman", correctSlot: null }
      ]
    }
  },
  {
    date: "2026-04-10",
    easy: {
      title: "Dance + Music + 1970s",
      difficultyEstimate: 75,
      labels: { A: "Dance", B: "Music", C: "1970s" },
      tiles: [
        { label: "Dance Floor", correctSlot: "S1" },
        { label: "Disco Ball", correctSlot: "S2" },
        { label: "Bee Gees", correctSlot: "S3" },
        { label: "Saturday Night Fever", correctSlot: "S4" },
        { label: "Cassette Tape", correctSlot: null },
        { label: "Jukebox", correctSlot: null },
        { label: "Vinyl Record", correctSlot: null },
        { label: "Lava Lamp", correctSlot: null }
      ]
    },
    hard: {
      title: "World War I + World War II + Technology",
      difficultyEstimate: 45,
      labels: { A: "World War I", B: "World War II", C: "Technology" },
      tiles: [
        { label: "Allied Powers", correctSlot: "S1" },
        { label: "Acoustic Locators", correctSlot: "S2" },
        { label: "Radar", correctSlot: "S3" },
        { label: "Tank", correctSlot: "S4" },
        { label: "Trench Coat", correctSlot: null },
        { label: "Victory Medal", correctSlot: null },
        { label: "Walnut", correctSlot: null },
        { label: "Periscope", correctSlot: null }
      ]
    }
  },
  {
    date: "2026-04-09",
    easy: {
      title: "Middle East + Tourism + Structure",
      difficultyEstimate: 73,
      labels: { A: "Middle East", B: "Tourism", C: "Structure" },
      tiles: [
        { label: "Dubai Tour", correctSlot: "S1" },
        { label: "Oil Refinery", correctSlot: "S2" },
        { label: "Observation Deck", correctSlot: "S3" },
        { label: "Petra", correctSlot: "S4" },
        { label: "Oasis", correctSlot: null },
        { label: "Luggage", correctSlot: null },
        { label: "Blueprint", correctSlot: null },
        { label: "Sand Dune", correctSlot: null }
      ]
    },
    hard: {
      title: "Space + Cold War + America",
      difficultyEstimate: 42,
      labels: { A: "Space", B: "Cold War", C: "America" },
      tiles: [
        { label: "Sputnik", correctSlot: "S1" },
        { label: "SpaceX", correctSlot: "S2" },
        { label: "Berlin Wall", correctSlot: "S3" },
        { label: "Apollo 11 Moon Landing", correctSlot: "S4" },
        { label: "Launch Pad", correctSlot: null },
        { label: "Iron Curtain", correctSlot: null },
        { label: "Stars and Stripes", correctSlot: null },
        { label: "Space Suit", correctSlot: null }
      ]
    }
  },
  {
    date: "2026-04-08",
    easy: {
      title: "College + Party + Spring",
      difficultyEstimate: 78,
      labels: { A: "College", B: "Party", C: "Spring" },
      tiles: [
        { label: "Frat House", correctSlot: "S1" },
        { label: "Spring Finals", correctSlot: "S2" },
        { label: "Spring Fling", correctSlot: "S3" },
        { label: "Spring Break", correctSlot: "S4" },
        { label: "Textbook", correctSlot: null },
        { label: "Solo Cup", correctSlot: null },
        { label: "Backpack", correctSlot: null },
        { label: "Tulip", correctSlot: null }
      ]
    },
    hard: {
      title: "Pop Culture + Social Media + Trend",
      difficultyEstimate: 43,
      labels: { A: "Pop Culture", B: "Social Media", C: "Trend" },
      tiles: [
        { label: "Celebrity Post", correctSlot: "S1" },
        { label: "Barbiecore", correctSlot: "S2" },
        { label: "Hashtag", correctSlot: "S3" },
        { label: "TikTok", correctSlot: "S4" },
        { label: "Selfie", correctSlot: null },
        { label: "Celebrity Gossip", correctSlot: null },
        { label: "Neon", correctSlot: null },
        { label: "Blue Check", correctSlot: null }
      ]
    }
  },
  {
    date: "2026-04-07",
    easy: {
      title: "Exercise + Technology + Home",
      difficultyEstimate: 81,
      labels: { A: "Exercise", B: "Technology", C: "Home" },
      tiles: [
        { label: "Fitness Tracker", correctSlot: "S1" },
        { label: "Home Gym", correctSlot: "S2" },
        { label: "Smart Speaker", correctSlot: "S3" },
        { label: "Peloton", correctSlot: "S4" },
        { label: "Yoga Mat", correctSlot: null },
        { label: "Laptop", correctSlot: null },
        { label: "Couch", correctSlot: null },
        { label: "Air Fryer", correctSlot: null }
      ]
    },
    hard: {
      title: "1990s + Movie + Romance",
      difficultyEstimate: 48,
      labels: { A: "1990s", B: "Movie", C: "Romance" },
      tiles: [
        { label: "Fight Club", correctSlot: "S1" },
        { label: "JFK Jr. and Carolyn Bessette", correctSlot: "S2" },
        { label: "The Notebook", correctSlot: "S3" },
        { label: "Cruel Intentions", correctSlot: "S4" },
        { label: "Bennifer", correctSlot: null },
        { label: "Brangelina", correctSlot: null },
        { label: "Y2K", correctSlot: null },
        { label: "Love Letter", correctSlot: null }
      ]
    }
  },
  {
    date: "2026-04-06",
    easy: {
      title: "Russia + City + Landmark",
      difficultyEstimate: 77,
      labels: { A: "Russia", B: "City", C: "Landmark" },
      tiles: [
        { label: "Saint Petersburg", correctSlot: "S1" },
        { label: "Volcanoes of Kamchatka", correctSlot: "S2" },
        { label: "Space Needle", correctSlot: "S3" },
        { label: "Kremlin", correctSlot: "S4" },
        { label: "Siberia", correctSlot: null },
        { label: "Skyline", correctSlot: null },
        { label: "Passport", correctSlot: null },
        { label: "Czar", correctSlot: null }
      ]
    },
    hard: {
      title: "1980s + Fads + Toys",
      difficultyEstimate: 52,
      labels: { A: "1980s", B: "Fads", C: "Toys" },
      tiles: [
        { label: "Moonwalk", correctSlot: "S1" },
        { label: "Speak & Spell", correctSlot: "S2" },
        { label: "Fidget Spinner", correctSlot: "S3" },
        { label: "Rubik's Cube", correctSlot: "S4" },
        { label: "Boom Box", correctSlot: null },
        { label: "Yo-Yo", correctSlot: null },
        { label: "Neon", correctSlot: null },
        { label: "Action Figure", correctSlot: null }
      ]
    }
  },
  {
    date: "2026-04-05",
    easy: {
      title: "Animal + Ocean + Danger",
      difficultyEstimate: 82,
      labels: { A: "Animal", B: "Ocean", C: "Danger" },
      tiles: [
        { label: "🐬", revealLabel: "Dolphin", correctSlot: "S1" },
        { label: "🦂", revealLabel: "Scorpion", correctSlot: "S2" },
        { label: "🌊⚠️", revealLabel: "Rip Current", correctSlot: "S3" },
        { label: "🦈", revealLabel: "Shark", correctSlot: "S4" },
        { label: "🐚", revealLabel: "Seashell", correctSlot: null },
        { label: "⛵", revealLabel: "Sailboat", correctSlot: null },
        { label: "🐢", revealLabel: "Turtle", correctSlot: null },
        { label: "🛟", revealLabel: "Life Ring", correctSlot: null }
      ]
    },
    hard: {
      title: "Night + Travel + City",
      difficultyEstimate: 53,
      labels: { A: "Night", B: "Travel", C: "City" },
      tiles: [
        { label: "🌙🚆", revealLabel: "Midnight Express", correctSlot: "S1" },
        { label: "🌃✨", revealLabel: "City Lights", correctSlot: "S2" },
        { label: "🚇🗺️", revealLabel: "Metro Map", correctSlot: "S3" },
        { label: "😴✈️🗽", revealLabel: "Red-Eye to New York", correctSlot: "S4" },
        { label: "🍸🌙", revealLabel: "Nightcap", correctSlot: null },
        { label: "🧳🏨", revealLabel: "Hotel Stay", correctSlot: null },
        { label: "🕰️🌆", revealLabel: "Twilight", correctSlot: null },
        { label: "🚕💵", revealLabel: "Cab Fare", correctSlot: null }
      ]
    }
  },
  {
    date: "2026-04-04",
    easy: {
      title: "Movie + Famous People + California",
      difficultyEstimate: 78,
      labels: { A: "Movie", B: "Famous People", C: "California" },
      tiles: [
        { label: "Tom Cruise", correctSlot: "S1" },
        { label: "Hollywood", correctSlot: "S2" },
        { label: "Kardashian", correctSlot: "S3" },
        { label: "Arnold Schwarzenegger", correctSlot: "S4" },
        { label: "Casablanca", correctSlot: null },
        { label: "Jerry Seinfeld", correctSlot: null },
        { label: "Redwood Forest", correctSlot: null },
        { label: "Frank Sinatra", correctSlot: null }
      ]
    },
    hard: {
      title: "Sports + Destination + Landmark",
      difficultyEstimate: 56,
      labels: { A: "Sports", B: "Destination", C: "Landmark" },
      tiles: [
        { label: "Aspen", correctSlot: "S1" },
        { label: "Wrigley Field", correctSlot: "S2" },
        { label: "Golden Gate Bridge", correctSlot: "S3" },
        { label: "Pebble Beach", correctSlot: "S4" },
        { label: "Skiing", correctSlot: null },
        { label: "Cancun", correctSlot: null },
        { label: "Monument", correctSlot: null },
        { label: "Napa Valley", correctSlot: null }
      ]
    }
  },
  {
    date: "2026-04-03",
    easy: {
      title: "Movie + Travel + Time",
      difficultyEstimate: 83,
      labels: { A: "Movie", B: "Travel", C: "Time" },
      tiles: [
        { label: "✈️🚆🚗", revealLabel: "Planes, Trains and Automobiles", correctSlot: "S1" },
        { label: "🦫⏰🔁", revealLabel: "Groundhog Day", correctSlot: "S2" },
        { label: "✈️😵‍💫", revealLabel: "Jet Lag", correctSlot: "S3" },
        { label: "🌍✈️8️⃣0️⃣", revealLabel: "Around the World in 80 Days", correctSlot: "S4" },
        { label: "🍿🎥", revealLabel: "Movie Night", correctSlot: null },
        { label: "🧳🛂", revealLabel: "Passport Control", correctSlot: null },
        { label: "⌛🕰️", revealLabel: "Timepiece", correctSlot: null },
        { label: "🚉🎫", revealLabel: "Train Ticket", correctSlot: null }
      ]
    },
    hard: {
      title: "Science + People + Film",
      difficultyEstimate: 48,
      labels: { A: "Science", B: "People", C: "Film" },
      tiles: [
        { label: "Nikola Tesla", correctSlot: "S1" },
        { label: "Interstellar", correctSlot: "S2" },
        { label: "Tilda Swinton", correctSlot: "S3" },
        { label: "Oppenheimer", correctSlot: "S4" },
        { label: "Robert F. Kennedy Jr.", correctSlot: null },
        { label: "Sundance", correctSlot: null },
        { label: "Experiment", correctSlot: null },
        { label: "Michael Jordan", correctSlot: null }
      ]
    }
  },
  {
    date: "2026-04-02",
    easy: {
      title: "Animal + Fiction + Classic",
      difficultyEstimate: 71,
      labels: { A: "Animal", B: "Fiction", C: "Classic" },
      tiles: [
        { label: "War Horse", correctSlot: "S1" },
        { label: "Seabiscuit", correctSlot: "S2" },
        { label: "The Lone Ranger", correctSlot: "S3" },
        { label: "The Black Stallion", correctSlot: "S4" },
        { label: "Stallion", correctSlot: null },
        { label: "Storybook", correctSlot: null },
        { label: "Timeless", correctSlot: null },
        { label: "Colt", correctSlot: null }
      ]
    },
    hard: {
      title: "Mystery + Mansion + Dark",
      difficultyEstimate: 44,
      labels: { A: "Mystery", B: "Mansion", C: "Dark" },
      tiles: [
        { label: "Knives Out", correctSlot: "S1" },
        { label: "Game Night", correctSlot: "S2" },
        { label: "The Haunted Mansion", correctSlot: "S3" },
        { label: "Clue", correctSlot: "S4" },
        { label: "The Nice Guys", correctSlot: null },
        { label: "Downton Abbey", correctSlot: null },
        { label: "The Lost Boys", correctSlot: null },
        { label: "Before Sunrise", correctSlot: null }
      ]
    }
  },
  {
    date: "2026-03-28",
    easy: {
      title: "Chicago + Pizza + Chain",
      difficultyEstimate: 86,
      labels: { A: "Chicago", B: "Pizza", C: "Chain" },
      tiles: [
        { label: "Deep Dish", correctSlot: "S1" },
        { label: "Portillo's", correctSlot: "S2" },
        { label: "Domino's", correctSlot: "S3" },
        { label: "Giordano's", correctSlot: "S4" },
        { label: "Wrigley Field", correctSlot: null },
        { label: "Ketchup", correctSlot: null },
        { label: "Waiter", correctSlot: null },
        { label: "Food Court", correctSlot: null }
      ]
    },
    hard: {
      title: "Party + City + Night",
      difficultyEstimate: 58,
      labels: { A: "Party", B: "City", C: "Night" },
      tiles: [
        { label: "Block Party", correctSlot: "S1" },
        { label: "Rave", correctSlot: "S2" },
        { label: "Nightlife", correctSlot: "S3" },
        { label: "Nightclub District", correctSlot: "S4" },
        { label: "Taxi", correctSlot: null },
        { label: "Champagne", correctSlot: null },
        { label: "Moonlight", correctSlot: null },
        { label: "Skyscraper", correctSlot: null }
      ]
    }
  },
  {
    date: "2026-03-27",
    easy: {
      title: "School + Spring + Sports",
      difficultyEstimate: 84,
      labels: { A: "School", B: "Spring", C: "Sports" },
      tiles: [
        { label: "Spring Break", correctSlot: "S1" },
        { label: "Hockey Team", correctSlot: "S2" },
        { label: "Opening Day", correctSlot: "S3" },
        { label: "Field Day", correctSlot: "S4" },
        { label: "Report Card", correctSlot: null },
        { label: "Tulip", correctSlot: null },
        { label: "Baseball Cap", correctSlot: null },
        { label: "Playground", correctSlot: null }
      ]
    },
    hard: {
      title: "Weather + Event + Sports",
      difficultyEstimate: 47,
      labels: { A: "Weather", B: "Event", C: "Sports" },
      tiles: [
        { label: "Hurricane", correctSlot: "S1" },
        { label: "Rain Delay", correctSlot: "S2" },
        { label: "Super Bowl", correctSlot: "S3" },
        { label: "Snow Bowl", correctSlot: "S4" },
        { label: "Forecast", correctSlot: null },
        { label: "Whistle", correctSlot: null },
        { label: "Parade", correctSlot: null },
        { label: "Umbrella", correctSlot: null }
      ]
    }
  },
  {
    date: "2026-03-26",
    easy: {
      title: "Sitcom + New York + Romance",
      difficultyEstimate: 81,
      labels: { A: "Sitcom", B: "New York", C: "Romance" },
      tiles: [
        { label: "Seinfeld", correctSlot: "S1" },
        { label: "Dharma & Greg", correctSlot: "S2" },
        { label: "You've Got Mail", correctSlot: "S3" },
        { label: "Mad About You", correctSlot: "S4" },
        { label: "Full House", correctSlot: null },
        { label: "Central Park", correctSlot: null },
        { label: "The Notebook", correctSlot: null },
        { label: "Cheers", correctSlot: null }
      ]
    },
    hard: {
      title: "Movie + Romance + L.A.",
      difficultyEstimate: 55,
      labels: { A: "Movie", B: "Romance", C: "L.A." },
      tiles: [
        { label: "The Notebook", correctSlot: "S1" },
        { label: "Die Hard", correctSlot: "S2" },
        { label: "New Girl", correctSlot: "S3" },
        { label: "Pretty Woman", correctSlot: "S4" },
        { label: "Popcorn", correctSlot: null },
        { label: "Cupid", correctSlot: null },
        { label: "Hollywood Sign", correctSlot: null },
        { label: "Friends", correctSlot: null }
      ]
    }
  },
  {
    date: "2026-03-25",
    easy: {
      title: "Spring + Music + Festival",
      difficultyEstimate: 79,
      labels: { A: "Spring", B: "Music", C: "Festival" },
      tiles: [
        { label: "Spring Recital", correctSlot: "S1" },
        { label: "Cherry-Blossom Festival", correctSlot: "S2" },
        { label: "Lolla-palooza", correctSlot: "S3" },
        { label: "Coachella", correctSlot: "S4" },
        { label: "Tulip", correctSlot: null },
        { label: "Guitar Pick", correctSlot: null },
        { label: "Food Truck", correctSlot: null },
        { label: "Maypole", correctSlot: null }
      ]
    },
    hard: {
      title: "Film + Festival + Europe",
      difficultyEstimate: 51,
      labels: { A: "Film", B: "Festival", C: "Europe" },
      tiles: [
        { label: "Sundance", correctSlot: "S1" },
        { label: "Italian Cinema", correctSlot: "S2" },
        { label: "Oktoberfest", correctSlot: "S3" },
        { label: "Cannes", correctSlot: "S4" },
        { label: "Popcorn", correctSlot: null },
        { label: "Passport", correctSlot: null },
        { label: "Parade Float", correctSlot: null },
        { label: "Broadway", correctSlot: null }
      ]
    }
  },
  {
    date: "2026-04-01",
    easy: {
      title: "Prank + Surprise + Sound",
      difficultyEstimate: 74,
      labels: { A: "Prank", B: "Surprise", C: "Sound" },
      tiles: [
        { label: "Jump Scare", correctSlot: "S1" },
        { label: "Whoopee Cushion", correctSlot: "S2" },
        { label: "Party Popper", correctSlot: "S3" },
        { label: "Air Horn", correctSlot: "S4" },
        { label: "Doorbell", correctSlot: null },
        { label: "Confetti", correctSlot: null },
        { label: "Banana Peel", correctSlot: null },
        { label: "Glitter", correctSlot: null }
      ]
    },
    hard: {
      title: "Prank + Message + Technology",
      difficultyEstimate: 39,
      labels: { A: "Prank", B: "Message", C: "Technology" },
      tiles: [
        { label: "Fake Love Letter", correctSlot: "S1" },
        { label: "Deepfake", correctSlot: "S2" },
        { label: "Push Notification", correctSlot: "S3" },
        { label: "Rickroll", correctSlot: "S4" },
        { label: "Screenshot", correctSlot: null },
        { label: "Spam Folder", correctSlot: null },
        { label: "Webcam", correctSlot: null },
        { label: "Airplane Mode", correctSlot: null }
      ]
    }
  },
  {
    date: "2026-03-31",
    easy: {
      title: "Desert + Hotel + Night",
      difficultyEstimate: 76,
      labels: { A: "Desert", B: "Hotel", C: "Night" },
      tiles: [
        { label: "Arizona Biltmore", correctSlot: "S1" },
        { label: "Moonlit Mesa", correctSlot: "S2" },
        { label: "Late Check-In", correctSlot: "S3" },
        { label: "Las Vegas", correctSlot: "S4" },
        { label: "Cactus", correctSlot: null },
        { label: "Lobby", correctSlot: null },
        { label: "Moonlight", correctSlot: null },
        { label: "Mini Bar", correctSlot: null }
      ]
    },
    hard: {
      title: "80s Movie + Sci-Fi + Adventure",
      difficultyEstimate: 44,
      labels: { A: "80s Movie", B: "Sci-Fi", C: "Adventure" },
      tiles: [
        { label: "Blade Runner", correctSlot: "S1" },
        { label: "Romancing the Stone", correctSlot: "S2" },
        { label: "Avatar", correctSlot: "S3" },
        { label: "Flight of the Navigator", correctSlot: "S4" },
        { label: "Wall Street", correctSlot: null },
        { label: "Arrival", correctSlot: null },
        { label: "The Revenant", correctSlot: null },
        { label: "Casablanca", correctSlot: null }
      ]
    }
  },
  {
    date: "2026-03-30",
    easy: {
      title: "Light + Book + Travel",
      difficultyEstimate: 72,
      labels: { A: "Light", B: "Book", C: "Travel" },
      tiles: [
        { label: "Book Light", correctSlot: "S1" },
        { label: "Carry On Only", correctSlot: "S2" },
        { label: "Guidebook", correctSlot: "S3" },
        { label: "Kindle", correctSlot: "S4" },
        { label: "Flashlight", correctSlot: null },
        { label: "Passport", correctSlot: null },
        { label: "Paperback", correctSlot: null },
        { label: "Boarding Gate", correctSlot: null }
      ]
    },
    hard: {
      title: "Pitch + Court + Match",
      difficultyEstimate: 34,
      labels: { A: "Pitch", B: "Court", C: "Match" },
      tiles: [
        { label: "Pickup Line", correctSlot: "S1" },
        { label: "Dating Profile", correctSlot: "S2" },
        { label: "Speed Dating", correctSlot: "S3" },
        { label: "Tinder", correctSlot: "S4" },
        { label: "Microphone", correctSlot: null },
        { label: "Jury", correctSlot: null },
        { label: "Matchstick", correctSlot: null },
        { label: "Love Letter", correctSlot: null }
      ]
    }
  },
  {
    date: "2026-03-29",
    easy: {
      title: "U.S. History + President + Monument",
      difficultyEstimate: 79,
      labels: { A: "U.S. History", B: "President", C: "Monument" },
      tiles: [
        { label: "Abraham Lincoln", correctSlot: "S1" },
        { label: "Bunker Hill Monument", correctSlot: "S2" },
        { label: "Mount Rushmore", correctSlot: "S3" },
        { label: "Jefferson Memorial", correctSlot: "S4" },
        { label: "Paul Revere", correctSlot: null },
        { label: "Capitol Building", correctSlot: null },
        { label: "Marble Statue", correctSlot: null },
        { label: "Oval Office", correctSlot: null }
      ]
    },
    hard: {
      title: "China + City + Landmark",
      difficultyEstimate: 41,
      labels: { A: "China", B: "City", C: "Landmark" },
      tiles: [
        { label: "Shenzhen", correctSlot: "S1" },
        { label: "Terracotta Army", correctSlot: "S2" },
        { label: "Space Needle", correctSlot: "S3" },
        { label: "Forbidden City", correctSlot: "S4" },
        { label: "Silk Road", correctSlot: null },
        { label: "Jade Palace", correctSlot: null },
        { label: "Night Market", correctSlot: null },
        { label: "Porcelain Vase", correctSlot: null }
      ]
    }
  },
  {
    date: "2026-03-24",
    easy: {
      title: "Animal + Fictional Character + Nintendo",
      difficultyEstimate: 83,
      labels: { A: "Animal", B: "Fictional Character", C: "Nintendo" },
      tiles: [
        { label: "Garfield", correctSlot: "S1" },
        { label: "Nintendogs", correctSlot: "S2" },
        { label: "Mario", correctSlot: "S3" },
        { label: "Yoshi", correctSlot: "S4" },
        { label: "Goldfish", correctSlot: null },
        { label: "Elsa", correctSlot: null },
        { label: "Game Boy", correctSlot: null },
        { label: "Lightning McQueen", correctSlot: null }
      ]
    },
    hard: {
      title: "Name + Place Name + Fiction",
      difficultyEstimate: 49,
      labels: { A: "Name", B: "Place Name", C: "Fiction" },
      tiles: [
        { label: "Madison", correctSlot: "S1" },
        { label: "Sherlock Holmes", correctSlot: "S2" },
        { label: "West Egg", correctSlot: "S3" },
        { label: "Dallas", correctSlot: "S4" },
        { label: "Notebook", correctSlot: null },
        { label: "Taxi", correctSlot: null },
        { label: "Biography", correctSlot: null },
        { label: "Broadway", correctSlot: null }
      ]
    }
  },
  {
    date: "2026-03-23",
    easy: {
      title: "Home Amenities + Recreation + Basement",
      difficultyEstimate: 86,
      labels: { A: "Home Amenities", B: "Recreation", C: "Basement" },
      tiles: [
        { label: "Basketball Hoop", correctSlot: "S1" },
        { label: "Dehumidifier", correctSlot: "S2" },
        { label: "Ping Pong Match", correctSlot: "S3" },
        { label: "Game Room", correctSlot: "S4" },
        { label: "Garden Hose", correctSlot: null },
        { label: "Bookshelf", correctSlot: null },
        { label: "Sleeping Bag", correctSlot: null },
        { label: "Driveway", correctSlot: null }
      ]
    },
    hard: {
      title: "Golf + Elite + Event",
      difficultyEstimate: 44,
      labels: { A: "Golf", B: "Elite", C: "Event" },
      tiles: [
        { label: "Country Club Membership", correctSlot: "S1" },
        { label: "Charity Scramble", correctSlot: "S2" },
        { label: "Black Tie Gala", correctSlot: "S3" },
        { label: "The Masters", correctSlot: "S4" },
        { label: "Tennis Bracelet", correctSlot: null },
        { label: "Scoreboard", correctSlot: null },
        { label: "Valet Parking", correctSlot: null },
        { label: "Bowling Alley", correctSlot: null }
      ]
    }
  },
  {
    date: "2026-03-22",
    easy: {
      title: "Famous Building + Washington D.C. + Tourist",
      difficultyEstimate: 82,
      labels: { A: "Famous Building", B: "Washington D.C.", C: "Tourist" },
      tiles: [
        { label: "Pentagon", correctSlot: "S1" },
        { label: "Eiffel Tower", correctSlot: "S2" },
        { label: "National Mall", correctSlot: "S3" },
        { label: "Lincoln Memorial", correctSlot: "S4" },
        { label: "Beacon Hill", correctSlot: null },
        { label: "Postcard", correctSlot: null },
        { label: "Hotel Lobby", correctSlot: null },
        { label: "Seattle", correctSlot: null }
      ]
    },
    hard: {
      title: "Fast + Luxury + Transportation",
      difficultyEstimate: 46,
      labels: { A: "Fast", B: "Luxury", C: "Transportation" },
      tiles: [
        { label: "Rolex Daytona", correctSlot: "S1" },
        { label: "Jet", correctSlot: "S2" },
        { label: "Limousine", correctSlot: "S3" },
        { label: "Private Jet", correctSlot: "S4" },
        { label: "Diamond Ring", correctSlot: null },
        { label: "Speedometer", correctSlot: null },
        { label: "Bicycle", correctSlot: null },
        { label: "Fur Coat", correctSlot: null }
      ]
    }
  },
  {
    date: "2026-03-21",
    easy: {
      title: "Book + Disney Character + Animal",
      difficultyEstimate: 80,
      labels: { A: "Book", B: "Disney Character", C: "Animal" },
      tiles: [
        { label: "Snow White", correctSlot: "S1" },
        { label: "Charlotte's Web", correctSlot: "S2" },
        { label: "Pluto", correctSlot: "S3" },
        { label: "Baloo", correctSlot: "S4" },
        { label: "Journal", correctSlot: null },
        { label: "Buzz Lightyear", correctSlot: null },
        { label: "Goldfish", correctSlot: null },
        { label: "Lightning McQueen", correctSlot: null }
      ]
    },
    hard: {
      title: "Zoo + Crime + TV",
      difficultyEstimate: 43,
      labels: { A: "Zoo", B: "Crime", C: "TV" },
      tiles: [
        { label: "Animal Smuggling", correctSlot: "S1" },
        { label: "Animal Planet", correctSlot: "S2" },
        { label: "True Crime Series", correctSlot: "S3" },
        { label: "Tiger King", correctSlot: "S4" },
        { label: "Lion Cage", correctSlot: null },
        { label: "Police Siren", correctSlot: null },
        { label: "Sitcom", correctSlot: null },
        { label: "Zoo Map", correctSlot: null }
      ]
    }
  },
  {
    date: "2026-03-20",
    easy: {
      title: "Cartoon + Animal + Yellow",
      difficultyEstimate: 88,
      labels: { A: "Cartoon", B: "Animal", C: "Yellow" },
      tiles: [
        { label: "Snoopy", correctSlot: "S1" },
        { label: "Bart Simpson", correctSlot: "S2" },
        { label: "Big Bird", correctSlot: "S3" },
        { label: "Tweety", correctSlot: "S4" },
        { label: "Taxi Cab", correctSlot: null },
        { label: "Banana", correctSlot: null },
        { label: "George Jetson", correctSlot: null },
        { label: "Barney Rubble", correctSlot: null }
      ]
    },
    hard: {
      title: "Politics + Media + Money",
      difficultyEstimate: 41,
      labels: { A: "Politics", B: "Media", C: "Money" },
      tiles: [
        { label: "Press Secretary", correctSlot: "S1" },
        { label: "Political Donor", correctSlot: "S2" },
        { label: "Network Executive", correctSlot: "S3" },
        { label: "Rupert Murdoch", correctSlot: "S4" },
        { label: "Campaign Button", correctSlot: null },
        { label: "Struggling Actor", correctSlot: null },
        { label: "Bank Vault", correctSlot: null },
        { label: "Photographer", correctSlot: null }
      ]
    }
  },
  {
    date: "2026-03-19",
    easy: {
      title: "HBO + Show + Movie",
      difficultyEstimate: 81,
      labels: { A: "HBO", B: "Show", C: "Movie" },
      tiles: [
        { label: "The Sopranos", correctSlot: "S1" },
        { label: "Behind the Candelabra", correctSlot: "S2" },
        { label: "Downton Abbey", correctSlot: "S3" },
        { label: "Entourage", correctSlot: "S4" },
        { label: "Netflix", correctSlot: null },
        { label: "Blockbuster", correctSlot: null },
        { label: "Movie Poster", correctSlot: null },
        { label: "Grey's Anatomy", correctSlot: null }
      ]
    },
    hard: {
      title: "Celebrity + Award Show + Scandal",
      difficultyEstimate: 53,
      labels: { A: "Celebrity", B: "Award Show", C: "Scandal" },
      tiles: [
        { label: "Meryl Streep", correctSlot: "S1" },
        { label: "Tiger Woods", correctSlot: "S2" },
        { label: "Envelope Mix-Up", correctSlot: "S3" },
        { label: "Will Smith", correctSlot: "S4" },
        { label: "Red Carpet", correctSlot: null },
        { label: "TMZ", correctSlot: null },
        { label: "Golden Globe", correctSlot: null },
        { label: "Bodyguard", correctSlot: null }
      ]
    }
  },
  {
    date: "2026-03-18",
    easy: {
      title: "Fast Food Chains + Fried Food + Chicken",
      difficultyEstimate: 78,
      labels: { A: "Fast Food Chains", B: "Fried Food", C: "Chicken" },
      tiles: [
        { label: "Captain D's", correctSlot: "S1" },
        { label: "Kenny Rogers Roasters", correctSlot: "S2" },
        { label: "Korean Chicken Drumstick", correctSlot: "S3" },
        { label: "KFC", correctSlot: "S4" },
        { label: "Milkshake", correctSlot: null },
        { label: "Fish Sandwich", correctSlot: null },
        { label: "Tater Tots", correctSlot: null },
        { label: "Pizza Hut", correctSlot: null }
      ]
    },
    hard: {
      title: "Canada + Winter + Sport",
      difficultyEstimate: 57,
      labels: { A: "Canada", B: "Winter", C: "Sport" },
      tiles: [
        { label: "Quebec Winter Carnival", correctSlot: "S1" },
        { label: "CFL", correctSlot: "S2" },
        { label: "Snow Golf", correctSlot: "S3" },
        { label: "Hockey", correctSlot: "S4" },
        { label: "Maple Syrup", correctSlot: null },
        { label: "Snow Boots", correctSlot: null },
        { label: "Baseball Cap", correctSlot: null },
        { label: "Ice Scraper", correctSlot: null }
      ]
    }
  },
  {
    date: "2026-03-17",
    easy: {
      title: "Hobbies + Sports + Collections",
      difficultyEstimate: 84,
      labels: { A: "Hobbies", B: "Sports", C: "Collections" },
      tiles: [
        { label: "Golf", correctSlot: "S1" },
        { label: "Stamp Album", correctSlot: "S2" },
        { label: "Baseball Cards", correctSlot: "S3" },
        { label: "Sneaker Collection", correctSlot: "S4" },
        { label: "Chess Board", correctSlot: null },
        { label: "Coin Jar", correctSlot: null },
        { label: "Tennis Ball", correctSlot: null },
        { label: "Whistle", correctSlot: null }
      ]
    },
    hard: {
      title: "Banking + Risk + Power",
      difficultyEstimate: 39,
      labels: { A: "Banking", B: "Risk", C: "Power" },
      tiles: [
        { label: "Big Short", correctSlot: "S1" },
        { label: "Federal Reserve", correctSlot: "S2" },
        { label: "Hostile Takeover", correctSlot: "S3" },
        { label: "Wall Street", correctSlot: "S4" },
        { label: "Gold Bar", correctSlot: null },
        { label: "Casino Chip", correctSlot: null },
        { label: "Private Jet", correctSlot: null },
        { label: "Stock Photo", correctSlot: null }
      ]
    }
  },
  {
    date: "2026-03-16",
    easy: {
      title: "Holiday + Character + Outfit",
      difficultyEstimate: 79,
      labels: { A: "Holiday", B: "Character", C: "Outfit" },
      tiles: [
        { label: "Jack Skellington", correctSlot: "S1" },
        { label: "Santa Hat", correctSlot: "S2" },
        { label: "Cinderella Dress", correctSlot: "S3" },
        { label: "Buddy the Elf", correctSlot: "S4" },
        { label: "Pumpkin", correctSlot: null },
        { label: "Storybook", correctSlot: null },
        { label: "Bow Tie", correctSlot: null },
        { label: "Reindeer", correctSlot: null }
      ]
    },
    hard: {
      title: "Nautical + Adventure + Wealth",
      difficultyEstimate: 52,
      labels: { A: "Nautical", B: "Adventure", C: "Wealth" },
      tiles: [
        { label: "Treasure Map", correctSlot: "S1" },
        { label: "Superyacht", correctSlot: "S2" },
        { label: "Lara Croft", correctSlot: "S3" },
        { label: "Sunken Treasure", correctSlot: "S4" },
        { label: "Anchor", correctSlot: null },
        { label: "Explorer Hat", correctSlot: null },
        { label: "Diamond Ring", correctSlot: null },
        { label: "Dock Rope", correctSlot: null }
      ]
    }
  },
  {
    date: "2026-03-15",
    easy: {
      title: "Florida + Tourist + Water",
      difficultyEstimate: 87,
      labels: { A: "Florida", B: "Tourist", C: "Water" },
      tiles: [
        { label: "Disney World", correctSlot: "S1" },
        { label: "Everglades", correctSlot: "S2" },
        { label: "Boat Tour", correctSlot: "S3" },
        { label: "Miami Beach", correctSlot: "S4" },
        { label: "Disneyland", correctSlot: null },
        { label: "Palm Tree", correctSlot: null },
        { label: "Pool Float", correctSlot: null },
        { label: "Theme Park Map", correctSlot: null }
      ]
    },
    hard: {
      title: "Texas + Cowboy + Food",
      difficultyEstimate: 62,
      labels: { A: "Texas", B: "Cowboy", C: "Food" },
      tiles: [
        { label: "Rodeo", correctSlot: "S1" },
        { label: "Brisket", correctSlot: "S2" },
        { label: "Canned Beans", correctSlot: "S3" },
        { label: "Texas Chili", correctSlot: "S4" },
        { label: "Boot Spurs", correctSlot: null },
        { label: "BBQ Sauce", correctSlot: null },
        { label: "Longhorn", correctSlot: null },
        { label: "Campfire", correctSlot: null }
      ]
    }
  },
  {
    date: "2026-03-14",
    easy: {
      title: "Britain + Royalty + Tourist",
      difficultyEstimate: 83,
      labels: { A: "Britain", B: "Royalty", C: "Tourist" },
      tiles: [
        { label: "King Charles", correctSlot: "S1" },
        { label: "Big Ben", correctSlot: "S2" },
        { label: "Versailles", correctSlot: "S3" },
        { label: "Buckingham Palace", correctSlot: "S4" },
        { label: "Crown", correctSlot: null },
        { label: "Tea Cup", correctSlot: null },
        { label: "Postcard", correctSlot: null },
        { label: "Castle Map", correctSlot: null }
      ]
    },
    hard: {
      title: "Spring Break + Beach + Travel",
      difficultyEstimate: 66,
      labels: { A: "Spring Break", B: "Beach", C: "Travel" },
      tiles: [
        { label: "Beach Bash", correctSlot: "S1" },
        { label: "Road Trip", correctSlot: "S2" },
        { label: "Surf Trip", correctSlot: "S3" },
        { label: "Cancun", correctSlot: "S4" },
        { label: "Flip-Flops", correctSlot: null },
        { label: "Boarding Pass", correctSlot: null },
        { label: "Beach Towel", correctSlot: null },
        { label: "Hotel Key", correctSlot: null }
      ]
    }
  },
  {
    date: "2026-03-13",
    easy: {
      title: "Ireland + Drink + Green",
      difficultyEstimate: 82,
      labels: { A: "Ireland", B: "Drink", C: "Green" },
      tiles: [
        { label: "Guinness", correctSlot: "S1" },
        { label: "Shamrock", correctSlot: "S2" },
        { label: "Kale Smoothie", correctSlot: "S3" },
        { label: "Shamrock Shake", correctSlot: "S4" },
        { label: "Kilt", correctSlot: null },
        { label: "Tea Kettle", correctSlot: null },
        { label: "Pickle", correctSlot: null },
        { label: "Stone Castle", correctSlot: null }
      ]
    },
    hard: {
      title: "Space + Movie + Travel",
      difficultyEstimate: 56,
      labels: { A: "Space", B: "Movie", C: "Travel" },
      tiles: [
        { label: "Star Wars", correctSlot: "S1" },
        { label: "Rocket Launch", correctSlot: "S2" },
        { label: "Road Trip", correctSlot: "S3" },
        { label: "Interstellar", correctSlot: "S4" },
        { label: "Astronaut", correctSlot: null },
        { label: "Cinema Ticket", correctSlot: null },
        { label: "Suitcase", correctSlot: null },
        { label: "Moon", correctSlot: null }
      ]
    }
  },
  {
    date: "2026-03-12",
    easy: {
      title: "Breakfast + Sweet + Baked",
      difficultyEstimate: 90,
      labels: { A: "Breakfast", B: "Sweet", C: "Baked" },
      tiles: [
        { label: "Pancakes", correctSlot: "S1" },
        { label: "Toast", correctSlot: "S2" },
        { label: "Brownie", correctSlot: "S3" },
        { label: "Muffin", correctSlot: "S4" },
        { label: "Bacon", correctSlot: null },
        { label: "Candy Bar", correctSlot: null },
        { label: "Pretzel", correctSlot: null },
        { label: "Sausage", correctSlot: null }
      ]
    },
    hard: {
      title: "Kitchen + Electric + Cleans",
      difficultyEstimate: 68,
      labels: { A: "Kitchen", B: "Electric", C: "Cleans" },
      tiles: [
        { label: "Toaster", correctSlot: "S1" },
        { label: "Dish Soap", correctSlot: "S2" },
        { label: "Robot Vacuum", correctSlot: "S3" },
        { label: "Dishwasher", correctSlot: "S4" },
        { label: "Cutting Board", correctSlot: null },
        { label: "Charging Cable", correctSlot: null },
        { label: "Broom", correctSlot: null },
        { label: "Oven Mitt", correctSlot: null }
      ]
    }
  },
  {
    date: "2026-03-11",
    easy: {
      title: "Red + Round + Food",
      difficultyEstimate: 91,
      labels: { A: "Red", B: "Round", C: "Food" },
      tiles: [
        { label: "Stop Sign", correctSlot: "S1" },
        { label: "Strawberry", correctSlot: "S2" },
        { label: "Bagel", correctSlot: "S3" },
        { label: "Tomato", correctSlot: "S4" },
        { label: "Fire Truck", correctSlot: null },
        { label: "Frisbee", correctSlot: null },
        { label: "Pizza Slice", correctSlot: null },
        { label: "Rose", correctSlot: null }
      ]
    },
    hard: {
      title: "Luxury + Travel + Water",
      difficultyEstimate: 63,
      labels: { A: "Luxury", B: "Travel", C: "Water" },
      tiles: [
        { label: "First Class", correctSlot: "S1" },
        { label: "Infinity Pool", correctSlot: "S2" },
        { label: "Cruise", correctSlot: "S3" },
        { label: "Yacht", correctSlot: "S4" },
        { label: "Resort", correctSlot: null },
        { label: "Suitcase", correctSlot: null },
        { label: "Surfboard", correctSlot: null },
        { label: "Champagne", correctSlot: null }
      ]
    }
  },
  {
    date: "2026-03-10",
    easy: {
      title: "School + Write + Small",
      difficultyEstimate: 88,
      labels: { A: "School", B: "Write", C: "Small" },
      tiles: [
        { label: "Whiteboard", correctSlot: "S1" },
        { label: "Eraser", correctSlot: "S2" },
        { label: "Gift Tag", correctSlot: "S3" },
        { label: "Pencil", correctSlot: "S4" },
        { label: "Backpack", correctSlot: null },
        { label: "Essay", correctSlot: null },
        { label: "Thumbtack", correctSlot: null },
        { label: "Lunch Tray", correctSlot: null }
      ]
    },
    hard: {
      title: "Workout + Music + Portable",
      difficultyEstimate: 61,
      labels: { A: "Workout", B: "Music", C: "Portable" },
      tiles: [
        { label: "Running Playlist", correctSlot: "S1" },
        { label: "Gym Bag", correctSlot: "S2" },
        { label: "Bluetooth Speaker", correctSlot: "S3" },
        { label: "Phone Armband", correctSlot: "S4" },
        { label: "Dumbbell", correctSlot: null },
        { label: "Vinyl Record", correctSlot: null },
        { label: "Duffel Bag", correctSlot: null },
        { label: "Protein Shake", correctSlot: null }
      ]
    }
  },
  {
    date: "2026-03-09",
    easy: {
      title: "Cold + Sweet + Party",
      difficultyEstimate: 89,
      labels: { A: "Cold", B: "Sweet", C: "Party" },
      tiles: [
        { label: "Ice Cream", correctSlot: "S1" },
        { label: "Cooler", correctSlot: "S2" },
        { label: "Birthday Cake", correctSlot: "S3" },
        { label: "Ice Cream Cake", correctSlot: "S4" },
        { label: "Ice Cube", correctSlot: null },
        { label: "Lollipop", correctSlot: null },
        { label: "Streamers", correctSlot: null },
        { label: "Confetti", correctSlot: null }
      ]
    },
    hard: {
      title: "Wedding + Fancy + Photos",
      difficultyEstimate: 59,
      labels: { A: "Wedding", B: "Fancy", C: "Photos" },
      tiles: [
        { label: "Champagne Tower", correctSlot: "S1" },
        { label: "Photo Booth", correctSlot: "S2" },
        { label: "Glamour Shot", correctSlot: "S3" },
        { label: "Wedding Portrait", correctSlot: "S4" },
        { label: "Bouquet", correctSlot: null },
        { label: "Satin Gloves", correctSlot: null },
        { label: "Selfie Stick", correctSlot: null },
        { label: "Veil", correctSlot: null }
      ]
    }
  },
  {
    date: "2026-03-08",
    easy: {
      title: "Los Angeles + Tourist + Gridlock",
      difficultyEstimate: 86,
      labels: { A: "Los Angeles", B: "Tourist", C: "Gridlock" },
      tiles: [
        { label: "Hollywood Sign", correctSlot: "S1" },
        { label: "405 Freeway", correctSlot: "S2" },
        { label: "Sightseeing Bus", correctSlot: "S3" },
        { label: "Hollywood Boulevard", correctSlot: "S4" },
        { label: "Palm Tree", correctSlot: null },
        { label: "Souvenir Stand", correctSlot: null },
        { label: "Traffic Jam", correctSlot: null },
        { label: "In-N-Out", correctSlot: null }
      ]
    },
    hard: {
      title: "France + Fashion + Tourist",
      difficultyEstimate: 57,
      labels: { A: "France", B: "Fashion", C: "Tourist" },
      tiles: [
        { label: "Paris Runway", correctSlot: "S1" },
        { label: "Eiffel Tower", correctSlot: "S2" },
        { label: "Designer Travel Bag", correctSlot: "S3" },
        { label: "Champs-Elysees", correctSlot: "S4" },
        { label: "Baguette", correctSlot: null },
        { label: "Silk Scarf", correctSlot: null },
        { label: "Camera Strap", correctSlot: null },
        { label: "Metro Map", correctSlot: null }
      ]
    }
  },
  {
    date: "2026-03-07",
    easy: {
      title: "Pet + Home + Sleep",
      difficultyEstimate: 92,
      labels: { A: "Pet", B: "Home", C: "Sleep" },
      tiles: [
        { label: "Litter Box", correctSlot: "S1" },
        { label: "Crate Mat", correctSlot: "S2" },
        { label: "Pillow", correctSlot: "S3" },
        { label: "Dog Bed", correctSlot: "S4" },
        { label: "Chew Toy", correctSlot: null },
        { label: "Welcome Mat", correctSlot: null },
        { label: "Pajamas", correctSlot: null },
        { label: "Leash", correctSlot: null }
      ]
    },
    hard: {
      title: "Luxury + Watch + Travel",
      difficultyEstimate: 65,
      labels: { A: "Luxury", B: "Watch", C: "Travel" },
      tiles: [
        { label: "Rolex", correctSlot: "S1" },
        { label: "First Class", correctSlot: "S2" },
        { label: "Airport Clock", correctSlot: "S3" },
        { label: "GMT Rolex", correctSlot: "S4" },
        { label: "Limousine", correctSlot: null },
        { label: "Stopwatch", correctSlot: null },
        { label: "Passport", correctSlot: null },
        { label: "Suitcase", correctSlot: null }
      ]
    }
  },
  {
    date: "2026-03-06",
    easy: {
      title: "New York + Tourist + Crowded",
      difficultyEstimate: 84,
      labels: { A: "New York", B: "Tourist", C: "Crowded" },
      tiles: [
        { label: "Empire State Building", correctSlot: "S1" },
        { label: "Subway Platform", correctSlot: "S2" },
        { label: "Tour Group", correctSlot: "S3" },
        { label: "Times Square", correctSlot: "S4" },
        { label: "NY Yankees", correctSlot: null },
        { label: "Souvenir Magnet", correctSlot: null },
        { label: "Rush Hour", correctSlot: null },
        { label: "Pizza Slice", correctSlot: null }
      ]
    },
    hard: {
      title: "Movie + Crime + New York",
      difficultyEstimate: 48,
      labels: { A: "Movie", B: "Crime", C: "New York" },
      tiles: [
        { label: "Scarface", correctSlot: "S1" },
        { label: "Home Alone 2", correctSlot: "S2" },
        { label: "Mob Hit", correctSlot: "S3" },
        { label: "Goodfellas", correctSlot: "S4" },
        { label: "Red Carpet", correctSlot: null },
        { label: "Handcuffs", correctSlot: null },
        { label: "Brooklyn Bridge", correctSlot: null },
        { label: "Detective Badge", correctSlot: null }
      ]
    }
  },
  {
    date: "2026-03-05",
    easy: {
      title: "Basketball + Famous + Sneakers",
      difficultyEstimate: 80,
      labels: { A: "Basketball", B: "Famous", C: "Sneakers" },
      tiles: [
        { label: "Larry Bird", correctSlot: "S1" },
        { label: "High-Tops", correctSlot: "S2" },
        { label: "Yeezy", correctSlot: "S3" },
        { label: "Michael Jordan", correctSlot: "S4" },
        { label: "NBA Jersey", correctSlot: null },
        { label: "Paparazzi", correctSlot: null },
        { label: "Running Shoes", correctSlot: null },
        { label: "Sneaker Box", correctSlot: null }
      ]
    },
    hard: {
      title: "President + Famous + American",
      difficultyEstimate: 45,
      labels: { A: "President", B: "Famous", C: "American" },
      tiles: [
        { label: "Nelson Mandela", correctSlot: "S1" },
        { label: "Millard Fillmore", correctSlot: "S2" },
        { label: "Eddie Murphy", correctSlot: "S3" },
        { label: "John F. Kennedy", correctSlot: "S4" },
        { label: "Governor", correctSlot: null },
        { label: "Celebrity Chef", correctSlot: null },
        { label: "Bald Eagle", correctSlot: null },
        { label: "Capitol Dome", correctSlot: null }
      ]
    }
  },
  {
    date: "2026-03-04",
    easy: {
      title: "London + Tourist + Crowded",
      difficultyEstimate: 85,
      labels: { A: "London", B: "Tourist", C: "Crowded" },
      tiles: [
        { label: "Red Phone Booth", correctSlot: "S1" },
        { label: "Tube Platform", correctSlot: "S2" },
        { label: "Walking Tour", correctSlot: "S3" },
        { label: "Piccadilly Circus", correctSlot: "S4" },
        { label: "Black Cab", correctSlot: null },
        { label: "Souvenir Magnet", correctSlot: null },
        { label: "Rush Hour", correctSlot: null },
        { label: "Bowler Hat", correctSlot: null }
      ]
    },
    hard: {
      title: "Adjective + Fashion + Compliment",
      difficultyEstimate: 54,
      labels: { A: "Adjective", B: "Fashion", C: "Compliment" },
      tiles: [
        { label: "Trendy", correctSlot: "S1" },
        { label: "Helpful", correctSlot: "S2" },
        { label: "Statement Necklace", correctSlot: "S3" },
        { label: "Elegant", correctSlot: "S4" },
        { label: "Adverb", correctSlot: null },
        { label: "Blazer", correctSlot: null },
        { label: "Nice Job", correctSlot: null },
        { label: "Tailor", correctSlot: null }
      ]
    }
  },
  {
    date: "2026-03-03",
    easy: {
      title: "Famous Athlete + Tennis + Fashion",
      difficultyEstimate: 78,
      labels: { A: "Famous Athlete", B: "Tennis", C: "Fashion" },
      tiles: [
        { label: "Rafael Nadal", correctSlot: "S1" },
        { label: "Eileen Gu", correctSlot: "S2" },
        { label: "Wimbledon Whites", correctSlot: "S3" },
        { label: "Serena Williams", correctSlot: "S4" },
        { label: "Gold Medal", correctSlot: null },
        { label: "Racket Bag", correctSlot: null },
        { label: "Runway Show", correctSlot: null },
        { label: "Tennis Ball", correctSlot: null }
      ]
    },
    hard: {
      title: "Famous Musician + Rock + Country",
      difficultyEstimate: 52,
      labels: { A: "Famous Musician", B: "Rock", C: "Country" },
      tiles: [
        { label: "Mick Jagger", correctSlot: "S1" },
        { label: "Dolly Parton", correctSlot: "S2" },
        { label: "Southern Rock", correctSlot: "S3" },
        { label: "Neil Young", correctSlot: "S4" },
        { label: "Billboard Chart", correctSlot: null },
        { label: "Guitar Solo", correctSlot: null },
        { label: "Cowboy Boots", correctSlot: null },
        { label: "Drum Kit", correctSlot: null }
      ]
    }
  }
];
