/*
 TEMPLATE NOTES — question data format
 Each entry: [category, level, form, prompt, answer, wrong1, wrong2, wrong3]
   category: 0 Geography, 1 History, 2 Science, 3 Literature, 4 Arts, 5 Sports, 6 Pop Culture
   level: 0 Junior, 1 High School, 2 College, 3 Trivia PhD
   form: "Q" straight question, "P" Pavlov trigger, "B" before-and-after, "C" common bond
 To grow the bank, append rows. Points = (level + 1) * 200.
 TRIGGERS: extra [trigger phrase, answer] pairs used by Pavlov Sprint.
 CANON: { name: [[front, back], ...] } study lists for The Canon.
*/
export const CATS = ['Geography', 'History', 'Science', 'Literature', 'Arts', 'Sports', 'Pop Culture'];
export const LEVELS = ['Junior', 'High School', 'College', 'Trivia PhD'];

const RAW = [
  // ---- BANK 1 ----
  [0, 0, 'Q', 'Which ocean is the largest?', 'Pacific', 'Atlantic', 'Indian', 'Arctic'],
  [0, 0, 'P', '“The Land Down Under”', 'Australia', 'New Zealand', 'South Africa', 'Chile'],
  [0, 1, 'Q', 'The Strait of Gibraltar separates Spain from which country?', 'Morocco', 'Algeria', 'Portugal', 'Tunisia'],
  [0, 1, 'C', 'What shared geographic feature links Lesotho, San Marino, and Vatican City?', 'Each is entirely surrounded by one country', 'All are island nations', 'All are former Soviet states', 'All are monarchies with no army'],
  [0, 2, 'Q', "Lake Baikal, the world's deepest lake, lies in which country?", 'Russia', 'Mongolia', 'Kazakhstan', 'China'],
  [0, 2, 'B', 'Connect these two meanings: a Caucasus country and the U.S. state nicknamed the Peach State.', 'Georgia', 'Armenia', 'Carolina', 'Albania'],
  [0, 3, 'Q', 'Counting overseas territories, which country spans the most time zones?', 'France', 'Russia', 'United States', 'United Kingdom'],
  [0, 3, 'Q', 'The Darién Gap breaks the Pan-American Highway between Panama and which country?', 'Colombia', 'Costa Rica', 'Ecuador', 'Venezuela'],
  [1, 0, 'Q', 'Who was the first President of the United States?', 'George Washington', 'Abraham Lincoln', 'John Adams', 'Thomas Jefferson'],
  [1, 0, 'P', '“Crossing the Rubicon”', 'Julius Caesar', 'Napoleon', 'Alexander the Great', 'Hannibal'],
  [1, 1, 'Q', 'In what year was the Magna Carta sealed?', '1215', '1066', '1492', '1314'],
  [1, 1, 'C', 'Which conflict links Lexington, Saratoga, and Yorktown?', 'American Revolutionary War battles', 'Civil War battles', 'U.S. state capitals', 'War of 1812 battles'],
  [1, 2, 'Q', 'The Peace of Westphalia (1648) ended which conflict?', "Thirty Years' War", "Hundred Years' War", 'War of the Roses', "Seven Years' War"],
  [1, 2, 'Q', 'Cusco was the capital of which empire?', 'Inca', 'Aztec', 'Maya', 'Olmec'],
  [1, 3, 'Q', 'The Corpus Juris Civilis was compiled under which Byzantine emperor?', 'Justinian I', 'Constantine I', 'Basil II', 'Heraclius'],
  [1, 3, 'Q', 'The 1494 Treaty of Tordesillas split newly claimed lands between Spain and which power?', 'Portugal', 'France', 'England', 'Netherlands'],
  [2, 0, 'Q', 'Which planet is called the Red Planet?', 'Mars', 'Venus', 'Jupiter', 'Mercury'],
  [2, 0, 'P', '“Powerhouse of the cell”', 'Mitochondria', 'Nucleus', 'Ribosome', 'Chloroplast'],
  [2, 1, 'Q', 'What is the chemical symbol for potassium?', 'K', 'P', 'Po', 'Pt'],
  [2, 1, 'C', 'Which family of elements includes helium, neon, argon, and krypton?', 'Noble gases', 'Alkali metals', 'Halogens', 'Metalloids'],
  [2, 2, 'Q', 'Which particle carries the electromagnetic force?', 'Photon', 'Gluon', 'W boson', 'Neutrino'],
  [2, 2, 'P', '“Water bear”', 'Tardigrade', 'Axolotl', 'Rotifer', 'Copepod'],
  [2, 3, 'Q', 'Which metal has the highest melting point?', 'Tungsten', 'Titanium', 'Osmium', 'Platinum'],
  [2, 3, 'Q', 'The Chandrasekhar limit for a white dwarf is about how many solar masses?', '1.4', '0.5', '3.0', '8'],
  [3, 0, 'Q', "Who wrote 'Charlotte's Web'?", 'E. B. White', 'Roald Dahl', 'Beverly Cleary', 'Dr. Seuss'],
  [3, 0, 'P', '“Second star to the right”', 'Peter Pan', 'Pinocchio', 'Alice in Wonderland', 'The Wizard of Oz'],
  [3, 1, 'Q', "'Call me Ishmael' opens which novel?", 'Moby-Dick', 'Treasure Island', 'The Old Man and the Sea', 'Robinson Crusoe'],
  [3, 1, 'C', 'What do Meg, Jo, Beth, and Amy share in Louisa May Alcott’s fiction?', 'They are the March sisters in Little Women', 'They are the Bennet sisters', 'They are Brontë heroines', 'They are children from Narnia'],
  [3, 2, 'Q', "Who wrote 'The Master and Margarita'?", 'Mikhail Bulgakov', 'Leo Tolstoy', 'Boris Pasternak', 'Nikolai Gogol'],
  [3, 2, 'Q', "Macondo is the setting of which García Márquez novel?", 'One Hundred Years of Solitude', 'Love in the Time of Cholera', 'The House of the Spirits', 'Pedro Páramo'],
  [3, 3, 'Q', 'Alberto Caeiro and Ricardo Reis were heteronyms of which poet?', 'Fernando Pessoa', 'Pablo Neruda', 'Jorge Luis Borges', 'Luís de Camões'],
  [3, 3, 'Q', "'The Tale of Genji' was written by which Heian-era court lady?", 'Murasaki Shikibu', 'Sei Shōnagon', 'Ono no Komachi', 'Izumi Shikibu'],
  [4, 0, 'Q', 'How many keys does a standard piano have?', '88', '76', '64', '100'],
  [4, 0, 'P', '“The Starry Night”', 'Vincent van Gogh', 'Claude Monet', 'Pablo Picasso', 'Salvador Dalí'],
  [4, 1, 'Q', 'Who painted the Sistine Chapel ceiling?', 'Michelangelo', 'Raphael', 'Leonardo da Vinci', 'Donatello'],
  [4, 1, 'C', 'What do soprano, alto, tenor, and bass describe?', 'Vocal ranges', 'Brass instruments', 'Opera houses', 'Tempo markings'],
  [4, 2, 'Q', 'Which architect designed Fallingwater?', 'Frank Lloyd Wright', 'Le Corbusier', 'I. M. Pei', 'Mies van der Rohe'],
  [4, 2, 'Q', "Which composer's ballet 'The Rite of Spring' caused a riot in 1913?", 'Igor Stravinsky', 'Claude Debussy', 'Sergei Prokofiev', 'Maurice Ravel'],
  [4, 3, 'Q', "'View of Delft' and 'The Art of Painting' are by which Dutch master?", 'Johannes Vermeer', 'Rembrandt', 'Frans Hals', 'Jan Steen'],
  [4, 3, 'Q', 'Who founded the Bauhaus school in 1919?', 'Walter Gropius', 'Paul Klee', 'Wassily Kandinsky', 'Marcel Breuer'],
  [5, 0, 'Q', 'How many players does a soccer team have on the field at once?', '11', '9', '10', '12'],
  [5, 0, 'P', '“Slam dunk”', 'Basketball', 'Volleyball', 'Tennis', 'Baseball'],
  [5, 1, 'Q', "Which nation has won the most men's FIFA World Cups?", 'Brazil', 'Germany', 'Italy', 'Argentina'],
  [5, 1, 'C', 'Which sport uses the scoring terms love, deuce, and advantage?', 'Tennis', 'Golf', 'Card games', 'Chess'],
  [5, 2, 'Q', 'In golf, three under par on a single hole is called what?', 'Albatross', 'Eagle', 'Condor', 'Birdie'],
  [5, 2, 'Q', 'The Ryder Cup pits Europe against which team?', 'United States', 'Rest of the World', 'Australia', 'Asia'],
  [5, 3, 'Q', 'Which country hosted the first Winter Olympics in 1924?', 'France', 'Switzerland', 'Norway', 'Austria'],
  [5, 3, 'Q', 'In cricket, three wickets on three consecutive deliveries is a what?', 'Hat-trick', 'Century', 'Maiden', 'Duck'],
  // ---- Batch 001 (60 rows, ids 48-107) ----
  [0, 0, 'Q', 'What is the capital of Japan?', 'Tokyo', 'Kyoto', 'Osaka', 'Seoul'],
  [0, 0, 'P', '“The Emerald Isle”', 'Ireland', 'Scotland', 'Wales', 'Iceland'],
  [0, 0, 'Q', 'Fill the blank: The largest desert on Earth is not the Sahara but ____, a continent covered in ice.', 'Antarctica', 'The Arctic', 'Greenland', 'The Gobi'],
  [0, 0, 'Q', 'Which river carved the Grand Canyon?', 'Colorado River', 'Rio Grande', 'Missouri River', 'Columbia River'],
  [0, 1, 'B', "Connect these two meanings: Africa's highest mountain, and the Hemingway short story titled “The Snows of ____”.", 'Kilimanjaro', 'Mount Kenya', 'Mount Meru', 'Mount Elbrus'],
  [0, 1, 'C', 'What do Perth, Adelaide, and Brisbane share?', 'They are state capitals in Australia', 'They are ports in New Zealand', 'They are cities in South Africa', 'They are national parks in Australia'],
  [0, 1, 'Q', 'Which of these countries does NOT border the Mediterranean Sea?', 'Portugal', 'Spain', 'Greece', 'Egypt'],
  [0, 2, 'B', 'Connect these two meanings: an Australian state whose capital is Melbourne, and a great African lake named for a British queen.', 'Victoria', 'Albert', 'Elizabeth', 'Alexandra'],
  [0, 2, 'Q', 'The Atacama Desert, one of the driest places on Earth, lies mainly in which country?', 'Chile', 'Peru', 'Bolivia', 'Argentina'],
  [0, 3, 'C', 'What do Sumatra, Java, and Borneo share?', 'They are three of the Greater Sunda Islands', 'They are islands of the Philippines', 'They are islands of Japan', 'They are islands of Malaysia'],
  [1, 0, 'Q', 'In what year did World War II end?', '1945', '1939', '1918', '1950'],
  [1, 0, 'P', '“The Unsinkable Ship”', 'Titanic', 'Lusitania', 'Queen Mary', 'Britannic'],
  [1, 0, 'Q', 'The ancient Olympic Games were held in honor of which Greek god?', 'Zeus', 'Apollo', 'Poseidon', 'Ares'],
  [1, 0, 'Q', 'Fill the blank: The Berlin Wall fell in ____, and Germany reunified the following year.', '1989', '1991', '1985', '1979'],
  [1, 1, 'Q', 'The movable-type printing press was developed in Europe by which goldsmith?', 'Johannes Gutenberg', 'William Caxton', 'Johann Fust', 'Aldus Manutius'],
  [1, 1, 'C', 'Which war links the battles of Verdun, the Somme, and Passchendaele?', 'World War I', 'World War II', 'The Franco-Prussian War', 'The Napoleonic Wars'],
  [1, 1, 'Q', 'Which of these events did NOT happen during World War II?', 'The first Moon landing', 'The D-Day landings', 'The attack on Pearl Harbor', 'The Battle of Britain'],
  [1, 1, 'B', 'Connect these two meanings: the Belgian town where Napoleon suffered his final defeat, and the London railway station named to commemorate that victory.', 'Waterloo', 'Austerlitz', 'Jena', 'Wagram'],
  [1, 2, 'Q', 'Constantinople fell to the Ottoman Empire in which year?', '1453', '1204', '1521', '1683'],
  [1, 3, 'P', '“The Key to the Hieroglyphs”', 'Rosetta Stone', 'Dead Sea Scrolls', 'Behistun Inscription', 'Phaistos Disc'],
  [2, 0, 'Q', 'How many legs does a spider have?', '8', '6', '10', '12'],
  [2, 0, 'P', '“The King of Beasts”', 'Lion', 'Tiger', 'Leopard', 'Cheetah'],
  [2, 0, 'Q', 'What is the largest animal on Earth?', 'Blue whale', 'African elephant', 'Giraffe', 'Colossal squid'],
  [2, 0, 'Q', 'Fill the blank: Water is a compound of hydrogen and ____.', 'Oxygen', 'Carbon', 'Nitrogen', 'Helium'],
  [2, 1, 'Q', 'Which planet is the hottest in the solar system?', 'Venus', 'Mercury', 'Mars', 'Jupiter'],
  [2, 1, 'C', 'What do the octopus, the cuttlefish, and the squid share?', 'They are cephalopods', 'They are crustaceans', 'They are amphibians', 'They are fish'],
  [2, 1, 'Q', 'How many chromosomes are in a typical human body cell?', '46', '23', '44', '48'],
  [2, 2, 'P', '“The crater buried under the Yucatán”', 'The Chicxulub asteroid impact', 'The Permian mass extinction', 'The Snowball Earth glaciation', 'The Toba eruption'],
  [2, 2, 'Q', 'Which of these planets does NOT have a ring system?', 'Mars', 'Jupiter', 'Uranus', 'Neptune'],
  [2, 3, 'Q', 'Who proposed the theory of continental drift in 1912?', 'Alfred Wegener', 'Charles Lyell', 'James Hutton', 'Harry Hess'],
  [3, 0, 'Q', "Who wrote 'Alice's Adventures in Wonderland'?", 'Lewis Carroll', 'J. R. R. Tolkien', 'C. S. Lewis', 'Roald Dahl'],
  [3, 0, 'P', '“The Boy Who Lived”', 'Harry Potter', 'Percy Jackson', 'Frodo Baggins', 'Peter Pevensie'],
  [3, 0, 'Q', "In 'The Hobbit', Smaug is what kind of creature?", 'A dragon', 'A troll', 'A goblin', 'A giant spider'],
  [3, 0, 'Q', "Fill the blank: Dickens opened 'A Tale of Two Cities' with 'It was the best of times, it was the ____ of times.'", 'Worst', 'Darkest', 'Hardest', 'Strangest'],
  [3, 1, 'Q', "Who wrote 'Pride and Prejudice'?", 'Jane Austen', 'Charlotte Brontë', 'Emily Brontë', 'Mary Shelley'],
  [3, 1, 'C', 'Which Dickens tale links Ebenezer Scrooge, Jacob Marley, and Tiny Tim?', 'A Christmas Carol', 'Great Expectations', 'Oliver Twist', 'David Copperfield'],
  [3, 1, 'Q', "'1984' and 'Animal Farm' were written by which author?", 'George Orwell', 'Aldous Huxley', 'Ray Bradbury', 'Anthony Burgess'],
  [3, 1, 'B', 'Connect these two meanings: the Greek hero whose only weakness was his heel, and the tendon at the back of the ankle named for him.', 'Achilles', 'Hector', 'Odysseus', 'Patroclus'],
  [3, 2, 'C', 'What do Gilgamesh, Beowulf, and the Odyssey share?', 'They are epic poems', 'They are Norse sagas', 'They are Roman histories', 'They are medieval romances'],
  [3, 3, 'Q', 'Who won the very first Nobel Prize in Literature, in 1901?', 'Sully Prudhomme', 'Victor Hugo', 'Leo Tolstoy', 'Rudyard Kipling'],
  [4, 0, 'Q', 'Mixing blue and yellow paint produces which color?', 'Green', 'Purple', 'Orange', 'Brown'],
  [4, 0, 'P', '“Mona Lisa”', 'Leonardo da Vinci', 'Michelangelo', 'Raphael', 'Rembrandt'],
  [4, 0, 'Q', 'How many strings does a standard guitar have?', '6', '4', '5', '7'],
  [4, 0, 'Q', 'Fill the blank: A symphony orchestra has four sections — strings, woodwinds, brass, and ____.', 'Percussion', 'Keyboards', 'Voices', 'Electronics'],
  [4, 1, 'Q', "Who painted 'Guernica', the mural protesting the bombing of a Basque town?", 'Pablo Picasso', 'Salvador Dalí', 'Joan Miró', 'Francisco Goya'],
  [4, 1, 'C', 'What do the terms ukiyo-e, woodblock, and Hokusai point to?', 'Japanese woodblock printing', 'Chinese scroll painting', 'Korean celadon pottery', 'Japanese calligraphy'],
  [4, 1, 'Q', 'The sail-like shells of the Sydney Opera House were designed by which architect?', 'Jørn Utzon', 'Frank Gehry', 'Norman Foster', 'Renzo Piano'],
  [4, 2, 'B', 'Connect these two meanings: the German city where Beethoven was born, and the capital of West Germany from 1949 to 1990.', 'Bonn', 'Vienna', 'Berlin', 'Munich'],
  [4, 2, 'Q', 'Which of these painters was NOT an Impressionist?', 'Vincent van Gogh', 'Claude Monet', 'Pierre-Auguste Renoir', 'Edgar Degas'],
  [4, 3, 'Q', "Seurat's 'A Sunday Afternoon on the Island of La Grande Jatte' is the most famous example of which painting technique?", 'Pointillism', 'Chiaroscuro', 'Sfumato', 'Impasto'],
  [5, 0, 'Q', 'How many rings appear on the Olympic flag?', '5', '4', '6', '7'],
  [5, 0, 'P', '“The Great One”', 'Wayne Gretzky', 'Michael Jordan', 'Babe Ruth', 'Muhammad Ali'],
  [5, 0, 'Q', 'How many innings are in a regulation baseball game?', '9', '7', '8', '10'],
  [5, 0, 'Q', 'Fill the blank: A marathon covers about ____ miles.', '26.2', '13.1', '20', '31.1'],
  [5, 1, 'Q', 'Who has won the most Olympic medals of all time?', 'Michael Phelps', 'Usain Bolt', 'Simone Biles', 'Larisa Latynina'],
  [5, 1, 'C', "What do the terms 'checkmate', 'stalemate', and 'castling' share?", 'They are chess terms', 'They are fencing terms', 'They are poker terms', 'They are sailing terms'],
  [5, 1, 'Q', 'Basketball was invented in 1891 by which physical education instructor?', 'James Naismith', 'William Morgan', 'Walter Camp', 'John Wooden'],
  [6, 1, 'B', "Connect these two meanings: Disney's first full-length animated feature film, and the fairy-tale heroine who lived with seven dwarfs.", 'Snow White', 'Cinderella', 'Sleeping Beauty', 'Rapunzel'],
  [5, 2, 'P', '“The Fastest Man Alive”', 'Usain Bolt', 'Carl Lewis', 'Jesse Owens', 'Noah Lyles'],
  [6, 3, 'Q', "The Beatles' first album, released in 1963, was titled what?", 'Please Please Me', 'With the Beatles', "A Hard Day's Night", 'Rubber Soul'],
  // ---- Batch 002 (120 rows, ids 108-227) ----
  [0, 0, 'Q', 'What is the capital of France?', 'Paris', 'London', 'Brussels', 'Madrid'],
  [0, 0, 'P', '“The Land of the Rising Sun”', 'Japan', 'China', 'Thailand', 'South Korea'],
  [0, 0, 'Q', 'Which is the longest river in South America?', 'Amazon River', 'Paraná River', 'São Francisco River', 'Orinoco River'],
  [0, 1, 'C', 'What do Lake Superior, Lake Huron, and Lake Michigan share?', 'They are three of the five Great Lakes', 'They are the three largest lakes in Africa', 'They are salt lakes in Utah', 'They are lakes inside Yellowstone'],
  [0, 1, 'B', 'Connect these two meanings: a West African river that flows into the Gulf of Guinea, and the landlocked republic that takes its name from that river.', 'Niger', 'Mali', 'Chad', 'Benin'],
  [0, 0, 'Q', 'What is the capital of Spain?', 'Madrid', 'Paris', 'Lisbon', 'Rome'],
  [0, 1, 'Q', 'Which of these is NOT a U.S. state capital?', 'Las Vegas', 'Austin', 'Denver', 'Phoenix'],
  [0, 1, 'P', '“The Savage Mountain”', 'K2', 'Mount Everest', 'Kanchenjunga', 'Makalu'],
  [0, 0, 'Q', 'Which mountain is the tallest in the world above sea level?', 'Mount Everest', 'K2', 'Kilimanjaro', 'Denali'],
  [0, 1, 'Q', 'Fill the blank: The Danube flows through Vienna and Budapest on its way to the ____ Sea.', 'Black', 'Caspian', 'Baltic', 'Adriatic'],
  [0, 2, 'C', 'What do K2, Broad Peak, and Gasherbrum share?', 'They are eight-thousand-metre peaks in the Karakoram', 'They are the three tallest mountains in the Alps', 'They are volcanoes in Indonesia', 'They are peaks in the Andes'],
  [0, 0, 'Q', 'Sacramento is the capital of which U.S. state?', 'California', 'Oregon', 'Nevada', 'Arizona'],
  [0, 0, 'B', 'Connect these two meanings: the capital of Peru, and a butter bean often served buttered.', 'Lima', 'Quito', 'Sucre', 'Bogotá'],
  [0, 2, 'P', '“The Boot”', 'Italy', 'Spain', 'Greece', 'Chile'],
  [0, 0, 'Q', 'Which is the largest lake in the world by surface area?', 'Caspian Sea', 'Lake Superior', 'Lake Victoria', 'Lake Baikal'],
  [0, 1, 'Q', 'Which of these is NOT one of the five Great Lakes?', 'Lake Champlain', 'Lake Superior', 'Lake Erie', 'Lake Ontario'],
  [0, 3, 'C', 'What do the Irtysh, the Vilyuy, and the Nizhnyaya Tunguska share?', 'They are Siberian rivers that flow into the Ob, the Lena, and the Yenisei', 'They are the three longest rivers in China', 'They all flow into the Caspian Sea', 'They are rivers on the island of Borneo'],
  [0, 1, 'Q', 'At about 6,650 km, which river is generally ranked the longest in the world?', 'Nile', 'Amazon River', 'Yangtze River', 'Congo River'],
  [0, 2, 'Q', 'Fill the blank: The Missouri River flows into the ____ River at St. Louis.', 'Mississippi', 'Ohio', 'Arkansas', 'Columbia'],
  [0, 3, 'P', '“The Land of the Long White Cloud”', 'New Zealand', 'Australia', 'Fiji', 'Samoa'],
  [1, 0, 'Q', 'Which city hosted the 2016 Summer Olympics?', 'Rio de Janeiro', 'London', 'Beijing', 'Athens'],
  [1, 0, 'P', '“The First State”', 'Delaware', 'Pennsylvania', 'Virginia', 'New York'],
  [1, 0, 'Q', 'Who won the Nobel Peace Prize in 2009, during his first year as U.S. president?', 'Barack Obama', 'Jimmy Carter', 'Al Gore', 'Kofi Annan'],
  [1, 1, 'C', 'What do Delaware, Pennsylvania, and New Jersey share?', 'They were the first three states admitted to the Union', 'They were the last three states admitted to the Union', 'They are the three smallest states by area', 'They were states of the Confederacy'],
  [1, 0, 'B', 'Connect these two meanings: the host city of the 2012 Summer Olympics, and the capital of the United Kingdom.', 'London', 'Paris', 'Berlin', 'Rome'],
  [1, 1, 'Q', 'The 1968 Summer Olympics were held in which city?', 'Mexico City', 'Munich', 'Montreal', 'Moscow'],
  [1, 1, 'Q', 'Which of these men never won the Nobel Peace Prize?', 'Albert Einstein', 'Martin Luther King Jr.', 'Henry Kissinger', 'Desmond Tutu'],
  [1, 0, 'P', '“The Last Frontier”', 'Alaska', 'Texas', 'Hawaii', 'Montana'],
  [1, 0, 'Q', 'Which city hosted the 2000 Summer Olympics?', 'Sydney', 'Atlanta', 'Barcelona', 'Seoul'],
  [1, 0, 'Q', 'Fill the blank: The 1916 Summer Olympics, awarded to Berlin, were cancelled because of ____.', 'World War I', 'World War II', 'The Great Depression', 'The Spanish flu'],
  [1, 2, 'C', 'What do Lake Placid, St. Moritz, and Innsbruck share?', 'Each has hosted the Winter Olympics twice', 'Each has hosted the Summer Olympics twice', 'They are the three largest cities in Switzerland', 'None of them has ever hosted an Olympics'],
  [1, 1, 'Q', 'Desmond Tutu won the Nobel Peace Prize for opposing apartheid in which country?', 'South Africa', 'Kenya', 'Nigeria', 'Zimbabwe'],
  [1, 1, 'B', 'Connect these two meanings: the host city of the 2024 Summer Olympics, and the capital of France.', 'Paris', 'London', 'Rome', 'Madrid'],
  [1, 2, 'P', '“The Hermit Kingdom”', 'North Korea', 'South Korea', 'Japan', 'Mongolia'],
  [1, 0, 'Q', 'Which city hosted the 1996 Summer Olympics?', 'Atlanta', 'Sydney', 'Barcelona', 'Athens'],
  [1, 2, 'Q', 'Which of these cities has NOT hosted the Summer Olympics?', 'Denver', 'Sydney', 'Atlanta', 'Barcelona'],
  [1, 3, 'C', 'What do the 1916 Berlin, 1940 Tokyo, and 1944 London Olympics share?', 'They were cancelled because of world wars', 'They were the first three modern Olympics', 'They were all won by the host country', 'They were Winter Games held in summer'],
  [1, 1, 'Q', 'Nelson Mandela shared the 1993 Nobel Peace Prize with which South African leader?', 'F. W. de Klerk', 'Desmond Tutu', 'Thabo Mbeki', 'Jacob Zuma'],
  [1, 1, 'B', 'Connect these two meanings: the host city of the 1988 Summer Olympics, and the capital of South Korea.', 'Seoul', 'Beijing', 'Tokyo', 'Bangkok'],
  [1, 3, 'P', '“Founder of the Red Cross”', 'Henry Dunant', 'Alfred Nobel', 'Clara Barton', 'Bertha von Suttner'],
  [2, 0, 'Q', 'What is the chemical symbol for gold?', 'Au', 'Ag', 'Gd', 'Go'],
  [2, 0, 'P', '“Quicksilver”', 'Mercury', 'Lead', 'Tin', 'Silver'],
  [2, 0, 'Q', 'What is the atomic number of carbon?', '6', '8', '12', '4'],
  [2, 1, 'C', 'What do gold, silver, and iron share?', 'Their chemical symbols (Au, Ag, Fe) come from Latin names', 'They are gases at room temperature', 'They are all radioactive', 'They were all first made in laboratories'],
  [2, 1, 'B', 'Connect these two meanings: the only metal that is liquid at room temperature, and the smallest planet in the solar system.', 'Mercury', 'Venus', 'Gallium', 'Mars'],
  [2, 0, 'Q', 'Which element has the chemical symbol O?', 'Oxygen', 'Osmium', 'Gold', 'Iron'],
  [2, 1, 'Q', 'Which of these is NOT a chemical element?', 'Brass', 'Iron', 'Zinc', 'Tin'],
  [2, 1, 'P', '“The metal that melts in your hand”', 'Gallium', 'Mercury', 'Lead', 'Aluminum'],
  [2, 0, 'Q', 'What is the chemical symbol for iron?', 'Fe', 'Ir', 'F', 'In'],
  [2, 1, 'Q', 'Fill the blank: Marie Skłodowska-Curie won the Nobel Prize in Physics in ____, and the Chemistry prize in 1911.', '1903', '1901', '1905', '1910'],
  [2, 2, 'C', 'What do hydrogen, helium, and oxygen share?', 'They are the three most abundant elements in the universe', 'They are the three most abundant elements in Earth’s crust', 'They are the only elements that are gases', 'They were all discovered in 1903'],
  [2, 0, 'Q', 'Which element, atomic number 2, is used to fill party balloons?', 'Helium', 'Hydrogen', 'Neon', 'Argon'],
  [2, 0, 'B', 'Connect these two meanings: a metal with the symbol Fe, and the appliance used to press wrinkles out of clothes.', 'Iron', 'Steel', 'Tin', 'Lead'],
  [2, 2, 'P', '“The element named for the Sun”', 'Helium', 'Hydrogen', 'Neon', 'Selenium'],
  [2, 0, 'Q', 'Diamonds and the graphite in pencils are both made of which element?', 'Carbon', 'Silicon', 'Boron', 'Lead'],
  [2, 1, 'Q', 'Which of these scientists never won a Nobel Prize?', 'Thomas Edison', 'Albert Einstein', 'Alexander Fleming', 'Ivan Pavlov'],
  [2, 3, 'C', 'What do gold, copper, and tin share?', 'They are three of the seven metals known since ancient times', 'They are all magnetic', 'They are all gases as pure elements', 'They were all discovered in Sweden'],
  [2, 1, 'Q', 'Alexander Fleming shared the 1945 Nobel Prize in Medicine for discovering what?', 'Penicillin', 'Insulin', 'Aspirin', 'The X-ray'],
  [2, 2, 'B', 'Connect these two meanings: the element with the symbol Ne, and the glowing tube lighting used in bright signs.', 'Neon', 'Argon', 'Xenon', 'Krypton'],
  [2, 3, 'P', '“The salivating dogs”', 'Ivan Pavlov', 'Alexander Fleming', 'Robert Koch', 'Louis Pasteur'],
  [3, 0, 'Q', "Who wrote 'Harry Potter and the Philosopher's Stone'?", 'J. K. Rowling', 'Roald Dahl', 'J. R. R. Tolkien', 'C. S. Lewis'],
  [3, 1, 'P', '“The Modern Prometheus”', 'Frankenstein', 'Dracula', 'The Time Machine', 'The Invisible Man'],
  [3, 0, 'Q', "Who wrote 'The Little Prince'?", 'Antoine de Saint-Exupéry', 'Jules Verne', 'Victor Hugo', 'Albert Camus'],
  [3, 1, 'C', "What do 'Oliver Twist', 'Great Expectations', and 'David Copperfield' share?", 'They are novels by Charles Dickens', 'They are novels by Anthony Trollope', 'They are plays by William Shakespeare', 'They are novels set in Paris'],
  [3, 1, 'B', "Connect these two meanings: Frank Herbert's novel of the desert planet Arrakis, and a hill of sand shaped by the wind.", 'Dune', 'Mirage', 'Oasis', 'Erg'],
  [3, 0, 'Q', "Who wrote 'The Hobbit'?", 'J. R. R. Tolkien', 'C. S. Lewis', 'Roald Dahl', 'Lewis Carroll'],
  [3, 0, 'Q', 'Which of these was NOT written by Charles Dickens?', 'Jane Eyre', 'Oliver Twist', 'David Copperfield', 'Great Expectations'],
  [3, 1, 'P', '“The Bard of Bengal”', 'Rabindranath Tagore', 'Rudyard Kipling', 'Salman Rushdie', 'Vikram Seth'],
  [3, 0, 'Q', "Who wrote 'Dracula'?", 'Bram Stoker', 'Mary Shelley', 'Robert Louis Stevenson', 'Oscar Wilde'],
  [3, 0, 'Q', 'Fill the blank: Jules Verne sent Phileas Fogg around the world in ____ days.', 'Eighty', 'Twenty', 'One Hundred', 'Forty'],
  [3, 2, 'C', "What do 'The Hunchback of Notre Dame', 'Dracula', and 'The Picture of Dorian Gray' share?", 'They are Gothic novels of the 1800s', 'They are novels by the same author', 'They are all set in Transylvania', 'They are all unfinished novels'],
  [3, 0, 'Q', "Who wrote 'The Old Man and the Sea'?", 'Ernest Hemingway', 'John Steinbeck', 'F. Scott Fitzgerald', 'William Faulkner'],
  [3, 1, 'B', "Connect these two meanings: James Joyce's novel of a single day in Dublin, and the Roman name for the Greek hero Odysseus.", 'Ulysses', 'Aeneas', 'Hercules', 'Achilles'],
  [3, 2, 'P', '“The novel of Raskolnikov”', 'Crime and Punishment', 'War and Peace', 'Anna Karenina', 'The Brothers Karamazov'],
  [3, 0, 'Q', "Who wrote 'The Three Musketeers'?", 'Alexandre Dumas', 'Victor Hugo', 'Jules Verne', 'Daniel Defoe'],
  [3, 1, 'Q', 'Which of these authors did NOT win the Nobel Prize in Literature?', 'J. R. R. Tolkien', 'Ernest Hemingway', 'John Steinbeck', 'Toni Morrison'],
  [3, 3, 'C', 'What do Rabindranath Tagore (1913), Yasunari Kawabata (1968), and Mo Yan (2012) share?', 'They are Asian winners of the Nobel Prize in Literature', 'They all won the Nobel Peace Prize', 'They are the three best-selling authors ever', 'They all wrote in English'],
  [3, 1, 'Q', 'Gabriel García Márquez won the Nobel Prize in Literature in which year?', '1982', '1972', '1992', '1970'],
  [3, 2, 'B', "Connect these two meanings: Goethe's play about a scholar's bargain with the Devil, and the scholar who makes that bargain.", 'Faust', 'Mephistopheles', 'Prospero', 'Hamlet'],
  [3, 3, 'P', '“The 2016 Nobel laureate who was a songwriter first”', 'Bob Dylan', 'Leonard Cohen', 'Paul McCartney', 'Bruce Springsteen'],
  [4, 0, 'Q', "Who painted 'Girl with a Pearl Earring'?", 'Johannes Vermeer', 'Rembrandt', 'Leonardo da Vinci', 'Claude Monet'],
  [4, 0, 'P', '“The Father of Impressionism”', 'Claude Monet', 'Édouard Manet', 'Vincent van Gogh', 'Pablo Picasso'],
  [4, 0, 'Q', "Salvador Dalí's 'The Persistence of Memory' is famous for its melting what?", 'Clocks', 'Candles', 'Faces', 'Mountains'],
  [4, 1, 'C', "What do 'Café Terrace at Night', 'Irises', and 'At Eternity's Gate' share?", 'They are paintings by Vincent van Gogh', 'They are paintings by Claude Monet', 'They are paintings by Paul Cézanne', 'They are frescoes in the Sistine Chapel'],
  [4, 0, 'B', "Connect these two meanings: the Virgin Mary as painted in works like the 'Madonna Litta', and the pop star who sang 'Like a Prayer'.", 'Madonna', 'Cher', 'Whitney Houston', 'Cyndi Lauper'],
  [4, 0, 'Q', "Who painted 'The Birth of Venus'?", 'Sandro Botticelli', 'Michelangelo', 'Raphael', 'Titian'],
  [4, 1, 'Q', 'Which of these paintings is NOT by Vincent van Gogh?', 'The Night Watch', 'Irises', 'Café Terrace at Night', "At Eternity's Gate"],
  [4, 1, 'P', '“The Painter of Sunflowers”', 'Vincent van Gogh', 'Claude Monet', 'Paul Cézanne', 'Henri Matisse'],
  [4, 0, 'Q', "Who composed the 'Moonlight Sonata'?", 'Ludwig van Beethoven', 'Wolfgang Amadeus Mozart', 'Johann Sebastian Bach', 'Frédéric Chopin'],
  [4, 0, 'Q', 'Fill the blank: Johann Sebastian ____ composed the Brandenburg Concertos.', 'Bach', 'Handel', 'Vivaldi', 'Telemann'],
  [4, 2, 'C', "What do 'Medusa', 'Judith Beheading Holofernes', and 'Death of the Virgin' share?", 'They are paintings by Caravaggio', 'They are paintings by Rembrandt', 'They are sculptures by Michelangelo', 'They are tapestries from Bayeux'],
  [4, 1, 'Q', "Who painted 'Liberty Leading the People'?", 'Eugène Delacroix', 'Gustave Courbet', 'Édouard Manet', 'Théodore Géricault'],
  [4, 1, 'B', "Connect these two meanings: the Renaissance painter of 'La Fornarina', and the Ninja Turtle named after him.", 'Raphael', 'Michelangelo', 'Donatello', 'Leonardo'],
  [4, 2, 'P', '“The Father of the Symphony”', 'Joseph Haydn', 'Wolfgang Amadeus Mozart', 'Ludwig van Beethoven', 'Johann Sebastian Bach'],
  [4, 0, 'Q', 'How many symphonies did Beethoven compose?', 'Nine', 'Seven', 'Twelve', 'Forty-one'],
  [4, 1, 'Q', 'Which of these men was NOT a composer?', 'Rembrandt', 'Johann Sebastian Bach', 'George Frideric Handel', 'Antonio Vivaldi'],
  [4, 3, 'C', 'What do Antonio Vivaldi, Johann Sebastian Bach, and George Frideric Handel share?', 'They are Baroque-era composers', 'They are Romantic-era composers', 'They all composed only operas', 'They were all born in the same city'],
  [4, 1, 'Q', "Gustav Klimt's 'The Kiss' is famous for its lavish use of what precious metal leaf?", 'Gold', 'Silver', 'Bronze', 'Copper'],
  [4, 2, 'B', "Connect these two meanings: a short jacket worn open at the front, and Ravel's famous orchestral piece built on one repeating theme.", 'Bolero', 'Waltz', 'Minuet', 'Tango'],
  [4, 3, 'P', '“The Red Priest”', 'Antonio Vivaldi', 'Johann Sebastian Bach', 'George Frideric Handel', 'Claude Debussy'],
  [5, 0, 'Q', 'Which country won the 2022 FIFA World Cup?', 'Argentina', 'France', 'Brazil', 'Croatia'],
  [5, 0, 'P', '“The Beautiful Game”', 'Soccer', 'Basketball', 'Tennis', 'Baseball'],
  [5, 0, 'Q', 'How many years pass between FIFA World Cup tournaments?', 'Four', 'Two', 'Three', 'Five'],
  [5, 1, 'C', 'What links the World Cup tournaments of 1958, 1962, and 1970?', 'Brazil won all three', 'Argentina won all three', 'They were all hosted by Brazil', 'They were all cancelled'],
  [6, 1, 'B', "Connect these two meanings: the silent film that won the first Best Picture Oscar, and the Paul McCartney band that sang 'Band on the Run'.", 'Wings', 'Eagles', 'Queen', 'ABBA'],
  [6, 0, 'Q', 'Which film about a doomed ocean liner won Best Picture at the 1998 Oscar ceremony?', 'Titanic', 'Avatar', 'The Poseidon Adventure', 'A Night to Remember'],
  [5, 1, 'Q', "Which of these countries has never won the men's FIFA World Cup?", 'Netherlands', 'Brazil', 'Italy', 'France'],
  [5, 1, 'P', '“The Azzurri”', 'Italy', 'Spain', 'France', 'Brazil'],
  [5, 0, 'Q', 'Which country won the first FIFA World Cup, in 1930?', 'Uruguay', 'Brazil', 'Italy', 'Argentina'],
  [5, 0, 'Q', 'Fill the blank: In 1966, ____ won the World Cup for the only time, on home soil.', 'England', 'Germany', 'Argentina', 'France'],
  [6, 2, 'C', "What do 'Forrest Gump', 'Schindler's List', and 'The Silence of the Lambs' share?", 'They won the Best Picture Oscar in the 1990s', 'They were all directed by Steven Spielberg', 'They are all war films', 'They all lost the Best Picture Oscar'],
  [6, 0, 'Q', 'Which film won Best Picture at the 2020 Oscar ceremony, the first non-English-language winner?', 'Parasite', 'Roma', 'Amour', 'Crouching Tiger, Hidden Dragon'],
  [6, 1, 'B', 'Connect these two meanings: the 1976 boxing film that won Best Picture, and its title character, the Italian Stallion.', 'Rocky', 'Rambo', 'Creed', 'Apollo'],
  [5, 2, 'P', '“The Three Lions”', 'England', 'Scotland', 'Wales', 'Ireland'],
  [5, 0, 'Q', 'Which country won the 2010 FIFA World Cup in South Africa?', 'Spain', 'Netherlands', 'Germany', 'Italy'],
  [6, 1, 'Q', 'Which of these films did NOT win the Best Picture Oscar?', 'Star Wars', 'Rocky', 'The Godfather', 'Casablanca'],
  [5, 3, 'C', 'What do the World Cups of 1954, 1974, and 1990 share?', 'They were won by West Germany', 'They were won by Brazil', 'They were all hosted in Germany', 'They were all decided by penalty shootouts'],
  [6, 1, 'Q', "Which Humphrey Bogart film, featuring the song 'As Time Goes By', won Best Picture at the 1944 ceremony?", 'Casablanca', 'Rebecca', 'Mrs. Miniver', 'Going My Way'],
  [6, 2, 'B', 'Connect these two meanings: the film that won Best Picture at the 1971 ceremony, and the flamboyant American general it portrays.', 'Patton', 'MacArthur', 'Eisenhower', 'Bradley'],
  [6, 3, 'P', '“The film that won all 11 of its Oscar nominations in 2004”', 'The Lord of the Rings: The Return of the King', 'Titanic', 'Ben-Hur', 'Gladiator'],
  // ---- Batch 003 (30 rows, Kayla Round-2 Sci-Fi batch, ids 228-257) ----
  [3, 0, 'Q', 'In The Lord of the Rings, Gandalf returns after his fall in Moria as Gandalf the what?', 'White', 'Grey', 'Blue', 'Black'],
  [3, 1, 'Q', 'In The Fellowship of the Ring, the hobbits first meet the ranger Strider in which town?', 'Bree', 'Hobbiton', 'Rivendell', 'Edoras'],
  [3, 1, 'Q', "In the Ring verse, how many Rings of Power were given to the Dwarf-lords?", 'Seven', 'Nine', 'Three', 'One'],
  [3, 2, 'Q', "In The Two Towers, the fortress of Helm's Deep stands in which kingdom?", 'Rohan', 'Gondor', 'Arnor', 'Eriador'],
  [3, 2, 'Q', 'What was Gollum’s original name, before the Ring corrupted him?', 'Sméagol', 'Déagol', 'Gríma', 'Saruman'],
  [3, 3, 'Q', "Tolkien's The Silmarillion, edited by his son Christopher, was published posthumously in which year?", '1977', '1954', '1968', '1980'],
  [3, 1, 'C', 'What do Bilbo, Frodo, and Samwise share?', 'They each bore the One Ring at some point', 'They are all members of the Baggins family', 'They all sailed to the Undying Lands as children', 'They were all born in Bree'],
  [6, 0, 'Q', "In Star Wars, what is the name of Han Solo's ship?", 'Millennium Falcon', 'USS Enterprise', 'Serenity', 'Nostromo'],
  [6, 0, 'P', '“May the Force be with you”', 'Star Wars', 'Star Trek', 'Battlestar Galactica', 'Dune'],
  [6, 1, 'Q', 'Which actor played Luke Skywalker in the original Star Wars trilogy?', 'Mark Hamill', 'Harrison Ford', 'Alec Guinness', 'Billy Dee Williams'],
  [6, 1, 'Q', 'The first Star Wars film, released in 1977, was later given which subtitle?', 'A New Hope', 'The Empire Strikes Back', 'Return of the Jedi', 'The Phantom Menace'],
  [6, 1, 'Q', 'In The Empire Strikes Back, the Rebel base attacked by Imperial walkers sits on which ice planet?', 'Hoth', 'Tatooine', 'Endor', 'Dagobah'],
  [6, 1, 'Q', 'Who composed the music for the original Star Wars trilogy?', 'John Williams', 'Jerry Goldsmith', 'James Horner', 'Ennio Morricone'],
  [6, 2, 'C', 'What do Tatooine, Endor, and Naboo share?', 'They are planets in Star Wars', 'They are moons of Jupiter', 'They are starships in Star Trek', 'They are cities in Dune'],
  [6, 3, 'Q', 'In Star Wars, the Wookiee homeworld — a planet of giant wroshyr trees — is called what?', 'Kashyyyk', 'Endor', 'Coruscant', 'Alderaan'],
  [6, 0, 'Q', 'In Star Trek, Mr. Spock belongs to which species?', 'Vulcan', 'Klingon', 'Romulan', 'Ferengi'],
  [6, 1, 'Q', 'Which starship does Captain Kirk command in the original Star Trek series?', 'USS Enterprise', 'USS Voyager', 'USS Discovery', 'USS Defiant'],
  [6, 1, 'P', '“Live long and prosper”', 'Star Trek', 'Star Wars', 'Doctor Who', 'Stargate'],
  [6, 2, 'Q', 'Who created Star Trek, which first aired in 1966?', 'Gene Roddenberry', 'Gene Wilder', 'Rod Serling', 'Irwin Allen'],
  [6, 1, 'Q', 'In Star Trek: The Next Generation, the android officer with a positronic brain is named what?', 'Data', 'Lore', 'Borg', 'Odo'],
  [6, 3, 'Q', 'The Klingon language was developed into a full spoken language for the Star Trek films by which linguist?', 'Marc Okrand', 'J. R. R. Tolkien', 'Noam Chomsky', 'David J. Peterson'],
  [6, 2, 'C', 'What do the Borg, the Ferengi, and the Romulans share?', 'They are alien peoples in Star Trek', 'They are planets in Star Wars', 'They are robots in Doctor Who', 'They are houses in Dune'],
  [6, 2, 'B', 'Connect these two meanings: the Roman god of fire and the forge, and the logical, pointed-eared people of Star Trek.', 'Vulcan', 'Romulan', 'Klingon', 'Andorian'],
  [3, 1, 'Q', "Isaac Asimov's robot stories are governed by how many Laws of Robotics?", 'Three', 'Two', 'Four', 'Five'],
  [3, 2, 'Q', 'Arthur C. Clarke co-wrote the screenplay for which 1968 film with Stanley Kubrick?', '2001: A Space Odyssey', 'Silent Running', 'Planet of the Apes', 'Solaris'],
  [3, 2, 'Q', "In Frank Herbert's Dune, the spice melange is harvested only on which planet?", 'Arrakis', 'Caladan', 'Giedi Prime', 'Kaitain'],
  [3, 3, 'Q', 'The Hugo Awards, given for science fiction and fantasy, are named after which pioneering magazine editor?', 'Hugo Gernsback', 'Hugo Cabret', 'Victor Hugo', 'Hugo Strange'],
  [3, 1, 'Q', "Ray Bradbury's Fahrenheit 451 is named for the temperature at which what catches fire?", 'Book paper', 'Gasoline', 'Wood', 'Coal'],
  [6, 2, 'Q', 'The 1968 film 2001: A Space Odyssey features which soft-spoken, red-eyed computer?', 'HAL 9000', 'Mother', 'Joshua', 'Skynet'],
  [3, 0, 'Q', 'Jules Verne sent Captain Nemo roaming the oceans in which novel?', 'Twenty Thousand Leagues Under the Sea', 'Five Weeks in a Balloon', 'Journey to the Centre of the Earth', 'From the Earth to the Moon'],
  // ---- BANK 2 ----
  [0, 0, 'Q', 'What is the capital of Germany?', 'Berlin', 'Munich', 'Hamburg', 'Frankfurt'],
  [1, 0, 'B', 'Connect these two meanings: the NASA program that landed astronauts on the Moon, and the Greek god of music and prophecy.', 'Apollo', 'Artemis', 'Gemini', 'Mercury'],
  [2, 0, 'Q', 'Which land animal is the tallest in the world?', 'Giraffe', 'African elephant', 'Horse', 'Ostrich'],
  [3, 0, 'B', 'Connect these two meanings: the Greek goddess of victory, and the sportswear company that took her name.', 'Nike', 'Athena', 'Victoria', 'Iris'],
  [4, 0, 'Q', 'Who composed \'The Four Seasons\'?', 'Antonio Vivaldi', 'Wolfgang Amadeus Mozart', 'Johann Sebastian Bach', 'Ludwig van Beethoven'],
  [5, 0, 'C', 'What do gold, silver, and bronze share at the Olympic Games?', 'They are the three medal types awarded', 'They are the colors of the Olympic rings', 'They are metals mined in Greece', 'They are the three Olympic values'],
  [0, 0, 'Q', 'Which mountain is the highest in North America?', 'Denali', 'Mount Logan', 'Mount Rainier', 'Mount Whitney'],
  [1, 0, 'P', '“The Forgotten War”', 'The Korean War', 'The Vietnam War', 'World War I', 'The Spanish-American War'],
  [2, 0, 'Q', 'What is the chemical symbol for hydrogen?', 'H', 'He', 'Hy', 'Ho'],
  [3, 0, 'C', 'What do the Scarecrow, the Tin Woodman, and the Cowardly Lion share?', 'They journey with Dorothy in The Wonderful Wizard of Oz', 'They journey with Alice in Wonderland', 'They journey with Bilbo in The Hobbit', 'They journey with Lucy in Narnia'],
  [4, 0, 'Q', 'Fill the blank: The main tune of a song or piece is its ____.', 'Melody', 'Harmony', 'Rhythm', 'Tempo'], // (BLANK),
  [5, 0, 'B', 'Connect these two meanings: the NFL championship game, the Super ____, and a deep dish used for serving soup.', 'Bowl', 'Plate', 'Cup', 'Saucer'],
  [0, 0, 'Q', 'All of these are U.S. state capitals EXCEPT which one?', 'Portland', 'Austin', 'Denver', 'Phoenix'], // (NOT),
  [1, 0, 'B', 'Connect these two meanings: the country of the Great Wall, and the fine porcelain named after that country.', 'China', 'Japan', 'India', 'Persia'],
  [2, 0, 'Q', 'Fill the blank: Green plants make their own food by ____.', 'Photosynthesis', 'Respiration', 'Digestion', 'Pollination'], // (BLANK),
  [3, 0, 'P', '“Captain Hook”', 'Peter Pan', 'Treasure Island', 'Moby-Dick', 'Pinocchio'],
  [4, 0, 'C', 'What do the \'Sistine Madonna\', the \'Madonna of the Goldfinch\', and \'The Marriage of the Virgin\' share?', 'They are paintings by Raphael', 'They are paintings by Leonardo da Vinci', 'They are paintings by Titian', 'They are paintings by Michelangelo'],
  [6, 0, 'Q', 'Who directed the 1975 shark film \'Jaws\'?', 'Steven Spielberg', 'George Lucas', 'John Carpenter', 'Ridley Scott'],
  [0, 0, 'B', 'Connect these two meanings: a mountain range in northwest Africa, and a book of maps.', 'Atlas', 'Alps', 'Andes', 'Urals'],
  [1, 0, 'Q', 'In what year did World War I begin?', '1914', '1918', '1939', '1901'],
  [2, 0, 'P', '“The inventor of dynamite”', 'Alfred Nobel', 'Albert Einstein', 'Marie Curie', 'Thomas Edison'],
  [3, 0, 'Q', 'Who wrote \'The Raven\', the poem whose bird keeps croaking \'Nevermore\'?', 'Edgar Allan Poe', 'Walt Whitman', 'Emily Dickinson', 'Robert Frost'],
  [4, 0, 'B', 'Connect these two meanings: the board an artist holds to mix paints on, and the range of colors used in a particular painting.', 'Palette', 'Easel', 'Canvas', 'Pigment'],
  [6, 0, 'Q', 'Fill the blank: In \'The Wizard of Oz\', Dorothy follows the ____ Brick Road.', 'Yellow', 'Red', 'Golden', 'Emerald'], // (BLANK),
  [0, 0, 'P', '“The Land of a Thousand Lakes”', 'Finland', 'Sweden', 'Canada', 'Norway'],
  [1, 0, 'Q', 'Samurai were the warrior class of which country?', 'Japan', 'China', 'Korea', 'India'],
  [2, 0, 'C', 'What do the heart, the lungs, and the liver share?', 'They are organs in the human body', 'They are muscles', 'They are bones', 'They are glands in the neck'],
  [3, 0, 'Q', 'Fill the blank: Harry Potter attends school at ____.', 'Hogwarts', 'Rivendell', 'Narnia', 'Camp Half-Blood'], // (BLANK),
  [4, 0, 'P', '“The Milkmaid”', 'Johannes Vermeer', 'Rembrandt', 'Frans Hals', 'Pieter Bruegel the Elder'],
  [6, 0, 'C', 'What do Blinky, Pinky, and Clyde share?', 'They are ghosts in Pac-Man', 'They are ghosts in Ghostbusters', 'They are reindeer in a Christmas special', 'They are villains in Scooby-Doo'],
  [0, 0, 'Q', 'What is the capital of Greece?', 'Athens', 'Thessaloniki', 'Sparta', 'Corinth'],
  [1, 0, 'C', 'What do the New Deal, the Hundred Days, and Franklin D. Roosevelt share?', 'They were part of the U.S. response to the Great Depression', 'They were part of the U.S. response to World War II', 'They were part of the Progressive Era', 'They were part of the Cold War'],
  [2, 0, 'Q', 'What is the chemical symbol for fluorine?', 'F', 'Fl', 'Fe', 'Fr'],
  [3, 0, 'C', 'What do a centaur, a minotaur, and a chimera share?', 'They are hybrid creatures of Greek myth', 'They are monsters from Norse myth', 'They are Egyptian gods', 'They are Roman soldiers'],
  [4, 0, 'Q', 'What is the person who leads an orchestra with a baton called?', 'Conductor', 'Composer', 'Soloist', 'Luthier'],
  [5, 0, 'P', '“The Green Jacket”', 'The Masters', 'The Open Championship', 'The PGA Championship', 'The U.S. Open'],
  [0, 0, 'Q', 'Fill the blank: The smallest ocean in the world is the ____ Ocean.', 'Arctic', 'Atlantic', 'Indian', 'Southern'], // (BLANK),
  [1, 1, 'B', 'Connect these two meanings: the French spa town, and the collaborationist French government based there during World War II.', 'Vichy', 'Pétain', 'Laval', 'Orléans'],
  [2, 0, 'Q', 'Which of these is NOT a planet in our solar system?', 'Pluto', 'Mars', 'Venus', 'Neptune'], // (NOT),
  [3, 0, 'B', "Connect these two meanings: the first name of the narrator of 'The Great Gatsby', and a small cut in the skin.", 'Nick', 'Scratch', 'Chip', 'Mark'],
  [4, 0, 'Q', 'Fill the blank: In \'The Nutcracker\', the heroine meets the Sugar Plum ____.', 'Fairy', 'Queen', 'Princess', 'Witch'], // (BLANK),
  [6, 0, 'P', '“Just keep swimming”', 'Dory', 'Nemo', 'Marlin', 'Crush'],
  [0, 0, 'Q', 'Which river flows through London?', 'Thames', 'Seine', 'Rhine', 'Danube'],
  [1, 1, 'C', 'What do Oda Nobunaga, Toyotomi Hideyoshi, and Tokugawa Ieyasu share?', 'They reunified Japan', 'They were emperors of Japan', 'They founded the samurai class', 'They were shoguns of the Kamakura period'],
  [2, 0, 'Q', 'Fill the blank: Light travels at about ____ kilometres per second in a vacuum.', '300,000', '30,000', '300', '3,000,000'], // (BLANK),
  [3, 0, 'C', "What do Scarlett O'Hara, Rhett Butler, and Ashley Wilkes share?", 'They are characters in Gone with the Wind', 'They are characters in To Kill a Mockingbird', 'They are characters in The Great Gatsby', 'They are characters in Little Women'],
  [4, 0, 'P', '“The Swing”', 'Jean-Honoré Fragonard', 'François Boucher', 'Antoine Watteau', 'Thomas Gainsborough'],
  [5, 0, 'Q', 'How many yards long is an American football field between the goal lines?', '100 yards', '80 yards', '90 yards', '120 yards'],
  [0, 0, 'C', 'What do Bermuda, the Cayman Islands, and Gibraltar share?', 'They are British Overseas Territories', 'They are territories of the United States', 'They are French overseas departments', 'They are independent island nations'],
  [1, 0, 'Q', 'The Crusades were fought mainly over control of which city?', 'Jerusalem', 'Rome', 'Constantinople', 'Mecca'],
  [2, 0, 'B', 'Connect these two meanings: the organ used for hearing, and a spike of corn kernels.', 'Ear', 'Eye', 'Leaf', 'Cob'],
  [3, 0, 'Q', 'Which creature, half man and half bull, was kept in the Labyrinth on Crete?', 'The Minotaur', 'The Sphinx', 'The Hydra', 'The Chimera'],
  [4, 0, 'P', '“The Blue Boy”', 'Thomas Gainsborough', 'Joshua Reynolds', 'John Constable', 'J. M. W. Turner'],
  [6, 0, 'Q', 'The Smurfs are small creatures with what color skin?', 'Blue', 'Green', 'Purple', 'Orange'],
  [0, 0, 'C', 'What do Cyprus, Malta, and Iceland share?', 'They are island nations in Europe', 'They are island nations in the Caribbean', 'They are island nations in the South Pacific', 'They are landlocked countries in Europe'],
  [1, 0, 'Q', 'In what year did the American Civil War begin?', '1861', '1850', '1876', '1800'],
  [2, 0, 'P', '“Sea Cow”', 'Manatee', 'Walrus', 'Dugong', 'Sea lion'],
  [3, 0, 'Q', "Who wrote 'Frankenstein'?", 'Mary Shelley', 'Bram Stoker', 'Robert Louis Stevenson', 'Oscar Wilde'],
  [4, 0, 'P', '“The Garden of Earthly Delights”', 'Hieronymus Bosch', 'Pieter Bruegel the Elder', 'Albrecht Dürer', 'Jan van Eyck'],
  [5, 0, 'Q', 'Fill the blank: A free throw in basketball is worth ____ point.', '1', '2', '3', '4'], // (BLANK),
  [0, 0, 'C', 'What do Guam, Puerto Rico, and the U.S. Virgin Islands share?', 'They are territories of the United States', 'They are states of Mexico', 'They are British Overseas Territories', 'They are independent nations in the Pacific'],
  [1, 0, 'Q', "Hadrian's Wall was built across the north of which modern country?", 'England', 'Scotland', 'Wales', 'Ireland'],
  [2, 1, 'C', 'What do the femur, the tibia, and the fibula share?', 'They are bones in the leg', 'They are muscles in the arm', 'They are bones in the skull', 'They are joints in the hand'],
  [3, 0, 'Q', 'What is the name of King Arthur\'s sword?', 'Excalibur', 'Andúril', 'Sting', 'Orcrist'],
  [4, 0, 'B', 'Connect these two meanings: the pointed style of medieval cathedrals like Notre-Dame, and a type of spooky novel featuring old castles.', 'Gothic', 'Romanesque', 'Baroque', 'Classical'],
  [6, 0, 'C', 'What do Pikachu, Bulbasaur, and Charmander share?', 'They are Pokémon', 'They are Digimon', 'They are Mario enemies', 'They are Sonic characters'],
  [0, 0, 'Q', 'Fill the blank: The capital of Denmark is ____.', 'Copenhagen', 'Oslo', 'Stockholm', 'Helsinki'], // (BLANK),
  [1, 1, 'C', 'What do Ivan III, Ivan IV, and Peter I share?', 'They were rulers of Russia', 'They were rulers of Poland', 'They were emperors of Byzantium', 'They were khans of the Golden Horde'],
  [2, 0, 'Q', 'What force pulls falling objects toward the Earth?', 'Gravity', 'Friction', 'Magnetism', 'Inertia'],
  [3, 0, 'P', '“Bella Swan”', 'Twilight', 'The Hunger Games', 'Divergent', 'The Mortal Instruments'],
  [4, 0, 'Q', 'A crescendo tells musicians to get gradually what?', 'Louder', 'Softer', 'Faster', 'Slower'],
  [6, 0, 'P', '“You\'ve got a friend in me”', 'Toy Story', 'Shrek', 'Monsters, Inc.', 'Finding Nemo'],
  [0, 0, 'Q', 'Which of these deserts is NOT in Asia?', 'Kalahari', 'Gobi', 'Thar', 'Taklamakan'], // (NOT),
  [1, 1, 'P', '“The Medicean Stars”', 'Galileo Galilei', 'Johannes Kepler', 'Tycho Brahe', 'Isaac Newton'],
  [2, 0, 'Q', 'Fill the blank: The chemical formula for carbon dioxide is ____.', 'CO2', 'CO', 'C2O', 'O2'], // (BLANK),
  [3, 1, 'P', '“Still I’ll rise”', 'Maya Angelou', 'Gwendolyn Brooks', 'Nikki Giovanni', 'Alice Walker'],
  [4, 0, 'Q', 'A large group of people singing together is called what?', 'A choir', 'A band', 'A quartet', 'An orchestra'],
  [5, 0, 'P', '“The House That Ruth Built”', 'Yankee Stadium', 'Fenway Park', 'Wrigley Field', 'Dodger Stadium'],
  [0, 0, 'Q', 'Which of these countries is NOT landlocked?', 'Kenya', 'Uganda', 'Zambia', 'Zimbabwe'], // (NOT),
  [1, 1, 'P', '“The Sick Man of Europe”', 'The Ottoman Empire', 'The Russian Empire', 'Austria-Hungary', 'The Spanish Empire'],
  [2, 0, 'Q', 'What do bees make in their hives?', 'Honey', 'Wax candles', 'Silk', 'Milk'],
  [3, 1, 'B', 'Connect these two meanings: Homer\'s epic of a hero\'s ten-year voyage home, and any long, wandering journey.', 'Odyssey', 'Exodus', 'Pilgrimage', 'Saga'],
  [4, 0, 'Q', 'What is the instrumental piece that opens an opera called?', 'The overture', 'The aria', 'The finale', 'The libretto'],
  [6, 1, 'C', 'What do Winterfell, King\'s Landing, and Braavos share?', 'They are places in Game of Thrones', 'They are places in The Lord of the Rings', 'They are planets in Star Wars', 'They are cities in Dune'],
  [0, 0, 'Q', 'Which is the largest peninsula in the world?', 'Arabian Peninsula', 'Iberian Peninsula', 'Scandinavian Peninsula', 'Malay Peninsula'],
  [1, 1, 'C', 'What do the sinking of the Lusitania, the Zimmermann Telegram, and unrestricted submarine warfare share?', 'They pushed the United States into World War I', 'They caused the Russian Revolution', 'They ended World War I', 'They pushed the United States into World War II'],
  [2, 0, 'Q', 'Fill the blank: A solution with a pH of 7 is ____.', 'Neutral', 'Acidic', 'Alkaline', 'Concentrated'], // (BLANK),
  [3, 1, 'B', "Connect these two meanings: the surname of Joyce's Leopold in 'Ulysses', and a flower opening on a plant.", 'Bloom', 'Rose', 'Bud', 'Leaf'],
  [4, 0, 'Q', 'The Star-Spangled Banner is the national anthem of which country?', 'The United States', 'Canada', 'The United Kingdom', 'Australia'],
  [6, 1, 'C', 'What do \'Sgt. Pepper\'s Lonely Hearts Club Band\', \'Abbey Road\', and \'Revolver\' share?', 'They are albums by the Beatles', 'They are albums by the Rolling Stones', 'They are albums by Queen', 'They are albums by Led Zeppelin'],
  [0, 0, 'Q', 'Which of these is NOT a peninsula?', 'Greenland', 'Florida', 'Arabian Peninsula', 'Yucatán Peninsula'], // (NOT),
  [1, 2, 'C', 'What do Doge Enrico Dandolo, the year 1204, and the sack of Constantinople share?', 'They belong to the Fourth Crusade', 'They belong to the First Crusade', 'They belong to the Second Crusade', 'They belong to the Third Crusade'],
  [2, 0, 'Q', 'Fill the blank: The Moon shines by reflecting light from ____.', 'The Sun', 'Earth', 'Mars', 'Venus'], // (BLANK),
  [3, 1, 'C', 'What do Selma Lagerlöf (1909), Sigrid Undset (1928), and Gabriela Mistral (1945) share?', 'They are women who won the Nobel Prize in Literature', 'They all won the Nobel Peace Prize', 'They were all Swedish', 'They all wrote in English'],
  [4, 0, 'Q', 'Which of these is NOT a string instrument?', 'Flute', 'Violin', 'Viola', 'Cello'], // (NOT),
  [5, 1, 'C', 'What do heavyweight, welterweight, and flyweight share?', 'They are weight divisions in boxing', 'They are horse racing classes', 'They are rowing categories', 'They are wrestling championships'],
  [0, 0, 'Q', 'Which mountain is the highest in Japan?', 'Mount Fuji', 'Mount Kita', 'Mount Aso', 'Mount Tate'],
  [1, 2, 'B', 'Connect these two meanings: the Hashashin, a medieval Nizari Ismaili order feared for killing its enemies, and the modern word for a political murderer that comes from their name.', 'Assassin', 'Mujahideen', 'Fedayeen', 'Janissary'],
  [2, 0, 'Q', 'Which of these materials is an electrical insulator?', 'Rubber', 'Copper', 'Aluminium', 'Silver'],
  [3, 1, 'C', 'What do Tom Sawyer, Becky Thatcher, and Injun Joe share?', 'They are characters in The Adventures of Tom Sawyer', 'They are characters in Adventures of Huckleberry Finn', 'They are characters in The Prince and the Pauper', 'They are characters in Life on the Mississippi'],
  [4, 0, 'B', 'Connect these two meanings: a building where Greeks worshipped their gods, and the flat part of your head beside your forehead.', 'Temple', 'Shrine', 'Altar', 'Chapel'],
  [5, 0, 'Q', 'Which of these is NOT one of the bases on a baseball diamond?', 'Fifth base', 'First base', 'Second base', 'Third base'], // (NOT),
  [0, 1, 'B', 'Connect these two meanings: the capital of North Carolina, and the Elizabethan explorer Sir Walter ____.', 'Raleigh', 'Charlotte', 'Durham', 'Asheville'],
  [1, 0, 'Q', 'Which of these men was NOT a leader during World War II?', 'Kaiser Wilhelm II', 'Winston Churchill', 'Franklin D. Roosevelt', 'Joseph Stalin'], // (NOT),
  [2, 1, 'B', 'Connect these two meanings: a small burrowing mammal, and a small dark spot on the skin.', 'Mole', 'Vole', 'Wart', 'Shrew'],
  [3, 0, 'Q', 'Which of these was NOT one of the nine members of the Fellowship of the Ring?', 'Gollum', 'Frodo Baggins', 'Samwise Gamgee', 'Aragorn'], // (NOT),
  [4, 0, 'C', 'What do Andy Warhol, Roy Lichtenstein, and Claes Oldenburg share?', 'They are Pop artists', 'They are Abstract Expressionists', 'They are Impressionists', 'They are Surrealists'],
  [5, 0, 'Q', 'Which of these is NOT an NFL team?', 'San Antonio Spurs', 'Dallas Cowboys', 'Denver Broncos', 'Seattle Seahawks'], // (NOT),
  [0, 1, 'C', 'What do Zambia, Zimbabwe, and Botswana share?', 'They are landlocked countries in southern Africa', 'They are island nations off the coast of Africa', 'They are countries in West Africa', 'They are former Portuguese colonies'],
  [1, 0, 'Q', 'Fill the blank: Columbus first reached the Americas in ____.', '1492', '1498', '1520', '1620'], // (BLANK),
  [2, 1, 'P', '“The discoverer of the electron”', 'J. J. Thomson', 'Ernest Rutherford', 'James Chadwick', 'Niels Bohr'],
  [3, 0, 'Q', 'Which of these creatures is NOT from Greek mythology?', 'Leprechaun', 'Minotaur', 'Centaur', 'Hydra'], // (NOT),
  [4, 1, 'C', 'What do \'The Calling of Saint Matthew\', \'Supper at Emmaus\', and \'Amor Vincit Omnia\' share?', 'They are paintings by Caravaggio', 'They are paintings by Rembrandt', 'They are paintings by Peter Paul Rubens', 'They are paintings by Annibale Carracci'],
  [6, 0, 'Q', 'In \'The Wizard of Oz\', what is the name of Dorothy\'s little dog?', 'Toto', 'Fido', 'Spot', 'Rex'],
  [0, 1, 'B', 'Connect these two meanings: the capital of North Dakota, and the German chancellor Otto von ____.', 'Bismarck', 'Fargo', 'Berlin', 'Hamburg'],
  [1, 0, 'Q', 'Fill the blank: The Russian Revolution of ____ overthrew the tsar and brought the Bolsheviks to power.', '1917', '1905', '1922', '1881'], // (BLANK),
  [2, 1, 'P', '“The Fight-or-Flight Hormone”', 'Adrenaline', 'Insulin', 'Melatonin', 'Thyroxine'],
  [3, 0, 'Q', 'The Hindu god Ganesha has the head of which animal?', 'Elephant', 'Monkey', 'Tiger', 'Snake'],
  [4, 1, 'C', 'What do \'Clair de lune\', \'La mer\', and \'Prélude à l\'après-midi d\'un faune\' share?', 'They are works by Claude Debussy', 'They are works by Maurice Ravel', 'They are works by Erik Satie', 'They are works by Gabriel Fauré'],
  [5, 0, 'Q', 'Which swimming stroke is generally the fastest?', 'Freestyle', 'Backstroke', 'Breaststroke', 'Butterfly'],
  [0, 1, 'P', '“The Yellow River”', 'Huang He', 'Yangtze River', 'Mekong River', 'Pearl River'],
  [1, 0, 'Q', 'Fill the blank: In legend, Greek soldiers hid inside a giant wooden ____ to enter Troy.', 'Horse', 'Ship', 'Elephant', 'Tower'], // (BLANK),
  [2, 1, 'P', '“The first Nobel Prize in Physics, 1901”', 'Wilhelm Röntgen', 'Marie Curie', 'Albert Einstein', 'Max Planck'],
  [3, 0, 'Q', "Fill the blank: In 'The Jungle Book', the boy Mowgli is raised by ____.", 'Wolves', 'Tigers', 'Bears', 'Monkeys'], // (BLANK),
  [4, 1, 'P', '“The New World Symphony”', 'Antonín Dvořák', 'Bedřich Smetana', 'Johannes Brahms', 'Anton Bruckner'],
  [6, 0, 'Q', 'Fill the blank: The heroine of Disney\'s \'Beauty and the Beast\' is named ____.', 'Belle', 'Ariel', 'Jasmine', 'Aurora'], // (BLANK),
  [0, 1, 'P', '“The Warm Heart of Africa”', 'Malawi', 'Zambia', 'Mozambique', 'Zimbabwe'],
  [1, 0, 'Q', 'Who was prime minister of Britain for most of World War II?', 'Winston Churchill', 'Neville Chamberlain', 'Clement Attlee', 'Anthony Eden'],
  [2, 1, 'C', 'What do the Atlantic, the Pacific, and the Indian share?', 'They are oceans', 'They are seas', 'They are continents', 'They are currents'],
  [3, 0, 'Q', 'Macbeth murders his way to the throne of which country?', 'Scotland', 'England', 'Ireland', 'Wales'],
  [4, 1, 'B', 'Connect these two meanings: the arched ceiling of a Gothic cathedral, and the locked room where a bank keeps its money.', 'Vault', 'Crypt', 'Dome', 'Nave'],
  [5, 1, 'Q', 'Which of these is NOT one of the four Grand Slam tennis tournaments?', 'The Davis Cup', 'Wimbledon', 'The French Open', 'The U.S. Open'], // (NOT),
  [0, 2, 'C', 'What do the Ob, the Yenisei, and the Lena share?', 'They are Siberian rivers that flow into the Arctic Ocean', 'They are rivers that flow into the Caspian Sea', 'They are tributaries of the Volga', 'They are rivers in China'],
  [1, 0, 'Q', 'Fill the blank: The United States declared independence in ____.', '1776', '1789', '1620', '1861'], // (BLANK),
  [2, 1, 'B', 'Connect these two meanings: the low area of land drained by a river, and a wide shallow bowl used for washing.', 'Basin', 'Valley', 'Sink', 'Delta'],
  [3, 0, 'Q', 'Apollo\'s twin sister, the Greek goddess of the hunt, is named what?', 'Artemis', 'Athena', 'Hestia', 'Demeter'],
  [4, 2, 'P', '“The 24 Caprices”', 'Niccolò Paganini', 'Antonio Vivaldi', 'Giuseppe Tartini', 'Pietro Locatelli'],
  [5, 1, 'Q', 'Which of these is NOT one of golf’s four major championships?', 'The Players Championship', 'The Masters', 'The U.S. Open', 'The PGA Championship'], // (NOT),
  [0, 2, 'C', 'What do Martinique, Guadeloupe, and Réunion share?', 'They are overseas departments of France', 'They are overseas territories of Spain', 'They are independent Caribbean nations', 'They are provinces of Canada'],
  [1, 0, 'Q', "Fill the blank: Egypt's New Kingdom pharaohs were buried in the Valley of the ____.", 'Kings', 'Queens', 'Gods', 'Priests'], // (BLANK),
  [2, 2, 'P', '“The Immortal Jellyfish”', 'Turritopsis dohrnii', 'Aurelia aurita', 'Chironex fleckeri', 'Cyanea capillata'],
  [3, 1, 'Q', 'Which of these was NOT written by Victor Hugo?', 'Madame Bovary', 'Les Misérables', 'The Hunchback of Notre Dame', 'Ninety-Three'], // (NOT),
  [4, 1, 'Q', 'Fill the blank: An interval spanning eight notes, from C up to the next C, is an ____.', 'Octave', 'Fifth', 'Third', 'Unison'], // (BLANK),
  [6, 1, 'C', 'What do Eleven, Mike Wheeler, and Dustin Henderson share?', 'They are characters in Stranger Things', 'They are characters in The Goonies', 'They are characters in E. T. the Extra-Terrestrial', 'They are characters in Super 8'],
  [0, 0, 'Q', 'Fill the blank: The Mojave Desert lies mainly in the U.S. state of ____.', 'California', 'Texas', 'New Mexico', 'Utah'], // (BLANK),
  [1, 3, 'B', 'Connect these two meanings: the Danish peninsula, and the 1916 naval battle fought off its coast between Britain and Germany.', 'Jutland', 'Zealand', 'Funen', 'Schleswig'],
  [2, 0, 'Q', 'Which of these is NOT a bird?', 'Bat', 'Penguin', 'Ostrich', 'Kiwi'], // (NOT),
  [3, 1, 'C', 'What do Elinor and Marianne Dashwood share?', 'They are the sisters in Sense and Sensibility', 'They are the sisters in Pride and Prejudice', 'They are the sisters in Little Women', 'They are the sisters in Wuthering Heights'],
  [4, 1, 'Q', 'Fill the blank: The Statue of Liberty was sculpted by Frédéric Auguste ____.', 'Bartholdi', 'Eiffel', 'Rodin', 'Barrias'], // (BLANK),
  [5, 1, 'B', 'Connect these two meanings: two strokes under par on a golf hole, and the national bird of the United States.', 'Eagle', 'Birdie', 'Albatross', 'Condor'],
  [0, 1, 'Q', 'Which peak is the third-highest mountain in the world?', 'Kangchenjunga', 'Lhotse', 'Makalu', 'Cho Oyu'],
  [1, 0, 'Q', 'In what year did the United States enter World War II?', '1941', '1939', '1943', '1917'],
  [2, 3, 'P', '“The element named for Vanadis, a Norse goddess of beauty”', 'Vanadium', 'Titanium', 'Thorium', 'Tantalum'],
  [3, 1, 'Q', "Fill the blank: Anna Karenina's husband is Alexei ____.", 'Karenin', 'Vronsky', 'Levin', 'Oblonsky'], // (BLANK),
  [4, 1, 'Q', 'Singing \'a cappella\' means singing how?', 'Without instrumental accompaniment', 'With a full orchestra', 'In Latin only', 'Very quietly'],
  [6, 1, 'B', 'Connect these two meanings: the band that sang \'Hotel California\', and birds of prey with hooked beaks.', 'Eagles', 'Hawks', 'Falcons', 'Owls'],
  [0, 1, 'Q', 'Fill the blank: The capital of Poland is ____.', 'Warsaw', 'Kraków', 'Gdańsk', 'Prague'], // (BLANK),
  [1, 0, 'Q', 'Which of these women was NOT a wife of Henry VIII?', 'Mary, Queen of Scots', 'Catherine of Aragon', 'Anne Boleyn', 'Jane Seymour'], // (NOT),
  [2, 3, 'C', 'What do Hadley, Ferrel, and Polar share?', 'They are atmospheric circulation cells in each hemisphere', 'They are layers of the atmosphere', 'They are types of ocean currents', 'They are cloud genera'],
  [3, 1, 'Q', 'Who wrote the modernist poem \'The Waste Land\', published in 1922?', 'T. S. Eliot', 'Ezra Pound', 'W. B. Yeats', 'James Joyce'],
  [4, 1, 'Q', 'Although its body is made of brass, the saxophone belongs to which instrument family?', 'Woodwind', 'Brass', 'Percussion', 'Strings'],
  [5, 1, 'P', '“The Fall Classic”', 'The World Series', 'The Super Bowl', 'The Stanley Cup Final', 'The NBA Finals'],
  [0, 1, 'Q', 'The Zambezi River flows into which ocean?', 'Indian Ocean', 'Atlantic Ocean', 'Pacific Ocean', 'Arctic Ocean'],
  [1, 1, 'Q', 'The Spanish Civil War began in what year?', '1936', '1931', '1923', '1939'],
  [2, 0, 'Q', 'Steel is an alloy of iron with a small amount of which element?', 'Carbon', 'Copper', 'Zinc', 'Tin'],
  [3, 2, 'P', '“Tell me, what is it you plan to do with your one wild and precious life?”', 'Mary Oliver', 'Sylvia Plath', 'Anne Sexton', 'Adrienne Rich'],
  [4, 1, 'Q', 'Which of these paintings is NOT by Leonardo da Vinci?', 'Primavera', 'Annunciation', 'Ginevra de\' Benci', 'Lady with an Ermine'], // (NOT),
  [5, 1, 'C', 'What do John Isner and Nicolas Mahut share?', 'They played the longest match in tennis history, at Wimbledon in 2010', 'They are the only men to win Wimbledon five times', 'They met in the 2010 Wimbledon final', 'They share the record for the fastest serve'],
  [0, 1, 'Q', 'Fill the blank: The ____ is the longest river in Asia.', 'Yangtze River', 'Yellow River', 'Mekong River', 'Ganges River'], // (BLANK),
  [1, 1, 'Q', 'Which of these men was NOT one of the Allied “Big Three” leaders in World War II?', 'Charles de Gaulle', 'Winston Churchill', 'Franklin D. Roosevelt', 'Joseph Stalin'], // (NOT),
  [2, 1, 'Q', 'What is the chemical symbol for mercury?', 'Hg', 'Mr', 'Mc', 'He'],
  [3, 2, 'P', '“A madeleine dipped in tea”', 'In Search of Lost Time', 'Ulysses', 'Mrs Dalloway', 'The Magic Mountain'],
  [4, 1, 'Q', 'Which of these buildings is NOT by Antoni Gaudí?', 'The Guggenheim Museum Bilbao', 'The Sagrada Família', 'Casa Batlló', 'Casa Milà'], // (NOT),
  [6, 1, 'C', 'What do \'Respect\', \'Think\', and \'Chain of Fools\' share?', 'They are songs by Aretha Franklin', 'They are songs by Tina Turner', 'They are songs by Diana Ross', 'They are songs by Whitney Houston'],
  [0, 1, 'Q', 'Which of these countries is NOT in South America?', 'Panama', 'Colombia', 'Ecuador', 'Peru'], // (NOT),
  [1, 1, 'Q', 'Fill the blank: The ____ Offensive of 1968 shook American public opinion on the Vietnam War.', 'Tet', 'Hue', 'Khe Sanh', 'Ia Drang'], // (BLANK),
  [2, 1, 'Q', 'Which vitamin does human skin make when exposed to sunlight?', 'Vitamin D', 'Vitamin A', 'Vitamin B12', 'Vitamin C'],
  [3, 2, 'C', 'What do Juan Ramón Jiménez (1956), Eugenio Montale (1975), and Vicente Aleixandre (1977) share?', 'They are poets who won the Nobel Prize in Literature', 'They all won the Nobel Peace Prize', 'They are Spanish novelists', 'They all declined the Nobel Prize'],
  [4, 1, 'Q', 'Who composed the opera \'Madama Butterfly\'?', 'Giacomo Puccini', 'Giuseppe Verdi', 'Georges Bizet', 'Richard Wagner'],
  [5, 2, 'C', 'What do the Montreal Canadiens, the New York Yankees, and the Boston Celtics share?', 'Each has won more championships than any other team in its league', 'They are the oldest teams in their leagues', 'They each won the most recent championship in their league', 'They all play in New York'],
  [0, 1, 'Q', 'Which mountain is the highest in Canada?', 'Mount Logan', 'Mount Saint Elias', 'Mount Columbia', 'Mount Lucania'],
  [1, 1, 'Q', 'Charlemagne was crowned emperor in Rome in which year?', '800', '768', '843', '962'],
  [2, 1, 'Q', 'What is the SI unit of force?', 'Newton', 'Joule', 'Watt', 'Pascal'],
  [3, 3, 'P', '“April is the cruellest month”', 'The Waste Land', 'The Canterbury Tales', 'Four Quartets', 'The Hollow Men'],
  [4, 1, 'Q', 'Which of these is NOT an art movement?', 'Chiaroscuro', 'Cubism', 'Fauvism', 'Dada'], // (NOT),
  [6, 2, 'B', 'Connect these two meanings: the Oscar-winning drama about colliding lives in Los Angeles, and a collision between cars.', 'Crash', 'Impact', 'Collision', 'Wreck'],
  [0, 1, 'Q', 'Fill the blank: The capital of Bangladesh is ____.', 'Dhaka', 'Kolkata', 'Kathmandu', 'Colombo'], // (BLANK),
  [1, 1, 'Q', 'The Terracotta Army was buried near the tomb of which emperor?', 'Qin Shi Huang', 'Han Wudi', 'Tang Taizong', 'Kublai Khan'],
  [2, 1, 'Q', 'Fill the blank: The outer solid layer of Earth is called the ____.', 'Crust', 'Mantle', 'Core', 'Magma'], // (BLANK),
  [3, 3, 'C', 'What do the \'Kalevala\', the \'Shahnameh\', and the \'Nibelungenlied\' share?', 'They are national epics', 'They are Norse sagas', 'They are Arthurian romances', 'They are Greek tragedies'],
  [4, 1, 'Q', 'Which of these paintings is NOT by Francisco Goya?', 'Liberty Leading the People', 'Saturn Devouring His Son', 'The Third of May 1808', 'La Maja Desnuda'], // (NOT),
  [6, 2, 'C', 'What do \'Shrek\', \'Spirited Away\', and \'Finding Nemo\' share?', 'They won the Academy Award for Best Animated Feature', 'They were all made by Pixar', 'They were all directed by John Lasseter', 'They each won Best Picture'],
  [0, 1, 'Q', 'Fill the blank: Lake ____, on the Peru–Bolivia border, is the highest navigable lake in the world.', 'Titicaca', 'Poopó', 'Junín', 'Maracaibo'], // (BLANK),
  [1, 1, 'Q', 'The Falklands War of 1982 pitted Britain against which country?', 'Argentina', 'Chile', 'Spain', 'Brazil'],
  [2, 1, 'Q', 'Fill the blank: Absolute zero, the coldest possible temperature, is about ____ degrees Celsius.', '-273', '-100', '0', '-459'], // (BLANK),
  [3, 1, 'Q', 'Fill the blank: Tennessee Williams titled his play \'A Streetcar Named ____.\'', 'Desire', 'Passion', 'Destiny', 'Dreams'], // (BLANK),
  [4, 1, 'Q', 'Fill the blank: Mozart\'s serenade is \'Eine kleine ____musik.\'', 'Nacht', 'Tag', 'Abend', 'Morgen'], // (BLANK),
  [6, 2, 'P', '“The Eighth Wonder of the World”', 'King Kong', 'Godzilla', 'Mothra', 'Rodan'],
  [0, 1, 'Q', 'The Bosphorus connects the Black Sea to which smaller sea?', 'Sea of Marmara', 'Aegean Sea', 'Adriatic Sea', 'Caspian Sea'],
  [1, 1, 'Q', 'The Hagia Sophia in Constantinople was built under which Byzantine emperor?', 'Justinian I', 'Constantine I', 'Heraclius', 'Basil II'],
  [2, 1, 'Q', 'Which of these rocks is NOT igneous?', 'Marble', 'Granite', 'Basalt', 'Obsidian'], // (NOT),
  [3, 1, 'Q', "Who wrote 'Candide'?", 'Voltaire', 'Jean-Jacques Rousseau', 'Denis Diderot', 'Montesquieu'],
  [4, 1, 'Q', 'Which of these ballets is NOT by Tchaikovsky?', 'Coppélia', 'Swan Lake', 'The Nutcracker', 'The Sleeping Beauty'], // (NOT),
  [5, 2, 'P', '“9.58”', 'Usain Bolt', 'Noah Lyles', 'Yohan Blake', 'Tyson Gay'],
  [0, 1, 'Q', 'Fill the blank: ____ is the smallest of the five Great Lakes by surface area.', 'Lake Ontario', 'Lake Erie', 'Lake Michigan', 'Lake Huron'], // (BLANK),
  [1, 1, 'Q', 'Fill the blank: The Parthenon in Athens was a temple of the goddess ____.', 'Athena', 'Hera', 'Artemis', 'Demeter'], // (BLANK),
  [2, 1, 'Q', 'Who published the first widely recognised periodic table, in 1869?', 'Dmitri Mendeleev', 'John Dalton', 'Antoine Lavoisier', 'Niels Bohr'],
  [3, 1, 'Q', 'Which poet wrote songs that became the national anthems of two countries, India and Bangladesh?', 'Rabindranath Tagore', 'Muhammad Iqbal', 'Kazi Nazrul Islam', 'Sarojini Naidu'],
  [4, 2, 'Q', 'Impressionism took its name from the title of which 1872 Monet painting of Le Havre harbor at dawn?', 'Impression, Sunrise', 'Water Lilies', 'Rouen Cathedral', 'Poplars'],
  [6, 3, 'P', '“The first Black performer to win an Oscar”', 'Hattie McDaniel', 'Sidney Poitier', 'Halle Berry', 'Whoopi Goldberg'],
  [0, 2, 'Q', 'Porto-Novo is the official capital of which West African country, even though its government sits in Cotonou?', 'Benin', 'Togo', 'Burkina Faso', 'Niger'],
  [1, 1, 'Q', 'Malala Yousafzai shared the 2014 Nobel Peace Prize with which Indian children’s rights activist?', 'Kailash Satyarthi', 'Mother Teresa', 'Mahatma Gandhi', 'Jawaharlal Nehru'],
  [2, 1, 'Q', 'Fill the blank: In Newton’s second law, force equals mass times ____.', 'Acceleration', 'Velocity', 'Momentum', 'Friction'], // (BLANK),
  [3, 1, 'Q', 'Fill the blank: Huck Finn and Jim travel down the Mississippi on a ____.', 'Raft', 'Steamboat', 'Canoe', 'Barge'], // (BLANK),
  [4, 2, 'Q', 'Which electronic instrument, invented in 1920, is played without ever touching it?', 'Theremin', 'Ondes Martenot', 'Trautonium', 'Telharmonium'],
  [6, 3, 'C', 'What do \'My Left Foot\', \'There Will Be Blood\', and \'Lincoln\' share?', 'They are films for which Daniel Day-Lewis won Best Actor', 'They were all directed by Steven Spielberg', 'They each won Best Picture', 'They are all based on true stories'],
  [0, 2, 'Q', 'Which river is the deepest recorded river in the world, at about 220 metres?', 'Congo River', 'Yangtze River', 'Amazon River', 'Danube'],
  [1, 2, 'Q', 'The peace treaty of about 1259 BCE between Ramesses II and Hattusili III ended a long war between Egypt and which empire?', 'The Hittite Empire', 'The Assyrian Empire', 'The Babylonian Empire', 'The Mitanni Empire'],
  [2, 2, 'Q', 'Which element is the most electronegative?', 'Fluorine', 'Oxygen', 'Chlorine', 'Nitrogen'],
  [3, 1, 'Q', 'Which Greek playwright wrote \'Oedipus Rex\', about a king who discovers he has killed his father and married his mother?', 'Sophocles', 'Euripides', 'Aeschylus', 'Aristophanes'],
  [4, 2, 'Q', 'Paris\'s Centre Pompidou is called an \'inside-out building\' because what sits on its exterior?', 'Its structure and color-coded pipes', 'Its stained glass', 'Its gardens', 'Its statues'],
  [6, 1, 'Q', 'Who directed \'The Godfather\' (1972)?', 'Francis Ford Coppola', 'Martin Scorsese', 'William Friedkin', 'Sidney Lumet'],
  [0, 2, 'Q', 'In 2019, Gitega replaced Bujumbura as the political capital of which country?', 'Burundi', 'Rwanda', 'Tanzania', 'Uganda'],
  [1, 2, 'Q', 'Who in 1950 became the first Black recipient of the Nobel Peace Prize, for his work mediating in Palestine?', 'Ralph Bunche', 'Dag Hammarskjöld', 'Albert Luthuli', 'Lester B. Pearson'],
  [2, 2, 'Q', 'Aqua regia, the acid mixture that can dissolve gold, is made by mixing which two acids?', 'Nitric acid and hydrochloric acid', 'Nitric acid and sulfuric acid', 'Hydrochloric acid and sulfuric acid', 'Nitric acid and acetic acid'],
  [3, 1, 'Q', 'Arthur Miller\'s \'Death of a Salesman\' is built around which failing salesman?', 'Willy Loman', 'Biff Loman', 'Happy Loman', 'Charley'],
  [4, 2, 'Q', 'The jazz standard \'Take Five\', in 5/4 time, was composed by which member of the Dave Brubeck Quartet?', 'Paul Desmond', 'Dave Brubeck', 'Joe Morello', 'Eugene Wright'],
  [5, 1, 'Q', 'Which of these is NOT a race in American horse racing’s Triple Crown?', 'The Arlington Million', 'The Kentucky Derby', 'The Preakness Stakes', 'The Belmont Stakes'], // (NOT),
  [0, 2, 'Q', 'Which African lake is the longest freshwater lake in the world?', 'Lake Tanganyika', 'Lake Victoria', 'Lake Malawi', 'Lake Baikal'],
  [1, 2, 'Q', 'What were the artificial garden islands built by the Aztecs in the shallow lakes of the Valley of Mexico called?', 'Chinampas', 'Waru waru', 'Andenes', 'Qanats'],
  [2, 2, 'Q', 'Which enzyme, central to photosynthesis, is thought to be the most abundant protein on Earth?', 'RuBisCO', 'Amylase', 'Lactase', 'Cellulase'],
  [3, 2, 'Q', "The narrator-protagonist of Camus's 'The Stranger', who kills a man on a beach in Algiers, is named what?", 'Meursault', 'Rieux', 'Tarrou', 'Clamence'],
  [4, 2, 'Q', 'Fill the blank: London\'s Tate Modern art museum occupies a former ____ station on the Thames.', 'Power', 'Railway', 'Fire', 'Police'], // (BLANK),
  [6, 1, 'Q', 'Fill the blank: The Beatles formed in the English city of ____.', 'Liverpool', 'London', 'Manchester', 'Birmingham'], // (BLANK),
  [0, 2, 'Q', 'Fill the blank: ____, the capital of Vermont, is the least populous state capital in the United States.', 'Montpelier', 'Burlington', 'Augusta', 'Pierre'], // (BLANK),
  [1, 2, 'Q', 'Fill the blank: In 1956, Soviet troops crushed a nationwide uprising in ____.', 'Hungary', 'Poland', 'Czechoslovakia', 'East Germany'], // (BLANK),
  [2, 2, 'Q', 'Which element is the densest naturally occurring element?', 'Osmium', 'Iridium', 'Platinum', 'Gold'],
  [3, 2, 'Q', "Kafka's bank clerk who is arrested one morning for a crime that is never named is called what?", 'Josef K.', 'Gregor Samsa', 'Karl Rossmann', 'Georg Bendemann'],
  [4, 2, 'Q', 'Which of these is NOT a photographic process?', 'Fresco', 'Daguerreotype', 'Calotype', 'Cyanotype'], // (NOT),
  [6, 1, 'Q', 'Which of these films was NOT released in the 1970s?', 'E. T. the Extra-Terrestrial', 'Jaws', 'Star Wars', 'Grease'], // (NOT),
  [0, 3, 'Q', 'Which waterfall drops 226 metres in a single plunge on Guyana’s Potaro River?', 'Kaieteur Falls', 'Angel Falls', 'Yumbilla Falls', 'Salto Pará'],
  [1, 2, 'Q', 'The 1911 revolution that overthrew China’s Qing dynasty is known by what name?', 'The Xinhai Revolution', 'The Boxer Rebellion', 'The Taiping Rebellion', 'The May Fourth Movement'],
  [2, 2, 'Q', 'Fill the blank: One full rotation of Venus takes longer than its ____ around the Sun.', 'Orbit', 'Season', 'Eclipse', 'Daylight'], // (BLANK),
  [3, 2, 'Q', 'Fill the blank: Macbeth is Thane of Glamis and, as the witches hail him, Thane of ____.', 'Cawdor', 'Ross', 'Lennox', 'Fife'], // (BLANK),
  [4, 3, 'Q', 'John Cage\'s most famous work, premiered by David Tudor in 1952, asks the performer to play how many notes?', 'None at all', 'One note', 'Twelve notes', 'Only black keys'],
  [5, 2, 'Q', 'Which player has won the most Super Bowl rings, with seven?', 'Tom Brady', 'Joe Montana', 'Terry Bradshaw', 'Charles Haley'],
  [0, 3, 'Q', 'Fill the blank: ____ is an exclave of Azerbaijan, separated from the rest of the country by Armenia.', 'Nakhchivan', 'Nagorno-Karabakh', 'Kaliningrad', 'Cabinda'], // (BLANK),
  [1, 3, 'Q', 'Which country declared independence in 1804, becoming the first Black republic and the second independent nation in the Americas?', 'Haiti', 'Liberia', 'Ethiopia', 'Brazil'],
  [2, 2, 'Q', 'What is the SI unit of magnetic field strength?', 'Tesla', 'Gauss', 'Weber', 'Henry'],
  [3, 2, 'Q', 'Which of these is NOT a work by Franz Kafka?', 'The Man Without Qualities', 'The Trial', 'The Castle', 'The Metamorphosis'], // (NOT),
  [4, 3, 'Q', 'In \'Morning in a Pine Forest\', the bears were painted not by Ivan Shishkin but by which fellow Russian artist?', 'Konstantin Savitsky', 'Ilya Repin', 'Ivan Aivazovsky', 'Isaac Levitan'],
  [5, 2, 'Q', 'Which of these races is NOT part of the Triple Crown of Motorsport?', 'The Daytona 500', 'The Indianapolis 500', 'The Monaco Grand Prix', 'The 24 Hours of Le Mans'], // (NOT),
  [0, 3, 'Q', 'Fill the blank: The ____ is the largest left-bank tributary of the Amazon River.', 'Rio Negro', 'Madeira River', 'Tapajós River', 'Xingu River'], // (BLANK),
  [1, 3, 'Q', 'Monks Mound, the largest prehistoric earthen structure in the Americas, stands at which ancient city?', 'Cahokia', 'Moundville', 'Etowah', 'Poverty Point'],
  [2, 3, 'Q', 'Which of these scientists did NOT share the 1962 Nobel Prize in Medicine for the structure of DNA?', 'Rosalind Franklin', 'James Watson', 'Francis Crick', 'Maurice Wilkins'], // (NOT),
  [3, 3, 'Q', 'Which of these is NOT a novel by Hermann Hesse?', 'The Magic Mountain', 'Siddhartha', 'Steppenwolf', 'Narcissus and Goldmund'], // (NOT),
  [4, 3, 'Q', 'Monteverdi\'s \'L\'Orfeo\' of 1607 holds which place in opera history?', 'The earliest opera still regularly performed', 'The first opera ever written', 'The longest opera ever written', 'The first opera performed in public'],
  [5, 3, 'Q', 'In 2023, who became the first woman to land the Yurchenko double pike vault in international competition?', 'Simone Biles', 'Rebeca Andrade', 'Sunisa Lee', 'Jade Carey'],
  [0, 3, 'Q', 'In the 2015 enclave exchange between India and Bangladesh, how many Bangladeshi enclaves became part of India?', '51', '111', '74', '162'],
  [1, 3, 'Q', "In 1642, Abel Tasman became the first European to sight which island, which he named Van Diemen's Land?", 'Tasmania', 'New Zealand', 'Fiji', 'Tonga'],
  [2, 3, 'Q', 'Which element, atomic number 99, was first identified in 1952 in the debris of the first hydrogen bomb test?', 'Einsteinium', 'Fermium', 'Nobelium', 'Mendelevium'],
  [3, 3, 'Q', "Fill the blank: 'Water Margin' tells of ____ outlaws who gather at Liangshan Marsh.", '108', '100', '120', '72'], // (BLANK),
  [4, 3, 'Q', 'Who bought Van Gogh\'s \'The Red Vineyard\' in Brussels in 1890, the only painting he is known by name to have sold in his lifetime?', 'Anna Boch', 'Paul Gauguin', 'Émile Bernard', 'Theo van Gogh'],
  [5, 3, 'Q', 'Wilt Chamberlain holds the NBA single-game record with how many rebounds?', '55', '50', '48', '45'],
  // ---- BANK 3 ----
  [0, 0, 'Q', 'Which ocean does the Amazon River flow into?', 'Atlantic Ocean', 'Pacific Ocean', 'Indian Ocean', 'Arctic Ocean'],
  [1, 0, 'C', 'What do Neil Armstrong, Buzz Aldrin, and Michael Collins share?', 'They were the crew of Apollo 11', 'They were the crew of Apollo 8', 'They all walked on the Moon', 'They were the first men in space'],
  [2, 0, 'Q', 'Fill the blank: The force that slows down a sliding box is ____.', 'Friction', 'Gravity', 'Magnetism', 'Inertia'], // (BLANK),
  [3, 0, 'P', '“Big Brother is watching you”', 'Nineteen Eighty-Four', 'Brave New World', 'Fahrenheit 451', "The Handmaid's Tale"],
  [4, 0, 'Q', 'Fill the blank: The ____ of a piece describes how fast it goes.', 'Tempo', 'Volume', 'Pitch', 'Key'], // (BLANK),
  [5, 0, 'P', '“Float like a butterfly, sting like a bee”', 'Muhammad Ali', 'Joe Frazier', 'Sonny Liston', 'George Foreman'],
  [0, 0, 'Q', 'Fill the blank: The capital of Italy is ____.', 'Rome', 'Milan', 'Venice', 'Naples'], // (BLANK),
  [1, 0, 'B', 'Connect these two meanings: the Pennsylvania town, and the famous 1863 speech Abraham Lincoln delivered there.', 'Gettysburg', 'Antietam', 'Vicksburg', 'Appomattox'],
  [2, 0, 'C', 'What do a frog, a toad, and a newt share?', 'They are amphibians', 'They are reptiles', 'They are fish', 'They are insects'],
  [3, 0, 'P', '“The god of wine and theatre”', 'Dionysus', 'Apollo', 'Hermes', 'Pan'],
  [4, 0, 'Q', 'Who designed the Eiffel Tower in Paris?', 'Gustave Eiffel', 'Charles Garnier', 'Joseph Paxton', 'Isambard Kingdom Brunel'],
  [6, 0, 'C', 'What do Monica, Chandler, and Joey share?', 'They are characters on Friends', 'They are characters on Seinfeld', 'They are characters on The Office', 'They are characters on Cheers'],
  [0, 0, 'Q', 'Fill the blank: The largest island in the world is ____.', 'Greenland', 'New Guinea', 'Borneo', 'Madagascar'], // (BLANK),
  [1, 0, 'C', 'What do the Tang, Song, and Ming share?', 'They were dynasties of China', 'They were dynasties of Japan', 'They were kingdoms of Korea', 'They were empires of India'],
  [2, 0, 'P', '“Laughing gas”', 'Nitrous oxide', 'Carbon dioxide', 'Helium', 'Oxygen'],
  [3, 0, 'Q', "Who wrote 'The Wonderful Wizard of Oz'?", 'L. Frank Baum', 'C. S. Lewis', 'Lewis Carroll', 'J. M. Barrie'],
  [4, 0, 'P', '“The Scream”', 'Edvard Munch', 'Claude Monet', 'Pablo Picasso', 'Salvador Dalí'],
  [5, 0, 'Q', 'How high is a basketball hoop above the floor?', '10 feet', '9 feet', '11 feet', '12 feet'],
  [0, 0, 'C', 'What do the Suez, the Panama, and the Kiel share?', 'They are ship canals', 'They are straits in Asia', 'They are rivers in Europe', 'They are deserts in Africa'],
  [1, 0, 'Q', 'The language of ancient Rome was which of these?', 'Latin', 'Greek', 'Hebrew', 'Egyptian'],
  [2, 0, 'B', 'Connect these two meanings: a marine mammal with flippers, and a stamped emblem pressed into wax on a document.', 'Seal', 'Walrus', 'Otter', 'Beaver'],
  [3, 0, 'Q', '\'Romeo and Juliet\' is set in which Italian city?', 'Verona', 'Venice', 'Florence', 'Naples'],
  [4, 0, 'P', '“Für Elise”', 'Ludwig van Beethoven', 'Wolfgang Amadeus Mozart', 'Frédéric Chopin', 'Franz Liszt'],
  [5, 0, 'Q', 'Fill the blank: In golf, a score of one stroke under par on a hole is called a ____.', 'Birdie', 'Bogey', 'Eagle', 'Par'], // (BLANK),
  [0, 0, 'B', 'Connect these two meanings: the capital of Oregon, and the Massachusetts town famous for its 1692 witch trials.', 'Salem', 'Portland', 'Eugene', 'Bend'],
  [1, 0, 'Q', 'The settlers who founded Jamestown in 1607 came from which country?', 'England', 'Spain', 'France', 'The Netherlands'],
  [2, 0, 'P', '“The Blue Planet”', 'Earth', 'Neptune', 'Uranus', 'Mars'],
  [3, 0, 'Q', 'Which of these is NOT a Hogwarts house?', 'Thunderbird', 'Gryffindor', 'Slytherin', 'Ravenclaw'], // (NOT),
  [4, 0, 'C', 'What do \'The Nutcracker\', \'Swan Lake\', and \'The Sleeping Beauty\' share?', 'They are ballets by Tchaikovsky', 'They are operas by Verdi', 'They are symphonies by Beethoven', 'They are ballets by Stravinsky'],
  [6, 0, 'P', '“The King of Rock and Roll”', 'Elvis Presley', 'Chuck Berry', 'Buddy Holly', 'Little Richard'],
  [0, 0, 'Q', 'Fill the blank: The capital of Sweden is ____.', 'Stockholm', 'Oslo', 'Helsinki', 'Copenhagen'], // (BLANK),
  [1, 0, 'P', '“The Mayflower Compact”', 'The Pilgrims', 'The Quakers', 'The Virginia Company', 'The Puritans'],
  [2, 0, 'Q', 'What is the chemical symbol for aluminium?', 'Al', 'Am', 'Ar', 'Au'],
  [3, 0, 'C', 'What do Athena, Apollo, and Artemis share?', 'They are all children of Zeus', 'They are all Titans', 'They are all Norse gods', 'They are all sea deities'],
  [4, 0, 'Q', 'Which is the largest and lowest-sounding brass instrument?', 'Tuba', 'Trumpet', 'Cornet', 'French horn'],
  [5, 0, 'C', 'What do a touchdown, a field goal, and a safety share?', 'They are ways to score points in American football', 'They are ways to score points in basketball', 'They are baseball plays', 'They are soccer plays'],
  [0, 0, 'Q', 'The Mississippi River flows into which body of water?', 'Gulf of Mexico', 'Gulf of California', 'Hudson Bay', 'Great Salt Lake'],
  [1, 0, 'P', '“The Empire on Which the Sun Never Sets”', 'The British Empire', 'The Spanish Empire', 'The Ottoman Empire', 'The French Empire'],
  [2, 0, 'C', 'What do uranium, plutonium, and radium share?', 'They are radioactive elements', 'They are gases at room temperature', 'They are alkali metals', 'They are chemical compounds'],
  [3, 0, 'B', "Connect these two meanings: Melville's whale-hunting captain in 'Moby-Dick', and a king of Israel in the Old Testament.", 'Ahab', 'Ishmael', 'Jonah', 'Saul'],
  [4, 0, 'Q', 'Fill the blank: The Parthenon in Athens was built as a temple to the goddess ____.', 'Athena', 'Hera', 'Artemis', 'Aphrodite'], // (BLANK),
  [6, 0, 'P', '“I am your father”', 'Darth Vader', 'Luke Skywalker', 'Obi-Wan Kenobi', 'Yoda'],
  [0, 0, 'Q', 'Which of these is NOT a European national capital?', 'Milan', 'Paris', 'Madrid', 'Vienna'], // (NOT),
  [1, 0, 'B', 'Connect these two meanings: the ancient capital of Egypt on the Nile, and the Tennessee city named after it.', 'Memphis', 'Cairo', 'Thebes', 'Alexandria'],
  [2, 0, 'Q', 'Which organ pumps blood around the human body?', 'The heart', 'The liver', 'The lung', 'The kidney'],
  [3, 0, 'C', 'What do George Milton, Lennie Small, and Curley share?', 'They are characters in Of Mice and Men', 'They are characters in The Grapes of Wrath', 'They are characters in East of Eden', 'They are characters in The Pearl'],
  [4, 0, 'Q', 'Which of these is NOT a feature of Gothic cathedral architecture?', 'A dome', 'A pointed arch', 'A flying buttress', 'A ribbed vault'], // (NOT),
  [5, 0, 'B', 'Connect these two meanings: a throw to a batter in baseball, and the field a soccer match is played on in Britain.', 'Pitch', 'Toss', 'Ground', 'Serve'],
  [0, 0, 'C', 'What do Honshu, Hokkaido, and Kyushu share?', 'They are main islands of Japan', 'They are volcanoes in Indonesia', 'They are rivers in China', 'They are deserts in Australia'],
  [1, 0, 'Q', 'The Wall Street crash of 1929 began which economic crisis?', 'The Great Depression', 'The Great Recession', 'The Panic of 1907', 'The Stagflation Crisis'],
  [2, 0, 'C', 'What do a proton, a neutron, and an electron share?', 'They are subatomic particles', 'They are chemical elements', 'They are types of radiation', 'They are units of energy'],
  [3, 0, 'Q', 'Who is the Norse god of thunder, wielder of the hammer Mjölnir?', 'Thor', 'Odin', 'Loki', 'Baldr'],
  [4, 0, 'B', 'Connect these two meanings: how high or low a note sounds, and the black tar used to seal roofs.', 'Pitch', 'Tone', 'Sound', 'Tar'],
  [6, 0, 'Q', 'Who played Harry Potter in the eight \'Harry Potter\' films?', 'Daniel Radcliffe', 'Rupert Grint', 'Elijah Wood', 'Tom Felton'],
  [0, 0, 'C', 'What do Crete, Sicily, and Sardinia share?', 'They are islands in the Mediterranean Sea', 'They are islands in the Baltic Sea', 'They are peninsulas of Greece', 'They are volcanoes in Italy'],
  [1, 0, 'Q', 'The Taj Mahal was built in which country?', 'India', 'Pakistan', 'Iran', 'Turkey'],
  [2, 0, 'C', 'What do rain, snow, and hail share?', 'They are forms of precipitation', 'They are clouds', 'They are winds', 'They are seasons'],
  [3, 0, 'Q', "Fill the blank: In 'The Hobbit', Bilbo Baggins lives in the ____.", 'Shire', 'Gondor', 'Rohan', 'Mordor'], // (BLANK),
  [4, 1, 'P', '“Les Demoiselles d\'Avignon”', 'Pablo Picasso', 'Georges Braque', 'Henri Matisse', 'Salvador Dalí'],
  [5, 0, 'Q', 'Which of these is NOT a position in American football?', 'Goalkeeper', 'Quarterback', 'Running back', 'Linebacker'], // (NOT),
  [0, 1, 'P', '“The Land of Smiles”', 'Thailand', 'Japan', 'Cambodia', 'Vietnam'],
  [1, 0, 'Q', 'Alexander the Great defeated and conquered which empire, ruled by Darius III?', 'The Persian Empire', 'The Roman Empire', 'The Ottoman Empire', 'The Maurya Empire'],
  [2, 0, 'C', 'What do heat, light, and sound share?', 'They are forms of energy', 'They are chemical elements', 'They are states of matter', 'They are subatomic particles'],
  [3, 0, 'Q', 'Which of these Shakespeare plays is NOT a tragedy?', 'A Midsummer Night’s Dream', 'Hamlet', 'Macbeth', 'Othello'], // (NOT),
  [4, 1, 'P', '“The Hallelujah Chorus”', 'Messiah', 'Elijah', 'The Creation', 'Samson'],
  [6, 0, 'Q', 'Which of these is NOT a \'Harry Potter\' film?', 'The Hobbit: An Unexpected Journey', 'Harry Potter and the Goblet of Fire', 'Harry Potter and the Prisoner of Azkaban', 'Harry Potter and the Deathly Hallows'], // (NOT),
  [0, 1, 'B', 'Connect these two meanings: the capital of Wisconsin, and the surname of the fourth U.S. President, James ____.', 'Madison', 'Milwaukee', 'Monroe', 'Jefferson'],
  [1, 0, 'Q', 'In what year did Martin Luther King Jr. give his “I Have a Dream” speech?', '1963', '1955', '1968', '1972'],
  [2, 0, 'B', 'Connect these two meanings: a rolling breaker on a beach, and the form in which sound travels through air.', 'Wave', 'Tide', 'Current', 'Echo'],
  [3, 0, 'Q', 'Which Greek god of the sea carries a trident and raises storms?', 'Poseidon', 'Zeus', 'Hades', 'Hermes'],
  [4, 1, 'C', 'What do \'William Tell\', \'The Barber of Seville\', and \'The Thieving Magpie\' share?', 'They are overtures by Rossini', 'They are operas by Mozart', 'They are symphonies by Haydn', 'They are ballets by Delibes'],
  [6, 0, 'Q', 'Who played Iron Man in the Marvel films?', 'Robert Downey Jr.', 'Chris Evans', 'Chris Hemsworth', 'Mark Ruffalo'],
  [0, 1, 'P', '“The Rainbow Nation”', 'South Africa', 'Brazil', 'India', 'Canada'],
  [1, 0, 'Q', 'Fill the blank: The French Revolution began in 1789 with the storming of the ____, a royal fortress in Paris.', 'Bastille', 'Louvre', 'Versailles', 'Tuileries'], // (BLANK),
  [2, 0, 'P', '“Australia\'s Hopping Marsupial”', 'Kangaroo', 'Koala', 'Wombat', 'Emu'],
  [3, 0, 'Q', 'Fill the blank: Milton\'s epic poem about the Fall of Man is titled \'Paradise ____.\'', 'Lost', 'Regained', 'Found', 'Gained'], // (BLANK),
  [4, 1, 'P', '“The Anatomy Lesson of Dr. Nicolaes Tulp”', 'Rembrandt', 'Frans Hals', 'Johannes Vermeer', 'Jan Steen'],
  [5, 0, 'B', 'Connect these two meanings: the New York NFL team that shares a stadium with the Jets, and enormous beings of myth and fairy tale.', 'Giants', 'Titans', 'Ogres', 'Cyclopes'],
  [0, 0, 'Q', 'What is the capital of Mexico?', 'Mexico City', 'Guadalajara', 'Monterrey', 'Cancún'],
  [1, 0, 'P', '“The Conqueror”', 'William the Conqueror', 'Alfred the Great', 'Charlemagne', 'Harald Hardrada'],
  [2, 0, 'Q', 'Which subatomic particle has a positive charge?', 'Proton', 'Electron', 'Neutron', 'Photon'],
  [3, 0, 'P', '“Long John Silver”', 'Treasure Island', 'Moby-Dick', 'Robinson Crusoe', 'Kidnapped'],
  [4, 0, 'Q', 'In an opera, a song sung by one singer alone is called what?', 'An aria', 'A duet', 'A chorus', 'An overture'],
  [5, 0, 'C', 'What do backstroke, breaststroke, and butterfly share?', 'They are Olympic swimming strokes', 'They are gymnastics moves', 'They are wrestling holds', 'They are diving techniques'],
  [0, 0, 'Q', 'The shore of which body of water is the lowest land on Earth?', 'Dead Sea', 'Caspian Sea', 'Red Sea', 'Great Salt Lake'],
  [1, 0, 'C', 'What do India, Pakistan, and the year 1947 share?', 'They were created by the partition of British India in 1947', 'They signed the Treaty of Versailles', 'They were founding members of NATO', 'They were divided by the Korean War'],
  [2, 0, 'Q', 'Fill the blank: A baby frog is called a ____.', 'Tadpole', 'Pup', 'Cub', 'Fry'], // (BLANK),
  [3, 1, 'P', '“How do I love thee? Let me count the ways”', 'Elizabeth Barrett Browning', 'Christina Rossetti', 'Emily Brontë', 'George Eliot'],
  [4, 0, 'Q', 'Which of these paintings is NOT by Pablo Picasso?', 'The Persistence of Memory', 'Les Demoiselles d\'Avignon', 'Guernica', 'The Old Guitarist'], // (NOT),
  [6, 0, 'C', 'What do Dorothy, the Scarecrow, and the Tin Woodman share?', 'They are characters in The Wizard of Oz', 'They are characters in Alice in Wonderland', 'They are characters in The Chronicles of Narnia', 'They are characters in Peter Pan'],
  [0, 0, 'Q', 'Fill the blank: The capital of the Netherlands is ____.', 'Amsterdam', 'Brussels', 'The Hague', 'Rotterdam'], // (BLANK),
  [1, 1, 'C', 'What do Bartolomeu Dias, Vasco da Gama, and Pedro Álvares Cabral share?', 'They were Portuguese explorers', 'They were Spanish explorers', 'They were Italian explorers', 'They were Dutch explorers'],
  [2, 0, 'Q', 'Which of these animals does NOT hibernate in winter?', 'Elephant', 'Black bear', 'Groundhog', 'Chipmunk'], // (NOT),
  [3, 1, 'C', 'What do Lilliput, Brobdingnag, and Laputa share?', 'They are lands visited in Gulliver’s Travels', 'They are islands in the Odyssey', 'They are countries in Candide', 'They are planets in The Little Prince'],
  [4, 0, 'Q', 'The Great Highland bagpipes are most closely linked to which country?', 'Scotland', 'Ireland', 'Wales', 'England'],
  [5, 0, 'P', '“His Airness”', 'Michael Jordan', 'LeBron James', 'Magic Johnson', 'Larry Bird'],
  [0, 0, 'Q', 'Fill the blank: The capital of the Czech Republic is ____.', 'Prague', 'Vienna', 'Warsaw', 'Bratislava'], // (BLANK),
  [1, 1, 'B', 'Connect these two meanings: the German city in Bavaria, and the war-crimes trials held there after World War II.', 'Nuremberg', 'Munich', 'Dresden', 'Hamburg'],
  [2, 0, 'Q', 'What is the chemical symbol for copper?', 'Cu', 'Co', 'Cr', 'Cp'],
  [3, 1, 'C', 'What do Aeschylus, Sophocles, and Euripides share?', 'They are the three great tragedians of classical Athens', 'They are Roman playwrights', 'They are Greek epic poets', 'They are characters in the Iliad'],
  [4, 0, 'Q', 'Which of these is NOT one of the classical orders of Greek columns?', 'Gothic', 'Doric', 'Ionic', 'Corinthian'], // (NOT),
  [6, 0, 'P', '“I\'ll be back”', 'The Terminator', 'RoboCop', 'Predator', 'Total Recall'],
  [0, 0, 'Q', 'The English Channel separates England from which country?', 'France', 'Spain', 'Belgium', 'Netherlands'],
  [1, 1, 'C', 'Which war links the battles of Marathon, Thermopylae, and Salamis?', 'The Greco-Persian Wars', 'The Peloponnesian War', 'The Trojan War', 'The Punic Wars'],
  [2, 0, 'Q', 'Which gas makes up most of the air we breathe?', 'Nitrogen', 'Oxygen', 'Carbon dioxide', 'Argon'],
  [3, 1, 'P', '“As Gregor Samsa awoke one morning”', 'The Metamorphosis', 'The Trial', 'The Castle', 'Amerika'],
  [4, 0, 'Q', 'Which of these museums is NOT in Paris?', 'The Prado', 'The Louvre', 'The Musée d\'Orsay', 'The Centre Pompidou'], // (NOT),
  [5, 1, 'B', 'Connect these two meanings: the New York baseball team famous for its pinstripes, and a nickname for Americans used abroad.', 'Yankees', 'Red Sox', 'Mets', 'Orioles'],
  [0, 0, 'Q', 'What is the capital of Argentina?', 'Buenos Aires', 'Santiago', 'Lima', 'Montevideo'],
  [1, 1, 'P', '“Bloody Mary”', 'Mary I of England', 'Mary, Queen of Scots', 'Elizabeth I', "Catherine de' Medici"],
  [2, 1, 'Q', 'Baking soda is which compound?', 'Sodium bicarbonate', 'Sodium chloride', 'Sodium hydroxide', 'Calcium carbonate'],
  [3, 1, 'P', '“All for one and one for all”', 'The Three Musketeers', 'The Count of Monte Cristo', 'Les Misérables', 'Don Quixote'],
  [4, 0, 'Q', 'How many strings does a violin have?', '4', '5', '6', '3'],
  [5, 1, 'B', 'Connect these two meanings: the Chicago NFL team, and large mammals that hibernate through the winter.', 'Bears', 'Wolves', 'Moose', 'Bison'],
  [0, 0, 'Q', 'Which of these is NOT a waterfall?', 'Lake Titicaca', 'Angel Falls', 'Victoria Falls', 'Niagara Falls'], // (NOT),
  [1, 1, 'P', '“The Iron Chancellor”', 'Otto von Bismarck', 'Kaiser Wilhelm II', 'Paul von Hindenburg', 'Theobald von Bethmann-Hollweg'],
  [2, 1, 'Q', 'Which blood cells carry oxygen around the body?', 'Red blood cells', 'White blood cells', 'Platelets', 'Plasma cells'],
  [3, 1, 'C', 'What do Edward Cullen, Bella Swan, and Jacob Black share?', 'They are characters in Twilight', 'They are characters in The Hunger Games', 'They are characters in Divergent', 'They are characters in The Vampire Diaries'],
  [4, 0, 'Q', 'Fill the blank: The sleek, geometric style of the 1920s seen in the Chrysler Building is called Art ____.', 'Deco', 'Nouveau', 'Brut', 'Moderne'], // (BLANK),
  [6, 1, 'C', 'What do Jim Halpert, Pam Beesly, and Dwight Schrute share?', 'They are characters on The Office', 'They are characters on Parks and Recreation', 'They are characters on Friends', 'They are characters on Brooklyn Nine-Nine'],
  [0, 0, 'Q', 'Which of these is NOT a country in Africa?', 'Thailand', 'Kenya', 'Tanzania', 'Uganda'], // (NOT),
  [1, 1, 'B', 'Connect these two meanings: the holy city of Islam in Arabia, and any place that draws crowds of devoted visitors.', 'Mecca', 'Medina', 'Jerusalem', 'Karbala'],
  [2, 1, 'Q', 'What is the unit of electrical resistance?', 'Ohm', 'Ampere', 'Volt', 'Watt'],
  [3, 2, 'P', '“Stop all the clocks, cut off the telephone”', 'W. H. Auden', 'Dylan Thomas', 'Philip Larkin', 'Ted Hughes'],
  [4, 0, 'Q', 'Which of these is NOT a brass instrument?', 'Clarinet', 'Trumpet', 'Trombone', 'Tuba'], // (NOT),
  [5, 1, 'P', '“The Dream Team”', 'The 1992 U.S. Olympic basketball team', 'The 2008 U.S. Olympic basketball team', 'The 1984 U.S. Olympic basketball team', 'The 2012 U.S. Olympic basketball team'],
  [0, 1, 'Q', 'Which river system is the longest in Canada?', 'Mackenzie River', 'St. Lawrence River', 'Yukon River', 'Fraser River'],
  [1, 2, 'P', '“Defender of the Faith”', 'Henry VIII', 'Henry VII', 'Edward VI', 'James I'],
  [2, 1, 'Q', 'Fill the blank: Traits are passed from parents to offspring through ____.', 'Genes', 'Blood', 'Muscles', 'Hormones'], // (BLANK),
  [3, 2, 'B', "Connect these two meanings: the surname of the law clerk in Dickens's 'Bleak House' who courts Esther Summerson, and a small colourful aquarium fish.", 'Guppy', 'Tetra', 'Molly', 'Platy'],
  [4, 0, 'Q', 'Which of these artists was NOT a Renaissance artist?', 'Rembrandt', 'Leonardo da Vinci', 'Raphael', 'Titian'], // (NOT),
  [6, 1, 'P', '“The Purple One”', 'Prince', 'Michael Jackson', 'David Bowie', 'Elton John'],
  [0, 1, 'Q', 'Which of these mountains is NOT in the Andes?', 'Kilimanjaro', 'Aconcagua', 'Chimborazo', 'Huascarán'], // (NOT),
  [1, 3, 'C', 'What do the years 1917, 1944, and 1963 share?', 'The Red Cross won the Nobel Peace Prize in each', 'The Nobel Peace Prize was not awarded in each', 'A world war ended in each', 'The Olympics were cancelled in each'],
  [2, 1, 'Q', 'What is the SI unit of energy?', 'Joule', 'Newton', 'Watt', 'Volt'],
  [3, 2, 'C', 'What do Clotho, Lachesis, and Atropos share?', 'They are the three Fates of Greek myth', 'They are the three Graces', 'They are the three Furies', 'They are the three Gorgons'],
  [4, 1, 'Q', 'Fill the blank: Moscow\'s cathedral famous for its colorful onion domes is ____ Basil\'s Cathedral.', 'Saint', 'Red', 'Ivan', 'Peter'], // (BLANK),
  [5, 1, 'P', '“The Greek Freak”', 'Giannis Antetokounmpo', 'Luka Doncic', 'Nikola Jokic', 'Dirk Nowitzki'],
  [0, 1, 'Q', 'The Matterhorn stands on the border between Switzerland and which other country?', 'Italy', 'France', 'Austria', 'Germany'],
  [1, 0, 'Q', 'Which of these wars did NOT involve the United States?', 'The Boer War', 'World War I', 'World War II', 'The Korean War'], // (NOT),
  [2, 1, 'C', 'What do roots, a stem, and leaves share?', 'They are basic plant organs', 'They are parts of a flower', 'They are kinds of seeds', 'They are plant diseases'],
  [3, 0, 'Q', "Who wrote 'The Jungle Book'?", 'Rudyard Kipling', 'Joseph Conrad', 'Robert Louis Stevenson', 'H. G. Wells'],
  [4, 1, 'P', '“Ride of the Valkyries”', 'Die Walküre', 'Das Rheingold', 'Siegfried', 'Götterdämmerung'],
  [6, 0, 'Q', 'Which of these is NOT a character in \'The Lion King\'?', 'Baloo', 'Simba', 'Nala', 'Scar'], // (NOT),
  [0, 1, 'C', 'What do the Iberian, the Italian, and the Balkan share?', 'They are peninsulas of southern Europe', 'They are islands in the Mediterranean', 'They are mountain ranges in Asia', 'They are rivers of southern Europe'],
  [1, 0, 'Q', 'Fill the blank: The Soviet Union collapsed in ____, bringing the Cold War to an end.', '1991', '1989', '1985', '1979'], // (BLANK),
  [2, 1, 'B', 'Connect these two meanings: a growth of bacteria grown in a laboratory, and the customs and arts of a society.', 'Culture', 'Colony', 'Medium', 'Strain'],
  [3, 0, 'Q', 'Medusa\'s hair was made of what living creatures?', 'Snakes', 'Spiders', 'Worms', 'Vines'],
  [4, 1, 'B', 'Connect these two meanings: a hanging sculpture by Alexander Calder that moves in the air, and the British word for a cell phone.', 'Mobile', 'Cellular', 'Handset', 'Kinetic'],
  [5, 1, 'Q', 'Fill the blank: The winner of the Super Bowl receives the Vince ____ Trophy.', 'Lombardi', 'Landry', 'Halas', 'Shula'], // (BLANK),
  [0, 1, 'B', 'Connect these two meanings: the capital of Washington state, and the ancient Greek site of the original Olympic Games.', 'Olympia', 'Seattle', 'Athens', 'Sparta'],
  [1, 0, 'Q', 'Which ship sank in April 1912 after striking an iceberg?', 'Titanic', 'Lusitania', 'Britannic', 'Queen Mary'],
  [2, 1, 'P', '“The Supercontinent That Broke Apart”', 'Pangaea', 'Gondwana', 'Laurasia', 'Atlantis'],
  [3, 0, 'Q', "Which of these is NOT a character in 'The Hunger Games'?", 'Edward Cullen', 'Katniss Everdeen', 'Peeta Mellark', 'Gale Hawthorne'], // (NOT),
  [4, 1, 'B', 'Connect these two meanings: Botticelli\'s painting of the birth of spring filled with flowers, and the Italian word for spring.', 'Primavera', 'Estate', 'Autunno', 'Inverno'],
  [6, 1, 'Q', 'Who voices the cowboy doll Woody in the \'Toy Story\' films?', 'Tom Hanks', 'Tim Allen', 'Billy Crystal', 'Robin Williams'],
  [0, 1, 'P', '“The Mile High City”', 'Denver', 'Salt Lake City', 'Phoenix', 'Albuquerque'],
  [1, 1, 'Q', 'Adolf Hitler became chancellor of Germany in what year?', '1933', '1923', '1939', '1941'],
  [2, 1, 'P', '“It turns blue litmus paper red”', 'An acid', 'An alkali', 'A salt solution', 'An indicator'],
  [3, 0, 'Q', 'A sonnet is a poem of how many lines?', 'Fourteen', 'Ten', 'Twelve', 'Sixteen'],
  [4, 1, 'C', 'What do \'The Firebird\', \'Petrushka\', and \'Pulcinella\' share?', 'They are ballets by Stravinsky', 'They are operas by Prokofiev', 'They are symphonies by Shostakovich', 'They are ballets by Tchaikovsky'],
  [6, 1, 'Q', 'Fill the blank: Heath Ledger won a posthumous Oscar playing the ____ in \'The Dark Knight\'.', 'Joker', 'Batman', 'Two-Face', 'Scarecrow'], // (BLANK),
  [0, 1, 'C', 'What do Aconcagua, Ojos del Salado, and Chimborazo share?', 'They are high peaks of the Andes', 'They are volcanoes in Mexico', 'They are peaks in the Himalayas', 'They are mountains in Europe'],
  [1, 1, 'Q', 'Fill the blank: The last western Roman emperor was deposed in ____, the year usually given for the fall of Rome in the west.', '476', '410', '395', '1453'], // (BLANK),
  [2, 2, 'P', '“The discovery of superconductivity, 1911”', 'Heike Kamerlingh Onnes', 'Max Planck', 'Niels Bohr', 'James Chadwick'],
  [3, 1, 'Q', "Fill the blank: In 'Les Misérables', Jean Valjean is pursued by Inspector ____.", 'Javert', 'Thenardier', 'Fantine', 'Marius'], // (BLANK),
  [4, 1, 'B', 'Connect these two meanings: Manet\'s once-scandalous painting of a nude woman reclining, and the site of the ancient Greek Olympic Games.', 'Olympia', 'Delphi', 'Nemea', 'Corinth'],
  [5, 1, 'Q', 'Which country won the 2018 FIFA World Cup, its second title?', 'France', 'Croatia', 'Belgium', 'England'],
  [0, 1, 'B', 'Connect these two meanings: a British island territory in the North Atlantic, and a style of knee-length shorts.', 'Bermuda', 'Bahamas', 'Barbados', 'Antigua'],
  [1, 1, 'Q', 'The Suez Crisis of 1956 followed the nationalization of the canal by which Egyptian leader?', 'Gamal Abdel Nasser', 'Anwar Sadat', 'Hosni Mubarak', 'King Farouk'],
  [2, 2, 'P', '“The discovery of the positron, 1932”', 'Carl Anderson', 'James Chadwick', 'J. J. Thomson', 'Paul Dirac'],
  [3, 1, 'Q', "Who wrote 'The Grapes of Wrath'?", 'John Steinbeck', 'Ernest Hemingway', 'William Faulkner', 'F. Scott Fitzgerald'],
  [4, 1, 'P', '“The First Lady of Song”', 'Ella Fitzgerald', 'Billie Holiday', 'Sarah Vaughan', 'Nina Simone'],
  [6, 1, 'Q', 'Who voices the forgetful fish Dory in \'Finding Nemo\' and \'Finding Dory\'?', 'Ellen DeGeneres', 'Tina Fey', 'Amy Poehler', 'Kristen Bell'],
  [0, 2, 'P', '“The Kingdom in the Sky”', 'Lesotho', 'Bhutan', 'Nepal', 'Eswatini'],
  [1, 1, 'Q', 'Which of these men was NOT a leader of the Soviet Union?', 'Alexander Kerensky', 'Vladimir Lenin', 'Joseph Stalin', 'Nikita Khrushchev'], // (NOT),
  [2, 2, 'C', 'What do Io, Europa, Ganymede, and Callisto share?', 'They are the Galilean moons of Jupiter', 'They are moons of Saturn', 'They are moons of Uranus', 'They are dwarf planets'],
  [3, 1, 'Q', 'Who wrote \'Ozymandias\', about the shattered statue of a proud king in the desert?', 'Percy Bysshe Shelley', 'Lord Byron', 'John Keats', 'Samuel Taylor Coleridge'],
  [4, 1, 'C', 'What do Salvador Dalí, René Magritte, and Max Ernst share?', 'They are Surrealist artists', 'They are Cubist artists', 'They are Pop artists', 'They are Impressionist artists'],
  [5, 1, 'Q', 'Fill the blank: An Olympic-size swimming pool is ____ metres long.', '50', '25', '100', '33'], // (BLANK),
  [0, 2, 'C', 'What do Java, Bali, and Sulawesi share?', 'They are islands of Indonesia', 'They are islands of the Philippines', 'They are islands of Japan', 'They are islands of Papua New Guinea'],
  [1, 1, 'Q', 'Hernán Cortés led the conquest of which empire?', 'The Aztec Empire', 'The Inca Empire', 'The Maya Empire', 'The Ottoman Empire'],
  [2, 2, 'B', 'Connect these two meanings: the offspring of two different species, and a car powered by both a petrol engine and an electric motor.', 'Hybrid', 'Mutant', 'Clone', 'Crossover'],
  [3, 1, 'Q', 'Fill the blank: Dickinson wrote, \'Because I could not stop for ____, he kindly stopped for me.\'', 'Death', 'Time', 'Sleep', 'Sorrow'], // (BLANK),
  [4, 1, 'B', 'Connect these two meanings: Klimt\'s golden painting of a couple embracing, and what that couple is doing.', 'The Kiss', 'The Embrace', 'The Lovers', 'The Dance'],
  [6, 1, 'Q', 'Fill the blank: Led Zeppelin\'s most famous song is \'Stairway to ____\'.', 'Heaven', 'Hell', 'Paradise', 'Glory'], // (BLANK),
  [0, 1, 'Q', 'Which of these is NOT one of the Baltic states?', 'Belarus', 'Estonia', 'Latvia', 'Lithuania'], // (NOT),
  [1, 1, 'Q', 'Fill the blank: In 1979, revolutionaries overthrew the shah and made ____ an Islamic republic.', 'Iran', 'Iraq', 'Egypt', 'Afghanistan'], // (BLANK),
  [2, 3, 'P', '“The element named for a goblin”', 'Cobalt', 'Nickel', 'Vanadium', 'Bismuth'],
  [3, 1, 'Q', 'Which of these is NOT a novel by H. G. Wells?', 'Brave New World', 'The Time Machine', 'The War of the Worlds', 'The Invisible Man'], // (NOT),
  [4, 2, 'C', 'What do the oboe, the bassoon, and the English horn share?', 'They are double-reed instruments', 'They are single-reed instruments', 'They are brass instruments', 'They are end-blown flutes'],
  [6, 1, 'Q', 'Who composed the film score for \'The Lion King\' (1994)?', 'Hans Zimmer', 'Elton John', 'John Williams', 'Alan Menken'],
  [0, 1, 'Q', 'The Strait of Malacca lies between the Malay Peninsula and which island?', 'Sumatra', 'Java', 'Borneo', 'Sulawesi'],
  [1, 1, 'Q', 'Copernicus argued that Earth and the planets revolve around what?', 'The Sun', 'The Moon', 'Jupiter', 'A fixed star'],
  [2, 3, 'P', '“Jumping Genes”', 'Transposons', 'Introns', 'Prions', 'Plasmids'],
  [3, 1, 'Q', 'Pearl S. Buck, the 1938 laureate, was the first American woman to win which honour?', 'The Nobel Prize in Literature', 'The Nobel Peace Prize', 'The National Book Award', 'The Newbery Medal'],
  [4, 2, 'P', '“The Treachery of Images”', 'René Magritte', 'Salvador Dalí', 'Max Ernst', 'Man Ray'],
  [5, 1, 'C', 'What do the Tour de France, the Giro d’Italia, and the Vuelta a España share?', 'They are cycling’s three Grand Tours', 'They are Formula 1 races', 'They are marathons in Europe', 'They are sailing regattas'],
  [0, 1, 'Q', 'Fill the blank: The Red Sea lies between northeastern Africa and the ____ Peninsula.', 'Arabian', 'Sinai', 'Malay', 'Iberian'], // (BLANK),
  [1, 1, 'Q', 'Fill the blank: The philosopher Socrates was sentenced to death by drinking ____.', 'Hemlock', 'Arsenic', 'Nightshade', 'Aconite'], // (BLANK),
  [2, 3, 'C', 'What do the transistor and the BCS theory of superconductivity share?', 'Both earned John Bardeen a share of the Nobel Prize in Physics', 'Both earned Marie Curie a Nobel Prize', 'Both were discoveries of Frederick Sanger', 'Both won the Nobel Prize in Chemistry'],
  [3, 1, 'Q', "'Crime and Punishment' is set mainly in which Russian city?", 'St Petersburg', 'Moscow', 'Kiev', 'Warsaw'],
  [4, 2, 'C', 'What do \'Appalachian Spring\', \'Rodeo\', and \'Billy the Kid\' share?', 'They are ballets by Aaron Copland', 'They are operas by Aaron Copland', 'They are film scores by Aaron Copland', 'They are ballets by Leonard Bernstein'],
  [6, 2, 'Q', 'Who directed the 1941 film \'Citizen Kane\'?', 'Orson Welles', 'John Ford', 'Howard Hawks', 'Alfred Hitchcock'],
  [0, 1, 'Q', 'Fill the blank: The capital of Ecuador is ____.', 'Quito', 'Lima', 'Bogotá', 'Guayaquil'], // (BLANK),
  [1, 1, 'Q', 'Nelson Mandela was released from prison in what year?', '1990', '1994', '1989', '1985'],
  [2, 1, 'Q', 'Which of these is NOT a type of human tooth?', 'Fang', 'Incisor', 'Canine', 'Molar'], // (NOT),
  [3, 3, 'B', "Connect these two meanings: the scheming widow Mrs ____ in Austen's 'Persuasion', and soft earth used to make pottery.", 'Clay', 'Stone', 'Wood', 'Glass'],
  [4, 1, 'Q', 'Who composed the opera \'Carmen\'?', 'Georges Bizet', 'Giuseppe Verdi', 'Giacomo Puccini', 'Charles Gounod'],
  [6, 2, 'P', '“The Duke”', 'John Wayne', 'Gary Cooper', 'James Stewart', 'Clint Eastwood'],
  [0, 2, 'Q', 'Measured from its base on the ocean floor to its summit, which mountain is the tallest on Earth?', 'Mauna Kea', 'Mount Everest', 'Denali', 'Mauna Loa'],
  [1, 2, 'Q', 'Fill the blank: In 1893, ____ became the first self-governing country to grant women the vote in national elections.', 'New Zealand', 'Australia', 'Finland', 'Canada'], // (BLANK),
  [2, 1, 'Q', 'How many periods (horizontal rows) does the periodic table have?', '7', '6', '8', '18'],
  [3, 3, 'C', 'What do Karl Adolph Gjellerup and Henrik Pontoppidan share?', 'They shared the 1917 Nobel Prize in Literature', 'They shared the first Nobel Prize in Literature, in 1901', 'They both won the prize twice', 'They both declined the prize'],
  [4, 1, 'Q', 'Which of these is NOT a member of a standard string quartet?', 'Double bass', 'First violin', 'Viola', 'Cello'], // (NOT),
  [6, 2, 'B', 'Connect these two meanings: Bob Marley and the Wailers\' best-selling greatest-hits album, and a story passed down from ancient times.', 'Legend', 'Myth', 'Fable', 'Saga'],
  [0, 2, 'Q', 'Which U.S. state capital is the highest in elevation, at about 7,000 feet above sea level?', 'Santa Fe', 'Denver', 'Cheyenne', 'Salt Lake City'],
  [1, 2, 'Q', 'The Ottoman siege of Vienna in 1683 was lifted by a relief army led by which Polish king?', 'John III Sobieski', 'Władysław III', 'Casimir III the Great', 'Stephen Báthory'],
  [2, 1, 'Q', 'Methane, the main component of natural gas, has which chemical formula?', 'CH4', 'CO2', 'NH3', 'C2H6'],
  [3, 3, 'C', 'What do Aouda, Passepartout, and Detective Fix share?', 'They are characters in Around the World in Eighty Days', 'They are characters in Twenty Thousand Leagues Under the Sea', 'They are characters in The Mysterious Island', 'They are characters in A Journey to the Centre of the Earth'],
  [4, 2, 'Q', 'Verdi\'s \'Aida\', set in ancient Egypt, was first performed in which city in 1871?', 'Cairo', 'Milan', 'Paris', 'Vienna'],
  [5, 2, 'P', '“The Perfect Season”', 'The 1972 Miami Dolphins', 'The 2007 New England Patriots', 'The 1985 Chicago Bears', 'The 1962 Green Bay Packers'],
  [0, 2, 'Q', 'Which lake in Sumatra is the largest volcanic lake in the world?', 'Lake Toba', 'Lake Batur', 'Lake Maninjau', 'Lake Singkarak'],
  [1, 2, 'Q', 'Which of these countries was NOT a founding member of NATO in 1949?', 'Spain', 'France', 'Canada', 'Italy'], // (NOT),
  [2, 1, 'Q', 'Which of these men never won the Nobel Prize in Physics?', 'Linus Pauling', 'Albert Einstein', 'Niels Bohr', 'Richard Feynman'], // (NOT),
  [3, 1, 'Q', 'Fill the blank: Chaucer\'s pilgrims travel to Canterbury to visit the shrine of Saint Thomas ____.', 'Becket', 'Aquinas', 'Augustine', 'Cuthbert'], // (BLANK),
  [4, 2, 'Q', 'The distorted smear across the floor of Holbein\'s \'The Ambassadors\' resolves into what object when viewed from a sharp side angle?', 'A human skull', 'A globe', 'A lute', 'A crucifix'],
  [6, 3, 'P', '“The performer with 21 Oscar nominations, the most of any actor”', 'Meryl Streep', 'Katharine Hepburn', 'Jack Nicholson', 'Daniel Day-Lewis'],
  [0, 2, 'Q', 'Fill the blank: The Strait of Hormuz connects the Persian Gulf to the Gulf of ____.', 'Oman', 'Aden', 'Aqaba', 'Suez'], // (BLANK),
  [1, 2, 'Q', 'The Korean alphabet, Hangul, was created in the 1440s under which king?', 'Sejong the Great', 'Gwanggaeto the Great', 'Dae Jo-yeong', 'Wang Geon'],
  [2, 1, 'Q', 'What causes Earth\'s seasons?', 'The tilt of Earth\'s axis', 'Earth\'s changing distance from the Sun', 'The Moon\'s gravity', 'Ocean currents'],
  [3, 1, 'Q', 'Which Norwegian playwright wrote \'A Doll\'s House\' and \'Hedda Gabler\'?', 'Henrik Ibsen', 'August Strindberg', 'Anton Chekhov', 'George Bernard Shaw'],
  [4, 2, 'Q', '\'La Marseillaise\' was written in a single night in 1792 by which French army officer?', 'Claude Joseph Rouget de Lisle', 'Hector Berlioz', 'François-Joseph Gossec', 'Étienne Méhul'],
  [5, 2, 'Q', 'Which of these men never fought Muhammad Ali in a professional bout?', 'Rocky Marciano', 'Joe Frazier', 'Sonny Liston', 'George Foreman'], // (NOT),
  [0, 2, 'Q', 'Which of these peaks is NOT an eight-thousand-metre peak?', 'Mont Blanc', 'Manaslu', 'Dhaulagiri', 'Cho Oyu'], // (NOT),
  [1, 2, 'Q', 'The 1957 Treaty of Rome established which organization?', 'The European Economic Community', 'The European Union', 'The Council of Europe', 'The European Coal and Steel Community'],
  [2, 1, 'Q', 'What is the chemical formula for ammonia?', 'NH3', 'NH4', 'H2O2', 'CH4'],
  [3, 2, 'Q', 'Humbert Humbert is the unreliable narrator of which Nabokov novel?', 'Lolita', 'Pale Fire', 'Pnin', 'Ada'],
  [4, 2, 'Q', 'Duchamp\'s \'Fountain\' of 1917, a porcelain urinal presented as art, was signed with which false name?', 'R. Mutt', 'J. L. Mott', 'R. Richard', 'M. Duchamp'],
  [5, 2, 'Q', 'Who holds the men’s record with 24 Grand Slam singles titles?', 'Novak Djokovic', 'Rafael Nadal', 'Roger Federer', 'Pete Sampras'],
  [0, 3, 'Q', 'Büsingen am Hochrhein is a village entirely surrounded by Switzerland, but it belongs to which country?', 'Germany', 'Austria', 'France', 'Italy'],
  [1, 2, 'Q', 'Under the 1928 Kellogg-Briand Pact, the signatory nations promised to do what?', 'Renounce war as an instrument of national policy', 'Disband their standing armies', 'Join the League of Nations', 'Give up their colonial empires'],
  [2, 2, 'Q', 'Fill the blank: The oxygen released in photosynthesis comes from splitting ____ molecules.', 'Water', 'Carbon dioxide', 'Glucose', 'Oxygen'], // (BLANK),
  [3, 2, 'Q', 'Fill the blank: Blake\'s paired collections are \'Songs of Innocence\' and \'Songs of ____.\'', 'Experience', 'Sorrow', 'Joy', 'Wonder'], // (BLANK),
  [4, 3, 'Q', 'Rembrandt\'s \'Christ in the Storm on the Sea of Galilee\', stolen in the 1990 Gardner Museum heist, is notable as his only known what?', 'Seascape', 'Self-portrait', 'History painting', 'Night scene'],
  [6, 2, 'Q', 'Which of these directors has NOT won the Academy Award for Best Director?', 'Quentin Tarantino', 'Steven Spielberg', 'Martin Scorsese', 'James Cameron'], // (NOT),
  [0, 3, 'Q', 'Fill the blank: Lake ____ in Djibouti, 155 metres below sea level, is the lowest point in Africa.', 'Assal', 'Abbe', 'Bakhle', 'Karum'], // (BLANK),
  [1, 3, 'Q', 'The rulers of which ancient African kingdom built more pyramids than Egypt did, in what is now Sudan?', 'The Kingdom of Kush', 'The Kingdom of Aksum', 'The Kingdom of Ghana', 'Carthage'],
  [2, 2, 'Q', 'Which of these hormones is NOT made by the pancreas?', 'Adrenaline', 'Insulin', 'Glucagon', 'Somatostatin'], // (NOT),
  [3, 2, 'Q', "'Dracula' is told mainly through which form of writing?", 'Letters and journal entries', 'First-person narration throughout', 'Dialogue only', 'Verse'],
  [4, 3, 'Q', 'Japan\'s anthem \'Kimigayo\' is remarkable because its words come from what?', 'A poem over a thousand years old', 'A speech by the emperor', 'A 19th-century novel', 'A military marching song'],
  [5, 3, 'Q', 'Which of these sports was NOT on the programme at the first modern Olympics in 1896?', 'Basketball', 'Tennis', 'Swimming', 'Fencing'], // (NOT),
  [0, 3, 'Q', 'Pheasant Island, which is administered by each of its two countries for six months at a time, sits in a river between which two countries?', 'France and Spain', 'Spain and Portugal', 'France and Italy', 'Belgium and the Netherlands'],
  [1, 3, 'Q', 'Kepler published his first two laws of planetary motion in 1609, based on the Mars observations of which astronomer?', 'Tycho Brahe', 'Nicolaus Copernicus', 'Galileo Galilei', 'Ptolemy'],
  [2, 2, 'Q', 'Who won the 1944 Nobel Prize in Chemistry for the discovery of nuclear fission?', 'Otto Hahn', 'Enrico Fermi', 'Lise Meitner', 'Fritz Strassmann'],
  [3, 2, 'Q', 'Which British soldier-poet, killed a week before the 1918 Armistice, wrote \'Dulce et Decorum Est\'?', 'Wilfred Owen', 'Rupert Brooke', 'Siegfried Sassoon', 'Isaac Rosenberg'],
  [4, 3, 'Q', 'Which of these works is NOT by El Greco?', 'The Death of Socrates', 'View of Toledo', 'The Burial of the Count of Orgaz', 'Laocoön'], // (NOT),
  [6, 3, 'Q', 'Fill the blank: Walt Disney won ____ competitive Academy Awards, more than any other individual.', '22', '11', '14', '18'], // (BLANK),
  [0, 3, 'Q', 'Which glacier, about 76 km long, is the longest glacier in the Karakoram?', 'Siachen Glacier', 'Fedchenko Glacier', 'Hispar Glacier', 'Batura Glacier'],
  [1, 3, 'Q', 'Which German journalist and pacifist was awarded the 1935 Nobel Peace Prize while held in a Nazi concentration camp?', 'Carl von Ossietzky', 'Erich Maria Remarque', 'Thomas Mann', 'Gustav Stresemann'],
  [2, 3, 'Q', 'Which shark is regarded as the longest-lived vertebrate known, with lifespans estimated at several centuries?', 'Greenland shark', 'Great white shark', 'Whale shark', 'Tiger shark'],
  [3, 3, 'Q', 'Shakespeare\'s plays were first collected in the First Folio, published in which year?', '1623', '1616', '1609', '1664'],
  [4, 3, 'Q', 'Clara Schumann, wife of Robert Schumann, was famous in her own right as what?', 'A concert pianist', 'An opera soprano', 'A conductor', 'A violin maker'],
  [5, 3, 'Q', 'Which of these men was NOT a four-time winner of the Indianapolis 500?', 'Mario Andretti', 'A. J. Foyt', 'Al Unser', 'Rick Mears'], // (NOT),
  // ---- BANK 4 ----
  [0, 0, 'P', '“The Great White North”', 'Canada', 'Russia', 'Norway', 'Finland'],
  [1, 0, 'Q', 'Democracy first developed in which Greek city?', 'Athens', 'Sparta', 'Corinth', 'Thebes'],
  [2, 0, 'P', '“The Ship of the Desert”', 'Camel', 'Horse', 'Donkey', 'Llama'],
  [3, 0, 'B', "Connect these two meanings: the nickname of the narrator of 'To Kill a Mockingbird', and a person sent ahead to gather information.", 'Scout', 'Ranger', 'Lookout', 'Spotter'],
  [4, 0, 'Q', 'Fill the blank: The words of an opera make up its ____.', 'Libretto', 'Score', 'Overture', 'Aria'], // (BLANK),
  [6, 0, 'P', '“The King of Pop”', 'Michael Jackson', 'Elvis Presley', 'Prince', 'Freddie Mercury'],
  [0, 0, 'C', 'What do the Sahara, the Gobi, and the Mojave share?', 'They are deserts', 'They are mountain ranges', 'They are rivers in Asia', 'They are islands in the Pacific'],
  [1, 0, 'P', '“The Great War”', 'World War I', 'World War II', 'The Napoleonic Wars', 'The Crimean War'],
  [2, 0, 'Q', 'A monarch caterpillar becomes what after metamorphosis?', 'A butterfly', 'A moth', 'A beetle', 'A bee'],
  [3, 0, 'P', '“I wandered lonely as a cloud”', 'William Wordsworth', 'Samuel Taylor Coleridge', 'John Keats', 'Percy Bysshe Shelley'],
  [4, 0, 'Q', 'Which of these paintings is NOT by Claude Monet?', 'The Fighting Temeraire', 'Impression, Sunrise', 'Water Lilies', 'Rouen Cathedral'], // (NOT),
  [5, 0, 'C', 'What do the Masters, the PGA Championship, and the U.S. Open share?', 'They are three of golf’s four major championships', 'They are tennis tournaments', 'They are played in Scotland', 'They are team events'],
  [0, 0, 'Q', 'What is the capital of Egypt?', 'Cairo', 'Alexandria', 'Giza', 'Luxor'],
  [1, 0, 'C', 'What do Hiroshima and Nagasaki share?', 'They were the two cities struck by atomic bombs in 1945', 'They were the two capitals of Japan', 'They were the sites of the first two hydrogen bomb tests', 'They were the two largest cities in Japan'],
  [2, 0, 'P', '“Fool’s gold”', 'Pyrite', 'Gold', 'Copper', 'Brass'],
  [3, 0, 'Q', 'In \'A Midsummer Night\'s Dream\', the weaver who is magically given a donkey\'s head is named what?', 'Bottom', 'Quince', 'Snug', 'Starveling'],
  [4, 0, 'C', 'What do the \'Annunciation\', \'Ginevra de\' Benci\', and \'Lady with an Ermine\' share?', 'They are paintings by Leonardo da Vinci', 'They are paintings by Raphael', 'They are paintings by Botticelli', 'They are paintings by Michelangelo'],
  [5, 0, 'Q', 'Which of these is NOT an Olympic medal color?', 'Platinum', 'Gold', 'Silver', 'Bronze'], // (NOT),
  [0, 0, 'C', 'What do England, Scotland, and Wales share?', 'They are constituent countries of the United Kingdom', 'They are countries in Scandinavia', 'They are provinces of Canada', 'They are states of Germany'],
  [1, 0, 'Q', 'Who was the first man to walk on the Moon?', 'Neil Armstrong', 'Buzz Aldrin', 'Yuri Gagarin', 'Michael Collins'],
  [2, 0, 'P', '“Table salt”', 'Sodium chloride', 'Sodium hydroxide', 'Calcium carbonate', 'Potassium chloride'],
  [3, 0, 'Q', "Fill the blank: Dorothy's little dog in 'The Wonderful Wizard of Oz' is named ____.", 'Toto', 'Fido', 'Spot', 'Rover'], // (BLANK),
  [4, 0, 'B', 'Connect these two meanings: the metal cast for statues like Rodin\'s Thinker, and the medal awarded for third place at the Olympics.', 'Bronze', 'Copper', 'Pewter', 'Brass'],
  [6, 0, 'Q', 'Who played Jack Dawson in \'Titanic\' (1997)?', 'Leonardo DiCaprio', 'Matt Damon', 'Brad Pitt', 'Tom Cruise'],
  [0, 0, 'C', 'What do Manitoba, Saskatchewan, and Alberta share?', 'They are the Prairie Provinces of Canada', 'They are the Maritime provinces of Canada', 'They are territories of Canada', 'They are provinces of Australia'],
  [1, 0, 'Q', 'Leif Erikson, who reached North America around the year 1000, was a ____ explorer.', 'Norse', 'Spanish', 'Portuguese', 'English'],
  [2, 0, 'C', 'What do an oak, a maple, and a pine share?', 'They are trees', 'They are flowers', 'They are grasses', 'They are vines'],
  [3, 0, 'B', 'Connect these two meanings: one of the nine Greek goddesses who inspire the arts, and a person or thing that inspires an artist today.', 'Muse', 'Siren', 'Oracle', 'Fury'],
  [4, 0, 'Q', 'How many beats are in each bar of a waltz?', 'Three', 'Two', 'Four', 'Five'],
  [5, 0, 'B', 'Connect these two meanings: the squared enclosure where boxers fight, and a circular band worn on a finger.', 'Ring', 'Hoop', 'Loop', 'Circle'],
  [0, 0, 'Q', 'Which lake is the largest freshwater lake in the world by surface area?', 'Lake Superior', 'Lake Victoria', 'Lake Baikal', 'Lake Tanganyika'],
  [1, 0, 'B', 'Connect these two meanings: the New York City borough, and the World War II project that built the first atomic bomb.', 'Manhattan', 'Brooklyn', 'Queens', 'The Bronx'],
  [2, 0, 'Q', 'Which of these is NOT a metal?', 'Glass', 'Copper', 'Aluminium', 'Zinc'], // (NOT),
  [3, 0, 'C', 'What do Wendy, John, and Michael share?', 'They are the Darling children in Peter Pan', 'They are the Pevensie children in Narnia', 'They are the Baudelaire children', 'They are the March children in Little Women'],
  [4, 0, 'Q', 'Fill the blank: Britain\'s national anthem is \'____ Save the King.\'', 'God', 'Long', 'Lord', 'Hail'], // (BLANK),
  [6, 0, 'B', 'Connect these two meanings: the Pixar film about race car Lightning McQueen, and automobiles in general.', 'Cars', 'Trucks', 'Planes', 'Trains'],
  [0, 0, 'Q', 'Which desert covers much of northern Africa?', 'Sahara', 'Kalahari', 'Namib', 'Gobi'],
  [1, 0, 'C', 'What do the Sphinx, the pyramids of Giza, and the temples of Karnak share?', 'They are monuments of ancient Egypt', 'They are monuments of ancient Greece', 'They are monuments of ancient Rome', 'They are monuments of ancient Mesopotamia'],
  [2, 0, 'Q', 'Fill the blank: Earth revolves around ____.', 'The Sun', 'The Moon', 'Mars', 'The North Star'], // (BLANK),
  [3, 0, 'P', '“My precious”', 'Gollum', 'Frodo Baggins', 'Bilbo Baggins', 'Gandalf'],
  [4, 0, 'Q', 'Which famous overture by Tchaikovsky calls for real cannons to be fired?', 'The 1812 Overture', 'The William Tell Overture', 'The Barber of Seville Overture', 'The Marriage of Figaro Overture'],
  [5, 0, 'P', '“King James”', 'LeBron James', 'Michael Jordan', 'Kobe Bryant', 'Kevin Durant'],
  [0, 0, 'Q', 'Fill the blank: ____ is the third-largest island in the world.', 'Borneo', 'Madagascar', 'Sumatra', 'New Guinea'], // (BLANK),
  [1, 0, 'C', 'What do Hernán Cortés, Francisco Pizarro, and Vasco Núñez de Balboa share?', 'They were Spanish conquistadors', 'They were Portuguese navigators', 'They were English privateers', 'They were French explorers'],
  [2, 0, 'Q', 'Which of these is NOT one of the five traditional senses?', 'Telepathy', 'Sight', 'Hearing', 'Smell'], // (NOT),
  [3, 0, 'B', "Connect these two meanings: the first name of Oscar Wilde's ever-young Mr Gray, and an ancient Greek people.", 'Dorian', 'Ionian', 'Aeolian', 'Achaean'],
  [4, 0, 'P', '“The Wedding March”', 'Felix Mendelssohn', 'Richard Wagner', 'Johann Sebastian Bach', 'George Frideric Handel'],
  [6, 0, 'Q', 'Which of these films is NOT a Pixar film?', 'Shrek', 'Toy Story', 'Finding Nemo', 'Up'], // (NOT),
  [0, 0, 'B', 'Connect these two meanings: the capital of Nebraska, and the surname of the sixteenth U.S. President, Abraham ____.', 'Lincoln', 'Omaha', 'Grant', 'Hayes'],
  [1, 0, 'Q', 'The ancient Olympic Games took place at which site?', 'Olympia', 'Athens', 'Delphi', 'Sparta'],
  [2, 0, 'B', 'Connect these two meanings: a coiled piece of metal that stretches and bounces back, and the season that follows winter.', 'Spring', 'Coil', 'Bounce', 'Leaf'],
  [3, 0, 'Q', 'Which Spartan queen, called \'the face that launched a thousand ships\', was carried off to Troy?', 'Helen', 'Penelope', 'Clytemnestra', 'Hecuba'],
  [4, 0, 'B', 'Connect these two meanings: the Roman goddess of love painted by Botticelli and Titian, and the second planet from the Sun.', 'Venus', 'Juno', 'Minerva', 'Diana'],
  [6, 0, 'Q', 'Who played Captain Jack Sparrow in the \'Pirates of the Caribbean\' films?', 'Johnny Depp', 'Orlando Bloom', 'Geoffrey Rush', 'Brad Pitt'],
  [0, 0, 'P', '“The Ring of Fire” is a belt of volcanoes around which ocean?', 'Pacific Ocean', 'Atlantic Ocean', 'Indian Ocean', 'Arctic Ocean'],
  [1, 0, 'Q', 'The D-Day landings of 1944 took place in which region of France?', 'Normandy', 'Brittany', 'Provence', 'Picardy'],
  [2, 0, 'B', 'Connect these two meanings: a tall wading bird with a long neck, and a machine that lifts heavy loads.', 'Crane', 'Heron', 'Stork', 'Hoist'],
  [3, 0, 'Q', 'Which of these is NOT a Greek god?', 'Odin', 'Zeus', 'Apollo', 'Poseidon'], // (NOT),
  [4, 0, 'B', 'Connect these two meanings: the room where an artist works, and a one-room apartment.', 'Studio', 'Gallery', 'Atelier', 'Loft'],
  [5, 0, 'Q', 'The biathlon combines cross-country skiing with which other skill?', 'Rifle shooting', 'Archery', 'Fencing', 'Rock climbing'],
  [0, 0, 'C', 'What do Hawaii, Maui, and Oahu share?', 'They are islands of Hawaii', 'They are islands of Japan', 'They are volcanoes in Iceland', 'They are lakes in Canada'],
  [1, 0, 'Q', 'Fill the blank: Hannibal led his army and elephants over the ____ Mountains to attack Rome.', 'Alps', 'Pyrenees', 'Atlas Mountains', 'Apennines'], // (BLANK),
  [2, 0, 'P', '“Shooting Star”', 'Meteor', 'Comet', 'Asteroid', 'Satellite'],
  [3, 0, 'Q', "Who wrote 'To Kill a Mockingbird'?", 'Harper Lee', 'Truman Capote', 'John Steinbeck', 'William Faulkner'],
  [4, 0, 'B', 'Connect these two meanings: a wall painting made on fresh wet plaster, and the Italian word for \'fresh\'.', 'Fresco', 'Tempera', 'Gouache', 'Mosaic'],
  [6, 0, 'Q', 'Which of these is NOT a Nintendo character?', 'Sonic the Hedgehog', 'Mario', 'Link', 'Pikachu'], // (NOT),
  [0, 1, 'C', 'What do Yukon, the Northwest Territories, and Nunavut share?', 'They are the three territories of Canada', 'They are the three largest provinces of Canada', 'They are island nations in the Caribbean', 'They are states of Australia'],
  [1, 0, 'Q', 'Amelia Earhart disappeared in 1937 while flying over which ocean?', 'The Pacific Ocean', 'The Atlantic Ocean', 'The Indian Ocean', 'The Arctic Ocean'],
  [2, 0, 'B', 'Connect these two meanings: a metal used to coat steel food cans, and the can itself.', 'Tin', 'Lead', 'Zinc', 'Copper'],
  [3, 0, 'Q', 'Cerberus, the hound that guards the Greek underworld, has how many heads?', 'Three', 'Two', 'Five', 'Seven'],
  [4, 0, 'C', 'What do Pablo Picasso, Georges Braque, and Juan Gris share?', 'They pioneered Cubism', 'They pioneered Impressionism', 'They pioneered Pop Art', 'They pioneered Surrealism'],
  [5, 0, 'Q', 'UFC bouts take place in an eight-sided cage known by what name?', 'The Octagon', 'The Hexagon', 'The Ring', 'The Pit'],
  [0, 1, 'P', '“The Pearl of Africa”', 'Uganda', 'Kenya', 'Tanzania', 'Ethiopia'],
  [1, 0, 'Q', 'Fill the blank: The Vikings wrote with alphabet letters called ____.', 'Runes', 'Hieroglyphs', 'Cuneiform', 'Kanji'], // (BLANK),
  [2, 1, 'P', '“Schrödinger’s cat”', 'Erwin Schrödinger', 'Werner Heisenberg', 'Niels Bohr', 'Max Planck'],
  [3, 0, 'Q', 'Which of these was NOT written by Mark Twain?', 'The Call of the Wild', 'The Adventures of Tom Sawyer', 'Adventures of Huckleberry Finn', 'The Prince and the Pauper'], // (NOT),
  [4, 0, 'B', 'Connect these two meanings: a section of written music between two vertical lines, and a counter where drinks are served.', 'Bar', 'Beat', 'Note', 'Staff'],
  [5, 0, 'P', '“Dr. J”', 'Julius Erving', 'Michael Jordan', 'Magic Johnson', 'Kareem Abdul-Jabbar'],
  [0, 0, 'Q', 'Mount Etna is a volcano on which Mediterranean island?', 'Sicily', 'Sardinia', 'Crete', 'Cyprus'],
  [1, 0, 'P', '“The Jewel in the Crown”', 'India', 'Egypt', 'South Africa', 'Australia'],
  [2, 0, 'Q', 'Which subatomic particle has no electric charge?', 'Neutron', 'Proton', 'Electron', 'Nucleus'],
  [3, 1, 'P', '“O Captain! My Captain!”', 'Abraham Lincoln', 'George Washington', 'Ulysses S. Grant', 'Walt Whitman'],
  [4, 0, 'Q', 'How many musicians play in a quintet?', 'Five', 'Three', 'Four', 'Six'],
  [6, 0, 'B', 'Connect these two meanings: the Pixar film about a house lifted by balloons, and the opposite of down.', 'Up', 'Over', 'High', 'Above'],
  [0, 0, 'Q', 'What is the capital of Cuba?', 'Havana', 'Santiago de Cuba', 'Varadero', 'Guantánamo'],
  [1, 1, 'C', 'What do Athens, Sparta, and Corinth share?', 'They were Greek city-states', 'They were Roman provinces', 'They were Persian satrapies', 'They were colonies of Carthage'],
  [2, 0, 'Q', 'What is the chemical symbol for carbon?', 'C', 'Ca', 'Co', 'Cr'],
  [3, 1, 'P', '“24601”', 'Jean Valjean', 'Inspector Javert', 'Cosette', 'Fantine'],
  [4, 0, 'Q', 'Who composed the famous \'Lullaby\' known as Brahms\'s Lullaby?', 'Johannes Brahms', 'Johann Sebastian Bach', 'Wolfgang Amadeus Mozart', 'Franz Schubert'],
  [6, 0, 'P', '“There\'s no place like home”', 'The Wizard of Oz', 'E. T. the Extra-Terrestrial', 'The Lion King', 'Mary Poppins'],
  [0, 0, 'Q', 'Fill the blank: The 50th U.S. state, admitted in 1959, was ____.', 'Hawaii', 'Alaska', 'Arizona', 'New Mexico'], // (BLANK),
  [1, 1, 'P', '“Veni, vidi, vici”', 'Julius Caesar', 'Augustus', 'Pompey', 'Mark Antony'],
  [2, 0, 'Q', 'What is the chemical symbol for sodium?', 'Na', 'S', 'So', 'N'],
  [3, 1, 'B', 'Connect these two meanings: the beautiful youth who fell in love with his own reflection, and the trait of excessive self-love named for him.', 'Narcissus', 'Adonis', 'Echo', 'Hyacinthus'],
  [4, 0, 'Q', 'Which of these painters was NOT Dutch?', 'Diego Velázquez', 'Rembrandt', 'Johannes Vermeer', 'Frans Hals'], // (NOT),
  [5, 0, 'B', 'Connect these two meanings: the St. Louis baseball team, and senior princes of the Roman Catholic Church.', 'Cardinals', 'Bishops', 'Archbishops', 'Monsignors'],
  [0, 0, 'Q', 'Which ocean lies between Africa and Australia?', 'Indian Ocean', 'Atlantic Ocean', 'Pacific Ocean', 'Arctic Ocean'],
  [1, 1, 'C', 'What do Stalingrad, El Alamein, and Midway share?', 'They were turning-point battles of World War II', 'They were battles of World War I', 'They were the last battles of World War II', 'They were battles fought in France'],
  [2, 0, 'Q', 'How many days are there in a leap year?', '366', '365', '364', '367'],
  [3, 1, 'B', "Connect these two meanings: Robinson Crusoe's companion, named for the day he was found, and the weekday before Saturday.", 'Friday', 'Thursday', 'Monday', 'Sunday'],
  [4, 1, 'Q', 'Frank Gehry\'s swirling titanium Guggenheim Museum stands in which Spanish city?', 'Bilbao', 'Barcelona', 'Madrid', 'Valencia'],
  [6, 0, 'P', '“The Queen of Soul”', 'Aretha Franklin', 'Whitney Houston', 'Diana Ross', 'Tina Turner'],
  [0, 0, 'Q', 'Which of these is NOT a national capital in Africa?', 'Johannesburg', 'Nairobi', 'Lusaka', 'Harare'], // (NOT),
  [1, 1, 'C', 'Which conqueror links the battles of Issus, Gaugamela, and the Granicus?', 'Alexander the Great', 'Cyrus the Great', 'Hannibal', 'Julius Caesar'],
  [2, 0, 'Q', 'Fill the blank: Bees spread ____ from flower to flower as they collect nectar.', 'Pollen', 'Seeds', 'Sap', 'Dew'], // (BLANK),
  [3, 1, 'C', 'What do Hercule Poirot and Miss Marple share?', 'They are detectives created by Agatha Christie', 'They are detectives created by Arthur Conan Doyle', 'They are detectives created by Dorothy L. Sayers', 'They are detectives created by Raymond Chandler'],
  [4, 0, 'B', 'Connect these two meanings: the set of notes a piece is built on, and what opens a locked door.', 'Key', 'Lock', 'Scale', 'Chord'],
  [5, 1, 'Q', 'Fill the blank: A safety in American football is worth ____ points.', '2', '1', '3', '6'], // (BLANK),
  [0, 1, 'B', 'Connect these two meanings: the capital of Maine, and the Georgia city famous for the Masters golf tournament.', 'Augusta', 'Portland', 'Bangor', 'Atlanta'],
  [1, 0, 'Q', 'Which of these did NOT happen in the 1960s?', 'The Korean War armistice', 'The first human spaceflight', 'The building of the Berlin Wall', 'The Tet Offensive'], // (NOT),
  [2, 1, 'C', 'What do X-rays, ultraviolet light, and radio waves share?', 'They are parts of the electromagnetic spectrum', 'They are types of sound wave', 'They are subatomic particles', 'They are forms of nuclear radiation'],
  [3, 0, 'Q', 'Fill the blank: Juliet calls from her balcony, \'Romeo, Romeo! Wherefore art thou ____?\'', 'Romeo', 'Montague', 'Tybalt', 'Paris'], // (BLANK),
  [4, 1, 'P', '“Here Comes the Bride”', 'Lohengrin', 'Tristan und Isolde', 'Tannhäuser', 'The Flying Dutchman'],
  [6, 1, 'Q', 'Which of these films was NOT directed by Steven Spielberg?', 'The Terminator', 'E. T. the Extra-Terrestrial', 'Jurassic Park', 'Saving Private Ryan'], // (NOT),
  [0, 1, 'C', 'What do Andorra, Liechtenstein, and Monaco share?', 'They are tiny principalities in Europe', 'They are tiny republics in Europe', 'They are city-states in Asia', 'They are islands in the Mediterranean Sea'],
  [1, 0, 'Q', 'Fill the blank: The Aztec capital Tenochtitlan stood where ____ City stands today.', 'Mexico', 'Guatemala', 'Lima', 'Havana'], // (BLANK),
  [2, 1, 'C', 'What do adenine, thymine, guanine, and cytosine share?', 'They are the four bases of DNA', 'They are amino acids', 'They are blood types', 'They are vitamins'],
  [3, 0, 'Q', 'Romeo\'s family, locked in a feud with the Capulets, is named what?', 'Montague', 'Capulet', 'Escalus', 'Verona'],
  [4, 1, 'P', '“The Third of May 1808”', 'Francisco Goya', 'Eugène Delacroix', 'Théodore Géricault', 'Jacques-Louis David'],
  [5, 1, 'Q', 'Fill the blank: Baseball’s award for the best pitcher in each league is the ____ Young Award.', 'Cy', 'Ty', 'Babe', 'Walter'], // (BLANK),
  [0, 1, 'P', '“The Empty Quarter”', 'Rub’ al Khali', 'Sahara', 'Arabian Desert', 'Syrian Desert'],
  [1, 0, 'Q', 'Fill the blank: Prohibition in the United States began in 1920 under the ____ Amendment.', 'Eighteenth', 'Nineteenth', 'Twenty-first', 'Sixteenth'], // (BLANK),
  [2, 1, 'B', 'Connect these two meanings: the colored part of the eye, and a flowering plant with sword-shaped leaves.', 'Iris', 'Pupil', 'Lily', 'Retina'],
  [3, 0, 'Q', "Fill the blank: The heroine of 'Gone with the Wind' is Scarlett ____.", 'O’Hara', 'Butler', 'Wilkes', 'Hamilton'], // (BLANK),
  [4, 1, 'P', '“The Surprise Symphony”', 'Joseph Haydn', 'Wolfgang Amadeus Mozart', 'Ludwig van Beethoven', 'Franz Schubert'],
  [6, 1, 'Q', 'Which of these actors has NOT played Batman in a film?', 'Tom Cruise', 'Christian Bale', 'Michael Keaton', 'Robert Pattinson'], // (NOT),
  [0, 1, 'B', 'Connect these two meanings: a kingdom in the Middle East, and the river that flows into the Dead Sea.', 'Jordan', 'Lebanon', 'Syria', 'Israel'],
  [1, 1, 'Q', 'The Treaty of Versailles, ending World War I, was signed in what year?', '1919', '1914', '1923', '1945'],
  [2, 1, 'P', '“The Master Gland”', 'Pituitary gland', 'Thyroid gland', 'Adrenal gland', 'Pineal gland'],
  [3, 0, 'Q', 'The Roman name for Zeus, king of the Greek gods, is what?', 'Jupiter', 'Mars', 'Neptune', 'Saturn'],
  [4, 1, 'P', '“Nessun dorma”', 'Turandot', 'La Bohème', 'Tosca', 'Madama Butterfly'],
  [5, 1, 'Q', 'Who scored 100 points in a single NBA game in 1962?', 'Wilt Chamberlain', 'Bill Russell', 'Elgin Baylor', 'Oscar Robertson'],
  [0, 1, 'C', 'What do Etna, Vesuvius, and Stromboli share?', 'They are volcanoes in Italy', 'They are volcanoes in Greece', 'They are islands in the Atlantic', 'They are mountains in France'],
  [1, 1, 'Q', "Fill the blank: Storms that wrecked the Mongol invasion fleets of Japan were called kamikaze, meaning 'divine ____'.", 'Wind', 'Sword', 'Wave', 'Emperor'], // (BLANK),
  [2, 1, 'C', 'What do alpha, beta, and gamma share?', 'They are types of radiation given off in radioactive decay', 'They are subatomic particles', 'They are chemical elements', 'They are units of energy'],
  [3, 1, 'Q', "Who wrote 'Les Misérables'?", 'Victor Hugo', 'Alexandre Dumas', 'Honoré de Balzac', 'Gustave Flaubert'],
  [4, 1, 'C', 'What do \'Rhapsody in Blue\', \'Summertime\', and \'I Got Rhythm\' share?', 'They are works by George Gershwin', 'They are works by Irving Berlin', 'They are works by Cole Porter', 'They are works by Aaron Copland'],
  [6, 1, 'P', '“The Boss”', 'Bruce Springsteen', 'Bob Dylan', 'Billy Joel', 'Tom Petty'],
  [0, 0, 'Q', 'Which of these capitals is NOT on an island?', 'Kathmandu', 'Reykjavík', 'Havana', 'Kingston'], // (NOT),
  [1, 1, 'B', 'Connect these two meanings: the “divine wind” typhoons that wrecked Mongol invasion fleets, and the suicide pilots of World War II.', 'Kamikaze', 'Banzai', 'Bushido', 'Seppuku'],
  [2, 1, 'Q', 'Which of these organs is NOT part of the digestive system?', 'The heart', 'The stomach', 'The liver', 'The esophagus'], // (NOT),
  [3, 2, 'C', 'What do Dmitri, Ivan, and Alyosha share?', 'They are the Karamazov brothers', 'They are the Rostov brothers', 'They are the Levin brothers', 'They are the Oblonsky brothers'],
  [4, 1, 'Q', 'Which of these works is NOT by Michelangelo?', 'Rodin\'s The Kiss', 'The marble David in Florence', 'The Pietà', 'The Last Judgment'], // (NOT),
  [5, 1, 'C', 'What do a grand slam, a sacrifice fly, and a double play share?', 'They are terms from baseball', 'They are terms from tennis', 'They are terms from golf', 'They are terms from cricket'],
  [0, 1, 'Q', 'Which river is the longest in Australia?', 'Murray River', 'Darling River', 'Murrumbidgee River', 'Cooper Creek'],
  [1, 1, 'C', 'Which war links the battles of Edgehill, Marston Moor, and Naseby?', 'The English Civil War', 'The Wars of the Roses', "The Hundred Years' War", "The Thirty Years' War"],
  [2, 1, 'Q', 'What is the chemical symbol for tungsten?', 'W', 'Tu', 'Tg', 'Tn'],
  [3, 2, 'B', 'Connect these two meanings: the god of dreams in classical myth, and the painkilling drug named for him.', 'Morpheus', 'Hypnos', 'Somnus', 'Oneiros'],
  [4, 1, 'Q', 'Fill the blank: Mozart died in 1791, aged just ____.', '35', '25', '41', '56'], // (BLANK),
  [6, 1, 'C', 'What do \'Hotel California\', \'Desperado\', and \'Take It Easy\' share?', 'They are songs by the Eagles', 'They are songs by Fleetwood Mac', 'They are songs by the Doobie Brothers', 'They are songs by Lynyrd Skynyrd'],
  [0, 1, 'Q', 'Fill the blank: The Ganges flows into the Bay of ____.', 'Bengal', 'Biscay', 'Fundy', 'Cambay'], // (BLANK),
  [1, 1, 'P', '“The Powder Keg of Europe”', 'The Balkans', 'The Iberian Peninsula', 'Scandinavia', 'The Caucasus'],
  [2, 1, 'Q', 'What is the unit of electric current?', 'Ampere', 'Volt', 'Ohm', 'Watt'],
  [3, 2, 'C', 'What do Dr Bernard Rieux, Jean Tarrou, and Raymond Rambert share?', 'They are characters in Camus’s The Plague', 'They are characters in Camus’s The Stranger', 'They are characters in Sartre’s Nausea', 'They are characters in Malraux’s Man’s Fate'],
  [4, 1, 'Q', 'Fill the blank: The great dome of Florence Cathedral was designed by Filippo ____.', 'Brunelleschi', 'Alberti', 'Donatello', 'Ghiberti'], // (BLANK),
  [5, 1, 'B', 'Connect these two meanings: the gymnastics event performed over a table after a springboard launch, and a secure room where a bank keeps valuables.', 'Vault', 'Beam', 'Hoop', 'Safe'],
  [0, 1, 'Q', 'The Indus River flows into which sea?', 'Arabian Sea', 'Bay of Bengal', 'Red Sea', 'Persian Gulf'],
  [1, 2, 'B', 'Connect these two meanings: the German cipher machine of World War II, and a word meaning a puzzle or mystery.', 'Enigma', 'Ultra', 'Colossus', 'Lorenz'],
  [2, 1, 'Q', 'Fill the blank: The vertical columns of the periodic table are called ____.', 'Groups', 'Periods', 'Rows', 'Blocks'], // (BLANK),
  [3, 3, 'B', 'Connect these two meanings: the Roman goddess of the dawn, and the polar light display that bears her name.', 'Aurora', 'Luna', 'Selene', 'Eos'],
  [4, 1, 'Q', 'Which musical form is built on a theme passed from voice to voice in imitation, as in Bach\'s famous keyboard works?', 'The fugue', 'The sonata', 'The concerto', 'The rondo'],
  [6, 1, 'B', 'Connect these two meanings: Queen frontman Freddie\'s stage surname, and the Roman messenger god.', 'Mercury', 'Apollo', 'Mars', 'Jupiter'],
  [0, 1, 'Q', 'Which strait at the southern tip of South America connects the Atlantic and Pacific Oceans?', 'Strait of Magellan', 'Drake Passage', 'Strait of Tiran', 'Strait of Florida'],
  [1, 2, 'P', '“The Sieve of Eratosthenes”', 'Eratosthenes', 'Euclid', 'Archimedes', 'Apollonius of Perga'],
  [2, 1, 'Q', 'What force keeps the planets in orbit around the Sun?', 'Gravity', 'Magnetism', 'Friction', 'Inertia'],
  [3, 3, 'P', '“Adso of Melk”', 'The Name of the Rose', "Foucault's Pendulum", 'Baudolino', 'The Prague Cemetery'],
  [4, 1, 'Q', 'Fill the blank: Despite its name, the Bayeux ____ is actually an embroidery of wool on linen.', 'Tapestry', 'Fresco', 'Mosaic', 'Relief'], // (BLANK),
  [5, 1, 'B', 'Connect these two meanings: the famous Kentucky horse race held each May, and a stiff brimmed hat also called a bowler in Britain.', 'Derby', 'Ascot', 'Fedora', 'Trilby'],
  [0, 1, 'Q', 'Fill the blank: The capital of Cambodia is ____.', 'Phnom Penh', 'Bangkok', 'Hanoi', 'Vientiane'], // (BLANK),
  [1, 2, 'P', '“The Winter War”', 'The Soviet–Finnish War of 1939–40', 'The Russo-Japanese War', 'The Soviet invasion of Poland', 'The Continuation War'],
  [2, 1, 'Q', 'Fill the blank: The Richter scale measures the magnitude of ____.', 'Earthquakes', 'Hurricanes', 'Volcanoes', 'Tornadoes'], // (BLANK),
  [3, 1, 'Q', 'Which of these was NOT written by Jane Austen?', 'Wuthering Heights', 'Emma', 'Persuasion', 'Mansfield Park'], // (NOT),
  [4, 1, 'P', '“The Fighting Temeraire”', 'J. M. W. Turner', 'John Constable', 'Thomas Gainsborough', 'Joshua Reynolds'],
  [5, 1, 'Q', 'Fill the blank: In tennis, a serve that the receiver cannot touch is called an ____.', 'Ace', 'Fault', 'Volley', 'Slice'], // (BLANK),
  [0, 1, 'P', '“The Land of Enchantment”', 'New Mexico', 'Arizona', 'Colorado', 'Utah'],
  [1, 1, 'Q', 'The 1954 case Brown v. Board of Education declared segregation unconstitutional in what?', 'Public schools', 'Public transportation', 'The military', 'Private businesses'],
  [2, 1, 'P', '“The gold foil experiment”', 'Ernest Rutherford', 'J. J. Thomson', 'Niels Bohr', 'James Chadwick'],
  [3, 1, 'Q', 'In Robert Frost\'s \'The Road Not Taken\', the two roads diverge in what kind of place?', 'A yellow wood', 'A snowy wood', 'A meadow', 'A canyon'],
  [4, 1, 'P', '“Bird”', 'Charlie Parker', 'Dizzy Gillespie', 'Thelonious Monk', 'Miles Davis'],
  [6, 1, 'Q', 'Fill the blank: ABBA won the 1974 Eurovision Song Contest with the song \'____\'.', 'Waterloo', 'Mamma Mia', 'Fernando', 'Dancing Queen'], // (BLANK),
  [0, 1, 'P', '“The White Mountain”', 'Mont Blanc', 'Matterhorn', 'Mount Elbrus', 'Grossglockner'],
  [1, 1, 'Q', 'Saladin recaptured Jerusalem from the Crusaders in which year?', '1187', '1099', '1144', '1291'],
  [2, 1, 'B', 'Connect these two meanings: the unit chemists use to count particles, and a small burrowing animal with weak eyes.', 'Mole', 'Vole', 'Gram', 'Atom'],
  [3, 1, 'Q', 'Which of these epic poems is NOT from ancient Greece?', 'The Aeneid', 'The Iliad', 'The Odyssey', 'The Argonautica'], // (NOT),
  [4, 1, 'C', 'What do Jackson Pollock, Willem de Kooning, and Mark Rothko share?', 'They are Abstract Expressionist painters', 'They are Pop artists', 'They are Surrealist painters', 'They are Bauhaus teachers'],
  [5, 1, 'Q', 'Which of these is NOT an event in the decathlon?', 'Marathon', '100 metres', 'Long jump', 'Javelin throw'], // (NOT),
  [0, 2, 'C', 'What do Pretoria, Cape Town, and Bloemfontein share?', 'They are the three capitals of South Africa', 'They are the three largest cities in South Africa', 'They are capitals of three different African countries', 'They are provincial capitals in Australia'],
  [1, 1, 'Q', 'Valentina Tereshkova became the first woman in space in what year?', '1963', '1961', '1975', '1983'],
  [2, 1, 'C', 'What do evaporation, condensation, and precipitation share?', 'They are stages of the water cycle', 'They are kinds of clouds', 'They are ocean currents', 'They are rock types'],
  [3, 1, 'Q', 'Fill the blank: Huck Finn travels the Mississippi with the runaway enslaved man ____.', 'Jim', 'Tom', 'Pap', 'Sid'], // (BLANK),
  [4, 1, 'B', 'Connect these two meanings: a set of notes rising in order, and the covering on a fish.', 'Scale', 'Skin', 'Fin', 'Gill'],
  [6, 1, 'Q', 'Which of these films was NOT directed by James Cameron?', 'Independence Day', 'Titanic', 'Avatar', 'Aliens'], // (NOT),
  [0, 2, 'C', 'What do Vermont, Kentucky, and Tennessee share?', 'They were admitted to the Union in the 1790s', 'They were admitted to the Union in the 1780s', 'They were three of the original thirteen states', 'They were admitted to the Union in the 1800s'],
  [1, 1, 'Q', 'In 628 CE, the mathematician Brahmagupta wrote the first clear rules for zero as a number. He lived in which country?', 'India', 'China', 'Greece', 'Egypt'],
  [2, 2, 'B', 'Connect these two meanings: a group of bacteria growing together on agar, and a territory ruled by another country.', 'Colony', 'Culture', 'Strain', 'Province'],
  [3, 1, 'Q', 'Who was the first American to win the Nobel Prize in Literature, in 1930?', 'Sinclair Lewis', 'Eugene O’Neill', 'Pearl S. Buck', 'Ernest Hemingway'],
  [4, 2, 'P', '“The Great Wave off Kanagawa”', 'Katsushika Hokusai', 'Utagawa Hiroshige', 'Kitagawa Utamaro', 'Tawaraya Sōtatsu'],
  [6, 1, 'Q', 'Which of these songs is NOT by Aretha Franklin?', 'What\'s Love Got to Do with It', 'Respect', 'Think', 'A Natural Woman'], // (NOT),
  [0, 3, 'P', '“The Land of the Eternal Blue Sky”', 'Mongolia', 'Kazakhstan', 'Kyrgyzstan', 'Uzbekistan'],
  [1, 1, 'Q', 'Which of these men did NOT win the Nobel Peace Prize?', 'Winston Churchill', 'Martin Luther King Jr.', 'Mother Teresa', 'Mikhail Gorbachev'], // (NOT),
  [2, 2, 'C', 'What do boron, silicon, and arsenic share?', 'They are metalloids', 'They are noble gases', 'They are halogens', 'They are alkali metals'],
  [3, 1, 'Q', 'Fill the blank: Langston Hughes asked, \'What happens to a dream ____?\'', 'Deferred', 'Forgotten', 'Denied', 'Delayed'], // (BLANK),
  [4, 2, 'C', 'What do \'La Campanella\', \'Liebesträume\', and the Hungarian Rhapsodies share?', 'They are piano works by Franz Liszt', 'They are piano works by Frédéric Chopin', 'They are piano works by Robert Schumann', 'They are piano works by Franz Schubert'],
  [5, 2, 'Q', 'Which of these is NOT an alpine skiing event?', 'Ski cross', 'Slalom', 'Downhill', 'Super-G'], // (NOT),
  [0, 1, 'Q', 'Which of these African countries is NOT landlocked?', 'Ghana', 'Mali', 'Burkina Faso', 'Chad'], // (NOT),
  [1, 3, 'C', 'What do Chandragupta, Bindusara, and Ashoka share?', 'They were emperors of the Mauryan Empire', 'They were emperors of the Gupta Empire', 'They were emperors of the Mughal Empire', 'They were emperors of the Kushan Empire'],
  [2, 1, 'Q', 'Which of these is NOT an ocean?', 'Mediterranean Sea', 'Atlantic Ocean', 'Pacific Ocean', 'Arctic Ocean'], // (NOT),
  [3, 1, 'Q', "Who wrote 'The Metamorphosis'?", 'Franz Kafka', 'Thomas Mann', 'Hermann Hesse', 'Robert Musil'],
  [4, 3, 'P', '“The Wounded Angel”', 'Hugo Simberg', 'Akseli Gallen-Kallela', 'Edvard Munch', 'Ferdinand Hodler'],
  [6, 2, 'C', 'What do \'It Happened One Night\', \'One Flew Over the Cuckoo\'s Nest\', and \'The Silence of the Lambs\' share?', 'They are the only three films to win the Big Five Oscars', 'They each won 11 Academy Awards', 'They won Best Picture in the 1990s', 'They were all directed by Frank Capra'],
  [0, 1, 'Q', 'The highest air temperature officially recorded on Earth, 56.7 °C, was measured in which desert valley?', 'Death Valley', 'Danakil Depression', 'Lut Desert', 'Mojave Desert'],
  [1, 1, 'Q', 'The Domesday Book, a great survey of England, was ordered by which king?', 'William the Conqueror', 'Henry I', 'Edward the Confessor', 'William Rufus'],
  [2, 2, 'P', '“The Fish Thought Extinct Until 1938”', 'Coelacanth', 'Frilled shark', 'Goblin shark', 'Megalodon'],
  [3, 1, 'Q', 'In ancient Greek theatre, the group of performers who commented on the action in song and dance was called what?', 'The Chorus', 'The Orchestra', 'The Prologue', 'The Catharsis'],
  [4, 3, 'P', '“Arrangement in Grey and Black No. 1”', 'James McNeill Whistler', 'John Singer Sargent', 'Thomas Eakins', 'Winslow Homer'],
  [5, 2, 'C', 'What do Michael Schumacher, Lewis Hamilton, and Juan Manuel Fangio share?', 'They are the top three drivers in Formula 1 world championship titles', 'They each won titles in four different decades', 'They are the only drivers to win the Monaco Grand Prix', 'They all retired as world champions'],
  [0, 2, 'Q', 'Which Canadian lake is the deepest in North America?', 'Great Slave Lake', 'Great Bear Lake', 'Lake Athabasca', 'Crater Lake'],
  [1, 1, 'Q', 'Fill the blank: Mustafa Kemal Atatürk founded the Republic of ____ in 1923.', 'Turkey', 'Greece', 'Iran', 'Egypt'], // (BLANK),
  [2, 2, 'Q', 'Which of these is NOT a transition metal?', 'Calcium', 'Iron', 'Copper', 'Nickel'], // (NOT),
  [3, 1, 'Q', "Fill the blank: Austen's matchmaking heroine Emma Woodhouse lives in the village of ____.", 'Highbury', 'Pemberley', 'Longbourn', 'Mansfield'], // (BLANK),
  [4, 1, 'Q', 'Fill the blank: The glass pyramid at the entrance to the Louvre was designed by architect ____.', 'I. M. Pei', 'Frank Gehry', 'Norman Foster', 'Renzo Piano'], // (BLANK),
  [6, 2, 'C', 'What do \'Alien\', \'Blade Runner\', and \'Gladiator\' share?', 'They were directed by Ridley Scott', 'They were directed by James Cameron', 'They were directed by Steven Spielberg', 'They were directed by David Fincher'],
  [0, 2, 'Q', 'Putrajaya, rather than Kuala Lumpur, is the administrative capital of which country?', 'Malaysia', 'Indonesia', 'Thailand', 'Singapore'],
  [1, 2, 'Q', 'Greek fire, a weapon that burned even on water, was the secret weapon of which empire?', 'The Byzantine Empire', 'The Ottoman Empire', 'The Sasanian Empire', 'The Umayyad Caliphate'],
  [2, 2, 'Q', 'The 2019 Nobel Prize in Chemistry honoured the development of which technology?', 'Lithium-ion batteries', 'Blue light-emitting diodes', 'CRISPR gene editing', 'Fullerenes'],
  [3, 1, 'Q', 'Zeus chained Prometheus to a rock as punishment for giving what to mankind?', 'Fire', 'Writing', 'Wine', 'Iron'],
  [4, 2, 'Q', 'Which Michelangelo sculpture is the only work he ever signed, carving his name across the Virgin\'s sash?', 'The Pietà', 'David', 'Moses', 'The Deposition'],
  [6, 3, 'C', 'What do \'Morning Glory\', \'Guess Who\'s Coming to Dinner\', and \'On Golden Pond\' share?', 'They are films for which Katharine Hepburn won Best Actress', 'They were directed by Steven Spielberg', 'They each won Best Picture', 'They all co-starred Spencer Tracy'],
  [0, 2, 'Q', 'Fill the blank: The village of ____ in India records the highest average annual rainfall on Earth.', 'Mawsynram', 'Cherrapunji', 'Agumbe', 'Mount Waialeale'], // (BLANK),
  [1, 2, 'Q', 'Whose pilgrimage to Mecca in 1324 flooded Cairo with so much gold that its price there fell for years?', 'Mansa Musa', 'Askia Muhammad', 'Sundiata Keita', 'Sonni Ali'],
  [2, 2, 'Q', 'The range of distances from a star where liquid water could exist on a planet\'s surface is called what?', 'The habitable zone', 'The Roche limit', 'The frost line', 'The asteroid belt'],
  [3, 2, 'Q', "In Eco's 'The Name of the Rose', who investigates the deaths at the abbey?", 'William of Baskerville', 'Adso of Melk', 'Jorge of Burgos', 'Bernardo Gui'],
  [4, 2, 'Q', 'Which bell-like keyboard instrument did Tchaikovsky feature in the \'Dance of the Sugar Plum Fairy\'?', 'Celesta', 'Glockenspiel', 'Xylophone', 'Carillon'],
  [5, 3, 'B', 'Connect these two meanings: one of the three weapons used in fencing, and the thin sheet of metal used to wrap food.', 'Foil', 'Epee', 'Sabre', 'Rapier'],
  [0, 2, 'Q', 'Which desert is considered the driest non-polar desert on Earth?', 'Atacama', 'Namib', 'Gobi', 'Mojave'],
  [1, 2, 'Q', 'Led by Kwame Nkrumah, which country in 1957 became the first sub-Saharan African colony to win independence?', 'Ghana', 'Nigeria', 'Kenya', 'Guinea'],
  [2, 3, 'Q', 'Element 106 was named, while he was still alive, in honour of which chemist?', 'Glenn Seaborg', 'Albert Einstein', 'Marie Curie', 'Ernest Lawrence'],
  [3, 2, 'Q', 'Which of these writers never won the Nobel Prize in Literature?', 'James Joyce', 'W. B. Yeats', 'T. S. Eliot', 'George Bernard Shaw'], // (NOT),
  [4, 2, 'Q', 'The prehistoric paintings of Lascaux Cave in France were discovered in 1940 by whom?', 'Four teenagers', 'A team of archaeologists', 'A shepherd and his dog', 'Prisoners of war'],
  [5, 3, 'P', '“5,714 career strikeouts”', 'Nolan Ryan', 'Randy Johnson', 'Roger Clemens', 'Steve Carlton'],
  [0, 3, 'Q', 'Fill the blank: ____ is a Russian exclave on the Baltic Sea, between Poland and Lithuania.', 'Kaliningrad', 'Vladivostok', 'Murmansk', 'Sevastopol'], // (BLANK),
  [1, 3, 'Q', 'In 9 CE, the Germanic leader Arminius destroyed three Roman legions led by which governor?', 'Varus', 'Germanicus', 'Drusus', 'Sejanus'],
  [2, 3, 'Q', 'Fill the blank: Tu Youyou won a share of the 2015 Nobel Prize in Medicine for discovering ____, a treatment for malaria.', 'Artemisinin', 'Quinine', 'Ivermectin', 'Chloroquine'], // (BLANK),
  [3, 2, 'Q', 'Which American writer became, in 1993, the first Black woman to win the Nobel Prize in Literature?', 'Toni Morrison', 'Alice Walker', 'Maya Angelou', 'Zora Neale Hurston'],
  [4, 2, 'Q', 'Before a concert, the orchestra tunes to the note A given by which instrument?', 'Oboe', 'Clarinet', 'French horn', 'First violin'],
  [6, 2, 'Q', 'Which of these films is NOT a Studio Ghibli film?', 'Akira', 'Spirited Away', 'My Neighbor Totoro', 'Princess Mononoke'], // (NOT),
  [0, 3, 'Q', 'Fill the blank: The Bab el-Mandeb strait connects the Red Sea to the Gulf of ____.', 'Aden', 'Oman', 'Aqaba', 'Suez'], // (BLANK),
  [1, 3, 'Q', 'Fill the blank: In 1931, ____ became the first American woman to win the Nobel Peace Prize.', 'Jane Addams', 'Bertha von Suttner', 'Emily Greene Balch', 'Carrie Chapman Catt'], // (BLANK),
  [2, 3, 'Q', 'Which chemist won the Nobel Prize in Chemistry in both 1958 and 1980?', 'Frederick Sanger', 'Barry Sharpless', 'Linus Pauling', 'Dorothy Hodgkin'],
  [3, 3, 'Q', 'Fill the blank: Don Quixote names his old horse ____.', 'Rocinante', 'Babieca', 'Bucephalus', 'Marengo'], // (BLANK),
  [4, 3, 'Q', 'Donatello\'s bronze David is famous as the first freestanding nude male sculpture made since what era?', 'Classical antiquity', 'The early Middle Ages', 'The Byzantine Empire', 'Ancient Egypt'],
  [5, 2, 'Q', 'Fill the blank: Jack Nicklaus won a record ____ major championships in golf.', '18', '15', '20', '12'], // (BLANK),
  [0, 3, 'Q', 'Counting its overseas department of French Guiana, France shares its longest land border with which country?', 'Brazil', 'Spain', 'Germany', 'Belgium'],
  [1, 3, 'Q', 'In ancient Athens, a citizen voted into a ten-year exile was voted out with ballots made of what?', 'Pottery shards', 'Olive leaves', 'Pebbles', 'Bronze discs'],
  [2, 3, 'Q', 'Which of these is NOT a tectonic plate?', 'Atlantic Plate', 'Pacific Plate', 'Nazca Plate', 'Eurasian Plate'], // (NOT),
  [3, 3, 'Q', 'In Norse myth, Odin\'s ravens are Huginn, who is Thought, and Muninn, who is what?', 'Memory', 'Wisdom', 'Prophecy', 'Fate'],
  [4, 3, 'Q', 'Duke Ellington\'s signature tune, \'Take the \'A\' Train\', was actually composed by which of his sidemen?', 'Billy Strayhorn', 'Johnny Hodges', 'Mercer Ellington', 'Barney Bigard'],
  [5, 3, 'Q', 'Figure skating first appeared at the Olympic Games at the Summer Olympics of which year?', '1908', '1920', '1924', '1912'],
  [0, 3, 'Q', 'Which peak, just south of Mount Everest, is the fourth-highest mountain in the world?', 'Lhotse', 'Makalu', 'Cho Oyu', 'Nuptse'],
  [1, 3, 'Q', 'The 1905 Battle of Tsushima, in which Japan destroyed Russia’s Baltic Fleet, was the only decisive battle ever fought between what?', 'Modern steel battleship fleets', 'Aircraft carrier fleets', 'Submarine fleets', 'Ironclad fleets'],
  [2, 3, 'Q', 'Mendeleev predicted the properties of an undiscovered element he called eka-aluminium. Which element, discovered in 1875, matched his prediction?', 'Gallium', 'Germanium', 'Scandium', 'Technetium'],
  [3, 3, 'Q', 'Gogol burned the manuscript of the second part of which novel shortly before his death?', 'Dead Souls', 'Taras Bulba', 'Mirgorod', 'Evenings on a Farm Near Dikanka'],
  [4, 3, 'Q', 'Chopin is buried in Paris, but his heart is preserved in a pillar of a church in which city?', 'Warsaw', 'Kraków', 'Vienna', 'Berlin'],
  [6, 3, 'Q', 'Fill the blank: In its first chart run, from 1973 to 1988, Pink Floyd\'s \'The Dark Side of the Moon\' spent ____ weeks on the Billboard 200.', '741', '490', '591', '1,000'], // (BLANK),
  // ---- BANK 5 ----
  [0, 0, 'P', '“The Smoke That Thunders”', 'Victoria Falls', 'Niagara Falls', 'Angel Falls', 'Iguazu Falls'],
  [1, 0, 'Q', 'The Renaissance began in the city-states of which country?', 'Italy', 'France', 'Spain', 'England'],
  [2, 0, 'C', 'What do Earth, Mars, and Jupiter share?', 'They are planets', 'They are stars', 'They are moons', 'They are comets'],
  [3, 0, 'Q', 'Which Greek god, ruler of Olympus, throws the thunderbolt?', 'Zeus', 'Poseidon', 'Hades', 'Apollo'],
  [4, 0, 'B', 'Connect these two meanings: the white stone Michelangelo carved his statues from, and a small glass ball used in children\'s games.', 'Marble', 'Granite', 'Alabaster', 'Slate'],
  [6, 0, 'Q', 'Which of these men was NOT a member of the Beatles?', 'Mick Jagger', 'John Lennon', 'Paul McCartney', 'George Harrison'], // (NOT),
  [0, 0, 'B', 'Connect these two meanings: the capital of Arizona, and the mythical bird that rises from its own ashes.', 'Phoenix', 'Tucson', 'Mesa', 'Scottsdale'],
  [1, 0, 'Q', 'Fill the blank: The first man in space, in 1961, was the Soviet cosmonaut Yuri ____.', 'Gagarin', 'Titov', 'Leonov', 'Komarov'], // (BLANK),
  [2, 0, 'B', 'Connect these two meanings: the second planet from the Sun, and the Roman goddess of love.', 'Venus', 'Mars', 'Juno', 'Minerva'],
  [3, 0, 'C', "What do 'The Chamber of Secrets', 'The Prisoner of Azkaban', and 'The Goblet of Fire' share?", 'They are Harry Potter novels', 'They are Chronicles of Narnia novels', 'They are Percy Jackson novels', 'They are Lord of the Rings novels'],
  [4, 0, 'Q', 'In music, the word \'forte\' tells the player to play how?', 'Loudly', 'Softly', 'Slowly', 'Quickly'],
  [5, 0, 'B', 'Connect these two meanings: a baseball playing field, and a precious gemstone cut for jewelry.', 'Diamond', 'Ruby', 'Emerald', 'Sapphire'],
  [0, 0, 'Q', 'Which mountain is the highest in the Alps?', 'Mont Blanc', 'Matterhorn', 'Eiger', 'Mount Elbrus'],
  [1, 0, 'P', '“The Roaring Twenties”', 'The 1920s', 'The 1930s', 'The 1950s', 'The 1890s'],
  [2, 0, 'Q', 'What is the chemical symbol for sulfur?', 'S', 'Su', 'Si', 'Se'],
  [3, 0, 'P', '“Platform nine and three-quarters”', 'Harry Potter', 'The Chronicles of Narnia', 'Percy Jackson', 'Artemis Fowl'],
  [4, 0, 'Q', 'Fill the blank: Wolfgang ____ Mozart was a child prodigy from Salzburg.', 'Amadeus', 'Sebastian', 'Ludwig', 'Joseph'], // (BLANK),
  [5, 0, 'P', '“March Madness”', 'The NCAA basketball tournament', 'The NBA playoffs', 'The World Series', 'The Super Bowl'],
  [0, 0, 'B', 'Connect these two meanings: the capital of Ohio, and the explorer who reached the Americas in 1492.', 'Columbus', 'Cincinnati', 'Cleveland', 'Dayton'],
  [1, 0, 'Q', 'Genghis Khan founded which empire?', 'The Mongol Empire', 'The Ottoman Empire', 'The Roman Empire', 'The Persian Empire'],
  [2, 0, 'P', '“The Body\'s Control Center”', 'The brain', 'The heart', 'The spinal cord', 'The liver'],
  [3, 0, 'B', 'Connect these two meanings: the king whose touch turned everything he handled to gold, and the car-repair chain named for him.', 'Midas', 'Atlas', 'Vulcan', 'Apollo'],
  [4, 0, 'P', '“Nighthawks”', 'Edward Hopper', 'Grant Wood', 'Norman Rockwell', 'Andrew Wyeth'],
  [6, 0, 'B', 'Connect these two meanings: the hero of \'The Legend of Zelda\' games, and a clickable word that takes you to another web page.', 'Link', 'Zelda', 'Mario', 'Kirby'],
  [0, 0, 'Q', 'The Panama Canal connects the Atlantic Ocean with which other ocean?', 'Pacific Ocean', 'Indian Ocean', 'Arctic Ocean', 'Southern Ocean'],
  [1, 0, 'C', 'What do rationing, victory gardens, and Rosie the Riveter share?', 'They were part of the U.S. home front in World War II', 'They were part of the British home front in World War I', 'They were New Deal programs', 'They were part of the Korean War effort'],
  [2, 0, 'Q', 'Which of these animals is NOT a mammal?', 'Shark', 'Dolphin', 'Bat', 'Whale'], // (NOT),
  [3, 0, 'C', 'What do Ra, Anubis, and Osiris share?', 'They are gods of ancient Egypt', 'They are gods of ancient Greece', 'They are Norse gods', 'They are Hindu gods'],
  [4, 0, 'Q', 'The Taj Mahal, the famous white marble tomb, stands in which country?', 'India', 'Pakistan', 'Iran', 'Egypt'],
  [6, 0, 'P', '“Hakuna Matata”', 'The Lion King', 'Aladdin', 'The Jungle Book', 'Tarzan'],
  [0, 0, 'Q', 'Which of these is NOT a U.S. state?', 'Puerto Rico', 'Vermont', 'Wyoming', 'Delaware'], // (NOT),
  [1, 0, 'C', 'What do the Maya, the Aztec, and the Inca share?', 'They built civilizations in the Americas before Columbus', 'They built civilizations in Africa before Columbus', 'They were dynasties of China', 'They were peoples of the Pacific islands'],
  [2, 0, 'Q', 'What do we call the bending of light as it passes from air into water?', 'Refraction', 'Reflection', 'Radiation', 'Conduction'],
  [3, 0, 'B', "Connect these two meanings: the first name of Gatsby's beloved in 'The Great Gatsby', and a white-petalled flower with a yellow centre.", 'Daisy', 'Rose', 'Lily', 'Violet'],
  [4, 0, 'Q', 'Which composer kept writing great music after he had gone completely deaf?', 'Ludwig van Beethoven', 'Wolfgang Amadeus Mozart', 'Johann Sebastian Bach', 'George Frideric Handel'],
  [6, 0, 'B', 'Connect these two meanings: the Disney film about ice queen Elsa, and food kept solid in a freezer.', 'Frozen', 'Icy', 'Cold', 'Frosty'],
  [0, 0, 'C', 'What do Luzon, Mindanao, and Palawan share?', 'They are islands of the Philippines', 'They are islands of Indonesia', 'They are islands of Japan', 'They are islands of Malaysia'],
  [1, 0, 'Q', 'Joan of Arc led the soldiers of which country?', 'France', 'England', 'Spain', 'Italy'],
  [2, 0, 'C', 'What do solid, liquid, and gas share?', 'They are the three common states of matter', 'They are the three types of chemical bond', 'They are the three subatomic particles', 'They are the three forms of carbon'],
  [3, 0, 'Q', "Who wrote 'Peter Pan'?", 'J. M. Barrie', 'Lewis Carroll', 'L. Frank Baum', 'Kenneth Grahame'],
  [4, 0, 'P', '“The Blue Danube”', 'Johann Strauss II', 'Johann Sebastian Bach', 'Joseph Haydn', 'Franz Schubert'],
  [5, 0, 'Q', 'How many holes are played in a standard round of golf?', '18', '9', '12', '24'],
  [0, 0, 'B', 'Connect these two meanings: the strait linking San Francisco Bay to the Pacific, and the bridge that crosses it.', 'Golden Gate', 'Bay Bridge', 'Golden Strait', 'Marin Gate'],
  [1, 0, 'Q', 'India gained its independence from Britain in what year?', '1947', '1935', '1950', '1962'],
  [2, 0, 'B', 'Connect these two meanings: the flow of electric charge around a circuit, and a flow of water in a river or the sea.', 'Current', 'Charge', 'Tide', 'Wave'],
  [3, 0, 'Q', 'Odysseus\'s faithful wife, who waited twenty years for him to return from Troy, is named what?', 'Penelope', 'Helen', 'Clytemnestra', 'Andromache'],
  [4, 0, 'B', 'Connect these two meanings: a large pipe instrument played in churches, and a body part such as the heart or liver.', 'Organ', 'Horn', 'Drum', 'Bell'],
  [5, 0, 'Q', 'Fill the blank: An ice hockey game is divided into ____ periods.', '3', '2', '4', '5'], // (BLANK),
  [0, 0, 'P', '“The Sunshine State”', 'Florida', 'California', 'Arizona', 'Texas'],
  [1, 0, 'Q', 'In 1773, American colonists dumped tea into the harbor of which city?', 'Boston', 'New York', 'Philadelphia', 'Charleston'],
  [2, 0, 'C', 'What do conduction, convection, and radiation share?', 'They are ways heat energy is transferred', 'They are types of chemical reaction', 'They are states of matter', 'They are units of temperature'],
  [3, 0, 'Q', "Which of these does NOT appear in 'Peter Pan'?", 'The Cheshire Cat', 'Tinker Bell', 'Captain Hook', 'Wendy Darling'], // (NOT),
  [4, 0, 'B', 'Connect these two meanings: Goya\'s dark painting of a god eating his son, and the ringed planet sixth from the Sun.', 'Saturn', 'Jupiter', 'Mars', 'Neptune'],
  [6, 0, 'Q', 'Fill the blank: Mario\'s younger brother, who wears green, is named ____.', 'Luigi', 'Wario', 'Toad', 'Yoshi'], // (BLANK),
  [0, 0, 'C', 'What do Sicily, Sardinia, and Corsica share?', 'They are large islands in the Mediterranean Sea', 'They are large islands in the Caribbean Sea', 'They are large islands in the Baltic Sea', 'They are large islands in the Pacific Ocean'],
  [1, 0, 'Q', 'The Panama Canal opened to ships in what year?', '1914', '1904', '1924', '1889'],
  [2, 0, 'C', 'What do Mercury, Venus, and Earth share?', 'They are the three planets closest to the Sun', 'They are gas giants', 'They are dwarf planets', 'They have rings'],
  [3, 0, 'Q', 'How many labours was Hercules set to perform?', 'Twelve', 'Ten', 'Seven', 'Nine'],
  [4, 0, 'B', 'Connect these two meanings: a silence in the music, and what you take when you are tired.', 'Rest', 'Nap', 'Break', 'Pause'],
  [5, 0, 'Q', 'Which of these is NOT a traditional boxing weight division?', 'Paperweight', 'Heavyweight', 'Lightweight', 'Flyweight'], // (NOT),
  [0, 0, 'B', 'Connect these two meanings: a great North American river, and the U.S. state that takes its name from that river.', 'Mississippi', 'Columbia', 'Rio Grande', 'Yukon'],
  [1, 0, 'P', '“The Lionheart”', 'Richard I', 'Henry VIII', 'William the Conqueror', 'Edward I'],
  [2, 0, 'Q', 'Bronze is an alloy of copper and which other metal?', 'Tin', 'Zinc', 'Lead', 'Iron'],
  [3, 0, 'C', 'What do Baloo, Bagheera, and Shere Khan share?', 'They are animals in The Jungle Book', 'They are animals in The Lion, the Witch and the Wardrobe', 'They are animals in Charlotte’s Web', 'They are animals in Watership Down'],
  [4, 0, 'Q', 'Fill the blank: \'The Scream\' was painted by the Norwegian artist Edvard ____.', 'Munch', 'Ibsen', 'Grieg', 'Hamsun'], // (BLANK),
  [5, 0, 'C', 'What do the quarterback, the running back, and the wide receiver share?', 'They are offensive positions in American football', 'They are defensive positions in American football', 'They are positions in soccer', 'They are officials in American football'],
  [0, 0, 'Q', 'Which volcano buried the Roman city of Pompeii in AD 79?', 'Mount Vesuvius', 'Mount Etna', 'Stromboli', 'Mount Fuji'],
  [1, 0, 'B', 'Connect these two meanings: the German word for lightning, and the bombing campaign against Britain in 1940 and 1941.', 'Blitz', 'Luftwaffe', 'U-boat', 'Anschluss'],
  [2, 0, 'Q', 'At sea level, at what temperature does pure water boil?', '100 degrees Celsius', '90 degrees Celsius', '120 degrees Celsius', '212 degrees Celsius'],
  [3, 0, 'P', '“The White Whale”', 'Moby-Dick', 'Treasure Island', 'The Old Man and the Sea', 'Robinson Crusoe'],
  [4, 0, 'Q', 'Fill the blank: Prokofiev\'s musical tale for children is \'Peter and the ____.\'', 'Wolf', 'Fox', 'Bear', 'Lion'], // (BLANK),
  [5, 0, 'C', 'What do the Los Angeles Lakers, the Miami Heat, and the Golden State Warriors share?', 'They are teams in the NBA', 'They are teams in the NFL', 'They are teams in the NHL', 'They are teams in Major League Baseball'],
  [0, 0, 'Q', 'Fill the blank: The coldest continent on Earth is ____.', 'Antarctica', 'Australia', 'Europe', 'Africa'], // (BLANK),
  [1, 0, 'B', 'Connect these two meanings: William of ____, the Dutch prince who became king of England, and the fruit of the same name.', 'Orange', 'Lemon', 'Peach', 'Melon'],
  [2, 0, 'Q', 'Chlorophyll gives most leaves what color?', 'Green', 'Red', 'Yellow', 'Blue'],
  [3, 1, 'P', '“Hope is the thing with feathers”', 'Emily Dickinson', 'Sylvia Plath', 'Maya Angelou', 'Elizabeth Barrett Browning'],
  [4, 0, 'Q', 'Fill the blank: The thousands of life-size clay soldiers buried near Xi\'an, China, are known as the ____ Army.', 'Terracotta', 'Porcelain', 'Bronze', 'Jade'], // (BLANK),
  [6, 1, 'B', 'Connect these two meanings: Batman\'s grinning arch-enemy, and the wild card in a deck of playing cards.', 'The Joker', 'The Riddler', 'Two-Face', 'The Penguin'],
  [0, 0, 'Q', 'The Caribbean Sea is an arm of which ocean?', 'Atlantic Ocean', 'Pacific Ocean', 'Indian Ocean', 'Arctic Ocean'],
  [1, 0, 'B', 'Connect these two meanings: the Greek battlefield of 490 BCE, and the long-distance race named for the run from that battlefield.', 'Marathon', 'Sparta', 'Athens', 'Thermopylae'],
  [2, 0, 'Q', 'Fill the blank: A thermometer measures ____.', 'Temperature', 'Pressure', 'Speed', 'Weight'], // (BLANK),
  [3, 1, 'B', "Connect these two meanings: Dumas's count who returns to take revenge, and a grilled ham-and-cheese sandwich.", 'Monte Cristo', 'Croque Monsieur', 'Reuben', 'Club'],
  [4, 0, 'Q', 'Fill the blank: Gaudí\'s great unfinished church in Barcelona is called the ____ Família.', 'Sagrada', 'Santa', 'Nuestra', 'Gran'], // (BLANK),
  [5, 1, 'P', '“The Iron Horse”', 'Lou Gehrig', 'Babe Ruth', 'Cal Ripken Jr.', 'Ty Cobb'],
  [0, 0, 'Q', 'All of these countries border the Mediterranean Sea EXCEPT which one?', 'Austria', 'Egypt', 'Greece', 'Croatia'], // (NOT),
  [1, 1, 'C', 'What do Cyrus the Great, Darius I, and Xerxes I share?', 'They were kings of the Persian Empire', 'They were pharaohs of Egypt', 'They were kings of Macedon', 'They were emperors of Rome'],
  [2, 0, 'Q', 'Which of these is NOT a form of precipitation?', 'Wind', 'Rain', 'Snow', 'Sleet'], // (NOT),
  [3, 1, 'P', '“Do not go gentle into that good night”', 'Dylan Thomas', 'W. H. Auden', 'T. S. Eliot', 'Seamus Heaney'],
  [4, 0, 'Q', 'Which device ticks out a steady beat to help musicians keep time?', 'Metronome', 'Tuning fork', 'Amplifier', 'Microphone'],
  [6, 1, 'B', 'Connect these two meanings: the British rock band fronted by Freddie Mercury, and the most powerful piece in chess.', 'Queen', 'King', 'Bishop', 'Knight'],
  [0, 0, 'Q', 'Fill the blank: ____ is the second-largest island in the world.', 'New Guinea', 'Borneo', 'Madagascar', 'Greenland'], // (BLANK),
  [1, 1, 'P', '“The Desert Fox”', 'Erwin Rommel', 'Heinz Guderian', 'Erich von Manstein', 'Erwin von Witzleben'],
  [2, 0, 'Q', 'What is the chemical symbol for chlorine?', 'Cl', 'Ch', 'C', 'Cr'],
  [3, 1, 'C', 'What do Pierre Bezukhov, Natasha Rostova, and Prince Andrei share?', 'They are characters in War and Peace', 'They are characters in Anna Karenina', 'They are characters in The Brothers Karamazov', 'They are characters in Fathers and Sons'],
  [4, 0, 'Q', 'Fill the blank: Florence\'s world-famous gallery of Renaissance art is the ____ Gallery.', 'Uffizi', 'Borghese', 'Brera', 'Accademia'], // (BLANK),
  [5, 1, 'C', 'What do the Chicago Bears, the Green Bay Packers, and the Minnesota Vikings share?', 'They are teams in the NFL’s NFC North division', 'They are teams in the AFC North division', 'They have never won a Super Bowl', 'They all play in domed stadiums'],
  [0, 0, 'Q', 'What is the capital of Thailand?', 'Bangkok', 'Hanoi', 'Manila', 'Jakarta'],
  [1, 1, 'P', '“Il Milione”', 'Marco Polo', 'Christopher Columbus', 'Vasco da Gama', 'Ferdinand Magellan'],
  [2, 0, 'Q', 'Fill the blank: The unit of electrical power printed on light bulbs is the ____.', 'Watt', 'Volt', 'Ampere', 'Ohm'], // (BLANK),
  [3, 1, 'P', '“Simon Legree”', "Uncle Tom's Cabin", 'The Adventures of Tom Sawyer', 'Little Women', 'The Scarlet Letter'],
  [4, 0, 'B', 'Connect these two meanings: the cloth surface stretched on a frame for oil painting, and the heavy fabric used for tents and sails.', 'Canvas', 'Linen', 'Velvet', 'Burlap'],
  [6, 0, 'Q', 'Who played Wolverine in the \'X-Men\' films?', 'Hugh Jackman', 'Ryan Reynolds', 'Patrick Stewart', 'Ian McKellen'],
  [0, 1, 'C', 'What do the Sonoran, the Mojave, and the Chihuahuan share?', 'They are deserts of North America', 'They are deserts of South America', 'They are mountain ranges in Mexico', 'They are rivers of the American Southwest'],
  [1, 0, 'Q', 'The Chernobyl nuclear disaster took place in what year?', '1986', '1979', '1991', '1972'],
  [2, 1, 'B', 'Connect these two meanings: the smallest unit of life, and a small room in a prison.', 'Cell', 'Atom', 'Tissue', 'Ward'],
  [3, 0, 'Q', "Fill the blank: Steinbeck's 'Of Mice and Men' follows George and ____.", 'Lennie', 'Slim', 'Candy', 'Carlson'], // (BLANK),
  [4, 1, 'P', '“Las Meninas”', 'Diego Velázquez', 'Francisco Goya', 'El Greco', 'Bartolomé Murillo'],
  [6, 0, 'Q', 'Fill the blank: In \'The Lion King\', Simba\'s father, the king, is named ____.', 'Mufasa', 'Scar', 'Zazu', 'Rafiki'], // (BLANK),
  [0, 1, 'C', 'What do Fiji, Samoa, and Tonga share?', 'They are island nations in the South Pacific', 'They are island nations in the Caribbean', 'They are territories of France', 'They are countries in Southeast Asia'],
  [1, 0, 'Q', 'Which of these men was NOT assassinated?', 'Winston Churchill', 'Abraham Lincoln', 'Mahatma Gandhi', 'Archduke Franz Ferdinand'], // (NOT),
  [2, 1, 'P', '“The uncertainty principle”', 'Werner Heisenberg', 'Erwin Schrödinger', 'Niels Bohr', 'Wolfgang Pauli'],
  [3, 0, 'Q', 'Fill the blank: Hamlet asks, \'To be, or not to be: that is the ____.\'', 'Question', 'Answer', 'Problem', 'Choice'], // (BLANK),
  [4, 1, 'P', '“The Raft of the Medusa”', 'Théodore Géricault', 'Eugène Delacroix', 'Gustave Courbet', 'Édouard Manet'],
  [5, 0, 'Q', 'Which of these is NOT an Olympic swimming stroke raced in competition?', 'Dog paddle', 'Freestyle', 'Backstroke', 'Butterfly'], // (NOT),
  [0, 1, 'B', 'Connect these two meanings: a landlocked country in north-central Africa, and a common first name for an American man.', 'Chad', 'Jordan', 'Mali', 'Niger'],
  [1, 0, 'Q', 'Which of these was NOT built by the Romans?', 'Stonehenge', 'The Colosseum', "Hadrian's Wall", 'The Pantheon'], // (NOT),
  [2, 1, 'P', '“Father of Modern Genetics”', 'Gregor Mendel', 'Charles Darwin', 'Louis Pasteur', 'James Watson'],
  [3, 0, 'Q', 'A comic five-line poem with an AABBA rhyme scheme is called a what?', 'Limerick', 'Haiku', 'Sonnet', 'Ballad'],
  [4, 1, 'C', 'What do \'The Potato Eaters\', \'The Night Café\', and \'The Church at Auvers\' share?', 'They are paintings by Vincent van Gogh', 'They are paintings by Paul Gauguin', 'They are paintings by Paul Cézanne', 'They are paintings by Henri de Toulouse-Lautrec'],
  [6, 0, 'Q', 'Which of these animated films is NOT a Disney film?', 'Anastasia', 'Cinderella', 'Sleeping Beauty', 'Beauty and the Beast'], // (NOT),
  [0, 1, 'P', '“The Land of the Thunder Dragon”', 'Bhutan', 'Nepal', 'Tibet', 'Mongolia'],
  [1, 1, 'Q', 'Fill the blank: The ____, a British ocean liner, was sunk by a German U-boat in 1915.', 'Lusitania', 'Titanic', 'Mauretania', 'Queen Mary'], // (BLANK),
  [2, 1, 'C', 'What do lithium, sodium, and potassium share?', 'They are alkali metals', 'They are noble gases', 'They are halogens', 'They are transition metals'],
  [3, 0, 'Q', 'The sorceress Circe turned the companions of Odysseus into what animals?', 'Swine', 'Wolves', 'Stags', 'Bears'],
  [4, 1, 'C', 'What do \'Grande Odalisque\', \'The Turkish Bath\', and \'The Source\' share?', 'They are paintings by Jean-Auguste-Dominique Ingres', 'They are paintings by Jacques-Louis David', 'They are paintings by Théodore Géricault', 'They are paintings by Eugène Delacroix'],
  [5, 0, 'Q', 'Fill the blank: The Kentucky Derby is run at Churchill Downs in the city of ____.', 'Louisville', 'Lexington', 'Frankfort', 'Cincinnati'], // (BLANK),
  [0, 1, 'P', '“The Land of a Thousand Hills”', 'Rwanda', 'Burundi', 'Uganda', 'Ethiopia'],
  [1, 1, 'Q', 'The Marshall Plan was an American program to aid the recovery of which continent after World War II?', 'Europe', 'Asia', 'Africa', 'South America'],
  [2, 1, 'C', 'What do granite, basalt, and obsidian share?', 'They are igneous rocks', 'They are sedimentary rocks', 'They are metamorphic rocks', 'They are minerals'],
  [3, 0, 'Q', "Who wrote 'The Hunger Games'?", 'Suzanne Collins', 'Stephenie Meyer', 'Veronica Roth', 'J. K. Rowling'],
  [4, 1, 'C', 'What do \'The Death of Marat\', \'The Oath of the Horatii\', and \'The Coronation of Napoleon\' share?', 'They are paintings by Jacques-Louis David', 'They are paintings by Jean-Auguste-Dominique Ingres', 'They are paintings by Antoine-Jean Gros', 'They are paintings by Théodore Géricault'],
  [6, 1, 'B', 'Connect these two meanings: the 2002 musical film about murderesses in 1920s Illinois, and the largest city in Illinois.', 'Chicago', 'Cabaret', 'Moulin Rouge', 'Rent'],
  [0, 1, 'Q', 'Which river is the longest in Europe?', 'Volga', 'Danube', 'Rhine', 'Dnieper'],
  [1, 1, 'C', 'What do the Ottoman Empire, Austria-Hungary, and the Russian Empire share?', 'They collapsed during or just after World War I', 'They were Axis powers in World War II', 'They were founding members of the League of Nations', 'They became communist states'],
  [2, 1, 'Q', 'Which blood vessels carry blood away from the heart?', 'Arteries', 'Veins', 'Capillaries', 'Lymph vessels'],
  [3, 1, 'C', 'What do the Eloi and the Morlocks share?', 'They are the two future peoples in The Time Machine', 'They are peoples of Middle-earth', 'They are peoples of Narnia', 'They are peoples in Brave New World'],
  [4, 1, 'Q', 'Fill the blank: The tempo marking ____ means fast and lively.', 'Allegro', 'Adagio', 'Andante', 'Grave'], // (BLANK),
  [5, 1, 'C', 'What do a slapshot, a wrist shot, and a one-timer share?', 'They are ways of shooting the puck in hockey', 'They are types of tennis serve', 'They are golf swings', 'They are lacrosse passes'],
  [0, 1, 'Q', 'What is the capital of Austria?', 'Vienna', 'Salzburg', 'Innsbruck', 'Graz'],
  [1, 1, 'B', 'Connect these two meanings: the Crimean resort town, and the February 1945 Allied conference held there.', 'Yalta', 'Potsdam', 'Tehran', 'Casablanca'],
  [2, 1, 'Q', 'Stainless steel resists rust because it contains which element?', 'Chromium', 'Lead', 'Zinc', 'Tin'],
  [3, 1, 'B', "Connect these two meanings: the first name of Jonathan Harker's wife in 'Dracula', and an ancient unit of weight.", 'Mina', 'Lucy', 'Talent', 'Shekel'],
  [4, 1, 'Q', 'Fill the blank: A standard concert harp has ____ strings.', '47', '36', '42', '52'], // (BLANK),
  [5, 1, 'B', 'Connect these two meanings: the New York NFL team that shares a stadium with the Giants, and aircraft powered by jet engines.', 'Jets', 'Rockets', 'Blimps', 'Gliders'],
  [0, 1, 'Q', 'The Yukon River flows into which sea?', 'Bering Sea', 'Beaufort Sea', 'Chukchi Sea', 'Sea of Okhotsk'],
  [1, 1, 'B', 'Connect these two meanings: a soldier of the Greek city of Sparta, and a word for a plain, self-disciplined way of life.', 'Spartan', 'Stoic', 'Laconic', 'Ascetic'],
  [2, 1, 'Q', 'Fill the blank: Insulin is made by the ____.', 'Pancreas', 'Liver', 'Thyroid', 'Spleen'], // (BLANK),
  [3, 2, 'P', '“So much depends upon a red wheel barrow”', 'William Carlos Williams', 'Ezra Pound', 'Wallace Stevens', 'e. e. cummings'],
  [4, 1, 'Q', 'The bars of a xylophone are traditionally made of what material?', 'Wood', 'Brass', 'Steel', 'Glass'],
  [6, 1, 'B', 'Connect these two meanings: the 1978 musical film starring John Travolta and Olivia Newton-John, and the fat used to fry food.', 'Grease', 'Butter', 'Oil', 'Wax'],
  [0, 1, 'Q', 'Which of these rivers is NOT in Africa?', 'Mekong River', 'Congo River', 'Niger River', 'Zambezi River'], // (NOT),
  [1, 2, 'P', '“The Phoney War”', 'The opening months of World War II', 'The opening months of World War I', 'The Korean War stalemate', 'The Cold War in Europe'],
  [2, 1, 'Q', 'Fill the blank: The modern periodic table arranges the elements in order of increasing ____ number.', 'Atomic', 'Mass', 'Group', 'Period'], // (BLANK),
  [3, 2, 'C', 'What do Icarus, Phaethon, and Bellerophon share?', 'They are Greek myth figures who fell from the sky', 'They are sons of Apollo', 'They are kings of Athens', 'They are Argonauts'],
  [4, 1, 'Q', 'In Wagner\'s operas, a short theme that returns whenever a character or idea appears is called what?', 'A leitmotif', 'An aria', 'A recitative', 'A libretto'],
  [5, 1, 'P', '“The King of Clay”', 'Rafael Nadal', 'Roger Federer', 'Novak Djokovic', 'Bjorn Borg'],
  [0, 1, 'Q', 'Which is the largest salt lake in the United States?', 'Great Salt Lake', 'Salton Sea', 'Lake Okeechobee', 'Mono Lake'],
  [1, 3, 'P', '“The Battle of the Nations”', 'The Battle of Leipzig', 'The Battle of Waterloo', 'The Battle of Austerlitz', 'The Battle of Borodino'],
  [2, 1, 'Q', 'Which of these animals is NOT an insect?', 'Centipede', 'Ant', 'Bee', 'Butterfly'], // (NOT),
  [3, 2, 'C', 'What do Tomas, Tereza, and Sabina share?', 'They are characters in The Unbearable Lightness of Being', 'They are characters in The Joke', 'They are characters in Immortality', 'They are characters in The Book of Laughter and Forgetting'],
  [4, 1, 'Q', 'Fill the blank: Mendelssohn\'s piano pieces are called \'Songs Without ____.\'', 'Words', 'Music', 'Lyrics', 'Voices'], // (BLANK),
  [6, 1, 'P', '“The Man in Black”', 'Johnny Cash', 'Elvis Presley', 'Roy Orbison', 'Bob Dylan'],
  [0, 1, 'Q', 'Fill the blank: The capital of Laos is ____.', 'Vientiane', 'Bangkok', 'Phnom Penh', 'Hanoi'], // (BLANK),
  [1, 3, 'P', '“The Bulgar Slayer”', 'Basil II', 'Justinian I', 'Heraclius', 'Alexios I Komnenos'],
  [2, 1, 'Q', 'What is the atomic number of iron?', '26', '25', '27', '56'],
  [3, 3, 'P', '“The Scottish Play”', 'Macbeth', 'Hamlet', 'King Lear', 'Othello'],
  [4, 1, 'Q', 'Fill the blank: Grieg\'s most famous piece is \'In the Hall of the Mountain ____.\'', 'King', 'Troll', 'Giant', 'Lord'], // (BLANK),
  [6, 1, 'B', 'Connect these two meanings: Hitchcock\'s 1960 film about the Bates Motel, and slang for a dangerously unstable person.', 'Psycho', 'Frenzy', 'Vertigo', 'Marnie'],
  [0, 1, 'P', '“The Sea of Cortez”', 'Gulf of California', 'Gulf of Mexico', 'Caribbean Sea', 'Gulf of Alaska'],
  [1, 1, 'Q', 'Fill the blank: Qin Shi Huang first unified China in ____ BCE.', '221', '206', '316', '104'], // (BLANK),
  [2, 1, 'B', 'Connect these two meanings: the region around an atom’s nucleus where electrons are found, and the hard outer case of a sea creature.', 'Shell', 'Orbit', 'Ring', 'Coat'],
  [3, 1, 'Q', "Fill the blank: The first name of Swift's traveller Gulliver is ____.", 'Lemuel', 'Jonathan', 'Christian', 'Robinson'], // (BLANK),
  [4, 1, 'C', 'What do \'A Burial at Ornans\', \'The Painter\'s Studio\', and \'The Sleepers\' share?', 'They are paintings by Gustave Courbet', 'They are paintings by Édouard Manet', 'They are paintings by Honoré Daumier', 'They are paintings by Jean-François Millet'],
  [6, 1, 'Q', 'Which of these songs is NOT by Queen?', 'Imagine', 'Bohemian Rhapsody', 'We Will Rock You', 'Another One Bites the Dust'], // (NOT),
  [0, 1, 'B', 'Connect these two meanings: the capital of New Hampshire, and the Massachusetts town where a Revolutionary War battle was fought in 1775.', 'Concord', 'Lexington', 'Salem', 'Boston'],
  [1, 1, 'Q', 'In what year was the Battle of Hastings fought?', '1066', '1215', '1346', '1485'],
  [2, 1, 'B', 'Connect these two meanings: the organism a parasite lives on, and a person who receives guests.', 'Host', 'Guest', 'Vector', 'Donor'],
  [3, 1, 'Q', '\'Hamlet\' is set at the court of which country?', 'Denmark', 'Norway', 'England', 'Scotland'],
  [4, 1, 'B', 'Connect these two meanings: the part of a violin that holds the strings up above the body, and a structure built across a river.', 'Bridge', 'Arch', 'Span', 'Dam'],
  [5, 1, 'Q', 'Which swimmer won seven gold medals at the 1972 Munich Olympics?', 'Mark Spitz', 'Michael Phelps', 'Ian Thorpe', 'Johnny Weissmuller'],
  [0, 2, 'P', '“The Dannebrog”', 'Denmark', 'Norway', 'Sweden', 'Finland'],
  [1, 1, 'Q', 'Martin Luther King Jr. was assassinated in 1968 in which city?', 'Memphis', 'Atlanta', 'Birmingham', 'Dallas'],
  [2, 1, 'B', 'Connect these two meanings: a substance that neutralises an acid, and one of the bags a baseball runner must touch.', 'Base', 'Alkali', 'Salt', 'Diamond'],
  [3, 1, 'Q', 'Which of these plays is NOT by Tennessee Williams?', 'A Raisin in the Sun', 'A Streetcar Named Desire', 'The Glass Menagerie', 'Cat on a Hot Tin Roof'], // (NOT),
  [4, 1, 'B', 'Connect these two meanings: Le Corbusier\'s famous white house near Paris, the Villa Savoye, and the Latin word for a Roman country house.', 'Villa', 'Domus', 'Insula', 'Atrium'],
  [5, 1, 'C', 'What do Fenway Park, Wrigley Field, and Dodger Stadium share?', 'They are the three oldest ballparks in Major League Baseball', 'They are the three largest MLB stadiums by capacity', 'None of them has hosted a World Series', 'They are all in California'],
  [0, 1, 'Q', 'Which salt flat in Bolivia is the largest in the world?', 'Salar de Uyuni', 'Salar de Atacama', 'Bonneville Salt Flats', 'Etosha Pan'],
  [1, 1, 'Q', 'Francisco Pizarro led the conquest of which empire?', 'The Inca Empire', 'The Aztec Empire', 'The Maya Empire', 'The Songhai Empire'],
  [2, 1, 'P', '“The Northern Lights”', 'Aurora borealis', 'Aurora australis', 'Corona', 'Rainbow'],
  [3, 1, 'Q', "Who wrote 'Brave New World'?", 'Aldous Huxley', 'George Orwell', 'Ray Bradbury', 'Anthony Burgess'],
  [4, 2, 'C', 'What do Wassily Kandinsky, Piet Mondrian, and Kazimir Malevich share?', 'They were pioneers of abstract art', 'They were pioneers of Pop Art', 'They were pioneers of photography', 'They were pioneers of Surrealism'],
  [5, 1, 'B', 'Connect these two meanings: the raised area from which a baseball pitcher throws, and a small hill or pile of earth.', 'Mound', 'Rubber', 'Hill', 'Plate'],
  [0, 1, 'Q', 'Which of these mountains is NOT in the Alps?', 'Mount Elbrus', 'Mont Blanc', 'Matterhorn', 'Eiger'], // (NOT),
  [1, 1, 'Q', 'Prince Henry the Navigator sponsored voyages of exploration for which country?', 'Portugal', 'Spain', 'England', 'The Netherlands'],
  [2, 2, 'C', 'What do protium, deuterium, and tritium share?', 'They are isotopes of hydrogen', 'They are isotopes of helium', 'They are elements in their own right', 'They are compounds of hydrogen'],
  [3, 1, 'Q', 'Selma Lagerlöf, in 1909, was the first woman to win which prize?', 'The Nobel Prize in Literature', 'The Nobel Peace Prize', 'The Pulitzer Prize', 'The Nobel Prize in Physics'],
  [4, 1, 'Q', 'Which of these operas is NOT by Giuseppe Verdi?', 'Carmen', 'Aida', 'La Traviata', 'Rigoletto'], // (NOT),
  [6, 1, 'B', 'Connect these two meanings: Aretha\'s surname, and the man pictured on the U.S. $100 bill.', 'Franklin', 'Jackson', 'Hamilton', 'Lincoln'],
  [0, 1, 'Q', 'Which of these states was NOT one of the original thirteen states?', 'Vermont', 'Virginia', 'Maryland', 'Georgia'], // (NOT),
  [1, 1, 'Q', 'The Good Friday Agreement of 1998 helped end decades of conflict in which region?', 'Northern Ireland', 'The Basque Country', 'Kosovo', 'Chechnya'],
  [2, 3, 'C', 'What do the aye-aye, the fossa, and the common tenrec share?', 'They are mammals native to Madagascar', 'They are mammals native to Australia', 'They are mammals native to Borneo', 'They are mammals native to the Galapagos'],
  [3, 1, 'Q', 'Fill the blank: Shel Silverstein\'s best-known poetry collection is \'Where the ____ Ends.\'', 'Sidewalk', 'Road', 'Rainbow', 'Story'], // (BLANK),
  [4, 1, 'Q', 'Which of these buildings is NOT by Frank Lloyd Wright?', 'The Farnsworth House', 'Robie House', 'The Guggenheim Museum in New York', 'Taliesin'], // (NOT),
  [6, 2, 'P', '“The Master of Suspense”', 'Alfred Hitchcock', 'Orson Welles', 'Stanley Kubrick', 'Steven Spielberg'],
  [0, 2, 'Q', 'Which volcano in the Andes is the highest volcano on Earth?', 'Ojos del Salado', 'Llullaillaco', 'Cotopaxi', 'Aconcagua'],
  [1, 1, 'Q', 'Which of these countries was NOT a Central Power in World War I?', 'Japan', 'Germany', 'Austria-Hungary', 'The Ottoman Empire'], // (NOT),
  [2, 3, 'B', 'Connect these two meanings: the astronomer who proved Andromeda lies beyond the Milky Way, and the space telescope named for him.', 'Hubble', 'Galileo', 'Kepler', 'Copernicus'],
  [3, 1, 'Q', 'Wole Soyinka\'s 1986 prize made him the first winner of the Nobel Prize in Literature from which continent?', 'Africa', 'Asia', 'South America', 'Oceania'],
  [4, 2, 'Q', 'The saxophone was patented in 1846 by which Belgian instrument maker?', 'Adolphe Sax', 'Theobald Boehm', 'Heinrich Stölzel', 'Gottfried Silbermann'],
  [6, 2, 'B', 'Connect these two meanings: Hitchcock\'s 1958 film about a detective with a fear of heights, and the dizziness that comes with that fear.', 'Vertigo', 'Frenzy', 'Psycho', 'Marnie'],
  [0, 2, 'Q', 'Fill the blank: Lake ____, about 25 million years old, is the oldest lake in the world.', 'Baikal', 'Tanganyika', 'Titicaca', 'Vostok'], // (BLANK),
  [1, 1, 'Q', 'Fill the blank: The Reconquista ended in 1492 with the fall of ____, the last Muslim kingdom in Spain.', 'Granada', 'Córdoba', 'Seville', 'Toledo'], // (BLANK),
  [2, 3, 'P', '“The oil-drop experiment”', 'Robert Millikan', 'J. J. Thomson', 'Ernest Rutherford', 'Niels Bohr'],
  [3, 1, 'Q', "Who wrote 'Uncle Tom's Cabin'?", 'Harriet Beecher Stowe', 'Louisa May Alcott', 'Harriet Jacobs', 'Frederick Douglass'],
  [4, 2, 'Q', 'Paris\'s Musée d\'Orsay, home to the world\'s largest Impressionist collection, was converted from what kind of building?', 'A railway station', 'A royal palace', 'A department store', 'A prison'],
  [5, 2, 'B', 'Connect these two meanings: the marked area in front of a hockey goal, and a line made by folding or pressing cloth.', 'Crease', 'Fold', 'Seam', 'Pleat'],
  [0, 2, 'C', 'What do Mbabane and Lobamba share?', 'They are the two capitals of Eswatini', 'They are the two capitals of Lesotho', 'They are the two largest cities in South Africa', 'They are former capitals of Zimbabwe'],
  [1, 2, 'Q', 'Angkor Wat was originally dedicated to which Hindu god?', 'Vishnu', 'Shiva', 'Brahma', 'Indra'],
  [2, 3, 'P', '“The Tongue-Eating Louse”', 'Cymothoa exigua', 'Sacculina carcini', 'Ligula intestinalis', 'Anilocra physodes'],
  [3, 1, 'Q', 'In Wilde\'s \'The Importance of Being Earnest\', both heroines are determined to marry a man with what name?', 'Ernest', 'Algernon', 'Bunbury', 'Jack'],
  [4, 2, 'Q', 'Mussorgsky wrote \'Pictures at an Exhibition\' for piano; whose 1922 orchestration made it famous?', 'Maurice Ravel', 'Nikolai Rimsky-Korsakov', 'Igor Stravinsky', 'Claude Debussy'],
  [5, 2, 'B', 'Connect these two meanings: the equipment an angler keeps for fishing, and the play that brings a ball carrier to the ground in football.', 'Tackle', 'Lure', 'Reel', 'Sack'],
  [0, 2, 'Q', 'Which coastal desert in southern Africa is widely considered the oldest desert in the world?', 'Namib', 'Kalahari', 'Sahara', 'Atacama'],
  [1, 2, 'Q', 'Who performed the first spacewalk, in 1965?', 'Alexei Leonov', 'Yuri Gagarin', 'Edward White', 'Gherman Titov'],
  [2, 1, 'Q', 'Which of these is NOT a halogen?', 'Sulfur', 'Fluorine', 'Chlorine', 'Bromine'], // (NOT),
  [3, 2, 'Q', 'Which of these is NOT a novel by Fyodor Dostoevsky?', 'Dead Souls', 'The Idiot', 'Demons', 'The Brothers Karamazov'], // (NOT),
  [4, 2, 'Q', 'Fill the blank: The earliest surviving photograph, \'View from the Window at Le Gras\', was made by Joseph Nicéphore ____.', 'Niépce', 'Daguerre', 'Talbot', 'Bayard'], // (BLANK),
  [6, 3, 'C', 'What do \'Flowers and Trees\', \'Ferdinand the Bull\', and \'The Ugly Duckling\' share?', 'They are cartoon shorts for which Walt Disney won Oscars', 'They are the first three Mickey Mouse cartoons', 'They were directed by Hayao Miyazaki', 'They all feature Donald Duck'],
  [0, 2, 'Q', "Which country's flag shows an AK-47 rifle crossed with a hoe, over an open book?", 'Mozambique', 'Angola', 'Zimbabwe', 'Namibia'],
  [1, 2, 'Q', 'Who was the first ruler of Russia to be crowned Tsar, in 1547?', 'Ivan IV', 'Ivan III', 'Vasili III', 'Boris Godunov'],
  [2, 2, 'Q', 'Which amphibian can regenerate entire limbs, parts of its spinal cord, and heart tissue?', 'Axolotl', 'Poison dart frog', 'Tiger salamander', 'Caecilian'],
  [3, 2, 'Q', "Fill the blank: 'Sense and Sensibility' (1811) was Jane Austen's first ____ novel.", 'Published', 'Written', 'Completed', 'Posthumous'], // (BLANK),
  [4, 2, 'Q', 'Fill the blank: Mahler\'s Eighth Symphony is nicknamed the \'Symphony of a ____.\'', 'Thousand', 'Hundred', 'Million', 'Dozen'], // (BLANK),
  [5, 2, 'Q', 'Fill the blank: The Stanley Cup was first awarded in ____.', '1893', '1917', '1900', '1927'], // (BLANK),
  [0, 3, 'C', 'What do Ceuta, Melilla, and the Chafarinas Islands share?', 'They are Spanish territories on or off the coast of Morocco', 'They are Portuguese territories off the coast of Morocco', 'They are French territories in North Africa', 'They are islands in the Aegean Sea'],
  [1, 2, 'Q', 'Which of these did NOT happen in the 1800s?', 'The Russo-Japanese War', 'The Battle of Gettysburg', 'The Crimean War', 'The Franco-Prussian War'], // (NOT),
  [2, 2, 'Q', 'Fill the blank: The Challenger Deep, the deepest point in the oceans, lies in the ____ Trench.', 'Mariana', 'Tonga', 'Puerto Rico', 'Japan'], // (BLANK),
  [3, 2, 'Q', 'Which Soviet writer was forced by his government to decline the Nobel Prize in Literature in 1958?', 'Boris Pasternak', 'Aleksandr Solzhenitsyn', 'Mikhail Sholokhov', 'Jean-Paul Sartre'],
  [4, 3, 'Q', 'Shostakovich\'s Seventh Symphony was performed in August 1942 in which besieged city it is named for?', 'Leningrad', 'Kuybyshev', 'Moscow', 'Stalingrad'],
  [6, 2, 'Q', 'Who directed the 2007 film \'No Country for Old Men\'?', 'The Coen brothers', 'Paul Thomas Anderson', 'David Fincher', 'Alejandro G. Iñárritu'],
  [0, 3, 'C', 'What do Lake Baikal, Lake Tanganyika, and Lake Malawi share?', 'They are deep rift lakes', 'They are salt lakes in Asia', 'They are lakes inside volcano craters', 'They are the three largest lakes by area'],
  [1, 2, 'Q', 'Fill the blank: In 105 CE, the Chinese court official ____ presented an improved papermaking process to the emperor.', 'Cai Lun', 'Bi Sheng', 'Zhang Heng', 'Du Shi'], // (BLANK),
  [2, 2, 'Q', 'Fill the blank: One mole of any substance contains about ____ particles.', '6.022 × 10^23', '6.022 × 10^22', '6.022 × 10^24', '3.011 × 10^23'], // (BLANK),
  [3, 3, 'Q', "'Doctor Zhivago', refused publication in the Soviet Union, was first published in 1957 in which country?", 'Italy', 'France', 'The United States', 'Sweden'],
  [4, 3, 'Q', 'Fill the blank: Constantin ____ won a 1928 U.S. court case when judges ruled his abstract \'Bird in Space\' was legally art.', 'Brâncuși', 'Giacometti', 'Arp', 'Epstein'], // (BLANK),
  [6, 3, 'Q', 'Who was the first woman to win the Academy Award for Best Director?', 'Kathryn Bigelow', 'Jane Campion', 'Sofia Coppola', 'Greta Gerwig'],
  [0, 3, 'Q', 'Because of the equatorial bulge, which Andean summit is the farthest point on Earth’s surface from the planet’s centre?', 'Chimborazo', 'Mount Everest', 'Huascarán', 'Aconcagua'],
  [1, 3, 'Q', 'King Ezana, who made Christianity the state religion of his kingdom in the 300s CE, ruled which African kingdom?', 'Aksum', 'Kush', 'Mali', 'Zimbabwe'],
  [2, 2, 'Q', 'Which of these birds is NOT flightless?', 'Puffin', 'Kiwi', 'Emu', 'Cassowary'], // (NOT),
  [3, 3, 'Q', 'Of the roughly 1,800 poems Emily Dickinson wrote, about how many were published during her lifetime?', 'About ten', 'About fifty', 'About two hundred', 'About five hundred'],
  [4, 3, 'Q', 'At Wagner\'s theatre in Bayreuth, the orchestra plays from a pit that is what?', 'Hidden from the audience', 'Raised above the stage', 'Placed behind the audience', 'Split on two sides of the stage'],
  [5, 3, 'Q', 'Fill the blank: Don Bradman’s career Test batting average in cricket was ____.', '99.94', '99.00', '100.00', '95.50'], // (BLANK),
  [0, 3, 'Q', 'Which Russian peninsula lies between the Pacific Ocean and the Sea of Okhotsk?', 'Kamchatka Peninsula', 'Yamal Peninsula', 'Taymyr Peninsula', 'Kola Peninsula'],
  [1, 3, 'Q', 'Who is the only person to have won two unshared Nobel Prizes — Chemistry in 1954 and Peace in 1962?', 'Linus Pauling', 'Marie Curie', 'John Bardeen', 'Frederick Sanger'],
  [2, 2, 'Q', 'Which is the lightest of all metals?', 'Lithium', 'Sodium', 'Aluminium', 'Magnesium'],
  [3, 3, 'Q', "Who wrote 'Dream of the Red Chamber'?", 'Cao Xueqin', 'Luo Guanzhong', "Shi Nai'an", "Wu Cheng'en"],
  [4, 3, 'Q', 'Fill the blank: Edvard Munch made ____ separate versions of \'The Scream\' in paint and pastels.', 'Four', 'Two', 'Three', 'Six'], // (BLANK),
  [6, 3, 'Q', 'Which singer holds the record for the most Grammy Awards won of all time?', 'Beyoncé', 'Georg Solti', 'Quincy Jones', 'Taylor Swift'],
  [0, 3, 'Q', 'Fill the blank: The Belgian municipality of ____ is made up of exclaves inside the Netherlands, some holding Dutch counter-enclaves.', 'Baarle-Hertog', 'Baarle-Nassau', 'Llívia', 'Büsingen'], // (BLANK),
  [1, 3, 'Q', 'Which of these women did NOT win the Nobel Peace Prize?', 'Marie Curie', 'Bertha von Suttner', 'Mother Teresa', 'Malala Yousafzai'], // (NOT),
  [2, 3, 'Q', 'Who is the only person to have received two unshared Nobel Prizes?', 'Linus Pauling', 'Marie Curie', 'John Bardeen', 'Frederick Sanger'],
  [3, 3, 'Q', 'Fill the blank: Federico García Lorca\'s rural tragedy is titled \'Blood ____.\'', 'Wedding', 'Moon', 'River', 'Harvest'], // (BLANK),
  [4, 3, 'Q', 'Fill the blank: Joseph Haydn composed ____ symphonies in total.', '104', '94', '82', '41'], // (BLANK),
  [5, 3, 'Q', 'Fill the blank: The International Tennis Federation approved the optic-yellow tennis ball in ____, to make it easier to see on television.', '1972', '1968', '1986', '1979'], // (BLANK),
  // ---- BANK 6 ----
  [0, 0, 'C', 'What do Toronto, Montreal, and Vancouver share?', 'They are cities in Canada', 'They are cities in Australia', 'They are cities in the United States', 'They are cities in the United Kingdom'],
  [1, 0, 'Q', 'The pyramids of Giza were built in which modern country?', 'Egypt', 'Libya', 'Sudan', 'Mexico'],
  [2, 0, 'B', 'Connect these two meanings: the only mammal that can truly fly, and the wooden club used to hit a baseball.', 'Bat', 'Bee', 'Owl', 'Moth'],
  [3, 0, 'Q', "Who wrote 'Treasure Island'?", 'Robert Louis Stevenson', 'Mark Twain', 'Jules Verne', 'Daniel Defoe'],
  [4, 0, 'C', 'What do \'The Abbey in the Oakwood\', \'The Sea of Ice\', and \'Wanderer above the Sea of Fog\' share?', 'They are paintings by Caspar David Friedrich', 'They are paintings by J. M. W. Turner', 'They are paintings by John Constable', 'They are paintings by Gustave Courbet'],
  [5, 0, 'Q', 'How long is a regulation soccer match, not counting stoppage time?', '90 minutes', '80 minutes', '100 minutes', '120 minutes'],
  [0, 0, 'P', '“The Land of Fire and Ice”', 'Iceland', 'Norway', 'Finland', 'Greenland'],
  [1, 0, 'Q', 'Which country launched Sputnik, the first artificial satellite, in 1957?', 'The Soviet Union', 'The United States', 'China', 'France'],
  [2, 0, 'P', '“The Tuxedo Bird”', 'Penguin', 'Puffin', 'Magpie', 'Skua'],
  [3, 0, 'Q', 'In Greek myth, who flew too close to the sun on wings of feathers and wax, so that the wax melted?', 'Icarus', 'Daedalus', 'Theseus', 'Perseus'],
  [4, 0, 'P', '“Satchmo”', 'Louis Armstrong', 'Duke Ellington', 'Miles Davis', 'Charlie Parker'],
  [6, 0, 'B', 'Connect these two meanings: James Cameron\'s 2009 film about the moon Pandora, and the small picture that represents a user online.', 'Avatar', 'Emoji', 'Profile', 'Thumbnail'],
  [0, 0, 'Q', 'Which mountain is the highest in South America?', 'Aconcagua', 'Chimborazo', 'Huascarán', 'Cotopaxi'],
  [1, 0, 'P', '“Uncle Sam”', 'The United States', 'The United Kingdom', 'Canada', 'France'],
  [2, 0, 'Q', 'Fill the blank: The chemical symbol for lead, from the Latin plumbum, is ____.', 'Pb', 'Le', 'P', 'Ld'], // (BLANK),
  [3, 0, 'B', 'Connect these two meanings: the Titan condemned to hold up the sky, and a book of maps.', 'Atlas', 'Hercules', 'Prometheus', 'Cronus'],
  [4, 0, 'Q', 'Who sculpted the giant marble statue of David that stands in Florence?', 'Michelangelo', 'Donatello', 'Leonardo da Vinci', 'Raphael'],
  [6, 0, 'P', '“The Fab Four”', 'The Beatles', 'The Rolling Stones', 'The Beach Boys', 'The Monkees'],
  [0, 0, 'Q', 'Fill the blank: The largest lake in Africa is Lake ____.', 'Victoria', 'Tanganyika', 'Malawi', 'Chad'], // (BLANK),
  [1, 0, 'C', 'What do the Berlin Airlift, the Iron Curtain, and NATO share?', 'They belong to the early Cold War', 'They belong to the end of World War II', 'They were Soviet foreign policies', 'They were part of the Korean War'],
  [2, 0, 'Q', 'What is the chemical symbol for calcium?', 'Ca', 'C', 'Cl', 'Cu'],
  [3, 0, 'B', "Connect these two meanings: Huckleberry Finn's surname, and a person from Finland.", 'Finn', 'Swede', 'Dane', 'Scot'],
  [4, 0, 'Q', 'Which brass instrument is played by moving a slide in and out?', 'Trombone', 'Trumpet', 'French horn', 'Tuba'],
  [5, 0, 'C', 'What do Wimbledon, the French Open, and the U.S. Open share?', 'They are three of tennis’s four Grand Slam tournaments', 'They are played on clay courts', 'They are held in the same city', 'They are team competitions'],
  [0, 0, 'Q', 'Fill the blank: The capital of Finland is ____.', 'Helsinki', 'Stockholm', 'Oslo', 'Tallinn'], // (BLANK),
  [1, 0, 'C', 'What event links Pompeii, Herculaneum, and Mount Vesuvius?', 'The eruption that buried both towns in 79 CE', 'The earthquake that sank both towns in 79 CE', 'The flood that drowned both towns in 79 BCE', 'The fire that burned both towns in 476 CE'],
  [2, 0, 'Q', 'What is the centre of an atom called?', 'Nucleus', 'Electron', 'Neutron', 'Shell'],
  [3, 0, 'C', 'What do Paris, Helen, and Hector share?', 'They are central figures in the story of the Trojan War', 'They are gods of Olympus', 'They are Argonauts', 'They are kings of Sparta'],
  [4, 0, 'Q', 'Fill the blank: London\'s St Paul\'s Cathedral, rebuilt after the Great Fire, was designed by Sir Christopher ____.', 'Wren', 'Nash', 'Jones', 'Hawksmoor'], // (BLANK),
  [6, 0, 'C', 'What do R2-D2, C-3PO, and BB-8 share?', 'They are droids in Star Wars', 'They are robots in Star Trek', 'They are computers in 2001: A Space Odyssey', 'They are aliens in Doctor Who'],
  [0, 0, 'Q', 'Which of these islands is NOT in the Mediterranean Sea?', 'Iceland', 'Sicily', 'Sardinia', 'Crete'], // (NOT),
  [1, 0, 'B', 'Connect these two meanings: the German city near Berlin, and the 1945 conference of Allied leaders held there.', 'Potsdam', 'Yalta', 'Tehran', 'Casablanca'],
  [2, 0, 'Q', 'How many moons does Earth have?', '1', '2', '0', '12'],
  [3, 0, 'C', 'What do Harry Potter, Ron Weasley, and Hermione Granger share?', 'They are Gryffindor students at Hogwarts', 'They are Slytherin students at Hogwarts', 'They are teachers at Hogwarts', 'They are students at Durmstrang'],
  [4, 0, 'Q', 'Fill the blank: Mozart\'s comic opera is called \'The Magic ____.\'', 'Flute', 'Horn', 'Clarinet', 'Harp'], // (BLANK),
  [5, 0, 'B', 'Connect these two meanings: the playing surface for tennis and basketball, and the place where legal trials are held.', 'Court', 'Field', 'Arena', 'Hall'],
  [0, 0, 'Q', 'Which mountain is the highest in Antarctica?', 'Mount Vinson', 'Mount Erebus', 'Mount Kirkpatrick', 'Mount Sidley'],
  [1, 0, 'B', 'Connect these two meanings: a Germanic people who helped bring down Rome, and the pointed-arch style of medieval cathedrals named after them.', 'Gothic', 'Romanesque', 'Byzantine', 'Norman'],
  [2, 0, 'Q', 'Which subatomic particle has a negative charge?', 'Electron', 'Proton', 'Neutron', 'Nucleus'],
  [3, 0, 'P', '“Atticus Finch”', 'To Kill a Mockingbird', 'The Grapes of Wrath', 'Of Mice and Men', 'The Great Gatsby'],
  [4, 0, 'Q', 'Which of these famous works is NOT housed in the Louvre in Paris?', 'The Night Watch', 'The Winged Victory of Samothrace', 'The Venus de Milo', 'The Raft of the Medusa'], // (NOT),
  [5, 0, 'P', '“The Sultan of Swat”', 'Babe Ruth', 'Lou Gehrig', 'Mickey Mantle', 'Joe DiMaggio'],
  [0, 0, 'B', 'Connect these two meanings: the capital of Mississippi, and the surname of the seventh U.S. President, Andrew ____.', 'Jackson', 'Jefferson', 'Madison', 'Monroe'],
  [1, 0, 'Q', 'The Great Wall of China was built to guard against invaders from which direction?', 'The north', 'The south', 'The east', 'The west'],
  [2, 0, 'C', 'What do spring, summer, autumn, and winter share?', 'They are the four seasons', 'They are months', 'They are weather fronts', 'They are tides'],
  [3, 0, 'Q', 'Which of these was NOT written by Roald Dahl?', 'The Hobbit', 'Matilda', 'Charlie and the Chocolate Factory', 'The BFG'], // (NOT),
  [4, 0, 'C', 'What do \'Luncheon on the Grass\', \'Olympia\', and \'A Bar at the Folies-Bergère\' share?', 'They are paintings by Édouard Manet', 'They are paintings by Claude Monet', 'They are paintings by Edgar Degas', 'They are paintings by Gustave Courbet'],
  [5, 0, 'Q', 'Fill the blank: A touchdown in American football is worth ____ points.', '6', '3', '7', '2'], // (BLANK),
  [0, 0, 'B', 'Connect these two meanings: an Indonesian island, and a slang word for coffee.', 'Java', 'Sumatra', 'Bali', 'Mocha'],
  [1, 0, 'Q', 'Which of these countries was NOT an Axis power in World War II?', 'The Soviet Union', 'Germany', 'Italy', 'Japan'], // (NOT),
  [2, 0, 'B', 'Connect these two meanings: a tropical tree with feather-like leaves, and the inner surface of the hand.', 'Palm', 'Fern', 'Willow', 'Fist'],
  [3, 0, 'Q', 'In Greek myth, who opened the jar — retold in later versions as a box — that released every evil into the world?', 'Pandora', 'Persephone', 'Helen', 'Psyche'],
  [4, 0, 'C', 'What do \'Saturn Devouring His Son\', \'La Maja Desnuda\', and \'Charles IV of Spain and His Family\' share?', 'They are paintings by Francisco Goya', 'They are paintings by Diego Velázquez', 'They are paintings by El Greco', 'They are paintings by Bartolomé Murillo'],
  [5, 0, 'Q', 'Which of these sports does NOT use a ball?', 'Swimming', 'Soccer', 'Tennis', 'Golf'], // (NOT),
  [0, 0, 'P', '“The Lone Star State”', 'Texas', 'Arizona', 'Nevada', 'Oklahoma'],
  [1, 0, 'Q', 'Cleopatra was the last active ruler of which kingdom?', 'Egypt', 'Macedon', 'Rome', 'Persia'],
  [2, 0, 'P', '“The Ringed Planet”', 'Saturn', 'Jupiter', 'Uranus', 'Neptune'],
  [3, 0, 'Q', 'Fill the blank: Peter Pan lives in ____.', 'Neverland', 'Wonderland', 'Oz', 'Narnia'], // (BLANK),
  [4, 0, 'C', 'What do the Sagrada Família, Casa Batlló, and Park Güell share?', 'They are Antoni Gaudí buildings in Barcelona', 'They are Frank Gehry buildings in Spain', 'They are palaces of the Spanish royal family', 'They are Roman ruins in Catalonia'],
  [6, 0, 'Q', 'Fill the blank: In \'Minecraft\', the green creature that sneaks up and explodes is called a ____.', 'Creeper', 'Zombie', 'Enderman', 'Skeleton'], // (BLANK),
  [0, 0, 'P', '“The Aloha State”', 'Hawaii', 'Florida', 'California', 'Guam'],
  [1, 0, 'Q', 'Fill the blank: The United Nations was founded in ____, with its charter signed in San Francisco.', '1945', '1919', '1950', '1939'], // (BLANK),
  [2, 0, 'P', '“Dry ice”', 'Carbon dioxide', 'Nitrogen', 'Methane', 'Helium'],
  [3, 0, 'Q', 'Who is traditionally credited with writing both the \'Iliad\' and the \'Odyssey\'?', 'Homer', 'Virgil', 'Hesiod', 'Sophocles'],
  [4, 0, 'C', 'What do \'Aida\', \'Carmen\', and \'La Traviata\' share?', 'They are famous operas first performed in the 1800s', 'They are ballets first performed in the 1800s', 'They are operas by the same composer', 'They are symphonies first performed in the 1800s'],
  [6, 0, 'Q', 'Who played Princess Leia in the original \'Star Wars\' films?', 'Carrie Fisher', 'Natalie Portman', 'Daisy Ridley', 'Sigourney Weaver'],
  [0, 0, 'B', 'Connect these two meanings: a major river of the southwestern United States, and the state nicknamed the Centennial State.', 'Colorado', 'Arizona', 'Utah', 'Nevada'],
  [1, 0, 'Q', 'Which man became the first emperor of Rome?', 'Augustus', 'Julius Caesar', 'Nero', 'Constantine'],
  [2, 1, 'C', 'What do incisors, canines, and molars share?', 'They are types of human teeth', 'They are bones in the ear', 'They are types of joints', 'They are digestive enzymes'],
  [3, 0, 'Q', 'Which of these was NOT written by William Shakespeare?', 'The Canterbury Tales', 'Hamlet', 'Macbeth', 'Romeo and Juliet'], // (NOT),
  [4, 0, 'B', 'Connect these two meanings: a single musical sound, and a short written message.', 'Note', 'Scale', 'Chord', 'Rest'],
  [6, 0, 'Q', 'Fill the blank: Sonic, Sega\'s speedy blue mascot, is a ____.', 'Hedgehog', 'Fox', 'Echidna', 'Rabbit'], // (BLANK),
  [0, 0, 'B', 'Connect these two meanings: a country in East Asia, and fine porcelain tableware.', 'China', 'Japan', 'Korea', 'Thailand'],
  [1, 0, 'Q', 'Fill the blank: The water-filled ditch around a castle is called a ____.', 'Moat', 'Turret', 'Dungeon', 'Portcullis'], // (BLANK),
  [2, 1, 'B', 'Connect these two meanings: the outer covering of a tree trunk, and the sound a dog makes.', 'Bark', 'Trunk', 'Woof', 'Rind'],
  [3, 0, 'Q', "Who wrote 'The Call of the Wild'?", 'Jack London', 'Mark Twain', 'Stephen Crane', 'Upton Sinclair'],
  [4, 0, 'B', 'Connect these two meanings: a room in a museum where art is displayed, and the upper balcony seating in a theatre.', 'Gallery', 'Lobby', 'Vault', 'Arcade'],
  [5, 0, 'P', '“America’s Team”', 'Dallas Cowboys', 'New York Yankees', 'Chicago Bears', 'Green Bay Packers'],
  [0, 0, 'Q', 'Which of these is NOT an island nation?', 'Nepal', 'Fiji', 'Malta', 'Iceland'], // (NOT),
  [1, 1, 'C', 'What do Pope Urban II, the Council of Clermont, and the year 1095 share?', 'They launched the First Crusade', 'They launched the Second Crusade', 'They ended the Crusades', 'They founded the Knights Templar'],
  [2, 0, 'Q', 'Fill the blank: Humans take in oxygen and breathe out ____.', 'Carbon dioxide', 'Nitrogen', 'Hydrogen', 'Helium'], // (BLANK),
  [3, 0, 'B', "Connect these two meanings: the surname of the president in 'The Hunger Games', and frozen precipitation that falls from the sky.", 'Snow', 'Frost', 'Ice', 'Winter'],
  [4, 0, 'Q', 'What is the national anthem of France called?', 'La Marseillaise', 'God Save the King', 'The Star-Spangled Banner', 'O Canada'],
  [6, 0, 'C', 'What do Timon, Pumbaa, and Simba share?', 'They are characters in The Lion King', 'They are characters in The Jungle Book', 'They are characters in Madagascar', 'They are characters in Aladdin'],
  [0, 0, 'Q', 'The Mediterranean Sea lies between Europe and which other continent?', 'Africa', 'Asia', 'South America', 'Australia'],
  [1, 1, 'C', 'What do Ghana, Mali, and Songhai share?', 'They were West African empires', 'They were East African empires', 'They were North African caliphates', 'They were Central African kingdoms'],
  [2, 0, 'Q', 'Which of these is NOT a chemical compound?', 'Oxygen', 'Carbon dioxide', 'Sodium chloride', 'Methane'], // (NOT),
  [3, 1, 'C', 'What do Athos, Porthos, and Aramis share?', 'They are the three musketeers in Dumas’s novel', 'They are knights of the Round Table', 'They are brothers in The Brothers Karamazov', 'They are sailors in Moby-Dick'],
  [4, 0, 'Q', 'How many strings does a ukulele have?', '4', '5', '6', '8'],
  [5, 0, 'B', 'Connect these two meanings: the Miami NFL team, and intelligent marine mammals known for leaping beside boats.', 'Dolphins', 'Sharks', 'Whales', 'Porpoises'],
  [0, 0, 'Q', 'Which waterfall is the tallest uninterrupted waterfall in the world, at 979 metres?', 'Angel Falls', 'Victoria Falls', 'Niagara Falls', 'Tugela Falls'],
  [1, 1, 'P', '“Eureka!”', 'Archimedes', 'Euclid', 'Pythagoras', 'Eratosthenes'],
  [2, 0, 'Q', 'Which of these animals does NOT lay eggs?', 'Dog', 'Chicken', 'Duck', 'Platypus'], // (NOT),
  [3, 1, 'P', '“Tyger Tyger, burning bright”', 'William Blake', 'William Wordsworth', 'Alfred, Lord Tennyson', 'John Milton'],
  [4, 0, 'Q', 'Which string instrument in the orchestra plays the highest notes?', 'Violin', 'Viola', 'Cello', 'Double bass'],
  [6, 0, 'B', 'Connect these two meanings: Dorothy\'s dog in \'The Wizard of Oz\', and the rock band that sang \'Africa\'.', 'Toto', 'Kansas', 'Boston', 'Foreigner'],
  [0, 1, 'Q', 'Which of these is NOT a Canadian provincial capital?', 'Calgary', 'Edmonton', 'Winnipeg', 'Regina'], // (NOT),
  [1, 1, 'P', '“The Red Baron”', 'Manfred von Richthofen', 'Ernst Udet', 'Hermann Göring', 'Oswald Boelcke'],
  [2, 0, 'Q', 'When two magnets are brought together, opposite poles do what?', 'Attract each other', 'Repel each other', 'Cancel each other out', 'Lose their magnetism'],
  [3, 1, 'B', 'Connect these two meanings: the Corinthian king condemned to roll a boulder uphill for eternity, and the endless, futile task named after him.', 'Sisyphus', 'Tantalus', 'Prometheus', 'Ixion'],
  [4, 0, 'Q', 'Which of these is NOT part of a cathedral?', 'A minaret', 'A nave', 'A transept', 'An apse'], // (NOT),
  [5, 0, 'C', 'What do javelin, shot put, and discus share?', 'They are Olympic throwing events in track and field', 'They are swimming events', 'They are equestrian events', 'They are winter sports'],
  [0, 0, 'B', 'Connect these two meanings: a country in Central America, and a wide-brimmed straw hat.', 'Panama', 'Ecuador', 'Colombia', 'Costa Rica'],
  [1, 0, 'Q', 'In what year did the Wright brothers make the first powered airplane flight?', '1903', '1899', '1911', '1927'],
  [2, 1, 'P', '“The Morning Star”', 'Venus', 'Mars', 'Mercury', 'Jupiter'],
  [3, 0, 'Q', 'In Norse myth, warriors who die bravely in battle are taken to which great hall of Odin?', 'Valhalla', 'Asgard', 'Midgard', 'Helheim'],
  [4, 1, 'C', 'What do \'The Hunters in the Snow\', \'The Peasant Wedding\', and \'Netherlandish Proverbs\' share?', 'They are paintings by Pieter Bruegel the Elder', 'They are paintings by Pieter Bruegel the Younger', 'They are paintings by Hieronymus Bosch', 'They are paintings by Jan van Eyck'],
  [6, 0, 'Q', 'Who played the title cyborg in \'The Terminator\' (1984)?', 'Arnold Schwarzenegger', 'Sylvester Stallone', 'Jean-Claude Van Damme', 'Dolph Lundgren'],
  [0, 1, 'P', '“The Killer Mountain”', 'Nanga Parbat', 'K2', 'Annapurna I', 'Makalu'],
  [1, 0, 'Q', 'Fill the blank: The Black Death reached Europe in the 1340s, carried by fleas living on black ____.', 'Rats', 'Cats', 'Dogs', 'Pigeons'], // (BLANK),
  [2, 2, 'C', 'What do the platypus, the short-beaked echidna, and the long-beaked echidna share?', 'They are monotremes, the egg-laying mammals', 'They are marsupials', 'They are placental mammals', 'They are rodents'],
  [3, 0, 'Q', 'Which of these is NOT a novel by Jules Verne?', 'The War of the Worlds', 'Twenty Thousand Leagues Under the Sea', 'A Journey to the Centre of the Earth', 'Around the World in Eighty Days'], // (NOT),
  [4, 1, 'P', '“Starry Night Over the Rhône”', 'Vincent van Gogh', 'Paul Gauguin', 'Georges Seurat', 'Henri de Toulouse-Lautrec'],
  [5, 1, 'Q', 'Fill the blank: In soccer, a penalty kick is taken from a spot ____ yards from the goal line.', '12', '10', '18', '6'], // (BLANK),
  [0, 1, 'B', 'Connect these two meanings: the highest mountain in Greece, and the home of the gods in Greek myth.', 'Olympus', 'Parnassus', 'Athos', 'Pelion'],
  [1, 0, 'Q', 'The modern state of Israel was founded in what year?', '1948', '1917', '1956', '1967'],
  [2, 2, 'B', 'Connect these two meanings: the Sun\'s outer atmosphere, visible during a total eclipse, and the Latin word for a crown.', 'Corona', 'Chromosphere', 'Photosphere', 'Aurora'],
  [3, 0, 'Q', 'Which Greek goddess of wisdom sprang fully grown and fully armed from the head of Zeus?', 'Athena', 'Hera', 'Artemis', 'Aphrodite'],
  [4, 1, 'P', '“The Sleeping Gypsy”', 'Henri Rousseau', 'Paul Gauguin', 'Henri Matisse', 'André Derain'],
  [6, 1, 'Q', 'Fill the blank: The Simpson family lives in the town of ____.', 'Springfield', 'Shelbyville', 'Riverdale', 'Quahog'], // (BLANK),
  [0, 1, 'B', 'Connect these two meanings: the capital of West Virginia, and the historic port city in South Carolina.', 'Charleston', 'Columbia', 'Richmond', 'Savannah'],
  [1, 0, 'Q', 'Fill the blank: The Vikings crossed the seas in fast ships called ____.', 'Longships', 'Galleys', 'Junks', 'Caravels'], // (BLANK),
  [2, 2, 'P', '“Artificial radioactivity”', 'Irène and Frédéric Joliot-Curie', 'Marie and Pierre Curie', 'Otto Hahn and Fritz Strassmann', 'Enrico Fermi'],
  [3, 0, 'Q', 'Which Greek god is the swift messenger of the gods, famous for his winged sandals?', 'Hermes', 'Apollo', 'Ares', 'Dionysus'],
  [4, 1, 'P', '“Mount Rushmore”', 'Gutzon Borglum', 'Daniel Chester French', 'Augustus Saint-Gaudens', 'Frederic Remington'],
  [5, 1, 'Q', 'Jackie Robinson broke baseball’s color barrier in 1947 with which team?', 'Brooklyn Dodgers', 'New York Yankees', 'Boston Red Sox', 'Chicago Cubs'],
  [0, 1, 'P', '“The Hexagon”', 'France', 'Germany', 'Italy', 'Spain'],
  [1, 0, 'Q', 'Who was the last leader of the Soviet Union?', 'Mikhail Gorbachev', 'Joseph Stalin', 'Nikita Khrushchev', 'Leonid Brezhnev'],
  [2, 2, 'P', '“The Planet That Rolls on Its Side”', 'Uranus', 'Neptune', 'Saturn', 'Venus'],
  [3, 1, 'Q', "Who wrote 'Madame Bovary'?", 'Gustave Flaubert', 'Honoré de Balzac', 'Victor Hugo', 'Émile Zola'],
  [4, 1, 'B', 'Connect these two meanings: a sculpture showing only a person\'s head, shoulders, and chest, and a police raid or drug arrest in slang.', 'Bust', 'Torso', 'Relief', 'Cameo'],
  [6, 1, 'Q', 'Fill the blank: In \'Breaking Bad\', Walter White teaches chemistry in the city of ____, New Mexico.', 'Albuquerque', 'Santa Fe', 'Las Cruces', 'Roswell'], // (BLANK),
  [0, 1, 'B', 'Connect these two meanings: the capital of Rhode Island, and care or guidance believed to come from God.', 'Providence', 'Newport', 'Hartford', 'Concord'],
  [1, 1, 'Q', 'Which of these battles was NOT fought in World War II?', 'The Battle of Gallipoli', 'The Battle of Stalingrad', 'The Battle of Midway', 'The Battle of El Alamein'], // (NOT),
  [2, 0, 'Q', 'What is the chemical symbol for zinc?', 'Zn', 'Z', 'Zc', 'Zi'],
  [3, 1, 'P', '“The best of all possible worlds”', 'Candide', 'The Sorrows of Young Werther', 'Don Quixote', 'Zadig'],
  [4, 0, 'Q', 'Which of these is NOT a percussion instrument?', 'Oboe', 'Bass drum', 'Triangle', 'Cymbals'], // (NOT),
  [5, 1, 'P', '“The Miracle on Ice”', 'The 1980 U.S. Olympic hockey team', 'The 1972 U.S. Olympic basketball team', 'The 1992 U.S. Olympic basketball team', 'The 1960 U.S. Olympic hockey team'],
  [0, 1, 'Q', 'Fill the blank: The capital of Hungary is ____.', 'Budapest', 'Vienna', 'Bucharest', 'Bratislava'], // (BLANK),
  [1, 1, 'C', 'What do the Berlin Blockade, the Korean War, and the Vietnam War share?', 'They were Cold War confrontations', 'They were battles of World War II', 'They were fought in Europe', 'They were United Nations peacekeeping missions'],
  [2, 0, 'Q', 'What is the chemical symbol for silicon, the material of computer chips?', 'Si', 'S', 'Sl', 'Sc'],
  [3, 1, 'B', "Connect these two meanings: the surname of Emma's Frank in Jane Austen's 'Emma', and the surname of Britain's wartime prime minister Winston.", 'Churchill', 'Woodhouse', 'Elton', 'Fairfax'],
  [4, 1, 'Q', 'Jacques-Louis David\'s \'The Death of Socrates\' is a leading example of which style?', 'Neoclassicism', 'Romanticism', 'Impressionism', 'Baroque'],
  [6, 1, 'B', 'Connect these two meanings: the rock band that sang \'Don\'t Stop Believin\'\', and a long trip.', 'Journey', 'Voyage', 'Quest', 'Trek'],
  [0, 1, 'Q', 'The St. Lawrence River flows into which gulf?', 'Gulf of St. Lawrence', 'Gulf of Mexico', 'Gulf of Maine', 'Hudson Bay'],
  [1, 1, 'B', 'Connect these two meanings: the French port on the English Channel, and the 1940 evacuation of Allied troops from its beaches.', 'Dunkirk', 'Calais', 'Dieppe', 'Cherbourg'],
  [2, 0, 'Q', 'A group of wolves is called what?', 'A pack', 'A herd', 'A flock', 'A swarm'],
  [3, 2, 'B', 'Connect these two meanings: the king of the fairies in \'A Midsummer Night\'s Dream\', and the moon of Uranus named for him.', 'Oberon', 'Titania', 'Ariel', 'Umbriel'],
  [4, 1, 'Q', 'Fill the blank: The treble clef is also called the ____ clef.', 'G', 'F', 'C', 'B'], // (BLANK),
  [6, 2, 'P', '“Goodbye, Farewell and Amen”', 'M*A*S*H', 'Cheers', 'Seinfeld', 'Friends'],
  [0, 1, 'Q', 'Which of these is NOT a province of Canada?', 'Yukon', 'Manitoba', 'Alberta', 'Ontario'], // (NOT),
  [1, 1, 'P', '“Temüjin”', 'Genghis Khan', 'Kublai Khan', 'Ögedei Khan', 'Timur'],
  [2, 1, 'Q', 'Fill the blank: Rust, the coating that forms on old iron, is iron ____.', 'Oxide', 'Sulfide', 'Nitride', 'Carbide'], // (BLANK),
  [3, 2, 'C', 'What do Eugène de Rastignac, Vautrin, and old Goriot share?', 'They are lodgers at the Maison Vauquer in Père Goriot', 'They are officers in War and Peace', 'They are students in The Brothers Karamazov', 'They are clerks in Bleak House'],
  [4, 1, 'Q', 'Time in 4/4, with four quarter-note beats per bar, is commonly called what?', 'Common time', 'Cut time', 'Waltz time', 'March time'],
  [5, 3, 'P', '“The Brockton Blockbuster”', 'Rocky Marciano', 'Joe Louis', 'Jack Dempsey', 'Rocky Graziano'],
  [0, 1, 'Q', 'Which mountain is the highest on the Australian mainland?', 'Mount Kosciuszko', 'Mount Ossa', 'Mount Bogong', 'Mount Townsend'],
  [1, 2, 'B', 'Connect these two meanings: the Swiss city on the lake of the same name, and the 1949 conventions on the treatment of victims of war named for it.', 'Geneva', 'Bern', 'Zurich', 'The Hague'],
  [2, 1, 'Q', 'Fill the blank: DNA stands for deoxyribonucleic ____.', 'Acid', 'Atom', 'Agent', 'Axis'], // (BLANK),
  [3, 2, 'P', '“Happy families are all alike”', 'Anna Karenina', 'War and Peace', 'Madame Bovary', 'Middlemarch'],
  [4, 1, 'Q', 'Fill the blank: ____ Wat, in Cambodia, is the largest religious monument in the world.', 'Angkor', 'Bayon', 'Ta Prohm', 'Preah Vihear'], // (BLANK),
  [5, 3, 'C', 'What do the Tour de France races of 1999 through 2005 share?', 'Their winner’s titles were later stripped for doping', 'They were all won by French riders', 'They were all shortened by bad weather', 'They all finished in Belgium'],
  [0, 1, 'Q', 'Which of these lakes is NOT in Africa?', 'Lake Ladoga', 'Lake Victoria', 'Lake Tanganyika', 'Lake Malawi'], // (NOT),
  [1, 2, 'C', 'What do Baghdad, Córdoba, and Cairo share?', 'Each was the capital of an Islamic caliphate', 'Each was the capital of the Ottoman Empire', 'Each was founded by Alexander the Great', 'Each was a Crusader capital'],
  [2, 1, 'Q', 'Fill the blank: An oxygen atom has ____ protons in its nucleus.', '8', '6', '16', '7'], // (BLANK),
  [3, 1, 'Q', 'Which of these is NOT a play by William Shakespeare?', 'Doctor Faustus', 'Hamlet', 'The Tempest', 'Twelfth Night'], // (NOT),
  [4, 1, 'B', 'Connect these two meanings: a freshwater fish, and Schubert\'s piano quintet nicknamed for the song quoted in its fourth movement.', 'Trout', 'Salmon', 'Perch', 'Pike'],
  [5, 1, 'Q', 'In 2023, which player passed Kareem Abdul-Jabbar to become the NBA’s all-time leading scorer?', 'LeBron James', 'Kevin Durant', 'Stephen Curry', 'Giannis Antetokounmpo'],
  [0, 1, 'P', '“The Spice Isle”', 'Grenada', 'Jamaica', 'Barbados', 'Trinidad and Tobago'],
  [1, 1, 'Q', 'Fill the blank: Under the 1938 Munich Agreement, Germany was allowed to annex the ____ region of Czechoslovakia.', 'Sudetenland', 'Bohemia', 'Moravia', 'Silesia'], // (BLANK),
  [2, 1, 'Q', 'Which of these is NOT a base found in DNA?', 'Uracil', 'Adenine', 'Thymine', 'Cytosine'], // (NOT),
  [3, 1, 'Q', 'Which of these was NOT written by Fyodor Dostoevsky?', 'Anna Karenina', 'Crime and Punishment', 'The Idiot', 'The Brothers Karamazov'], // (NOT),
  [4, 2, 'C', 'What do \'The Marriage of Figaro\', \'Don Giovanni\', and \'Così fan tutte\' share?', 'Their libretti are by Lorenzo Da Ponte', 'Their libretti are by Pietro Metastasio', 'They were all first performed in Prague', 'They are all based on plays by Beaumarchais'],
  [6, 1, 'Q', 'Which of these men was NOT a member of Queen?', 'David Bowie', 'Freddie Mercury', 'Brian May', 'Roger Taylor'], // (NOT),
  [0, 1, 'C', 'What do the Yucatán, Baja California, and Florida share?', 'They are peninsulas of North America', 'They are islands in the Caribbean', 'They are deserts of Mexico', 'They are states of Mexico'],
  [1, 1, 'Q', "Fill the blank: Beijing's Forbidden City was built in the early 1400s by the ____ dynasty.", 'Ming', 'Qing', 'Yuan', 'Tang'], // (BLANK),
  [2, 1, 'Q', 'Fill the blank: Newton’s third law says that for every action there is an equal and opposite ____.', 'Reaction', 'Force', 'Acceleration', 'Inertia'], // (BLANK),
  [3, 1, 'Q', 'Which Irish poet won the Nobel Prize in Literature in 1923?', 'W. B. Yeats', 'George Bernard Shaw', 'James Joyce', 'Samuel Beckett'],
  [4, 2, 'P', '“The Emperor Concerto”', 'Beethoven\'s Piano Concerto No. 5', 'Beethoven\'s Piano Concerto No. 3', 'Mozart\'s Piano Concerto No. 21', 'Chopin\'s Piano Concerto No. 1'],
  [5, 1, 'Q', 'Fill the blank: The Tour de France traditionally finishes on the Champs-Élysées in ____.', 'Paris', 'Lyon', 'Marseille', 'Nice'], // (BLANK),
  [0, 1, 'B', 'Connect these two meanings: the great South American river, and the rainforest that shares its name.', 'Amazon', 'Orinoco', 'Paraná', 'São Francisco'],
  [1, 1, 'Q', 'President John F. Kennedy was assassinated in 1963 in which city?', 'Dallas', 'Memphis', 'Los Angeles', 'Washington, D.C.'],
  [2, 1, 'Q', 'Fill the blank: The Nobel Prize in Physics awarded to Albert Einstein was the prize for the year ____.', '1921', '1905', '1915', '1925'], // (BLANK),
  [3, 1, 'Q', 'Fill the blank: Eugene O\'Neill\'s autobiographical masterpiece is \'Long Day\'s Journey into ____.\'', 'Night', 'Darkness', 'Winter', 'Exile'], // (BLANK),
  [4, 3, 'C', 'What do \'Barge Haulers on the Volga\', \'Reply of the Zaporozhian Cossacks\', and \'Ivan the Terrible and His Son Ivan\' share?', 'They are paintings by Ilya Repin', 'They are paintings by Ivan Shishkin', 'They are paintings by Valentin Serov', 'They are paintings by Vasily Perov'],
  [6, 1, 'Q', 'Fill the blank: James Cameron\'s \'Avatar\' films are set on the lush moon ____.', 'Pandora', 'Endor', 'Arrakis', 'Krypton'], // (BLANK),
  [0, 2, 'C', 'What do the Volga, the Ural, and the Kura share?', 'They are rivers that flow into the Caspian Sea', 'They are rivers that flow into the Black Sea', 'They are tributaries of the Danube', 'They are rivers in Siberia'],
  [1, 1, 'Q', 'After Magellan was killed in the Philippines, which navigator completed the first voyage around the world?', 'Juan Sebastián Elcano', 'Vasco da Gama', 'Francis Drake', 'Amerigo Vespucci'],
  [2, 1, 'Q', 'The atomic number of an element is equal to the number of what in its nucleus?', 'Protons', 'Neutrons', 'Electrons', 'Isotopes'],
  [3, 1, 'Q', "Fill the blank: Agatha Christie's Belgian detective is ____ Poirot.", 'Hercule', 'Arsène', 'Jules', 'Maigret'], // (BLANK),
  [4, 1, 'Q', 'How many pedals does a standard grand piano have?', 'Three', 'Two', 'Four', 'One'],
  [5, 1, 'Q', 'Which of these is NOT one of the three parts of a triathlon?', 'Rowing', 'Swimming', 'Cycling', 'Running'], // (NOT),
  [0, 3, 'P', '“The Roof of the World”', 'Pamir Mountains', 'Tibetan Plateau', 'Hindu Kush', 'Altai Mountains'],
  [1, 1, 'Q', 'The Edict of Milan in 313 CE legalized which religion in the Roman Empire?', 'Christianity', 'Judaism', 'Mithraism', 'Zoroastrianism'],
  [2, 1, 'Q', 'Albert Einstein won the Nobel Prize in Physics for explaining which effect?', 'The photoelectric effect', 'The theory of relativity', 'Nuclear fission', 'Brownian motion'],
  [3, 1, 'Q', 'Han Kang, who won the Nobel Prize in Literature in 2024, was the first laureate from which country?', 'South Korea', 'Japan', 'China', 'Vietnam'],
  [4, 1, 'Q', 'Notes marked staccato should be played how?', 'Short and detached', 'Smooth and connected', 'Very loud', 'Slowly'],
  [6, 1, 'Q', 'Which of these is NOT an album by the Beatles?', 'The Dark Side of the Moon', 'Rubber Soul', 'Help!', 'Let It Be'], // (NOT),
  [0, 1, 'Q', 'The Strait of Gibraltar connects the Mediterranean Sea to which ocean?', 'Atlantic Ocean', 'Indian Ocean', 'Arctic Ocean', 'Pacific Ocean'],
  [1, 3, 'C', 'What do Octavian, Mark Antony, and Lepidus share?', 'They formed the Second Triumvirate', 'They formed the First Triumvirate', 'They assassinated Julius Caesar', 'They were the first three Roman emperors'],
  [2, 1, 'Q', 'What is the center of Earth called?', 'The core', 'The mantle', 'The crust', 'The magma'],
  [3, 1, 'Q', 'Which of these was NOT written by Arthur Conan Doyle?', 'The Moonstone', 'A Study in Scarlet', 'The Hound of the Baskervilles', 'The Sign of the Four'], // (NOT),
  [4, 1, 'Q', 'Who composed \'Peter and the Wolf\'?', 'Sergei Prokofiev', 'Igor Stravinsky', 'Pyotr Ilyich Tchaikovsky', 'Dmitri Shostakovich'],
  [5, 1, 'Q', 'At the 1976 Montreal Olympics, who became the first gymnast awarded a perfect 10?', 'Nadia Comaneci', 'Olga Korbut', 'Mary Lou Retton', 'Simone Biles'],
  [0, 1, 'Q', 'Fill the blank: The capital of Ukraine is ____.', 'Kyiv', 'Warsaw', 'Minsk', 'Bucharest'], // (BLANK),
  [1, 1, 'Q', 'Rosa Parks’ bus protest sparked the 1955 bus boycott in which Alabama city?', 'Montgomery', 'Birmingham', 'Selma', 'Tuscaloosa'],
  [2, 1, 'Q', 'Which of these is NOT an alkali metal?', 'Calcium', 'Lithium', 'Sodium', 'Potassium'], // (NOT),
  [3, 1, 'Q', 'Which Elizabethan playwright, a contemporary of Shakespeare, wrote \'Doctor Faustus\' and \'Tamburlaine\'?', 'Christopher Marlowe', 'Ben Jonson', 'Thomas Kyd', 'John Webster'],
  [4, 1, 'Q', 'Fill the blank: Handel wrote \'Music for the Royal ____\' for a Thames fireworks show.', 'Fireworks', 'Wedding', 'Coronation', 'Garden'], // (BLANK),
  [6, 1, 'Q', 'Fill the blank: In \'The Good, the Bad and the Ugly\', Clint Eastwood plays the Man with No ____.', 'Name', 'Past', 'Fear', 'Mercy'], // (BLANK),
  [0, 2, 'Q', 'Which of these countries does NOT border Germany?', 'Hungary', 'Poland', 'Austria', 'Netherlands'], // (NOT),
  [1, 1, 'Q', 'Archbishop Thomas Becket was murdered in which cathedral in 1170?', 'Canterbury Cathedral', 'Westminster Abbey', 'York Minster', 'Salisbury Cathedral'],
  [2, 1, 'Q', 'Fill the blank: Earth\'s weather occurs in the ____, the lowest layer of the atmosphere.', 'Troposphere', 'Stratosphere', 'Mesosphere', 'Thermosphere'], // (BLANK),
  [3, 1, 'Q', "Who wrote 'And Then There Were None'?", 'Agatha Christie', 'Dorothy L. Sayers', 'Arthur Conan Doyle', 'G. K. Chesterton'],
  [4, 1, 'Q', 'Which of these artists is NOT a woman?', 'Edvard Munch', 'Frida Kahlo', 'Georgia O\'Keeffe', 'Mary Cassatt'], // (NOT),
  [5, 1, 'Q', 'Which of these is NOT one of the three weapons used in fencing?', 'Cutlass', 'Foil', 'Epee', 'Sabre'], // (NOT),
  [0, 2, 'Q', 'Which Antarctic lake, buried under about 4 km of ice, is the largest subglacial lake known?', 'Lake Vostok', 'Lake Enigma', 'Lake Ellsworth', 'Lake Vida'],
  [1, 1, 'Q', 'The November 1938 pogrom known as Kristallnacht was carried out in which country?', 'Germany', 'Poland', 'France', 'The Soviet Union'],
  [2, 1, 'Q', 'What is the atomic number of gold?', '79', '47', '78', '80'],
  [3, 1, 'Q', 'Which Athenian hero volunteered to enter the Labyrinth and slew the Minotaur?', 'Theseus', 'Perseus', 'Jason', 'Heracles'],
  [4, 1, 'Q', 'Which of these markings is NOT a tempo marking?', 'Forte', 'Allegro', 'Adagio', 'Presto'], // (NOT),
  [6, 1, 'Q', 'Fill the blank: Whitney Houston\'s hit from \'The Bodyguard\' is \'I Will Always Love ____\'.', 'You', 'Me', 'Him', 'Us'], // (BLANK),
  [0, 2, 'Q', 'Which of these U.S. state capitals is NOT connected by road to the rest of North America?', 'Juneau', 'Helena', 'Boise', 'Salem'], // (NOT),
  [1, 2, 'Q', 'Which company, founded in 1602, was the first to sell shares to the public?', 'The Dutch East India Company', 'The English East India Company', "The Hudson's Bay Company", 'The Bank of Amsterdam'],
  [2, 1, 'Q', 'Which of these animals is NOT a marsupial?', 'Hedgehog', 'Kangaroo', 'Koala', 'Wombat'], // (NOT),
  [3, 2, 'Q', "Fill the blank: The full name of Pasternak's doctor-hero is ____ Zhivago.", 'Yuri', 'Boris', 'Dmitri', 'Andrei'], // (BLANK),
  [4, 2, 'Q', 'Van Eyck signed the \'Arnolfini Portrait\' with a wall inscription meaning \'Jan van Eyck was ____\'.', 'Here', 'Watching', 'Married', 'In Bruges'],
  [5, 2, 'Q', 'Fill the blank: The bases on a Major League Baseball diamond are ____ feet apart.', '90', '60', '75', '100'], // (BLANK),
  [0, 2, 'Q', 'Which eight-thousand-metre peak was the first ever climbed, in 1950?', 'Annapurna I', 'Mount Everest', 'Nanga Parbat', 'Cho Oyu'],
  [1, 2, 'Q', 'France’s decisive 1954 defeat at Dien Bien Phu ended its colonial rule in which present-day country?', 'Vietnam', 'Algeria', 'Cambodia', 'Laos'],
  [2, 2, 'Q', 'Fill the blank: The industrial process that makes ammonia from nitrogen and hydrogen is the ____ process.', 'Haber', 'Contact', 'Ostwald', 'Solvay'], // (BLANK),
  [3, 2, 'Q', 'Which French writer declined the Nobel Prize in Literature in 1964, saying he had always refused official honours?', 'Jean-Paul Sartre', 'Albert Camus', 'André Gide', 'Boris Pasternak'],
  [4, 2, 'Q', 'Spain\'s national anthem, the \'Marcha Real\', is unusual because it has what?', 'No official lyrics', 'No melody', 'Two competing melodies', 'A different tune in each region'],
  [6, 2, 'Q', 'Which of these actors has NOT played James Bond in a film?', 'Tom Hiddleston', 'Sean Connery', 'Roger Moore', 'Daniel Craig'], // (NOT),
  [0, 2, 'Q', 'Which country has the only national flag that is not a rectangle, made of two stacked pennants?', 'Nepal', 'Bhutan', 'Sri Lanka', 'Myanmar'],
  [1, 2, 'Q', 'Great Zimbabwe, the great stone city of southern Africa, was built by the ancestors of which people?', 'The Shona', 'The Zulu', 'The Swahili', 'The Yoruba'],
  [2, 2, 'Q', 'The 2010 Nobel Prize in Physics went to Andre Geim and Konstantin Novoselov for isolating which one-atom-thick material?', 'Graphene', 'Buckminsterfullerene', 'Graphite', 'Diamond'],
  [3, 2, 'Q', 'Which Chicago poet became the first African American to win a Pulitzer Prize, for her 1950 collection \'Annie Allen\'?', 'Gwendolyn Brooks', 'Langston Hughes', 'Robert Hayden', 'Rita Dove'],
  [4, 2, 'Q', 'Dorothea Lange took her famous \'Migrant Mother\' photograph in 1936 at a pea-pickers\' camp in which U.S. state?', 'California', 'Oregon', 'Oklahoma', 'Texas'],
  [5, 2, 'Q', 'Fill the blank: ____ has won the European Cup and Champions League a record 15 times.', 'Real Madrid', 'Barcelona', 'AC Milan', 'Bayern Munich'], // (BLANK),
  [0, 3, 'Q', 'The town of Llívia is entirely surrounded by France, but it belongs to which country?', 'Spain', 'Andorra', 'Italy', 'Portugal'],
  [1, 2, 'Q', 'Fill the blank: ____ 8 was the first crewed mission to orbit the Moon, in December 1968.', 'Apollo', 'Gemini', 'Mercury', 'Soyuz'], // (BLANK),
  [2, 3, 'Q', 'Which element is the rarest naturally occurring element in Earth’s crust?', 'Astatine', 'Francium', 'Radon', 'Promethium'],
  [3, 3, 'Q', "'The Romance of the Three Kingdoms' is traditionally attributed to which author?", 'Luo Guanzhong', 'Cao Xueqin', "Shi Nai'an", "Wu Cheng'en"],
  [4, 2, 'Q', 'Fill the blank: Klimt\'s portrait of Adele Bloch-Bauer I is also popularly known as \'The Woman in ____\'.', 'Gold', 'Red', 'Blue', 'Black'], // (BLANK),
  [5, 2, 'Q', 'Who became the youngest heavyweight boxing champion in history at age 20 in 1986?', 'Mike Tyson', 'Muhammad Ali', 'Floyd Patterson', 'George Foreman'],
  [0, 3, 'Q', 'Which glacier in the Pamir Mountains, about 77 km long, is the longest glacier outside the polar regions?', 'Fedchenko Glacier', 'Siachen Glacier', 'Baltoro Glacier', 'Biafo Glacier'],
  [1, 3, 'Q', 'At Ain Jalut in 1260, the Mamluks of Egypt defeated an army of which people?', 'The Mongols', 'The Crusader states', 'The Seljuk Turks', 'The Fatimid Caliphate'],
  [2, 3, 'Q', 'Karl Landsteiner won the 1930 Nobel Prize in Medicine for discovering what?', 'Human blood groups', 'Insulin', 'Penicillin', 'Vitamin C'],
  [3, 3, 'Q', 'Ivan Bunin, the 1933 laureate, was the first writer from which country to win the Nobel Prize in Literature?', 'Russia', 'Poland', 'Finland', 'Japan'],
  [4, 3, 'Q', 'The \'Just Judges\' panel of the Ghent Altarpiece, stolen in 1934, is in what condition today?', 'It has never been recovered', 'It was found in a salt mine in 1945', 'It hangs in the Louvre', 'It was destroyed by fire in 1945'],
  [6, 2, 'Q', 'Fill the blank: In Ridley Scott\'s \'Alien\' (1979), the crew serves aboard the starship ____.', 'Nostromo', 'Sulaco', 'Prometheus', 'Discovery'], // (BLANK),
  [0, 3, 'Q', 'Which of these is NOT the capital of a Canadian territory?', 'Ottawa', 'Yellowknife', 'Whitehorse', 'Iqaluit'], // (NOT),
  [1, 3, 'Q', 'Who is the only person ever to decline the Nobel Peace Prize, refusing the 1973 award he shared with Henry Kissinger?', 'Le Duc Tho', 'Jean-Paul Sartre', 'Boris Pasternak', 'Ho Chi Minh'],
  [2, 3, 'Q', 'Which element was the first to be produced artificially, in 1937?', 'Technetium', 'Plutonium', 'Promethium', 'Astatine'],
  [3, 3, 'Q', "The protagonist of Hesse's 'Steppenwolf', who calls himself a wolf of the steppes, is named what?", 'Harry Haller', 'Hans Castorp', 'Emil Sinclair', 'Joseph Knecht'],
  [4, 3, 'Q', 'The melody of Germany\'s national anthem began as a hymn Haydn wrote for which ruler\'s birthday?', 'Emperor Francis II', 'King Frederick II of Prussia', 'Emperor Joseph II', 'King George III'],
  [6, 3, 'Q', 'Which of these actresses has NOT won an Academy Award?', 'Glenn Close', 'Meryl Streep', 'Katharine Hepburn', 'Frances McDormand'], // (NOT),
  [1, 3, 'Q', 'Fill the blank: The 1848 Declaration of Sentiments was chiefly drafted by ____.', 'Elizabeth Cady Stanton', 'Susan B. Anthony', 'Lucretia Mott', 'Sojourner Truth'], // (BLANK),
  [2, 3, 'Q', 'Fill the blank: Stanley Prusiner won the 1997 Nobel Prize in Medicine for discovering ____.', 'Prions', 'Retroviruses', 'Telomeres', 'Ribozymes'], // (BLANK),
  [3, 3, 'Q', 'Which of these years had NO winner of the Nobel Prize in Literature?', '1914', '1923', '1950', '1969'], // (NOT),
  [4, 3, 'Q', 'In 1829, the 20-year-old Mendelssohn conducted the first performance since the composer\'s death of which Bach work?', 'The St Matthew Passion', 'The Mass in B minor', 'The Goldberg Variations', 'The Well-Tempered Clavier'],
  [6, 3, 'Q', 'Which director won the Best Director Oscar a record four times?', 'John Ford', 'William Wyler', 'Frank Capra', 'Steven Spielberg'],
];

export const BANK = RAW.map((r, i) => ({ id: i, c: r[0], l: r[1], f: r[2], q: r[3], a: r[4], w: r.slice(5) }));

export const TRIGGERS = [
  ['Bard of Avon', 'William Shakespeare'], ['Iron Lady', 'Margaret Thatcher'], ['E = mc²', 'Albert Einstein'],
  ['The Big Apple', 'New York City'], ['The Sun King', 'Louis XIV'], ['Lady with the Lamp', 'Florence Nightingale'],
  ['Father of Medicine', 'Hippocrates'], ['Eternal City', 'Rome'], ['Bull Moose', 'Theodore Roosevelt'],
  ['Theory of evolution by natural selection; wrote On the Origin of Species', 'Charles Darwin'], ['The Maid of Orléans', 'Joan of Arc'], ['Rosebud', 'Citizen Kane'],
];

const PRESIDENTS = [
  ['George Washington', '1789–1797', 'Unaffiliated'], ['John Adams', '1797–1801', 'Federalist'], ['Thomas Jefferson', '1801–1809', 'Democratic-Republican'], ['James Madison', '1809–1817', 'Democratic-Republican'], ['James Monroe', '1817–1825', 'Democratic-Republican'],
  ['John Quincy Adams', '1825–1829', 'Democratic-Republican'], ['Andrew Jackson', '1829–1837', 'Democratic'], ['Martin Van Buren', '1837–1841', 'Democratic'], ['William Henry Harrison', '1841', 'Whig'], ['John Tyler', '1841–1845', 'Whig'],
  ['James K. Polk', '1845–1849', 'Democratic'], ['Zachary Taylor', '1849–1850', 'Whig'], ['Millard Fillmore', '1850–1853', 'Whig'], ['Franklin Pierce', '1853–1857', 'Democratic'], ['James Buchanan', '1857–1861', 'Democratic'],
  ['Abraham Lincoln', '1861–1865', 'Republican'], ['Andrew Johnson', '1865–1869', 'Democratic'], ['Ulysses S. Grant', '1869–1877', 'Republican'], ['Rutherford B. Hayes', '1877–1881', 'Republican'], ['James A. Garfield', '1881', 'Republican'],
  ['Chester A. Arthur', '1881–1885', 'Republican'], ['Grover Cleveland', '1885–1889', 'Democratic'], ['Benjamin Harrison', '1889–1893', 'Republican'], ['Grover Cleveland', '1893–1897', 'Democratic'], ['William McKinley', '1897–1901', 'Republican'],
  ['Theodore Roosevelt', '1901–1909', 'Republican'], ['William Howard Taft', '1909–1913', 'Republican'], ['Woodrow Wilson', '1913–1921', 'Democratic'], ['Warren G. Harding', '1921–1923', 'Republican'], ['Calvin Coolidge', '1923–1929', 'Republican'],
  ['Herbert Hoover', '1929–1933', 'Republican'], ['Franklin D. Roosevelt', '1933–1945', 'Democratic'], ['Harry S. Truman', '1945–1953', 'Democratic'], ['Dwight D. Eisenhower', '1953–1961', 'Republican'], ['John F. Kennedy', '1961–1963', 'Democratic'],
  ['Lyndon B. Johnson', '1963–1969', 'Democratic'], ['Richard Nixon', '1969–1974', 'Republican'], ['Gerald Ford', '1974–1977', 'Republican'], ['Jimmy Carter', '1977–1981', 'Democratic'], ['Ronald Reagan', '1981–1989', 'Republican'],
  ['George H. W. Bush', '1989–1993', 'Republican'], ['Bill Clinton', '1993–2001', 'Democratic'], ['George W. Bush', '2001–2009', 'Republican'], ['Barack Obama', '2009–2017', 'Democratic'], ['Donald Trump', '2017–2021', 'Republican'],
  ['Joe Biden', '2021–2025', 'Democratic'], ['Donald Trump', '2025–present', 'Republican'],
];

const PRESIDENT_HOOKS = [
  'Set the two-term precedent and established many of the new office’s early traditions.', // 01 · George Washington
  'First president to live in the Executive Mansion, now known as the White House.', // 02 · John Adams
  'The Louisiana Purchase nearly doubled the size of the United States.', // 03 · Thomas Jefferson
  'President during the War of 1812, when British troops burned the Capitol and White House.', // 04 · James Madison
  'The Monroe Doctrine warned European powers against new colonization in the Americas.', // 05 · James Monroe
  'The first son of a former president to become president; his father was John Adams.', // 06 · John Quincy Adams
  'His Indian Removal policy forced southeastern Native nations west on the Trail of Tears.', // 07 · Andrew Jackson
  'First president born a U.S. citizen after independence, rather than a British subject.', // 08 · Martin Van Buren
  'Died one month into office, giving him the shortest presidency in U.S. history.', // 09 · William Henry Harrison
  'First vice president to become president after a president died—and claimed the full office.', // 10 · John Tyler
  'His one-term presidency expanded U.S. territory to the Pacific after the Mexican-American War.', // 11 · James K. Polk
  'A career Army officer and Mexican-American War hero, he died about 16 months into office.', // 12 · Zachary Taylor
  'Signed the Compromise of 1850, including the Fugitive Slave Act.', // 13 · Millard Fillmore
  'The Kansas–Nebraska Act under his presidency accelerated violent conflict over slavery.', // 14 · Franklin Pierce
  'The only lifelong bachelor to serve as president; he left office as secession loomed.', // 15 · James Buchanan
  'Led the Union through the Civil War and issued the Emancipation Proclamation in 1863.', // 16 · Abraham Lincoln
  'First president impeached by the House; the Senate vote fell one short of removing him.', // 17 · Andrew Johnson
  'Before the presidency, he commanded Union armies to victory in the Civil War.', // 18 · Ulysses S. Grant
  'His disputed 1876 election was resolved by the Compromise of 1877.', // 19 · Rutherford B. Hayes
  'Assassinated months after taking office; his short presidency helped prompt civil-service reform.', // 20 · James A. Garfield
  'Signed the Pendleton Civil Service Reform Act, shifting federal jobs toward merit-based hiring.', // 21 · Chester A. Arthur
  'First Democrat elected president after the Civil War.', // 22 · Grover Cleveland
  'Signed the Sherman Antitrust Act, the first federal law aimed at monopolies.', // 23 · Benjamin Harrison
  'Returned after four years out of office to become the first president with nonconsecutive terms.', // 24 · Grover Cleveland
  'Led the country during the Spanish-American War, after which the U.S. gained overseas territories.', // 25 · William McKinley
  'At 42, became the youngest person to assume the presidency and made conservation a priority.', // 26 · Theodore Roosevelt
  'The only person to serve as both U.S. president and, later, chief justice.', // 27 · William Howard Taft
  'Led the U.S. into World War I and later proposed a League of Nations.', // 28 · Woodrow Wilson
  'First sitting president to visit Alaska; he died during a cross-country trip in 1923.', // 29 · Warren G. Harding
  'His father, a notary public, administered his oath of office after Harding died.', // 30 · Calvin Coolidge
  'Before the presidency, he organized major food-relief efforts during and after World War I.', // 31 · Herbert Hoover
  'The only president elected four times; he led through the Great Depression and most of World War II.', // 32 · Franklin D. Roosevelt
  'Took office near World War II’s end and ordered the use of atomic bombs against Japan.', // 33 · Harry S. Truman
  'Former Allied commander in Europe who signed the law launching the Interstate Highway System.', // 34 · Dwight D. Eisenhower
  'The youngest person elected president; he faced the Cuban Missile Crisis in 1962.', // 35 · John F. Kennedy
  'His Great Society agenda included the Civil Rights Act of 1964 and Voting Rights Act of 1965.', // 36 · Lyndon B. Johnson
  'The first president to resign, after the Watergate scandal.', // 37 · Richard Nixon
  'The only president never elected to either the presidency or vice presidency.', // 38 · Gerald Ford
  'Brokered the Camp David Accords between Egypt and Israel.', // 39 · Jimmy Carter
  'A former actor and California governor whose presidency included pivotal arms talks with Mikhail Gorbachev.', // 40 · Ronald Reagan
  'Former CIA director who assembled the coalition that drove Iraqi forces from Kuwait in 1991.', // 41 · George H. W. Bush
  'Signed NAFTA, which took effect in 1994.', // 42 · Bill Clinton
  'President during the September 11 attacks; his administration launched wars in Afghanistan and Iraq.', // 43 · George W. Bush
  'The first African American elected president of the United States.', // 44 · Barack Obama
  'First president impeached twice, in 2019 and 2021.', // 45 · Donald Trump
  'Signed the Bipartisan Infrastructure Law and the CHIPS and Science Act.', // 46 · Joe Biden
  'Returned after a four-year gap to become the second president with nonconsecutive terms.', // 47 · Donald Trump
];

export const CANON_COURSES = [
  {
    id: 'presidents', name: 'U.S. Presidents', subtitle: 'In order', category: 1,
    entries: PRESIDENTS.map(([name, years, party], index) => ({
      id: `president-${index + 1}`, front: `President #${index + 1}`, answer: name, date: years, meta: party,
      detail: PRESIDENT_HOOKS[index],
    })),
  },
  {
    "id": "capitals",
    "name": "World Capitals",
    "subtitle": "Country → capital",
    "category": 0,
    "entries": [
      {
        "id": "capital-1",
        "front": "Afghanistan",
        "answer": "Kabul",
        "date": "Capital city",
        "meta": "Geography",
        "detail": "Kabul is the capital of Afghanistan."
      },
      {
        "id": "capital-2",
        "front": "Albania",
        "answer": "Tirana",
        "date": "Capital city",
        "meta": "Geography",
        "detail": "Tirana is the capital of Albania."
      },
      {
        "id": "capital-3",
        "front": "Algeria",
        "answer": "Algiers",
        "date": "Capital city",
        "meta": "Geography",
        "detail": "Algiers is the capital of Algeria."
      },
      {
        "id": "capital-4",
        "front": "Andorra",
        "answer": "Andorra la Vella",
        "date": "Capital city",
        "meta": "Geography",
        "detail": "Andorra la Vella is the capital of Andorra."
      },
      {
        "id": "capital-5",
        "front": "Angola",
        "answer": "Luanda",
        "date": "Capital city",
        "meta": "Geography",
        "detail": "Luanda is the capital of Angola."
      },
      {
        "id": "capital-6",
        "front": "Antigua and Barbuda",
        "answer": "St. John's",
        "date": "Capital city",
        "meta": "Geography",
        "detail": "St. John's is the capital of Antigua and Barbuda."
      },
      {
        "id": "capital-7",
        "front": "Argentina",
        "answer": "Buenos Aires",
        "date": "Capital city",
        "meta": "Geography",
        "detail": "Buenos Aires is the capital of Argentina."
      },
      {
        "id": "capital-8",
        "front": "Armenia",
        "answer": "Yerevan",
        "date": "Capital city",
        "meta": "Geography",
        "detail": "Yerevan is the capital of Armenia."
      },
      {
        "id": "capital-9",
        "front": "Australia",
        "answer": "Canberra",
        "date": "Capital city",
        "meta": "Geography",
        "detail": "Canberra is the capital of Australia."
      },
      {
        "id": "capital-10",
        "front": "Austria",
        "answer": "Vienna",
        "date": "Capital city",
        "meta": "Geography",
        "detail": "Vienna is the capital of Austria."
      },
      {
        "id": "capital-11",
        "front": "Azerbaijan",
        "answer": "Baku",
        "date": "Capital city",
        "meta": "Geography",
        "detail": "Baku is the capital of Azerbaijan."
      },
      {
        "id": "capital-12",
        "front": "Bahamas",
        "answer": "Nassau",
        "date": "Capital city",
        "meta": "Geography",
        "detail": "Nassau is the capital of Bahamas."
      },
      {
        "id": "capital-13",
        "front": "Bahrain",
        "answer": "Manama",
        "date": "Capital city",
        "meta": "Geography",
        "detail": "Manama is the capital of Bahrain."
      },
      {
        "id": "capital-14",
        "front": "Bangladesh",
        "answer": "Dhaka",
        "date": "Capital city",
        "meta": "Geography",
        "detail": "Dhaka is the capital of Bangladesh."
      },
      {
        "id": "capital-15",
        "front": "Barbados",
        "answer": "Bridgetown",
        "date": "Capital city",
        "meta": "Geography",
        "detail": "Bridgetown is the capital of Barbados."
      },
      {
        "id": "capital-16",
        "front": "Belarus",
        "answer": "Minsk",
        "date": "Capital city",
        "meta": "Geography",
        "detail": "Minsk is the capital of Belarus."
      },
      {
        "id": "capital-17",
        "front": "Belgium",
        "answer": "Brussels",
        "date": "Capital city",
        "meta": "Geography",
        "detail": "Brussels is the capital of Belgium."
      },
      {
        "id": "capital-18",
        "front": "Belize",
        "answer": "Belmopan",
        "date": "Capital city",
        "meta": "Geography",
        "detail": "Belmopan is the capital of Belize."
      },
      {
        "id": "capital-19",
        "front": "Benin",
        "answer": "Porto-Novo",
        "date": "Capital city",
        "meta": "Geography",
        "detail": "Porto-Novo is the capital of Benin."
      },
      {
        "id": "capital-20",
        "front": "Bhutan",
        "answer": "Thimphu",
        "date": "Capital city",
        "meta": "Geography",
        "detail": "Thimphu is the capital of Bhutan."
      },
      {
        "id": "capital-21",
        "front": "Bolivia",
        "answer": "Sucre",
        "date": "Capital city",
        "meta": "Geography",
        "detail": "Sucre is the capital of Bolivia."
      },
      {
        "id": "capital-22",
        "front": "Bosnia and Herzegovina",
        "answer": "Sarajevo",
        "date": "Capital city",
        "meta": "Geography",
        "detail": "Sarajevo is the capital of Bosnia and Herzegovina."
      },
      {
        "id": "capital-23",
        "front": "Botswana",
        "answer": "Gaborone",
        "date": "Capital city",
        "meta": "Geography",
        "detail": "Gaborone is the capital of Botswana."
      },
      {
        "id": "capital-24",
        "front": "Brazil",
        "answer": "Brasília",
        "date": "Capital city",
        "meta": "Geography",
        "detail": "Brasília is the capital of Brazil."
      },
      {
        "id": "capital-25",
        "front": "Brunei",
        "answer": "Bandar Seri Begawan",
        "date": "Capital city",
        "meta": "Geography",
        "detail": "Bandar Seri Begawan is the capital of Brunei."
      },
      {
        "id": "capital-26",
        "front": "Bulgaria",
        "answer": "Sofia",
        "date": "Capital city",
        "meta": "Geography",
        "detail": "Sofia is the capital of Bulgaria."
      },
      {
        "id": "capital-27",
        "front": "Burkina Faso",
        "answer": "Ouagadougou",
        "date": "Capital city",
        "meta": "Geography",
        "detail": "Ouagadougou is the capital of Burkina Faso."
      },
      {
        "id": "capital-28",
        "front": "Burundi",
        "answer": "Gitega",
        "date": "Capital city",
        "meta": "Geography",
        "detail": "Gitega is the capital of Burundi."
      },
      {
        "id": "capital-29",
        "front": "Cabo Verde",
        "answer": "Praia",
        "date": "Capital city",
        "meta": "Geography",
        "detail": "Praia is the capital of Cabo Verde."
      },
      {
        "id": "capital-30",
        "front": "Cambodia",
        "answer": "Phnom Penh",
        "date": "Capital city",
        "meta": "Geography",
        "detail": "Phnom Penh is the capital of Cambodia."
      },
      {
        "id": "capital-31",
        "front": "Cameroon",
        "answer": "Yaoundé",
        "date": "Capital city",
        "meta": "Geography",
        "detail": "Yaoundé is the capital of Cameroon."
      },
      {
        "id": "capital-32",
        "front": "Canada",
        "answer": "Ottawa",
        "date": "Capital city",
        "meta": "Geography",
        "detail": "Ottawa is the capital of Canada."
      },
      {
        "id": "capital-33",
        "front": "Central African Republic",
        "answer": "Bangui",
        "date": "Capital city",
        "meta": "Geography",
        "detail": "Bangui is the capital of Central African Republic."
      },
      {
        "id": "capital-34",
        "front": "Chad",
        "answer": "N'Djamena",
        "date": "Capital city",
        "meta": "Geography",
        "detail": "N'Djamena is the capital of Chad."
      },
      {
        "id": "capital-35",
        "front": "Chile",
        "answer": "Santiago",
        "date": "Capital city",
        "meta": "Geography",
        "detail": "Santiago is the capital of Chile."
      },
      {
        "id": "capital-36",
        "front": "China",
        "answer": "Beijing",
        "date": "Capital city",
        "meta": "Geography",
        "detail": "Beijing is the capital of China."
      },
      {
        "id": "capital-37",
        "front": "Colombia",
        "answer": "Bogotá",
        "date": "Capital city",
        "meta": "Geography",
        "detail": "Bogotá is the capital of Colombia."
      },
      {
        "id": "capital-38",
        "front": "Comoros",
        "answer": "Moroni",
        "date": "Capital city",
        "meta": "Geography",
        "detail": "Moroni is the capital of Comoros."
      },
      {
        "id": "capital-39",
        "front": "Costa Rica",
        "answer": "San José",
        "date": "Capital city",
        "meta": "Geography",
        "detail": "San José is the capital of Costa Rica."
      },
      {
        "id": "capital-40",
        "front": "Croatia",
        "answer": "Zagreb",
        "date": "Capital city",
        "meta": "Geography",
        "detail": "Zagreb is the capital of Croatia."
      },
      {
        "id": "capital-41",
        "front": "Cuba",
        "answer": "Havana",
        "date": "Capital city",
        "meta": "Geography",
        "detail": "Havana is the capital of Cuba."
      },
      {
        "id": "capital-42",
        "front": "Cyprus",
        "answer": "Nicosia",
        "date": "Capital city",
        "meta": "Geography",
        "detail": "Nicosia is the capital of Cyprus."
      },
      {
        "id": "capital-43",
        "front": "Czechia",
        "answer": "Prague",
        "date": "Capital city",
        "meta": "Geography",
        "detail": "Prague is the capital of Czechia."
      },
      {
        "id": "capital-44",
        "front": "Côte d'Ivoire",
        "answer": "Yamoussoukro",
        "date": "Capital city",
        "meta": "Geography",
        "detail": "Yamoussoukro is the capital of Côte d'Ivoire."
      },
      {
        "id": "capital-45",
        "front": "DR Congo",
        "answer": "Kinshasa",
        "date": "Capital city",
        "meta": "Geography",
        "detail": "Kinshasa is the capital of DR Congo."
      },
      {
        "id": "capital-46",
        "front": "Denmark",
        "answer": "Copenhagen",
        "date": "Capital city",
        "meta": "Geography",
        "detail": "Copenhagen is the capital of Denmark."
      },
      {
        "id": "capital-47",
        "front": "Djibouti",
        "answer": "Djibouti City",
        "date": "Capital city",
        "meta": "Geography",
        "detail": "Djibouti City is the capital of Djibouti."
      },
      {
        "id": "capital-48",
        "front": "Dominica",
        "answer": "Roseau",
        "date": "Capital city",
        "meta": "Geography",
        "detail": "Roseau is the capital of Dominica."
      },
      {
        "id": "capital-49",
        "front": "Dominican Republic",
        "answer": "Santo Domingo",
        "date": "Capital city",
        "meta": "Geography",
        "detail": "Santo Domingo is the capital of Dominican Republic."
      },
      {
        "id": "capital-50",
        "front": "Ecuador",
        "answer": "Quito",
        "date": "Capital city",
        "meta": "Geography",
        "detail": "Quito is the capital of Ecuador."
      },
      {
        "id": "capital-51",
        "front": "Egypt",
        "answer": "Cairo",
        "date": "Capital city",
        "meta": "Geography",
        "detail": "Cairo is the capital of Egypt."
      },
      {
        "id": "capital-52",
        "front": "El Salvador",
        "answer": "San Salvador",
        "date": "Capital city",
        "meta": "Geography",
        "detail": "San Salvador is the capital of El Salvador."
      },
      {
        "id": "capital-53",
        "front": "Equatorial Guinea",
        "answer": "Ciudad de la Paz",
        "date": "Capital city",
        "meta": "Geography",
        "detail": "Ciudad de la Paz is the capital of Equatorial Guinea."
      },
      {
        "id": "capital-54",
        "front": "Eritrea",
        "answer": "Asmara",
        "date": "Capital city",
        "meta": "Geography",
        "detail": "Asmara is the capital of Eritrea."
      },
      {
        "id": "capital-55",
        "front": "Estonia",
        "answer": "Tallinn",
        "date": "Capital city",
        "meta": "Geography",
        "detail": "Tallinn is the capital of Estonia."
      },
      {
        "id": "capital-56",
        "front": "Eswatini",
        "answer": "Mbabane",
        "date": "Capital city",
        "meta": "Geography",
        "detail": "Mbabane is the capital of Eswatini."
      },
      {
        "id": "capital-57",
        "front": "Ethiopia",
        "answer": "Addis Ababa",
        "date": "Capital city",
        "meta": "Geography",
        "detail": "Addis Ababa is the capital of Ethiopia."
      },
      {
        "id": "capital-58",
        "front": "Fiji",
        "answer": "Suva",
        "date": "Capital city",
        "meta": "Geography",
        "detail": "Suva is the capital of Fiji."
      },
      {
        "id": "capital-59",
        "front": "Finland",
        "answer": "Helsinki",
        "date": "Capital city",
        "meta": "Geography",
        "detail": "Helsinki is the capital of Finland."
      },
      {
        "id": "capital-60",
        "front": "France",
        "answer": "Paris",
        "date": "Capital city",
        "meta": "Geography",
        "detail": "Paris is the capital of France."
      },
      {
        "id": "capital-61",
        "front": "Gabon",
        "answer": "Libreville",
        "date": "Capital city",
        "meta": "Geography",
        "detail": "Libreville is the capital of Gabon."
      },
      {
        "id": "capital-62",
        "front": "Gambia",
        "answer": "Banjul",
        "date": "Capital city",
        "meta": "Geography",
        "detail": "Banjul is the capital of Gambia."
      },
      {
        "id": "capital-63",
        "front": "Georgia",
        "answer": "Tbilisi",
        "date": "Capital city",
        "meta": "Geography",
        "detail": "Tbilisi is the capital of Georgia."
      },
      {
        "id": "capital-64",
        "front": "Germany",
        "answer": "Berlin",
        "date": "Capital city",
        "meta": "Geography",
        "detail": "Berlin is the capital of Germany."
      },
      {
        "id": "capital-65",
        "front": "Ghana",
        "answer": "Accra",
        "date": "Capital city",
        "meta": "Geography",
        "detail": "Accra is the capital of Ghana."
      },
      {
        "id": "capital-66",
        "front": "Greece",
        "answer": "Athens",
        "date": "Capital city",
        "meta": "Geography",
        "detail": "Athens is the capital of Greece."
      },
      {
        "id": "capital-67",
        "front": "Grenada",
        "answer": "St. George's",
        "date": "Capital city",
        "meta": "Geography",
        "detail": "St. George's is the capital of Grenada."
      },
      {
        "id": "capital-68",
        "front": "Guatemala",
        "answer": "Guatemala City",
        "date": "Capital city",
        "meta": "Geography",
        "detail": "Guatemala City is the capital of Guatemala."
      },
      {
        "id": "capital-69",
        "front": "Guinea",
        "answer": "Conakry",
        "date": "Capital city",
        "meta": "Geography",
        "detail": "Conakry is the capital of Guinea."
      },
      {
        "id": "capital-70",
        "front": "Guinea-Bissau",
        "answer": "Bissau",
        "date": "Capital city",
        "meta": "Geography",
        "detail": "Bissau is the capital of Guinea-Bissau."
      },
      {
        "id": "capital-71",
        "front": "Guyana",
        "answer": "Georgetown",
        "date": "Capital city",
        "meta": "Geography",
        "detail": "Georgetown is the capital of Guyana."
      },
      {
        "id": "capital-72",
        "front": "Haiti",
        "answer": "Port-au-Prince",
        "date": "Capital city",
        "meta": "Geography",
        "detail": "Port-au-Prince is the capital of Haiti."
      },
      {
        "id": "capital-73",
        "front": "Honduras",
        "answer": "Tegucigalpa",
        "date": "Capital city",
        "meta": "Geography",
        "detail": "Tegucigalpa is the capital of Honduras."
      },
      {
        "id": "capital-74",
        "front": "Hungary",
        "answer": "Budapest",
        "date": "Capital city",
        "meta": "Geography",
        "detail": "Budapest is the capital of Hungary."
      },
      {
        "id": "capital-75",
        "front": "Iceland",
        "answer": "Reykjavík",
        "date": "Capital city",
        "meta": "Geography",
        "detail": "Reykjavík is the capital of Iceland."
      },
      {
        "id": "capital-76",
        "front": "India",
        "answer": "New Delhi",
        "date": "Capital city",
        "meta": "Geography",
        "detail": "New Delhi is the capital of India."
      },
      {
        "id": "capital-77",
        "front": "Indonesia",
        "answer": "Jakarta",
        "date": "Capital city",
        "meta": "Geography",
        "detail": "Jakarta is the capital of Indonesia."
      },
      {
        "id": "capital-78",
        "front": "Iran",
        "answer": "Tehran",
        "date": "Capital city",
        "meta": "Geography",
        "detail": "Tehran is the capital of Iran."
      },
      {
        "id": "capital-79",
        "front": "Iraq",
        "answer": "Baghdad",
        "date": "Capital city",
        "meta": "Geography",
        "detail": "Baghdad is the capital of Iraq."
      },
      {
        "id": "capital-80",
        "front": "Ireland",
        "answer": "Dublin",
        "date": "Capital city",
        "meta": "Geography",
        "detail": "Dublin is the capital of Ireland."
      },
      {
        "id": "capital-81",
        "front": "Israel",
        "answer": "Jerusalem",
        "date": "Capital city",
        "meta": "Geography",
        "detail": "Jerusalem is the capital of Israel."
      },
      {
        "id": "capital-82",
        "front": "Italy",
        "answer": "Rome",
        "date": "Capital city",
        "meta": "Geography",
        "detail": "Rome is the capital of Italy."
      },
      {
        "id": "capital-83",
        "front": "Jamaica",
        "answer": "Kingston",
        "date": "Capital city",
        "meta": "Geography",
        "detail": "Kingston is the capital of Jamaica."
      },
      {
        "id": "capital-84",
        "front": "Japan",
        "answer": "Tokyo",
        "date": "Capital city",
        "meta": "Geography",
        "detail": "Tokyo is the capital of Japan."
      },
      {
        "id": "capital-85",
        "front": "Jordan",
        "answer": "Amman",
        "date": "Capital city",
        "meta": "Geography",
        "detail": "Amman is the capital of Jordan."
      },
      {
        "id": "capital-86",
        "front": "Kazakhstan",
        "answer": "Astana",
        "date": "Capital city",
        "meta": "Geography",
        "detail": "Astana is the capital of Kazakhstan."
      },
      {
        "id": "capital-87",
        "front": "Kenya",
        "answer": "Nairobi",
        "date": "Capital city",
        "meta": "Geography",
        "detail": "Nairobi is the capital of Kenya."
      },
      {
        "id": "capital-88",
        "front": "Kiribati",
        "answer": "Tarawa",
        "date": "Capital city",
        "meta": "Geography",
        "detail": "Tarawa is the capital of Kiribati."
      },
      {
        "id": "capital-89",
        "front": "Kuwait",
        "answer": "Kuwait City",
        "date": "Capital city",
        "meta": "Geography",
        "detail": "Kuwait City is the capital of Kuwait."
      },
      {
        "id": "capital-90",
        "front": "Kyrgyzstan",
        "answer": "Bishkek",
        "date": "Capital city",
        "meta": "Geography",
        "detail": "Bishkek is the capital of Kyrgyzstan."
      },
      {
        "id": "capital-91",
        "front": "Laos",
        "answer": "Vientiane",
        "date": "Capital city",
        "meta": "Geography",
        "detail": "Vientiane is the capital of Laos."
      },
      {
        "id": "capital-92",
        "front": "Latvia",
        "answer": "Riga",
        "date": "Capital city",
        "meta": "Geography",
        "detail": "Riga is the capital of Latvia."
      },
      {
        "id": "capital-93",
        "front": "Lebanon",
        "answer": "Beirut",
        "date": "Capital city",
        "meta": "Geography",
        "detail": "Beirut is the capital of Lebanon."
      },
      {
        "id": "capital-94",
        "front": "Lesotho",
        "answer": "Maseru",
        "date": "Capital city",
        "meta": "Geography",
        "detail": "Maseru is the capital of Lesotho."
      },
      {
        "id": "capital-95",
        "front": "Liberia",
        "answer": "Monrovia",
        "date": "Capital city",
        "meta": "Geography",
        "detail": "Monrovia is the capital of Liberia."
      },
      {
        "id": "capital-96",
        "front": "Libya",
        "answer": "Tripoli",
        "date": "Capital city",
        "meta": "Geography",
        "detail": "Tripoli is the capital of Libya."
      },
      {
        "id": "capital-97",
        "front": "Liechtenstein",
        "answer": "Vaduz",
        "date": "Capital city",
        "meta": "Geography",
        "detail": "Vaduz is the capital of Liechtenstein."
      },
      {
        "id": "capital-98",
        "front": "Lithuania",
        "answer": "Vilnius",
        "date": "Capital city",
        "meta": "Geography",
        "detail": "Vilnius is the capital of Lithuania."
      },
      {
        "id": "capital-99",
        "front": "Luxembourg",
        "answer": "Luxembourg City",
        "date": "Capital city",
        "meta": "Geography",
        "detail": "Luxembourg City is the capital of Luxembourg."
      },
      {
        "id": "capital-100",
        "front": "Madagascar",
        "answer": "Antananarivo",
        "date": "Capital city",
        "meta": "Geography",
        "detail": "Antananarivo is the capital of Madagascar."
      },
      {
        "id": "capital-101",
        "front": "Malawi",
        "answer": "Lilongwe",
        "date": "Capital city",
        "meta": "Geography",
        "detail": "Lilongwe is the capital of Malawi."
      },
      {
        "id": "capital-102",
        "front": "Malaysia",
        "answer": "Kuala Lumpur",
        "date": "Capital city",
        "meta": "Geography",
        "detail": "Kuala Lumpur is the capital of Malaysia."
      },
      {
        "id": "capital-103",
        "front": "Maldives",
        "answer": "Malé",
        "date": "Capital city",
        "meta": "Geography",
        "detail": "Malé is the capital of Maldives."
      },
      {
        "id": "capital-104",
        "front": "Mali",
        "answer": "Bamako",
        "date": "Capital city",
        "meta": "Geography",
        "detail": "Bamako is the capital of Mali."
      },
      {
        "id": "capital-105",
        "front": "Malta",
        "answer": "Valletta",
        "date": "Capital city",
        "meta": "Geography",
        "detail": "Valletta is the capital of Malta."
      },
      {
        "id": "capital-106",
        "front": "Marshall Islands",
        "answer": "Majuro",
        "date": "Capital city",
        "meta": "Geography",
        "detail": "Majuro is the capital of Marshall Islands."
      },
      {
        "id": "capital-107",
        "front": "Mauritania",
        "answer": "Nouakchott",
        "date": "Capital city",
        "meta": "Geography",
        "detail": "Nouakchott is the capital of Mauritania."
      },
      {
        "id": "capital-108",
        "front": "Mauritius",
        "answer": "Port Louis",
        "date": "Capital city",
        "meta": "Geography",
        "detail": "Port Louis is the capital of Mauritius."
      },
      {
        "id": "capital-109",
        "front": "Mexico",
        "answer": "Mexico City",
        "date": "Capital city",
        "meta": "Geography",
        "detail": "Mexico City is the capital of Mexico."
      },
      {
        "id": "capital-110",
        "front": "Micronesia",
        "answer": "Palikir",
        "date": "Capital city",
        "meta": "Geography",
        "detail": "Palikir is the capital of Micronesia."
      },
      {
        "id": "capital-111",
        "front": "Moldova",
        "answer": "Chișinău",
        "date": "Capital city",
        "meta": "Geography",
        "detail": "Chișinău is the capital of Moldova."
      },
      {
        "id": "capital-112",
        "front": "Monaco",
        "answer": "Monaco",
        "date": "Capital city",
        "meta": "Geography",
        "detail": "Monaco is the capital of Monaco."
      },
      {
        "id": "capital-113",
        "front": "Mongolia",
        "answer": "Ulaanbaatar",
        "date": "Capital city",
        "meta": "Geography",
        "detail": "Ulaanbaatar is the capital of Mongolia."
      },
      {
        "id": "capital-114",
        "front": "Montenegro",
        "answer": "Podgorica",
        "date": "Capital city",
        "meta": "Geography",
        "detail": "Podgorica is the capital of Montenegro."
      },
      {
        "id": "capital-115",
        "front": "Morocco",
        "answer": "Rabat",
        "date": "Capital city",
        "meta": "Geography",
        "detail": "Rabat is the capital of Morocco."
      },
      {
        "id": "capital-116",
        "front": "Mozambique",
        "answer": "Maputo",
        "date": "Capital city",
        "meta": "Geography",
        "detail": "Maputo is the capital of Mozambique."
      },
      {
        "id": "capital-117",
        "front": "Myanmar",
        "answer": "Naypyidaw",
        "date": "Capital city",
        "meta": "Geography",
        "detail": "Naypyidaw is the capital of Myanmar."
      },
      {
        "id": "capital-118",
        "front": "Namibia",
        "answer": "Windhoek",
        "date": "Capital city",
        "meta": "Geography",
        "detail": "Windhoek is the capital of Namibia."
      },
      {
        "id": "capital-119",
        "front": "Nauru",
        "answer": "Yaren (de facto)",
        "date": "Capital city",
        "meta": "Geography",
        "detail": "Yaren (de facto) is the capital of Nauru."
      },
      {
        "id": "capital-120",
        "front": "Nepal",
        "answer": "Kathmandu",
        "date": "Capital city",
        "meta": "Geography",
        "detail": "Kathmandu is the capital of Nepal."
      },
      {
        "id": "capital-121",
        "front": "Netherlands",
        "answer": "Amsterdam",
        "date": "Capital city",
        "meta": "Geography",
        "detail": "Amsterdam is the capital of Netherlands."
      },
      {
        "id": "capital-122",
        "front": "New Zealand",
        "answer": "Wellington",
        "date": "Capital city",
        "meta": "Geography",
        "detail": "Wellington is the capital of New Zealand."
      },
      {
        "id": "capital-123",
        "front": "Nicaragua",
        "answer": "Managua",
        "date": "Capital city",
        "meta": "Geography",
        "detail": "Managua is the capital of Nicaragua."
      },
      {
        "id": "capital-124",
        "front": "Niger",
        "answer": "Niamey",
        "date": "Capital city",
        "meta": "Geography",
        "detail": "Niamey is the capital of Niger."
      },
      {
        "id": "capital-125",
        "front": "Nigeria",
        "answer": "Abuja",
        "date": "Capital city",
        "meta": "Geography",
        "detail": "Abuja is the capital of Nigeria."
      },
      {
        "id": "capital-126",
        "front": "North Korea",
        "answer": "Pyongyang",
        "date": "Capital city",
        "meta": "Geography",
        "detail": "Pyongyang is the capital of North Korea."
      },
      {
        "id": "capital-127",
        "front": "North Macedonia",
        "answer": "Skopje",
        "date": "Capital city",
        "meta": "Geography",
        "detail": "Skopje is the capital of North Macedonia."
      },
      {
        "id": "capital-128",
        "front": "Norway",
        "answer": "Oslo",
        "date": "Capital city",
        "meta": "Geography",
        "detail": "Oslo is the capital of Norway."
      },
      {
        "id": "capital-129",
        "front": "Oman",
        "answer": "Muscat",
        "date": "Capital city",
        "meta": "Geography",
        "detail": "Muscat is the capital of Oman."
      },
      {
        "id": "capital-130",
        "front": "Pakistan",
        "answer": "Islamabad",
        "date": "Capital city",
        "meta": "Geography",
        "detail": "Islamabad is the capital of Pakistan."
      },
      {
        "id": "capital-131",
        "front": "Palau",
        "answer": "Ngerulmud",
        "date": "Capital city",
        "meta": "Geography",
        "detail": "Ngerulmud is the capital of Palau."
      },
      {
        "id": "capital-132",
        "front": "Palestine",
        "answer": "East Jerusalem",
        "date": "Capital city",
        "meta": "Geography",
        "detail": "East Jerusalem is the capital of Palestine."
      },
      {
        "id": "capital-133",
        "front": "Panama",
        "answer": "Panama City",
        "date": "Capital city",
        "meta": "Geography",
        "detail": "Panama City is the capital of Panama."
      },
      {
        "id": "capital-134",
        "front": "Papua New Guinea",
        "answer": "Port Moresby",
        "date": "Capital city",
        "meta": "Geography",
        "detail": "Port Moresby is the capital of Papua New Guinea."
      },
      {
        "id": "capital-135",
        "front": "Paraguay",
        "answer": "Asunción",
        "date": "Capital city",
        "meta": "Geography",
        "detail": "Asunción is the capital of Paraguay."
      },
      {
        "id": "capital-136",
        "front": "Peru",
        "answer": "Lima",
        "date": "Capital city",
        "meta": "Geography",
        "detail": "Lima is the capital of Peru."
      },
      {
        "id": "capital-137",
        "front": "Philippines",
        "answer": "Manila",
        "date": "Capital city",
        "meta": "Geography",
        "detail": "Manila is the capital of Philippines."
      },
      {
        "id": "capital-138",
        "front": "Poland",
        "answer": "Warsaw",
        "date": "Capital city",
        "meta": "Geography",
        "detail": "Warsaw is the capital of Poland."
      },
      {
        "id": "capital-139",
        "front": "Portugal",
        "answer": "Lisbon",
        "date": "Capital city",
        "meta": "Geography",
        "detail": "Lisbon is the capital of Portugal."
      },
      {
        "id": "capital-140",
        "front": "Qatar",
        "answer": "Doha",
        "date": "Capital city",
        "meta": "Geography",
        "detail": "Doha is the capital of Qatar."
      },
      {
        "id": "capital-141",
        "front": "Republic of the Congo",
        "answer": "Brazzaville",
        "date": "Capital city",
        "meta": "Geography",
        "detail": "Brazzaville is the capital of Republic of the Congo."
      },
      {
        "id": "capital-142",
        "front": "Romania",
        "answer": "Bucharest",
        "date": "Capital city",
        "meta": "Geography",
        "detail": "Bucharest is the capital of Romania."
      },
      {
        "id": "capital-143",
        "front": "Russia",
        "answer": "Moscow",
        "date": "Capital city",
        "meta": "Geography",
        "detail": "Moscow is the capital of Russia."
      },
      {
        "id": "capital-144",
        "front": "Rwanda",
        "answer": "Kigali",
        "date": "Capital city",
        "meta": "Geography",
        "detail": "Kigali is the capital of Rwanda."
      },
      {
        "id": "capital-145",
        "front": "Saint Kitts and Nevis",
        "answer": "Basseterre",
        "date": "Capital city",
        "meta": "Geography",
        "detail": "Basseterre is the capital of Saint Kitts and Nevis."
      },
      {
        "id": "capital-146",
        "front": "Saint Lucia",
        "answer": "Castries",
        "date": "Capital city",
        "meta": "Geography",
        "detail": "Castries is the capital of Saint Lucia."
      },
      {
        "id": "capital-147",
        "front": "Saint Vincent and the Grenadines",
        "answer": "Kingstown",
        "date": "Capital city",
        "meta": "Geography",
        "detail": "Kingstown is the capital of Saint Vincent and the Grenadines."
      },
      {
        "id": "capital-148",
        "front": "Samoa",
        "answer": "Apia",
        "date": "Capital city",
        "meta": "Geography",
        "detail": "Apia is the capital of Samoa."
      },
      {
        "id": "capital-149",
        "front": "San Marino",
        "answer": "City of San Marino",
        "date": "Capital city",
        "meta": "Geography",
        "detail": "City of San Marino is the capital of San Marino."
      },
      {
        "id": "capital-150",
        "front": "Saudi Arabia",
        "answer": "Riyadh",
        "date": "Capital city",
        "meta": "Geography",
        "detail": "Riyadh is the capital of Saudi Arabia."
      },
      {
        "id": "capital-151",
        "front": "Senegal",
        "answer": "Dakar",
        "date": "Capital city",
        "meta": "Geography",
        "detail": "Dakar is the capital of Senegal."
      },
      {
        "id": "capital-152",
        "front": "Serbia",
        "answer": "Belgrade",
        "date": "Capital city",
        "meta": "Geography",
        "detail": "Belgrade is the capital of Serbia."
      },
      {
        "id": "capital-153",
        "front": "Seychelles",
        "answer": "Victoria",
        "date": "Capital city",
        "meta": "Geography",
        "detail": "Victoria is the capital of Seychelles."
      },
      {
        "id": "capital-154",
        "front": "Sierra Leone",
        "answer": "Freetown",
        "date": "Capital city",
        "meta": "Geography",
        "detail": "Freetown is the capital of Sierra Leone."
      },
      {
        "id": "capital-155",
        "front": "Singapore",
        "answer": "Singapore",
        "date": "Capital city",
        "meta": "Geography",
        "detail": "Singapore is the capital of Singapore."
      },
      {
        "id": "capital-156",
        "front": "Slovakia",
        "answer": "Bratislava",
        "date": "Capital city",
        "meta": "Geography",
        "detail": "Bratislava is the capital of Slovakia."
      },
      {
        "id": "capital-157",
        "front": "Slovenia",
        "answer": "Ljubljana",
        "date": "Capital city",
        "meta": "Geography",
        "detail": "Ljubljana is the capital of Slovenia."
      },
      {
        "id": "capital-158",
        "front": "Solomon Islands",
        "answer": "Honiara",
        "date": "Capital city",
        "meta": "Geography",
        "detail": "Honiara is the capital of Solomon Islands."
      },
      {
        "id": "capital-159",
        "front": "Somalia",
        "answer": "Mogadishu",
        "date": "Capital city",
        "meta": "Geography",
        "detail": "Mogadishu is the capital of Somalia."
      },
      {
        "id": "capital-160",
        "front": "South Africa",
        "answer": "Pretoria",
        "date": "Capital city",
        "meta": "Geography",
        "detail": "Pretoria is the capital of South Africa."
      },
      {
        "id": "capital-161",
        "front": "South Korea",
        "answer": "Seoul",
        "date": "Capital city",
        "meta": "Geography",
        "detail": "Seoul is the capital of South Korea."
      },
      {
        "id": "capital-162",
        "front": "South Sudan",
        "answer": "Juba",
        "date": "Capital city",
        "meta": "Geography",
        "detail": "Juba is the capital of South Sudan."
      },
      {
        "id": "capital-163",
        "front": "Spain",
        "answer": "Madrid",
        "date": "Capital city",
        "meta": "Geography",
        "detail": "Madrid is the capital of Spain."
      },
      {
        "id": "capital-164",
        "front": "Sri Lanka",
        "answer": "Sri Jayawardenepura Kotte",
        "date": "Capital city",
        "meta": "Geography",
        "detail": "Sri Jayawardenepura Kotte is the capital of Sri Lanka."
      },
      {
        "id": "capital-165",
        "front": "Sudan",
        "answer": "Khartoum",
        "date": "Capital city",
        "meta": "Geography",
        "detail": "Khartoum is the capital of Sudan."
      },
      {
        "id": "capital-166",
        "front": "Suriname",
        "answer": "Paramaribo",
        "date": "Capital city",
        "meta": "Geography",
        "detail": "Paramaribo is the capital of Suriname."
      },
      {
        "id": "capital-167",
        "front": "Sweden",
        "answer": "Stockholm",
        "date": "Capital city",
        "meta": "Geography",
        "detail": "Stockholm is the capital of Sweden."
      },
      {
        "id": "capital-168",
        "front": "Switzerland",
        "answer": "Bern",
        "date": "Capital city",
        "meta": "Geography",
        "detail": "Bern is the capital of Switzerland."
      },
      {
        "id": "capital-169",
        "front": "Syria",
        "answer": "Damascus",
        "date": "Capital city",
        "meta": "Geography",
        "detail": "Damascus is the capital of Syria."
      },
      {
        "id": "capital-170",
        "front": "São Tomé and Príncipe",
        "answer": "São Tomé",
        "date": "Capital city",
        "meta": "Geography",
        "detail": "São Tomé is the capital of São Tomé and Príncipe."
      },
      {
        "id": "capital-171",
        "front": "Tajikistan",
        "answer": "Dushanbe",
        "date": "Capital city",
        "meta": "Geography",
        "detail": "Dushanbe is the capital of Tajikistan."
      },
      {
        "id": "capital-172",
        "front": "Tanzania",
        "answer": "Dodoma",
        "date": "Capital city",
        "meta": "Geography",
        "detail": "Dodoma is the capital of Tanzania."
      },
      {
        "id": "capital-173",
        "front": "Thailand",
        "answer": "Bangkok",
        "date": "Capital city",
        "meta": "Geography",
        "detail": "Bangkok is the capital of Thailand."
      },
      {
        "id": "capital-174",
        "front": "Timor-Leste",
        "answer": "Dili",
        "date": "Capital city",
        "meta": "Geography",
        "detail": "Dili is the capital of Timor-Leste."
      },
      {
        "id": "capital-175",
        "front": "Togo",
        "answer": "Lomé",
        "date": "Capital city",
        "meta": "Geography",
        "detail": "Lomé is the capital of Togo."
      },
      {
        "id": "capital-176",
        "front": "Tonga",
        "answer": "Nukuʻalofa",
        "date": "Capital city",
        "meta": "Geography",
        "detail": "Nukuʻalofa is the capital of Tonga."
      },
      {
        "id": "capital-177",
        "front": "Trinidad and Tobago",
        "answer": "Port of Spain",
        "date": "Capital city",
        "meta": "Geography",
        "detail": "Port of Spain is the capital of Trinidad and Tobago."
      },
      {
        "id": "capital-178",
        "front": "Tunisia",
        "answer": "Tunis",
        "date": "Capital city",
        "meta": "Geography",
        "detail": "Tunis is the capital of Tunisia."
      },
      {
        "id": "capital-179",
        "front": "Turkey",
        "answer": "Ankara",
        "date": "Capital city",
        "meta": "Geography",
        "detail": "Ankara is the capital of Turkey."
      },
      {
        "id": "capital-180",
        "front": "Turkmenistan",
        "answer": "Ashgabat",
        "date": "Capital city",
        "meta": "Geography",
        "detail": "Ashgabat is the capital of Turkmenistan."
      },
      {
        "id": "capital-181",
        "front": "Tuvalu",
        "answer": "Funafuti",
        "date": "Capital city",
        "meta": "Geography",
        "detail": "Funafuti is the capital of Tuvalu."
      },
      {
        "id": "capital-182",
        "front": "Uganda",
        "answer": "Kampala",
        "date": "Capital city",
        "meta": "Geography",
        "detail": "Kampala is the capital of Uganda."
      },
      {
        "id": "capital-183",
        "front": "Ukraine",
        "answer": "Kyiv",
        "date": "Capital city",
        "meta": "Geography",
        "detail": "Kyiv is the capital of Ukraine."
      },
      {
        "id": "capital-184",
        "front": "United Arab Emirates",
        "answer": "Abu Dhabi",
        "date": "Capital city",
        "meta": "Geography",
        "detail": "Abu Dhabi is the capital of United Arab Emirates."
      },
      {
        "id": "capital-185",
        "front": "United Kingdom",
        "answer": "London",
        "date": "Capital city",
        "meta": "Geography",
        "detail": "London is the capital of United Kingdom."
      },
      {
        "id": "capital-186",
        "front": "United States",
        "answer": "Washington, D.C.",
        "date": "Capital city",
        "meta": "Geography",
        "detail": "Washington, D.C. is the capital of United States."
      },
      {
        "id": "capital-187",
        "front": "Uruguay",
        "answer": "Montevideo",
        "date": "Capital city",
        "meta": "Geography",
        "detail": "Montevideo is the capital of Uruguay."
      },
      {
        "id": "capital-188",
        "front": "Uzbekistan",
        "answer": "Tashkent",
        "date": "Capital city",
        "meta": "Geography",
        "detail": "Tashkent is the capital of Uzbekistan."
      },
      {
        "id": "capital-189",
        "front": "Vanuatu",
        "answer": "Port Vila",
        "date": "Capital city",
        "meta": "Geography",
        "detail": "Port Vila is the capital of Vanuatu."
      },
      {
        "id": "capital-190",
        "front": "Vatican City",
        "answer": "Vatican City",
        "date": "Capital city",
        "meta": "Geography",
        "detail": "Vatican City is the capital of Vatican City."
      },
      {
        "id": "capital-191",
        "front": "Venezuela",
        "answer": "Caracas",
        "date": "Capital city",
        "meta": "Geography",
        "detail": "Caracas is the capital of Venezuela."
      },
      {
        "id": "capital-192",
        "front": "Vietnam",
        "answer": "Hanoi",
        "date": "Capital city",
        "meta": "Geography",
        "detail": "Hanoi is the capital of Vietnam."
      },
      {
        "id": "capital-193",
        "front": "Yemen",
        "answer": "Sanaa",
        "date": "Capital city",
        "meta": "Geography",
        "detail": "Sanaa is the capital of Yemen."
      },
      {
        "id": "capital-194",
        "front": "Zambia",
        "answer": "Lusaka",
        "date": "Capital city",
        "meta": "Geography",
        "detail": "Lusaka is the capital of Zambia."
      },
      {
        "id": "capital-195",
        "front": "Zimbabwe",
        "answer": "Harare",
        "date": "Capital city",
        "meta": "Geography",
        "detail": "Harare is the capital of Zimbabwe."
      }
    ]
  },
  {
    id: 'shakespeare', name: 'Shakespeare Plays', subtitle: 'Character → play', category: 3,
    entries: [
      ['Prospero', 'The Tempest'], ['Shylock', 'The Merchant of Venice'], ['Iago', 'Othello'], ['Puck', "A Midsummer Night’s Dream"],
      ['Malvolio', 'Twelfth Night'], ['Cordelia', 'King Lear'], ['Lady Macbeth', 'Macbeth'], ['Ophelia', 'Hamlet'],
      ['Mercutio', 'Romeo and Juliet'], ['Falstaff', 'Henry IV, Part 1'], ['Rosalind', 'As You Like It'], ['Viola', 'Twelfth Night'],
    ].map(([character, play], index) => ({ id: `play-${index + 1}`, front: character, answer: play, date: 'Character', meta: 'William Shakespeare', detail: `${character} appears in ${play}.` })),
  },
  {
    id: 'elements', name: 'The Elements', subtitle: 'Symbol → element', category: 2,
    entries: [
      ['H', 'Hydrogen', 1, 'Nonmetal', 'The lightest element, and the most abundant in the universe.'],
      ['He', 'Helium', 2, 'Noble gas', 'The noble gas that lifts balloons; second most abundant element in the universe.'],
      ['Li', 'Lithium', 3, 'Alkali metal', 'The lightest metal, and the key ingredient in rechargeable batteries.'],
      ['Be', 'Beryllium', 4, 'Alkaline earth metal', 'A light, stiff metal used in aerospace parts.'],
      ['B', 'Boron', 5, 'Metalloid', 'Found in borax and in heat-resistant borosilicate glass.'],
      ['C', 'Carbon', 6, 'Nonmetal', 'The backbone of organic chemistry; diamond and graphite are both pure carbon.'],
      ['N', 'Nitrogen', 7, 'Nonmetal', 'Makes up about 78% of Earth’s atmosphere.'],
      ['O', 'Oxygen', 8, 'Nonmetal', 'The most abundant element in Earth’s crust.'],
      ['F', 'Fluorine', 9, 'Halogen', 'The most reactive and most electronegative of all elements.'],
      ['Ne', 'Neon', 10, 'Noble gas', 'The noble gas famous for glowing signs.'],
      ['Na', 'Sodium', 11, 'Alkali metal', 'Symbol from the Latin natrium. A soft metal that reacts violently with water; half of table salt.'],
      ['Mg', 'Magnesium', 12, 'Alkaline earth metal', 'Burns with a brilliant white flame, and sits at the center of the chlorophyll molecule.'],
      ['Al', 'Aluminum', 13, 'Post-transition metal', 'The most abundant metal in Earth’s crust.'],
      ['Si', 'Silicon', 14, 'Metalloid', 'Second most abundant element in Earth’s crust, and the basis of computer chips.'],
      ['P', 'Phosphorus', 15, 'Nonmetal', 'Essential in DNA and ATP; white phosphorus glows in the dark.'],
      ['S', 'Sulfur', 16, 'Nonmetal', 'A yellow nonmetal; the rotten-egg smell comes from its compounds.'],
      ['Cl', 'Chlorine', 17, 'Halogen', 'A greenish gas that pairs with sodium to make table salt.'],
      ['Ar', 'Argon', 18, 'Noble gas', 'The third most abundant gas in Earth’s atmosphere.'],
      ['K', 'Potassium', 19, 'Alkali metal', 'Symbol from the Latin kalium. An essential electrolyte — think bananas.'],
      ['Ca', 'Calcium', 20, 'Alkaline earth metal', 'The most abundant metal in the human body; bones and teeth.'],
      ['Fe', 'Iron', 26, 'Transition metal', 'Symbol from the Latin ferrum. Earth’s core is largely iron, and so is the heart of hemoglobin.'],
      ['Cu', 'Copper', 29, 'Transition metal', 'Symbol from the Latin cuprum. The reddish metal of electrical wiring.'],
      ['Zn', 'Zinc', 30, 'Transition metal', 'Coats steel in galvanizing to stop rust.'],
      ['Br', 'Bromine', 35, 'Halogen', 'With mercury, one of only two elements liquid at room temperature.'],
      ['Kr', 'Krypton', 36, 'Noble gas', 'A noble gas whose name comes from the Greek for “hidden.”'],
      ['Ag', 'Silver', 47, 'Transition metal', 'Symbol from the Latin argentum. The best electrical conductor of all metals.'],
      ['Sn', 'Tin', 50, 'Post-transition metal', 'Symbol from the Latin stannum. Coats steel in tin cans; bronze is copper plus tin.'],
      ['I', 'Iodine', 53, 'Halogen', 'The halogen your thyroid needs; also an antiseptic tincture.'],
      ['Xe', 'Xenon', 54, 'Noble gas', 'A noble gas used in spacecraft ion thrusters.'],
      ['Ba', 'Barium', 56, 'Alkaline earth metal', 'Barium compounds are used in medical imaging contrast and green fireworks.'],
      ['W', 'Tungsten', 74, 'Transition metal', 'Symbol from wolfram. The highest melting point of any metal; classic lightbulb filaments.'],
      ['Pt', 'Platinum', 78, 'Transition metal', 'A precious catalyst metal, used in catalytic converters.'],
      ['Au', 'Gold', 79, 'Transition metal', 'Symbol from the Latin aurum. The most malleable of all metals.'],
      ['Hg', 'Mercury', 80, 'Transition metal', 'Symbol from the Latin hydrargyrum. The only metal liquid at room temperature.'],
      ['Pb', 'Lead', 82, 'Post-transition metal', 'Symbol from the Latin plumbum — the root of the word plumbing.'],
      ['U', 'Uranium', 92, 'Actinide', 'The fuel of nuclear reactors, at atomic number 92.'],
    ].map(([symbol, name, number, family, hook]) => ({ id: `element-${number}`, front: symbol, answer: name, date: `Atomic number ${number}`, meta: family, detail: hook })),
  },
  {
    "id": "flags",
    "name": "Country Flags",
    "subtitle": "Flag description → country",
    "category": 0,
    "entries": [
      {
        "id": "flag-1",
        "front": "A red circle in the center of a plain white field",
        "answer": "Japan",
        "date": "National flag",
        "meta": "Geography",
        "detail": "The red disc stands for the sun — Japan is called the Land of the Rising Sun."
      },
      {
        "id": "flag-2",
        "front": "Vertical red, white, and red bands with a single red maple leaf in the center",
        "answer": "Canada",
        "date": "National flag",
        "meta": "Geography",
        "detail": "The maple leaf has been a Canadian symbol since the 1700s."
      },
      {
        "id": "flag-3",
        "front": "A blue field bearing a red upright cross edged in white, laid over white and red diagonal crosses",
        "answer": "United Kingdom",
        "date": "National flag",
        "meta": "Geography",
        "detail": "The Union Jack combines the crosses of England, Scotland, and Ireland."
      },
      {
        "id": "flag-4",
        "front": "Three equal vertical bands of blue, white, and red with no emblem",
        "answer": "France",
        "date": "National flag",
        "meta": "Geography",
        "detail": "The tricolore dates to the French Revolution era and was adopted in 1794."
      },
      {
        "id": "flag-5",
        "front": "Three equal horizontal bands of black, red, and gold",
        "answer": "Germany",
        "date": "National flag",
        "meta": "Geography",
        "detail": "The colors come from the uniforms of German soldiers in the Napoleonic Wars era."
      },
      {
        "id": "flag-6",
        "front": "Three equal vertical bands of green, white, and red with a plain white center and no emblem",
        "answer": "Italy",
        "date": "National flag",
        "meta": "Geography",
        "detail": "The Italian tricolore was first adopted in 1797."
      },
      {
        "id": "flag-7",
        "front": "Horizontal red, yellow, and red bands, the yellow twice as wide as each red, with a coat of arms on the yellow near the hoist",
        "answer": "Spain",
        "date": "National flag",
        "meta": "Geography",
        "detail": "The red and gold colors date back to the flag adopted in 1785."
      },
      {
        "id": "flag-8",
        "front": "A green field with a large yellow diamond, inside it a blue globe dotted with white stars and crossed by a curved white banner",
        "answer": "Brazil",
        "date": "National flag",
        "meta": "Geography",
        "detail": "It is the only national flag showing a starry sky globe with a motto banner."
      },
      {
        "id": "flag-9",
        "front": "Vertical green, white, and red bands with an eagle perched on a cactus, holding a snake, in the center of the white band",
        "answer": "Mexico",
        "date": "National flag",
        "meta": "Geography",
        "detail": "The eagle on a cactus comes from the Aztec founding legend of Tenochtitlan."
      },
      {
        "id": "flag-10",
        "front": "A blue field with the Union Jack in the upper hoist corner, a large white seven-pointed star below it, and the white stars of the Southern Cross on the other half",
        "answer": "Australia",
        "date": "National flag",
        "meta": "Geography",
        "detail": "The large seven-pointed Commonwealth Star has one point for each state plus one for the territories."
      },
      {
        "id": "flag-11",
        "front": "A white field with a red-over-blue circular yin-yang symbol in the center and a black trigram in each corner",
        "answer": "South Korea",
        "date": "National flag",
        "meta": "Geography",
        "detail": "The central circle is called the taegeuk, so the flag is known as the Taegukgi."
      },
      {
        "id": "flag-12",
        "front": "Horizontal bands of saffron orange, white, and green with a navy-blue 24-spoke wheel in the center",
        "answer": "India",
        "date": "National flag",
        "meta": "Geography",
        "detail": "The central wheel, the Ashoka Chakra, has exactly 24 spokes."
      },
      {
        "id": "flag-13",
        "front": "A red field with one large yellow star and four smaller yellow stars in an arc beside it in the upper hoist corner",
        "answer": "China",
        "date": "National flag",
        "meta": "Geography",
        "detail": "The five yellow stars sit only in the upper hoist corner of the red field."
      },
      {
        "id": "flag-14",
        "front": "A square red flag with a bold white cross in the center whose arms do not reach the edges",
        "answer": "Switzerland",
        "date": "National flag",
        "meta": "Geography",
        "detail": "It is one of only two square national flags in the world."
      },
      {
        "id": "flag-15",
        "front": "A red field with a white cross that extends to all four edges, shifted toward the hoist",
        "answer": "Denmark",
        "date": "National flag",
        "meta": "Geography",
        "detail": "The Dannebrog is often called the oldest national flag still in use."
      },
      {
        "id": "flag-16",
        "front": "A blue field with a yellow cross that extends to all four edges, shifted toward the hoist",
        "answer": "Sweden",
        "date": "National flag",
        "meta": "Geography",
        "detail": "The yellow cross echoes the golden cross in the Swedish coat of arms."
      },
      {
        "id": "flag-17",
        "front": "Nine horizontal blue and white stripes with a blue square in the upper hoist corner bearing a white cross",
        "answer": "Greece",
        "date": "National flag",
        "meta": "Geography",
        "detail": "The nine stripes are traditionally said to match the syllables of a Greek motto meaning freedom or death."
      },
      {
        "id": "flag-18",
        "front": "A red field with a white crescent moon opening toward a white five-pointed star",
        "answer": "Turkey",
        "date": "National flag",
        "meta": "Geography",
        "detail": "The crescent and star were inherited from the Ottoman flag."
      },
      {
        "id": "flag-19",
        "front": "A white field with a horizontal blue stripe near the top and bottom and a blue six-pointed Star of David in the center",
        "answer": "Israel",
        "date": "National flag",
        "meta": "Geography",
        "detail": "The blue stripes echo the stripes on a Jewish prayer shawl, the tallit."
      },
      {
        "id": "flag-20",
        "front": "Red on top and blue on the bottom separated by a green Y-shape lying on its side, with a black triangle edged in gold at the hoist",
        "answer": "South Africa",
        "date": "National flag",
        "meta": "Geography",
        "detail": "Adopted in 1994, it is nicknamed the Rainbow Nation flag."
      },
      {
        "id": "flag-21",
        "front": "Horizontal bands of black, red, and green separated by thin white lines, with a red, black, and white shield and two crossed white spears in the center",
        "answer": "Kenya",
        "date": "National flag",
        "meta": "Geography",
        "detail": "The central shield and spears are a traditional Maasai design."
      },
      {
        "id": "flag-22",
        "front": "A diagonal gold cross dividing the flag into green triangles top and bottom and black triangles at the sides, with no red, white, or blue",
        "answer": "Jamaica",
        "date": "National flag",
        "meta": "Geography",
        "detail": "It is the only national flag in the world with neither red, white, nor blue."
      },
      {
        "id": "flag-23",
        "front": "A non-rectangular flag shaped like two stacked triangles, crimson with a blue border, bearing a white crescent moon above and a white sun below",
        "answer": "Nepal",
        "date": "National flag",
        "meta": "Geography",
        "detail": "It is the only non-rectangular national flag in the world."
      },
      {
        "id": "flag-24",
        "front": "Three equal vertical bands of dark indigo blue, yellow, and red with no emblem",
        "answer": "Chad",
        "date": "National flag",
        "meta": "Geography",
        "detail": "Its blue is a darker indigo than the nearly identical flag of Romania."
      },
      {
        "id": "flag-25",
        "front": "Three equal vertical bands of cobalt blue, yellow, and red with no emblem",
        "answer": "Romania",
        "date": "National flag",
        "meta": "Geography",
        "detail": "Its blue is a lighter cobalt than the nearly identical flag of Chad."
      },
      {
        "id": "flag-26",
        "front": "A long rectangular flag with a red band over a white band and no emblem",
        "answer": "Indonesia",
        "date": "National flag",
        "meta": "Geography",
        "detail": "Its red-over-white design is the longer, 2-to-3 proportion version of this bicolor."
      },
      {
        "id": "flag-27",
        "front": "A short, almost square flag with a red band over a white band and no emblem",
        "answer": "Monaco",
        "date": "National flag",
        "meta": "Geography",
        "detail": "At a 4-to-5 proportion it is much squarer than the red-over-white flag of Indonesia."
      },
      {
        "id": "flag-28",
        "front": "A blue field with the Union Jack in the upper hoist corner and exactly four red stars with white borders on the other half, and no large star below the Union Jack",
        "answer": "New Zealand",
        "date": "National flag",
        "meta": "Geography",
        "detail": "Its four red stars form the Southern Cross, unlike the white stars on the Australian flag."
      },
      {
        "id": "flag-29",
        "front": "Three equal vertical bands of green, white, and orange with no emblem",
        "answer": "Ireland",
        "date": "National flag",
        "meta": "Geography",
        "detail": "Green comes first at the hoist; the reverse order belongs to Côte d'Ivoire."
      },
      {
        "id": "flag-30",
        "front": "Three equal vertical bands of orange, white, and green with no emblem",
        "answer": "Côte d'Ivoire",
        "date": "National flag",
        "meta": "Geography",
        "detail": "Orange comes first at the hoist; the reverse order belongs to Ireland."
      },
      {
        "id": "flag-31",
        "front": "A red field with a blue cross outlined in white that extends to all four edges, shifted toward the hoist",
        "answer": "Norway",
        "date": "National flag",
        "meta": "Geography",
        "detail": "It combines the red and blue shared with its Scandinavian cross-flag neighbors."
      },
      {
        "id": "flag-32",
        "front": "A blue field with a white cross extending to all four edges and a thinner red cross centered inside the white cross",
        "answer": "Iceland",
        "date": "National flag",
        "meta": "Geography",
        "detail": "Its colors are said to stand for ice, fire, and the sea and mountains."
      },
      {
        "id": "flag-33",
        "front": "Three equal vertical bands of green, yellow, and red with a green five-pointed star in the center of the yellow band",
        "answer": "Senegal",
        "date": "National flag",
        "meta": "Geography",
        "detail": "The central green star is what sets it apart from the plain flag of Mali."
      },
      {
        "id": "flag-34",
        "front": "Three equal vertical bands of green, yellow, and red left completely plain with no star or emblem",
        "answer": "Mali",
        "date": "National flag",
        "meta": "Geography",
        "detail": "Unlike Senegal, it carries no star in the center."
      },
      {
        "id": "flag-35",
        "front": "Horizontal bands of yellow, blue, and red with an arc of eight white stars in the blue band and a coat of arms in the upper hoist corner",
        "answer": "Venezuela",
        "date": "National flag",
        "meta": "Geography",
        "detail": "Its eight stars and coat of arms set it apart from the plainer flag of Colombia."
      },
      {
        "id": "flag-36",
        "front": "Horizontal bands of yellow, blue, and red, the yellow twice as tall as each of the others, with no stars or coat of arms",
        "answer": "Colombia",
        "date": "National flag",
        "meta": "Geography",
        "detail": "Its oversized yellow band and lack of stars set it apart from the flag of Venezuela."
      }
    ]
  },
  {
    "id": "oscars",
    "name": "Oscar Winners",
    "subtitle": "Ceremony year → Best Picture winner",
    "category": 5,
    "entries": [
      {
        "id": "oscar-1929",
        "front": "Ceremony 1929",
        "answer": "Wings",
        "date": "1929",
        "meta": "Best Picture winner",
        "detail": "Directed by William A. Wellman, Wings won Best Picture at the very first Academy Awards ceremony. It is the only silent film to win Best Picture outright."
      },
      {
        "id": "oscar-1930",
        "front": "Ceremony 1930",
        "answer": "All Quiet on the Western Front",
        "date": "1930",
        "meta": "Best Picture winner",
        "detail": "Directed by Lewis Milestone, All Quiet on the Western Front won Best Picture at the 1930 Academy Awards ceremony."
      },
      {
        "id": "oscar-1931",
        "front": "Ceremony 1931",
        "answer": "Cimarron",
        "date": "1931",
        "meta": "Best Picture winner",
        "detail": "Directed by Wesley Ruggles, Cimarron won Best Picture at the 1931 Academy Awards ceremony."
      },
      {
        "id": "oscar-1932",
        "front": "Ceremony 1932",
        "answer": "Grand Hotel",
        "date": "1932",
        "meta": "Best Picture winner",
        "detail": "Directed by Edmund Goulding, Grand Hotel won Best Picture at the 1932 Academy Awards ceremony. It is the only Best Picture winner that received no other nominations."
      },
      {
        "id": "oscar-1934",
        "front": "Ceremony 1934",
        "answer": "Cavalcade",
        "date": "1934",
        "meta": "Best Picture winner",
        "detail": "Directed by Frank Lloyd, Cavalcade won Best Picture at the 1934 Academy Awards ceremony."
      },
      {
        "id": "oscar-1935",
        "front": "Ceremony 1935",
        "answer": "It Happened One Night",
        "date": "1935",
        "meta": "Best Picture winner",
        "detail": "Directed by Frank Capra, It Happened One Night won Best Picture at the 1935 Academy Awards ceremony. It was the first film to sweep the top five awards."
      },
      {
        "id": "oscar-1936",
        "front": "Ceremony 1936",
        "answer": "Mutiny on the Bounty",
        "date": "1936",
        "meta": "Best Picture winner",
        "detail": "Directed by Frank Lloyd, Mutiny on the Bounty won Best Picture at the 1936 Academy Awards ceremony."
      },
      {
        "id": "oscar-1937",
        "front": "Ceremony 1937",
        "answer": "The Great Ziegfeld",
        "date": "1937",
        "meta": "Best Picture winner",
        "detail": "Directed by Robert Z. Leonard, The Great Ziegfeld won Best Picture at the 1937 Academy Awards ceremony."
      },
      {
        "id": "oscar-1938",
        "front": "Ceremony 1938",
        "answer": "The Life of Emile Zola",
        "date": "1938",
        "meta": "Best Picture winner",
        "detail": "Directed by William Dieterle, The Life of Emile Zola won Best Picture at the 1938 Academy Awards ceremony."
      },
      {
        "id": "oscar-1939",
        "front": "Ceremony 1939",
        "answer": "You Can't Take It With You",
        "date": "1939",
        "meta": "Best Picture winner",
        "detail": "Directed by Frank Capra, You Can't Take It With You won Best Picture at the 1939 Academy Awards ceremony."
      },
      {
        "id": "oscar-1940",
        "front": "Ceremony 1940",
        "answer": "Gone with the Wind",
        "date": "1940",
        "meta": "Best Picture winner",
        "detail": "Directed by Victor Fleming, Gone with the Wind won Best Picture at the 1940 Academy Awards ceremony."
      },
      {
        "id": "oscar-1941",
        "front": "Ceremony 1941",
        "answer": "Rebecca",
        "date": "1941",
        "meta": "Best Picture winner",
        "detail": "Directed by Alfred Hitchcock, Rebecca won Best Picture at the 1941 Academy Awards ceremony."
      },
      {
        "id": "oscar-1942",
        "front": "Ceremony 1942",
        "answer": "How Green Was My Valley",
        "date": "1942",
        "meta": "Best Picture winner",
        "detail": "Directed by John Ford, How Green Was My Valley won Best Picture at the 1942 Academy Awards ceremony."
      },
      {
        "id": "oscar-1943",
        "front": "Ceremony 1943",
        "answer": "Mrs. Miniver",
        "date": "1943",
        "meta": "Best Picture winner",
        "detail": "Directed by William Wyler, Mrs. Miniver won Best Picture at the 1943 Academy Awards ceremony."
      },
      {
        "id": "oscar-1944",
        "front": "Ceremony 1944",
        "answer": "Casablanca",
        "date": "1944",
        "meta": "Best Picture winner",
        "detail": "Directed by Michael Curtiz, Casablanca won Best Picture at the 1944 Academy Awards ceremony."
      },
      {
        "id": "oscar-1945",
        "front": "Ceremony 1945",
        "answer": "Going My Way",
        "date": "1945",
        "meta": "Best Picture winner",
        "detail": "Directed by Leo McCarey, Going My Way won Best Picture at the 1945 Academy Awards ceremony."
      },
      {
        "id": "oscar-1946",
        "front": "Ceremony 1946",
        "answer": "The Lost Weekend",
        "date": "1946",
        "meta": "Best Picture winner",
        "detail": "Directed by Billy Wilder, The Lost Weekend won Best Picture at the 1946 Academy Awards ceremony."
      },
      {
        "id": "oscar-1947",
        "front": "Ceremony 1947",
        "answer": "The Best Years of Our Lives",
        "date": "1947",
        "meta": "Best Picture winner",
        "detail": "Directed by William Wyler, The Best Years of Our Lives won Best Picture at the 1947 Academy Awards ceremony."
      },
      {
        "id": "oscar-1948",
        "front": "Ceremony 1948",
        "answer": "Gentleman's Agreement",
        "date": "1948",
        "meta": "Best Picture winner",
        "detail": "Directed by Elia Kazan, Gentleman's Agreement won Best Picture at the 1948 Academy Awards ceremony."
      },
      {
        "id": "oscar-1949",
        "front": "Ceremony 1949",
        "answer": "Hamlet",
        "date": "1949",
        "meta": "Best Picture winner",
        "detail": "Directed by Laurence Olivier, Hamlet won Best Picture at the 1949 Academy Awards ceremony."
      },
      {
        "id": "oscar-1950",
        "front": "Ceremony 1950",
        "answer": "All the King's Men",
        "date": "1950",
        "meta": "Best Picture winner",
        "detail": "Directed by Robert Rossen, All the King's Men won Best Picture at the 1950 Academy Awards ceremony."
      },
      {
        "id": "oscar-1951",
        "front": "Ceremony 1951",
        "answer": "All About Eve",
        "date": "1951",
        "meta": "Best Picture winner",
        "detail": "Directed by Joseph L. Mankiewicz, All About Eve won Best Picture at the 1951 Academy Awards ceremony."
      },
      {
        "id": "oscar-1952",
        "front": "Ceremony 1952",
        "answer": "An American in Paris",
        "date": "1952",
        "meta": "Best Picture winner",
        "detail": "Directed by Vincente Minnelli, An American in Paris won Best Picture at the 1952 Academy Awards ceremony."
      },
      {
        "id": "oscar-1953",
        "front": "Ceremony 1953",
        "answer": "The Greatest Show on Earth",
        "date": "1953",
        "meta": "Best Picture winner",
        "detail": "Directed by Cecil B. DeMille, The Greatest Show on Earth won Best Picture at the 1953 Academy Awards ceremony."
      },
      {
        "id": "oscar-1954",
        "front": "Ceremony 1954",
        "answer": "From Here to Eternity",
        "date": "1954",
        "meta": "Best Picture winner",
        "detail": "Directed by Fred Zinnemann, From Here to Eternity won Best Picture at the 1954 Academy Awards ceremony."
      },
      {
        "id": "oscar-1955",
        "front": "Ceremony 1955",
        "answer": "On the Waterfront",
        "date": "1955",
        "meta": "Best Picture winner",
        "detail": "Directed by Elia Kazan, On the Waterfront won Best Picture at the 1955 Academy Awards ceremony."
      },
      {
        "id": "oscar-1956",
        "front": "Ceremony 1956",
        "answer": "Marty",
        "date": "1956",
        "meta": "Best Picture winner",
        "detail": "Directed by Delbert Mann, Marty won Best Picture at the 1956 Academy Awards ceremony."
      },
      {
        "id": "oscar-1957",
        "front": "Ceremony 1957",
        "answer": "Around the World in 80 Days",
        "date": "1957",
        "meta": "Best Picture winner",
        "detail": "Directed by Michael Anderson, Around the World in 80 Days won Best Picture at the 1957 Academy Awards ceremony."
      },
      {
        "id": "oscar-1958",
        "front": "Ceremony 1958",
        "answer": "The Bridge on the River Kwai",
        "date": "1958",
        "meta": "Best Picture winner",
        "detail": "Directed by David Lean, The Bridge on the River Kwai won Best Picture at the 1958 Academy Awards ceremony."
      },
      {
        "id": "oscar-1959",
        "front": "Ceremony 1959",
        "answer": "Gigi",
        "date": "1959",
        "meta": "Best Picture winner",
        "detail": "Directed by Vincente Minnelli, Gigi won Best Picture at the 1959 Academy Awards ceremony."
      },
      {
        "id": "oscar-1960",
        "front": "Ceremony 1960",
        "answer": "Ben-Hur",
        "date": "1960",
        "meta": "Best Picture winner",
        "detail": "Directed by William Wyler, Ben-Hur won Best Picture at the 1960 Academy Awards ceremony."
      },
      {
        "id": "oscar-1961",
        "front": "Ceremony 1961",
        "answer": "The Apartment",
        "date": "1961",
        "meta": "Best Picture winner",
        "detail": "Directed by Billy Wilder, The Apartment won Best Picture at the 1961 Academy Awards ceremony."
      },
      {
        "id": "oscar-1962",
        "front": "Ceremony 1962",
        "answer": "West Side Story",
        "date": "1962",
        "meta": "Best Picture winner",
        "detail": "Directed by Robert Wise, West Side Story won Best Picture at the 1962 Academy Awards ceremony."
      },
      {
        "id": "oscar-1963",
        "front": "Ceremony 1963",
        "answer": "Lawrence of Arabia",
        "date": "1963",
        "meta": "Best Picture winner",
        "detail": "Directed by David Lean, Lawrence of Arabia won Best Picture at the 1963 Academy Awards ceremony."
      },
      {
        "id": "oscar-1964",
        "front": "Ceremony 1964",
        "answer": "Tom Jones",
        "date": "1964",
        "meta": "Best Picture winner",
        "detail": "Directed by Tony Richardson, Tom Jones won Best Picture at the 1964 Academy Awards ceremony."
      },
      {
        "id": "oscar-1965",
        "front": "Ceremony 1965",
        "answer": "My Fair Lady",
        "date": "1965",
        "meta": "Best Picture winner",
        "detail": "Directed by George Cukor, My Fair Lady won Best Picture at the 1965 Academy Awards ceremony."
      },
      {
        "id": "oscar-1966",
        "front": "Ceremony 1966",
        "answer": "The Sound of Music",
        "date": "1966",
        "meta": "Best Picture winner",
        "detail": "Directed by Robert Wise, The Sound of Music won Best Picture at the 1966 Academy Awards ceremony."
      },
      {
        "id": "oscar-1967",
        "front": "Ceremony 1967",
        "answer": "A Man for All Seasons",
        "date": "1967",
        "meta": "Best Picture winner",
        "detail": "Directed by Fred Zinnemann, A Man for All Seasons won Best Picture at the 1967 Academy Awards ceremony."
      },
      {
        "id": "oscar-1968",
        "front": "Ceremony 1968",
        "answer": "In the Heat of the Night",
        "date": "1968",
        "meta": "Best Picture winner",
        "detail": "Directed by Norman Jewison, In the Heat of the Night won Best Picture at the 1968 Academy Awards ceremony."
      },
      {
        "id": "oscar-1969",
        "front": "Ceremony 1969",
        "answer": "Oliver!",
        "date": "1969",
        "meta": "Best Picture winner",
        "detail": "Directed by Carol Reed, Oliver! won Best Picture at the 1969 Academy Awards ceremony."
      },
      {
        "id": "oscar-1970",
        "front": "Ceremony 1970",
        "answer": "Midnight Cowboy",
        "date": "1970",
        "meta": "Best Picture winner",
        "detail": "Directed by John Schlesinger, Midnight Cowboy won Best Picture at the 1970 Academy Awards ceremony."
      },
      {
        "id": "oscar-1971",
        "front": "Ceremony 1971",
        "answer": "Patton",
        "date": "1971",
        "meta": "Best Picture winner",
        "detail": "Directed by Franklin J. Schaffner, Patton won Best Picture at the 1971 Academy Awards ceremony."
      },
      {
        "id": "oscar-1972",
        "front": "Ceremony 1972",
        "answer": "The French Connection",
        "date": "1972",
        "meta": "Best Picture winner",
        "detail": "Directed by William Friedkin, The French Connection won Best Picture at the 1972 Academy Awards ceremony."
      },
      {
        "id": "oscar-1973",
        "front": "Ceremony 1973",
        "answer": "The Godfather",
        "date": "1973",
        "meta": "Best Picture winner",
        "detail": "Directed by Francis Ford Coppola, The Godfather won Best Picture at the 1973 Academy Awards ceremony."
      },
      {
        "id": "oscar-1974",
        "front": "Ceremony 1974",
        "answer": "The Sting",
        "date": "1974",
        "meta": "Best Picture winner",
        "detail": "Directed by George Roy Hill, The Sting won Best Picture at the 1974 Academy Awards ceremony."
      },
      {
        "id": "oscar-1975",
        "front": "Ceremony 1975",
        "answer": "The Godfather Part II",
        "date": "1975",
        "meta": "Best Picture winner",
        "detail": "Directed by Francis Ford Coppola, The Godfather Part II won Best Picture at the 1975 Academy Awards ceremony."
      },
      {
        "id": "oscar-1976",
        "front": "Ceremony 1976",
        "answer": "One Flew Over the Cuckoo's Nest",
        "date": "1976",
        "meta": "Best Picture winner",
        "detail": "Directed by Miloš Forman, One Flew Over the Cuckoo's Nest won Best Picture at the 1976 Academy Awards ceremony."
      },
      {
        "id": "oscar-1977",
        "front": "Ceremony 1977",
        "answer": "Rocky",
        "date": "1977",
        "meta": "Best Picture winner",
        "detail": "Directed by John G. Avildsen, Rocky won Best Picture at the 1977 Academy Awards ceremony."
      },
      {
        "id": "oscar-1978",
        "front": "Ceremony 1978",
        "answer": "Annie Hall",
        "date": "1978",
        "meta": "Best Picture winner",
        "detail": "Directed by Woody Allen, Annie Hall won Best Picture at the 1978 Academy Awards ceremony."
      },
      {
        "id": "oscar-1979",
        "front": "Ceremony 1979",
        "answer": "The Deer Hunter",
        "date": "1979",
        "meta": "Best Picture winner",
        "detail": "Directed by Michael Cimino, The Deer Hunter won Best Picture at the 1979 Academy Awards ceremony."
      },
      {
        "id": "oscar-1980",
        "front": "Ceremony 1980",
        "answer": "Kramer vs. Kramer",
        "date": "1980",
        "meta": "Best Picture winner",
        "detail": "Directed by Robert Benton, Kramer vs. Kramer won Best Picture at the 1980 Academy Awards ceremony."
      },
      {
        "id": "oscar-1981",
        "front": "Ceremony 1981",
        "answer": "Ordinary People",
        "date": "1981",
        "meta": "Best Picture winner",
        "detail": "Directed by Robert Redford, Ordinary People won Best Picture at the 1981 Academy Awards ceremony."
      },
      {
        "id": "oscar-1982",
        "front": "Ceremony 1982",
        "answer": "Chariots of Fire",
        "date": "1982",
        "meta": "Best Picture winner",
        "detail": "Directed by Hugh Hudson, Chariots of Fire won Best Picture at the 1982 Academy Awards ceremony."
      },
      {
        "id": "oscar-1983",
        "front": "Ceremony 1983",
        "answer": "Gandhi",
        "date": "1983",
        "meta": "Best Picture winner",
        "detail": "Directed by Richard Attenborough, Gandhi won Best Picture at the 1983 Academy Awards ceremony."
      },
      {
        "id": "oscar-1984",
        "front": "Ceremony 1984",
        "answer": "Terms of Endearment",
        "date": "1984",
        "meta": "Best Picture winner",
        "detail": "Directed by James L. Brooks, Terms of Endearment won Best Picture at the 1984 Academy Awards ceremony."
      },
      {
        "id": "oscar-1985",
        "front": "Ceremony 1985",
        "answer": "Amadeus",
        "date": "1985",
        "meta": "Best Picture winner",
        "detail": "Directed by Miloš Forman, Amadeus won Best Picture at the 1985 Academy Awards ceremony."
      },
      {
        "id": "oscar-1986",
        "front": "Ceremony 1986",
        "answer": "Out of Africa",
        "date": "1986",
        "meta": "Best Picture winner",
        "detail": "Directed by Sydney Pollack, Out of Africa won Best Picture at the 1986 Academy Awards ceremony."
      },
      {
        "id": "oscar-1987",
        "front": "Ceremony 1987",
        "answer": "Platoon",
        "date": "1987",
        "meta": "Best Picture winner",
        "detail": "Directed by Oliver Stone, Platoon won Best Picture at the 1987 Academy Awards ceremony."
      },
      {
        "id": "oscar-1988",
        "front": "Ceremony 1988",
        "answer": "The Last Emperor",
        "date": "1988",
        "meta": "Best Picture winner",
        "detail": "Directed by Bernardo Bertolucci, The Last Emperor won Best Picture at the 1988 Academy Awards ceremony."
      },
      {
        "id": "oscar-1989",
        "front": "Ceremony 1989",
        "answer": "Rain Man",
        "date": "1989",
        "meta": "Best Picture winner",
        "detail": "Directed by Barry Levinson, Rain Man won Best Picture at the 1989 Academy Awards ceremony."
      },
      {
        "id": "oscar-1990",
        "front": "Ceremony 1990",
        "answer": "Driving Miss Daisy",
        "date": "1990",
        "meta": "Best Picture winner",
        "detail": "Directed by Bruce Beresford, Driving Miss Daisy won Best Picture at the 1990 Academy Awards ceremony."
      },
      {
        "id": "oscar-1991",
        "front": "Ceremony 1991",
        "answer": "Dances with Wolves",
        "date": "1991",
        "meta": "Best Picture winner",
        "detail": "Directed by Kevin Costner, Dances with Wolves won Best Picture at the 1991 Academy Awards ceremony."
      },
      {
        "id": "oscar-1992",
        "front": "Ceremony 1992",
        "answer": "The Silence of the Lambs",
        "date": "1992",
        "meta": "Best Picture winner",
        "detail": "Directed by Jonathan Demme, The Silence of the Lambs won Best Picture at the 1992 Academy Awards ceremony."
      },
      {
        "id": "oscar-1993",
        "front": "Ceremony 1993",
        "answer": "Unforgiven",
        "date": "1993",
        "meta": "Best Picture winner",
        "detail": "Directed by Clint Eastwood, Unforgiven won Best Picture at the 1993 Academy Awards ceremony."
      },
      {
        "id": "oscar-1994",
        "front": "Ceremony 1994",
        "answer": "Schindler's List",
        "date": "1994",
        "meta": "Best Picture winner",
        "detail": "Directed by Steven Spielberg, Schindler's List won Best Picture at the 1994 Academy Awards ceremony."
      },
      {
        "id": "oscar-1995",
        "front": "Ceremony 1995",
        "answer": "Forrest Gump",
        "date": "1995",
        "meta": "Best Picture winner",
        "detail": "Directed by Robert Zemeckis, Forrest Gump won Best Picture at the 1995 Academy Awards ceremony."
      },
      {
        "id": "oscar-1996",
        "front": "Ceremony 1996",
        "answer": "Braveheart",
        "date": "1996",
        "meta": "Best Picture winner",
        "detail": "Directed by Mel Gibson, Braveheart won Best Picture at the 1996 Academy Awards ceremony."
      },
      {
        "id": "oscar-1997",
        "front": "Ceremony 1997",
        "answer": "The English Patient",
        "date": "1997",
        "meta": "Best Picture winner",
        "detail": "Directed by Anthony Minghella, The English Patient won Best Picture at the 1997 Academy Awards ceremony."
      },
      {
        "id": "oscar-1998",
        "front": "Ceremony 1998",
        "answer": "Titanic",
        "date": "1998",
        "meta": "Best Picture winner",
        "detail": "Directed by James Cameron, Titanic won Best Picture at the 1998 Academy Awards ceremony."
      },
      {
        "id": "oscar-1999",
        "front": "Ceremony 1999",
        "answer": "Shakespeare in Love",
        "date": "1999",
        "meta": "Best Picture winner",
        "detail": "Directed by John Madden, Shakespeare in Love won Best Picture at the 1999 Academy Awards ceremony."
      },
      {
        "id": "oscar-2000",
        "front": "Ceremony 2000",
        "answer": "American Beauty",
        "date": "2000",
        "meta": "Best Picture winner",
        "detail": "Directed by Sam Mendes, American Beauty won Best Picture at the 2000 Academy Awards ceremony."
      },
      {
        "id": "oscar-2001",
        "front": "Ceremony 2001",
        "answer": "Gladiator",
        "date": "2001",
        "meta": "Best Picture winner",
        "detail": "Directed by Ridley Scott, Gladiator won Best Picture at the 2001 Academy Awards ceremony."
      },
      {
        "id": "oscar-2002",
        "front": "Ceremony 2002",
        "answer": "A Beautiful Mind",
        "date": "2002",
        "meta": "Best Picture winner",
        "detail": "Directed by Ron Howard, A Beautiful Mind won Best Picture at the 2002 Academy Awards ceremony."
      },
      {
        "id": "oscar-2003",
        "front": "Ceremony 2003",
        "answer": "Chicago",
        "date": "2003",
        "meta": "Best Picture winner",
        "detail": "Directed by Rob Marshall, Chicago won Best Picture at the 2003 Academy Awards ceremony."
      },
      {
        "id": "oscar-2004",
        "front": "Ceremony 2004",
        "answer": "The Lord of the Rings: The Return of the King",
        "date": "2004",
        "meta": "Best Picture winner",
        "detail": "Directed by Peter Jackson, The Lord of the Rings: The Return of the King won Best Picture at the 2004 Academy Awards ceremony."
      },
      {
        "id": "oscar-2005",
        "front": "Ceremony 2005",
        "answer": "Million Dollar Baby",
        "date": "2005",
        "meta": "Best Picture winner",
        "detail": "Directed by Clint Eastwood, Million Dollar Baby won Best Picture at the 2005 Academy Awards ceremony."
      },
      {
        "id": "oscar-2006",
        "front": "Ceremony 2006",
        "answer": "Crash",
        "date": "2006",
        "meta": "Best Picture winner",
        "detail": "Directed by Paul Haggis, Crash won Best Picture at the 2006 Academy Awards ceremony."
      },
      {
        "id": "oscar-2007",
        "front": "Ceremony 2007",
        "answer": "The Departed",
        "date": "2007",
        "meta": "Best Picture winner",
        "detail": "Directed by Martin Scorsese, The Departed won Best Picture at the 2007 Academy Awards ceremony."
      },
      {
        "id": "oscar-2008",
        "front": "Ceremony 2008",
        "answer": "No Country for Old Men",
        "date": "2008",
        "meta": "Best Picture winner",
        "detail": "Directed by Joel Coen and Ethan Coen, No Country for Old Men won Best Picture at the 2008 Academy Awards ceremony."
      },
      {
        "id": "oscar-2009",
        "front": "Ceremony 2009",
        "answer": "Slumdog Millionaire",
        "date": "2009",
        "meta": "Best Picture winner",
        "detail": "Directed by Danny Boyle, Slumdog Millionaire won Best Picture at the 2009 Academy Awards ceremony."
      },
      {
        "id": "oscar-2010",
        "front": "Ceremony 2010",
        "answer": "The Hurt Locker",
        "date": "2010",
        "meta": "Best Picture winner",
        "detail": "Directed by Kathryn Bigelow, The Hurt Locker won Best Picture at the 2010 Academy Awards ceremony."
      },
      {
        "id": "oscar-2011",
        "front": "Ceremony 2011",
        "answer": "The King's Speech",
        "date": "2011",
        "meta": "Best Picture winner",
        "detail": "Directed by Tom Hooper, The King's Speech won Best Picture at the 2011 Academy Awards ceremony."
      },
      {
        "id": "oscar-2012",
        "front": "Ceremony 2012",
        "answer": "The Artist",
        "date": "2012",
        "meta": "Best Picture winner",
        "detail": "Directed by Michel Hazanavicius, The Artist won Best Picture at the 2012 Academy Awards ceremony."
      },
      {
        "id": "oscar-2013",
        "front": "Ceremony 2013",
        "answer": "Argo",
        "date": "2013",
        "meta": "Best Picture winner",
        "detail": "Directed by Ben Affleck, Argo won Best Picture at the 2013 Academy Awards ceremony."
      },
      {
        "id": "oscar-2014",
        "front": "Ceremony 2014",
        "answer": "12 Years a Slave",
        "date": "2014",
        "meta": "Best Picture winner",
        "detail": "Directed by Steve McQueen, 12 Years a Slave won Best Picture at the 2014 Academy Awards ceremony."
      },
      {
        "id": "oscar-2015",
        "front": "Ceremony 2015",
        "answer": "Birdman",
        "date": "2015",
        "meta": "Best Picture winner",
        "detail": "Directed by Alejandro G. Iñárritu, Birdman won Best Picture at the 2015 Academy Awards ceremony."
      },
      {
        "id": "oscar-2016",
        "front": "Ceremony 2016",
        "answer": "Spotlight",
        "date": "2016",
        "meta": "Best Picture winner",
        "detail": "Directed by Tom McCarthy, Spotlight won Best Picture at the 2016 Academy Awards ceremony."
      },
      {
        "id": "oscar-2017",
        "front": "Ceremony 2017",
        "answer": "Moonlight",
        "date": "2017",
        "meta": "Best Picture winner",
        "detail": "Directed by Barry Jenkins, Moonlight won Best Picture at the 2017 Academy Awards ceremony."
      },
      {
        "id": "oscar-2018",
        "front": "Ceremony 2018",
        "answer": "The Shape of Water",
        "date": "2018",
        "meta": "Best Picture winner",
        "detail": "Directed by Guillermo del Toro, The Shape of Water won Best Picture at the 2018 Academy Awards ceremony."
      },
      {
        "id": "oscar-2019",
        "front": "Ceremony 2019",
        "answer": "Green Book",
        "date": "2019",
        "meta": "Best Picture winner",
        "detail": "Directed by Peter Farrelly, Green Book won Best Picture at the 2019 Academy Awards ceremony."
      },
      {
        "id": "oscar-2020",
        "front": "Ceremony 2020",
        "answer": "Parasite",
        "date": "2020",
        "meta": "Best Picture winner",
        "detail": "Directed by Bong Joon Ho, Parasite won Best Picture at the 2020 Academy Awards ceremony. It was the first non-English-language film to win Best Picture."
      },
      {
        "id": "oscar-2021",
        "front": "Ceremony 2021",
        "answer": "Nomadland",
        "date": "2021",
        "meta": "Best Picture winner",
        "detail": "Directed by Chloé Zhao, Nomadland won Best Picture at the 2021 Academy Awards ceremony."
      },
      {
        "id": "oscar-2022",
        "front": "Ceremony 2022",
        "answer": "CODA",
        "date": "2022",
        "meta": "Best Picture winner",
        "detail": "Directed by Sian Heder, CODA won Best Picture at the 2022 Academy Awards ceremony."
      },
      {
        "id": "oscar-2023",
        "front": "Ceremony 2023",
        "answer": "Everything Everywhere All at Once",
        "date": "2023",
        "meta": "Best Picture winner",
        "detail": "Directed by Daniel Kwan and Daniel Scheinert, Everything Everywhere All at Once won Best Picture at the 2023 Academy Awards ceremony."
      },
      {
        "id": "oscar-2024",
        "front": "Ceremony 2024",
        "answer": "Oppenheimer",
        "date": "2024",
        "meta": "Best Picture winner",
        "detail": "Directed by Christopher Nolan, Oppenheimer won Best Picture at the 2024 Academy Awards ceremony."
      },
      {
        "id": "oscar-2025",
        "front": "Ceremony 2025",
        "answer": "Anora",
        "date": "2025",
        "meta": "Best Picture winner",
        "detail": "Directed by Sean Baker, Anora won Best Picture at the 2025 Academy Awards ceremony."
      },
      {
        "id": "oscar-2026",
        "front": "Ceremony 2026",
        "answer": "One Battle After Another",
        "date": "2026",
        "meta": "Best Picture winner",
        "detail": "Directed by Paul Thomas Anderson, One Battle After Another won Best Picture at the 2026 Academy Awards ceremony."
      }
    ]
  },
  {
    "id": "novels",
    "name": "Classic Novels",
    "subtitle": "Novel → author",
    "category": 3,
    "entries": [
      {
        "id": "novel-1",
        "front": "Don Quixote",
        "answer": "Miguel de Cervantes",
        "date": "1605",
        "meta": "Classic novel",
        "detail": "A deluded Spanish gentleman sets out as a knight-errant with his squire Sancho Panza."
      },
      {
        "id": "novel-2",
        "front": "Robinson Crusoe",
        "answer": "Daniel Defoe",
        "date": "1719",
        "meta": "Classic novel",
        "detail": "A shipwrecked sailor survives alone on a desert island for 28 years."
      },
      {
        "id": "novel-3",
        "front": "Gulliver's Travels",
        "answer": "Jonathan Swift",
        "date": "1726",
        "meta": "Classic novel",
        "detail": "Lemuel Gulliver is shipwrecked in Lilliput, a land of tiny people, in this satire."
      },
      {
        "id": "novel-4",
        "front": "Dream of the Red Chamber",
        "answer": "Cao Xueqin",
        "date": "1792",
        "meta": "Classic novel",
        "detail": "One of China's Four Great Classical Novels, it follows the decline of the Jia family."
      },
      {
        "id": "novel-5",
        "front": "Pride and Prejudice",
        "answer": "Jane Austen",
        "date": "1813",
        "meta": "Classic novel",
        "detail": "Elizabeth Bennet spars with the proud Mr. Darcy in Regency England."
      },
      {
        "id": "novel-6",
        "front": "Frankenstein",
        "answer": "Mary Shelley",
        "date": "1818",
        "meta": "Classic novel",
        "detail": "Mary Shelley began it at 18 after a famous ghost-story contest at Lake Geneva."
      },
      {
        "id": "novel-7",
        "front": "Oliver Twist",
        "answer": "Charles Dickens",
        "date": "1838",
        "meta": "Classic novel",
        "detail": "An orphan boy in a workhouse famously asks: \"Please, sir, I want some more.\""
      },
      {
        "id": "novel-8",
        "front": "The Three Musketeers",
        "answer": "Alexandre Dumas",
        "date": "1844",
        "meta": "Classic novel",
        "detail": "D'Artagnan joins Athos, Porthos and Aramis — \"All for one, and one for all.\""
      },
      {
        "id": "novel-9",
        "front": "The Count of Monte Cristo",
        "answer": "Alexandre Dumas",
        "date": "1844",
        "meta": "Classic novel",
        "detail": "Edmond Dantès escapes from prison and plots revenge on the men who framed him."
      },
      {
        "id": "novel-10",
        "front": "Jane Eyre",
        "answer": "Charlotte Brontë",
        "date": "1847",
        "meta": "Classic novel",
        "detail": "An orphaned governess falls for Mr. Rochester, who keeps a secret in his attic."
      },
      {
        "id": "novel-11",
        "front": "Wuthering Heights",
        "answer": "Emily Brontë",
        "date": "1847",
        "meta": "Classic novel",
        "detail": "Heathcliff and Catherine's obsessive love haunts two families on the Yorkshire moors."
      },
      {
        "id": "novel-12",
        "front": "Moby-Dick",
        "answer": "Herman Melville",
        "date": "1851",
        "meta": "Classic novel",
        "detail": "Captain Ahab hunts the white whale in this American classic."
      },
      {
        "id": "novel-13",
        "front": "Madame Bovary",
        "answer": "Gustave Flaubert",
        "date": "1857",
        "meta": "Classic novel",
        "detail": "Emma Bovary's unhappy marriage and affairs end in ruin in provincial France."
      },
      {
        "id": "novel-14",
        "front": "A Tale of Two Cities",
        "answer": "Charles Dickens",
        "date": "1859",
        "meta": "Classic novel",
        "detail": "Set in London and Paris around the French Revolution; it opens \"It was the best of times, it was the worst of times.\""
      },
      {
        "id": "novel-15",
        "front": "Great Expectations",
        "answer": "Charles Dickens",
        "date": "1861",
        "meta": "Classic novel",
        "detail": "The orphan Pip receives a mysterious fortune from an unknown benefactor."
      },
      {
        "id": "novel-16",
        "front": "Les Misérables",
        "answer": "Victor Hugo",
        "date": "1862",
        "meta": "Classic novel",
        "detail": "Ex-convict Jean Valjean is pursued for decades by the policeman Javert."
      },
      {
        "id": "novel-17",
        "front": "Alice's Adventures in Wonderland",
        "answer": "Lewis Carroll",
        "date": "1865",
        "meta": "Classic novel",
        "detail": "Alice falls down a rabbit hole into Wonderland and meets the Mad Hatter and the Cheshire Cat."
      },
      {
        "id": "novel-18",
        "front": "Crime and Punishment",
        "answer": "Fyodor Dostoyevsky",
        "date": "1866",
        "meta": "Classic novel",
        "detail": "Raskolnikov murders a pawnbroker in St. Petersburg and is tormented by guilt."
      },
      {
        "id": "novel-19",
        "front": "War and Peace",
        "answer": "Leo Tolstoy",
        "date": "1869",
        "meta": "Classic novel",
        "detail": "Russian aristocratic families live through Napoleon's invasion of Russia in 1812."
      },
      {
        "id": "novel-20",
        "front": "Anna Karenina",
        "answer": "Leo Tolstoy",
        "date": "1877",
        "meta": "Classic novel",
        "detail": "Anna Karenina leaves her husband for Count Vronsky, with tragic results."
      },
      {
        "id": "novel-21",
        "front": "The Brothers Karamazov",
        "answer": "Fyodor Dostoyevsky",
        "date": "1880",
        "meta": "Classic novel",
        "detail": "Three brothers are drawn into the murder of their father in this philosophical novel."
      },
      {
        "id": "novel-22",
        "front": "Treasure Island",
        "answer": "Robert Louis Stevenson",
        "date": "1883",
        "meta": "Classic novel",
        "detail": "Young Jim Hawkins finds a treasure map and sails with Long John Silver."
      },
      {
        "id": "novel-23",
        "front": "Adventures of Huckleberry Finn",
        "answer": "Mark Twain",
        "date": "1884",
        "meta": "Classic novel",
        "detail": "Huck Finn rafts down the Mississippi River with the runaway slave Jim."
      },
      {
        "id": "novel-24",
        "front": "The Picture of Dorian Gray",
        "answer": "Oscar Wilde",
        "date": "1890",
        "meta": "Classic novel",
        "detail": "Dorian Gray stays young while his portrait ages — Oscar Wilde's only novel."
      },
      {
        "id": "novel-25",
        "front": "Dracula",
        "answer": "Bram Stoker",
        "date": "1897",
        "meta": "Classic novel",
        "detail": "Count Dracula travels from Transylvania to England; the story is told in letters and diary entries."
      },
      {
        "id": "novel-26",
        "front": "Ulysses",
        "answer": "James Joyce",
        "date": "1922",
        "meta": "Classic novel",
        "detail": "Leopold Bloom wanders Dublin over a single day, June 16, 1904, in this modernist epic."
      },
      {
        "id": "novel-27",
        "front": "The Great Gatsby",
        "answer": "F. Scott Fitzgerald",
        "date": "1925",
        "meta": "Classic novel",
        "detail": "Narrator Nick Carraway watches millionaire Jay Gatsby pursue Daisy Buchanan in the Jazz Age."
      },
      {
        "id": "novel-28",
        "front": "Brave New World",
        "answer": "Aldous Huxley",
        "date": "1932",
        "meta": "Classic novel",
        "detail": "A future society is engineered for stability and pleasure in this dystopian classic."
      },
      {
        "id": "novel-29",
        "front": "The Hobbit",
        "answer": "J. R. R. Tolkien",
        "date": "1937",
        "meta": "Classic novel",
        "detail": "Bilbo Baggins joins Gandalf and thirteen dwarves to reclaim treasure guarded by the dragon Smaug."
      },
      {
        "id": "novel-30",
        "front": "The Stranger",
        "answer": "Albert Camus",
        "date": "1942",
        "meta": "Classic novel",
        "detail": "Meursault, an indifferent clerk in Algiers, kills a man on a beach and faces trial."
      },
      {
        "id": "novel-31",
        "front": "Animal Farm",
        "answer": "George Orwell",
        "date": "1945",
        "meta": "Classic novel",
        "detail": "Farm animals overthrow their human owner in this allegory of the Russian Revolution."
      },
      {
        "id": "novel-32",
        "front": "Nineteen Eighty-Four",
        "answer": "George Orwell",
        "date": "1949",
        "meta": "Classic novel",
        "detail": "Winston Smith lives under the watchful eye of Big Brother in totalitarian Oceania."
      },
      {
        "id": "novel-33",
        "front": "The Catcher in the Rye",
        "answer": "J. D. Salinger",
        "date": "1951",
        "meta": "Classic novel",
        "detail": "Teenager Holden Caulfield wanders New York after being expelled from prep school."
      },
      {
        "id": "novel-34",
        "front": "The Old Man and the Sea",
        "answer": "Ernest Hemingway",
        "date": "1952",
        "meta": "Classic novel",
        "detail": "An aging Cuban fisherman struggles for days with a giant marlin."
      },
      {
        "id": "novel-35",
        "front": "The Lord of the Rings",
        "answer": "J. R. R. Tolkien",
        "date": "1954",
        "meta": "Classic novel",
        "detail": "Frodo Baggins journeys to Mount Doom to destroy the One Ring."
      },
      {
        "id": "novel-36",
        "front": "One Hundred Years of Solitude",
        "answer": "Gabriel García Márquez",
        "date": "1967",
        "meta": "Classic novel",
        "detail": "Six generations of the Buendía family live in the magical town of Macondo."
      }
    ]
  },
  {
    "id": "operas",
    "name": "Operas",
    "subtitle": "Opera → composer",
    "category": 4,
    "entries": [
      {
        "id": "opera-1",
        "front": "Carmen",
        "answer": "Georges Bizet",
        "date": "Premiered 1875",
        "meta": "Opera",
        "detail": "Its Habanera and Toreador Song are among the most famous tunes in opera."
      },
      {
        "id": "opera-2",
        "front": "La Traviata",
        "answer": "Giuseppe Verdi",
        "date": "Premiered 1853",
        "meta": "Opera",
        "detail": "The courtesan Violetta gives up her love, and its drinking song Libiamo is a famous duet."
      },
      {
        "id": "opera-3",
        "front": "Rigoletto",
        "answer": "Giuseppe Verdi",
        "date": "Premiered 1851",
        "meta": "Opera",
        "detail": "The jester Rigoletto tries to protect his daughter, and it features the aria La donna è mobile."
      },
      {
        "id": "opera-4",
        "front": "Aida",
        "answer": "Giuseppe Verdi",
        "date": "Premiered 1871",
        "meta": "Opera",
        "detail": "Set in ancient Egypt, it is famous for its grand triumphal scene."
      },
      {
        "id": "opera-5",
        "front": "Il Trovatore",
        "answer": "Giuseppe Verdi",
        "date": "Premiered 1853",
        "meta": "Opera",
        "detail": "Its Anvil Chorus is sung by gypsies striking anvils."
      },
      {
        "id": "opera-6",
        "front": "La Bohème",
        "answer": "Giacomo Puccini",
        "date": "Premiered 1896",
        "meta": "Opera",
        "detail": "Starving artists in Paris, centred on the poet Rodolfo and the seamstress Mimì."
      },
      {
        "id": "opera-7",
        "front": "Tosca",
        "answer": "Giacomo Puccini",
        "date": "Premiered 1900",
        "meta": "Opera",
        "detail": "The singer Tosca confronts the villainous police chief Scarpia in Rome."
      },
      {
        "id": "opera-8",
        "front": "Madama Butterfly",
        "answer": "Giacomo Puccini",
        "date": "Premiered 1904",
        "meta": "Opera",
        "detail": "Cio-Cio-San waits in Nagasaki for the American lieutenant Pinkerton."
      },
      {
        "id": "opera-9",
        "front": "Turandot",
        "answer": "Giacomo Puccini",
        "date": "Premiered 1926",
        "meta": "Opera",
        "detail": "It features Nessun dorma, and Puccini died before finishing it."
      },
      {
        "id": "opera-10",
        "front": "The Magic Flute",
        "answer": "Wolfgang Amadeus Mozart",
        "date": "Premiered 1791",
        "meta": "Opera",
        "detail": "Prince Tamino undertakes a quest, and the Queen of the Night sings a famous coloratura aria."
      },
      {
        "id": "opera-11",
        "front": "The Marriage of Figaro",
        "answer": "Wolfgang Amadeus Mozart",
        "date": "Premiered 1786",
        "meta": "Opera",
        "detail": "The servant Figaro outwits his master, Count Almaviva."
      },
      {
        "id": "opera-12",
        "front": "Don Giovanni",
        "answer": "Wolfgang Amadeus Mozart",
        "date": "Premiered 1787",
        "meta": "Opera",
        "detail": "The seducer Don Giovanni is dragged down to hell at the end."
      },
      {
        "id": "opera-13",
        "front": "Così fan tutte",
        "answer": "Wolfgang Amadeus Mozart",
        "date": "Premiered 1790",
        "meta": "Opera",
        "detail": "Two men in disguise test the fidelity of their fiancées."
      },
      {
        "id": "opera-14",
        "front": "The Barber of Seville",
        "answer": "Gioachino Rossini",
        "date": "Premiered 1816",
        "meta": "Opera",
        "detail": "The barber Figaro helps Count Almaviva win Rosina."
      },
      {
        "id": "opera-15",
        "front": "William Tell",
        "answer": "Gioachino Rossini",
        "date": "Premiered 1829",
        "meta": "Opera",
        "detail": "The finale of its overture became famous as the Lone Ranger theme."
      },
      {
        "id": "opera-16",
        "front": "Die Walküre",
        "answer": "Richard Wagner",
        "date": "Premiered 1870",
        "meta": "Opera",
        "detail": "Part of the Ring cycle, it features the Ride of the Valkyries."
      },
      {
        "id": "opera-17",
        "front": "Lohengrin",
        "answer": "Richard Wagner",
        "date": "Premiered 1850",
        "meta": "Opera",
        "detail": "A knight arrives drawn by a swan, and it gave us the Bridal Chorus."
      },
      {
        "id": "opera-18",
        "front": "Tannhäuser",
        "answer": "Richard Wagner",
        "date": "Premiered 1845",
        "meta": "Opera",
        "detail": "A minstrel knight is torn between sacred and profane love."
      },
      {
        "id": "opera-19",
        "front": "The Flying Dutchman",
        "answer": "Richard Wagner",
        "date": "Premiered 1843",
        "meta": "Opera",
        "detail": "A cursed sea captain sails forever unless redeemed by faithful love."
      },
      {
        "id": "opera-20",
        "front": "Norma",
        "answer": "Vincenzo Bellini",
        "date": "Premiered 1831",
        "meta": "Opera",
        "detail": "The Druid priestess Norma sings the famous aria Casta Diva."
      },
      {
        "id": "opera-21",
        "front": "Lucia di Lammermoor",
        "answer": "Gaetano Donizetti",
        "date": "Premiered 1835",
        "meta": "Opera",
        "detail": "Based on a Walter Scott novel, it is famous for Lucia's mad scene."
      },
      {
        "id": "opera-22",
        "front": "L'elisir d'amore",
        "answer": "Gaetano Donizetti",
        "date": "Premiered 1832",
        "meta": "Opera",
        "detail": "A quack doctor sells a fake love potion that is really just wine."
      },
      {
        "id": "opera-23",
        "front": "Faust",
        "answer": "Charles Gounod",
        "date": "Premiered 1859",
        "meta": "Opera",
        "detail": "Faust sells his soul to Mephistopheles in exchange for youth."
      },
      {
        "id": "opera-24",
        "front": "Les Contes d'Hoffmann",
        "answer": "Jacques Offenbach",
        "date": "Premiered 1881",
        "meta": "Opera",
        "detail": "The poet Hoffmann tells tales of his three lost loves."
      },
      {
        "id": "opera-25",
        "front": "Samson and Delilah",
        "answer": "Camille Saint-Saëns",
        "date": "Premiered 1877",
        "meta": "Opera",
        "detail": "Samson is betrayed by Delilah and pulls the temple down on his enemies."
      },
      {
        "id": "opera-26",
        "front": "Boris Godunov",
        "answer": "Modest Mussorgsky",
        "date": "Premiered 1874",
        "meta": "Opera",
        "detail": "Tsar Boris is haunted by guilt over a murdered child."
      },
      {
        "id": "opera-27",
        "front": "Eugene Onegin",
        "answer": "Pyotr Ilyich Tchaikovsky",
        "date": "Premiered 1879",
        "meta": "Opera",
        "detail": "Onegin rejects Tatyana's love and later regrets it."
      },
      {
        "id": "opera-28",
        "front": "Porgy and Bess",
        "answer": "George Gershwin",
        "date": "Premiered 1935",
        "meta": "Opera",
        "detail": "Set in Charleston's Catfish Row, it gave us the song Summertime."
      },
      {
        "id": "opera-29",
        "front": "Fidelio",
        "answer": "Ludwig van Beethoven",
        "date": "Premiered 1805",
        "meta": "Opera",
        "detail": "Beethoven's only opera: Leonore disguises herself as Fidelio to rescue her husband."
      },
      {
        "id": "opera-30",
        "front": "Pagliacci",
        "answer": "Ruggero Leoncavallo",
        "date": "Premiered 1892",
        "meta": "Opera",
        "detail": "The clown Canio sings Vesti la giubba before tragedy strikes on stage."
      }
    ]
  },
  {
    "id": "mythology",
    "name": "Mythology",
    "subtitle": "Figure → role and story",
    "category": 3,
    "entries": [
      {
        "id": "myth-1",
        "front": "Zeus",
        "answer": "King of the Greek gods, god of the sky and thunder",
        "date": "Greek",
        "meta": "Mythology",
        "detail": "He rules from Mount Olympus and hurls lightning bolts."
      },
      {
        "id": "myth-2",
        "front": "Hera",
        "answer": "Queen of the Greek gods, goddess of marriage",
        "date": "Greek",
        "meta": "Mythology",
        "detail": "She is the wife of Zeus and is often jealous of his affairs."
      },
      {
        "id": "myth-3",
        "front": "Poseidon",
        "answer": "Greek god of the sea",
        "date": "Greek",
        "meta": "Mythology",
        "detail": "He carries a trident and is blamed for earthquakes and storms at sea."
      },
      {
        "id": "myth-4",
        "front": "Hades",
        "answer": "Greek god of the underworld",
        "date": "Greek",
        "meta": "Mythology",
        "detail": "He rules the realm of the dead and abducted Persephone."
      },
      {
        "id": "myth-5",
        "front": "Athena",
        "answer": "Greek goddess of wisdom and war strategy",
        "date": "Greek",
        "meta": "Mythology",
        "detail": "She was born fully grown from the head of Zeus."
      },
      {
        "id": "myth-6",
        "front": "Apollo",
        "answer": "Greek god of the sun, music and prophecy",
        "date": "Greek",
        "meta": "Mythology",
        "detail": "His oracle at Delphi was the most famous in Greece."
      },
      {
        "id": "myth-7",
        "front": "Artemis",
        "answer": "Greek goddess of the hunt and the moon",
        "date": "Greek",
        "meta": "Mythology",
        "detail": "She is the twin sister of Apollo and carries a bow."
      },
      {
        "id": "myth-8",
        "front": "Ares",
        "answer": "Greek god of war",
        "date": "Greek",
        "meta": "Mythology",
        "detail": "Unlike Athena, he represents the violence and chaos of battle."
      },
      {
        "id": "myth-9",
        "front": "Aphrodite",
        "answer": "Greek goddess of love and beauty",
        "date": "Greek",
        "meta": "Mythology",
        "detail": "In one famous myth she was born from the sea foam."
      },
      {
        "id": "myth-10",
        "front": "Hephaestus",
        "answer": "Greek god of fire and the forge",
        "date": "Greek",
        "meta": "Mythology",
        "detail": "He makes the weapons and armour of the gods."
      },
      {
        "id": "myth-11",
        "front": "Hermes",
        "answer": "Messenger of the Greek gods, god of travelers and thieves",
        "date": "Greek",
        "meta": "Mythology",
        "detail": "He wears winged sandals and carries the caduceus staff."
      },
      {
        "id": "myth-12",
        "front": "Dionysus",
        "answer": "Greek god of wine and theatre",
        "date": "Greek",
        "meta": "Mythology",
        "detail": "His followers held wild festivals in his honour."
      },
      {
        "id": "myth-13",
        "front": "Demeter",
        "answer": "Greek goddess of the harvest",
        "date": "Greek",
        "meta": "Mythology",
        "detail": "The seasons are explained by her grief when Persephone is in the underworld."
      },
      {
        "id": "myth-14",
        "front": "Persephone",
        "answer": "Queen of the underworld and goddess of spring",
        "date": "Greek",
        "meta": "Mythology",
        "detail": "She spends part of each year with Hades and part with her mother Demeter."
      },
      {
        "id": "myth-15",
        "front": "Hestia",
        "answer": "Greek goddess of the hearth",
        "date": "Greek",
        "meta": "Mythology",
        "detail": "She tended the sacred fire on Mount Olympus."
      },
      {
        "id": "myth-16",
        "front": "Hercules",
        "answer": "Hero who performed the Twelve Labors",
        "date": "Greek",
        "meta": "Mythology",
        "detail": "His labors included slaying the Nemean lion and the Hydra."
      },
      {
        "id": "myth-17",
        "front": "Perseus",
        "answer": "Hero who slew Medusa",
        "date": "Greek",
        "meta": "Mythology",
        "detail": "He used a mirrored shield to avoid looking directly at Medusa."
      },
      {
        "id": "myth-18",
        "front": "Achilles",
        "answer": "Greatest Greek warrior of the Trojan War",
        "date": "Greek",
        "meta": "Mythology",
        "detail": "His only vulnerable spot was his heel."
      },
      {
        "id": "myth-19",
        "front": "Odysseus",
        "answer": "Hero of the Odyssey, famed for cunning",
        "date": "Greek",
        "meta": "Mythology",
        "detail": "He devised the Trojan Horse and took ten years to sail home."
      },
      {
        "id": "myth-20",
        "front": "Medusa",
        "answer": "Gorgon whose gaze turned men to stone",
        "date": "Greek",
        "meta": "Mythology",
        "detail": "She had snakes for hair and was beheaded by Perseus."
      },
      {
        "id": "myth-21",
        "front": "Odin",
        "answer": "Chief of the Norse gods, god of wisdom and war",
        "date": "Norse",
        "meta": "Mythology",
        "detail": "He gave up one eye in exchange for wisdom."
      },
      {
        "id": "myth-22",
        "front": "Thor",
        "answer": "Norse god of thunder",
        "date": "Norse",
        "meta": "Mythology",
        "detail": "He wields the hammer Mjölnir and protects gods and humans."
      },
      {
        "id": "myth-23",
        "front": "Loki",
        "answer": "Norse trickster god",
        "date": "Norse",
        "meta": "Mythology",
        "detail": "He is a shapeshifter who both helps and troubles the gods."
      },
      {
        "id": "myth-24",
        "front": "Freyja",
        "answer": "Norse goddess of love",
        "date": "Norse",
        "meta": "Mythology",
        "detail": "She rides a chariot pulled by two cats."
      },
      {
        "id": "myth-25",
        "front": "Baldr",
        "answer": "Norse god of light",
        "date": "Norse",
        "meta": "Mythology",
        "detail": "He was killed by a dart of mistletoe, the one thing that could harm him."
      },
      {
        "id": "myth-26",
        "front": "Heimdall",
        "answer": "Watchman of the Norse gods",
        "date": "Norse",
        "meta": "Mythology",
        "detail": "He guards the Bifröst, the rainbow bridge to Asgard."
      },
      {
        "id": "myth-27",
        "front": "Tyr",
        "answer": "Norse god of war",
        "date": "Norse",
        "meta": "Mythology",
        "detail": "He lost a hand to the giant wolf Fenrir."
      },
      {
        "id": "myth-28",
        "front": "Frigg",
        "answer": "Wife of Odin, Norse goddess of marriage",
        "date": "Norse",
        "meta": "Mythology",
        "detail": "She tried to protect Baldr by making all things swear not to harm him."
      },
      {
        "id": "myth-29",
        "front": "Hel",
        "answer": "Ruler of the Norse dead",
        "date": "Norse",
        "meta": "Mythology",
        "detail": "She rules the realm of those who did not die in battle."
      },
      {
        "id": "myth-30",
        "front": "Fenrir",
        "answer": "Giant wolf fated to kill Odin",
        "date": "Norse",
        "meta": "Mythology",
        "detail": "The gods bound him with a magical chain he could not break."
      },
      {
        "id": "myth-31",
        "front": "Jörmungandr",
        "answer": "The world serpent",
        "date": "Norse",
        "meta": "Mythology",
        "detail": "He encircles the world and bites his own tail."
      },
      {
        "id": "myth-32",
        "front": "Valkyries",
        "answer": "Maidens who choose the slain for Valhalla",
        "date": "Norse",
        "meta": "Mythology",
        "detail": "They bring chosen fallen warriors to Odin's hall, Valhalla."
      }
    ]
  },
  {
    "id": "religions",
    "name": "World Religions",
    "subtitle": "Religion → core facts",
    "category": 1,
    "entries": [
      {
        "id": "religion-1",
        "front": "Christianity — its central figure",
        "answer": "Jesus of Nazareth",
        "date": "Christianity",
        "meta": "World religions",
        "detail": "Christians believe Jesus is the Son of God and the savior of humanity."
      },
      {
        "id": "religion-2",
        "front": "Christianity — its sacred texts",
        "answer": "The Bible",
        "date": "Christianity",
        "meta": "World religions",
        "detail": "The Bible consists of the Old Testament and the New Testament."
      },
      {
        "id": "religion-3",
        "front": "Christianity — its largest branch by membership",
        "answer": "Roman Catholicism",
        "date": "Christianity",
        "meta": "World religions",
        "detail": "Roman Catholicism is led by the pope, based in Vatican City."
      },
      {
        "id": "religion-4",
        "front": "Christianity — the holiday marking the birth of Jesus",
        "answer": "Christmas",
        "date": "Christianity",
        "meta": "World religions",
        "detail": "Christians celebrate Christmas on December 25 in most traditions."
      },
      {
        "id": "religion-5",
        "front": "Christianity — the holiday marking the resurrection of Jesus",
        "answer": "Easter",
        "date": "Christianity",
        "meta": "World religions",
        "detail": "Christians believe Easter commemorates the resurrection of Jesus after his crucifixion."
      },
      {
        "id": "religion-6",
        "front": "Christianity — its central symbol",
        "answer": "The cross",
        "date": "Christianity",
        "meta": "World religions",
        "detail": "The cross refers to the crucifixion of Jesus."
      },
      {
        "id": "religion-7",
        "front": "Islam — the holy book",
        "answer": "The Quran",
        "date": "Islam",
        "meta": "World religions",
        "detail": "Muslims believe the Quran was revealed to the Prophet Muhammad."
      },
      {
        "id": "religion-8",
        "front": "Islam — its prophet",
        "answer": "Muhammad",
        "date": "Islam",
        "meta": "World religions",
        "detail": "Muslims regard Muhammad as the final prophet in Islam."
      },
      {
        "id": "religion-9",
        "front": "Islam — its place of worship",
        "answer": "A mosque",
        "date": "Islam",
        "meta": "World religions",
        "detail": "Muslims gather at a mosque for prayer and community worship."
      },
      {
        "id": "religion-10",
        "front": "Islam — its holy month of fasting",
        "answer": "Ramadan",
        "date": "Islam",
        "meta": "World religions",
        "detail": "During Ramadan, many Muslims fast from dawn to sunset."
      },
      {
        "id": "religion-11",
        "front": "Islam — the pilgrimage to Mecca",
        "answer": "The Hajj",
        "date": "Islam",
        "meta": "World religions",
        "detail": "Muslims who are able are expected to make the Hajj pilgrimage to Mecca once in a lifetime."
      },
      {
        "id": "religion-12",
        "front": "Judaism — its sacred text (first five books of the Hebrew Bible)",
        "answer": "The Torah",
        "date": "Judaism",
        "meta": "World religions",
        "detail": "The Torah consists of Genesis, Exodus, Leviticus, Numbers, and Deuteronomy."
      },
      {
        "id": "religion-13",
        "front": "Judaism — its weekly day of rest",
        "answer": "Shabbat (the Sabbath)",
        "date": "Judaism",
        "meta": "World religions",
        "detail": "Shabbat is observed from Friday sunset to Saturday night."
      },
      {
        "id": "religion-14",
        "front": "Judaism — its New Year holiday",
        "answer": "Rosh Hashanah",
        "date": "Judaism",
        "meta": "World religions",
        "detail": "Rosh Hashanah marks the start of the Jewish High Holy Days."
      },
      {
        "id": "religion-15",
        "front": "Judaism — its Day of Atonement",
        "answer": "Yom Kippur",
        "date": "Judaism",
        "meta": "World religions",
        "detail": "Yom Kippur is observed with fasting and prayer."
      },
      {
        "id": "religion-16",
        "front": "Judaism — its place of worship",
        "answer": "A synagogue",
        "date": "Judaism",
        "meta": "World religions",
        "detail": "Jewish congregations gather at a synagogue for prayer and study."
      },
      {
        "id": "religion-17",
        "front": "Hinduism — its ancient sacred texts",
        "answer": "The Vedas",
        "date": "Hinduism",
        "meta": "World religions",
        "detail": "The Vedas are a large body of ancient Sanskrit texts."
      },
      {
        "id": "religion-18",
        "front": "Hinduism — the festival of lights",
        "answer": "Diwali",
        "date": "Hinduism",
        "meta": "World religions",
        "detail": "Hindus celebrate Diwali with lamps, candles, and fireworks."
      },
      {
        "id": "religion-19",
        "front": "Hinduism — its sacred river",
        "answer": "The Ganges",
        "date": "Hinduism",
        "meta": "World religions",
        "detail": "Many Hindus regard the Ganges River as sacred."
      },
      {
        "id": "religion-20",
        "front": "Hinduism — the cycle of rebirth",
        "answer": "Samsara",
        "date": "Hinduism",
        "meta": "World religions",
        "detail": "Hindu teaching describes samsara as the cycle of birth, death, and rebirth."
      },
      {
        "id": "religion-21",
        "front": "Hinduism — its place of worship",
        "answer": "A mandir (temple)",
        "date": "Hinduism",
        "meta": "World religions",
        "detail": "Hindus worship at a mandir, which houses images of deities."
      },
      {
        "id": "religion-22",
        "front": "Buddhism — its founder",
        "answer": "Siddhartha Gautama (the Buddha)",
        "date": "Buddhism",
        "meta": "World religions",
        "detail": "Siddhartha Gautama is known as the Buddha, meaning awakened one."
      },
      {
        "id": "religion-23",
        "front": "Buddhism — the goal of practice",
        "answer": "Enlightenment (nirvana)",
        "date": "Buddhism",
        "meta": "World religions",
        "detail": "Buddhists seek enlightenment, described as release from the cycle of rebirth."
      },
      {
        "id": "religion-24",
        "front": "Buddhism — among its earliest sacred texts",
        "answer": "The Tripitaka (Pali Canon)",
        "date": "Buddhism",
        "meta": "World religions",
        "detail": "The Tripitaka is a collection of early Buddhist scriptures."
      },
      {
        "id": "religion-25",
        "front": "Buddhism — the holiday marking the Buddha’s birth and enlightenment",
        "answer": "Vesak",
        "date": "Buddhism",
        "meta": "World religions",
        "detail": "Buddhists celebrate Vesak to commemorate the birth, enlightenment, and death of the Buddha."
      },
      {
        "id": "religion-26",
        "front": "Buddhism — the Four Noble Truths concern",
        "answer": "Suffering (dukkha)",
        "date": "Buddhism",
        "meta": "World religions",
        "detail": "The Four Noble Truths describe suffering and the path to end it."
      },
      {
        "id": "religion-27",
        "front": "Sikhism — its founder",
        "answer": "Guru Nanak",
        "date": "Sikhism",
        "meta": "World religions",
        "detail": "Guru Nanak was the first of the ten Sikh Gurus."
      },
      {
        "id": "religion-28",
        "front": "Sikhism — its holy book",
        "answer": "The Guru Granth Sahib",
        "date": "Sikhism",
        "meta": "World religions",
        "detail": "Sikhs regard the Guru Granth Sahib as their eternal Guru."
      },
      {
        "id": "religion-29",
        "front": "Jainism — its central principle of nonviolence",
        "answer": "Ahimsa",
        "date": "Jainism",
        "meta": "World religions",
        "detail": "Jains practice ahimsa, nonviolence toward all living beings."
      },
      {
        "id": "religion-30",
        "front": "Taoism — its foundational text",
        "answer": "The Tao Te Ching",
        "date": "Taoism",
        "meta": "World religions",
        "detail": "The Tao Te Ching is attributed to Laozi."
      }
    ]
  },
  {
    "id": "state-capitals",
    "name": "State Capitals",
    "subtitle": "State → capital",
    "category": 0,
    "entries": [
      {
        "id": "state-capital-1",
        "front": "Alabama",
        "answer": "Montgomery",
        "date": "Capital city",
        "meta": "Geography",
        "detail": "Montgomery is the capital of Alabama."
      },
      {
        "id": "state-capital-2",
        "front": "Alaska",
        "answer": "Juneau",
        "date": "Capital city",
        "meta": "Geography",
        "detail": "Juneau is the capital of Alaska."
      },
      {
        "id": "state-capital-3",
        "front": "Arizona",
        "answer": "Phoenix",
        "date": "Capital city",
        "meta": "Geography",
        "detail": "Phoenix is the capital of Arizona."
      },
      {
        "id": "state-capital-4",
        "front": "Arkansas",
        "answer": "Little Rock",
        "date": "Capital city",
        "meta": "Geography",
        "detail": "Little Rock is the capital of Arkansas."
      },
      {
        "id": "state-capital-5",
        "front": "California",
        "answer": "Sacramento",
        "date": "Capital city",
        "meta": "Geography",
        "detail": "Sacramento is the capital of California."
      },
      {
        "id": "state-capital-6",
        "front": "Colorado",
        "answer": "Denver",
        "date": "Capital city",
        "meta": "Geography",
        "detail": "Denver is the capital of Colorado."
      },
      {
        "id": "state-capital-7",
        "front": "Connecticut",
        "answer": "Hartford",
        "date": "Capital city",
        "meta": "Geography",
        "detail": "Hartford is the capital of Connecticut."
      },
      {
        "id": "state-capital-8",
        "front": "Delaware",
        "answer": "Dover",
        "date": "Capital city",
        "meta": "Geography",
        "detail": "Dover is the capital of Delaware."
      },
      {
        "id": "state-capital-9",
        "front": "Florida",
        "answer": "Tallahassee",
        "date": "Capital city",
        "meta": "Geography",
        "detail": "Tallahassee is the capital of Florida."
      },
      {
        "id": "state-capital-10",
        "front": "Georgia",
        "answer": "Atlanta",
        "date": "Capital city",
        "meta": "Geography",
        "detail": "Atlanta is the capital of Georgia."
      },
      {
        "id": "state-capital-11",
        "front": "Hawaii",
        "answer": "Honolulu",
        "date": "Capital city",
        "meta": "Geography",
        "detail": "Honolulu is the capital of Hawaii."
      },
      {
        "id": "state-capital-12",
        "front": "Idaho",
        "answer": "Boise",
        "date": "Capital city",
        "meta": "Geography",
        "detail": "Boise is the capital of Idaho."
      },
      {
        "id": "state-capital-13",
        "front": "Illinois",
        "answer": "Springfield",
        "date": "Capital city",
        "meta": "Geography",
        "detail": "Springfield is the capital of Illinois."
      },
      {
        "id": "state-capital-14",
        "front": "Indiana",
        "answer": "Indianapolis",
        "date": "Capital city",
        "meta": "Geography",
        "detail": "Indianapolis is the capital of Indiana."
      },
      {
        "id": "state-capital-15",
        "front": "Iowa",
        "answer": "Des Moines",
        "date": "Capital city",
        "meta": "Geography",
        "detail": "Des Moines is the capital of Iowa."
      },
      {
        "id": "state-capital-16",
        "front": "Kansas",
        "answer": "Topeka",
        "date": "Capital city",
        "meta": "Geography",
        "detail": "Topeka is the capital of Kansas."
      },
      {
        "id": "state-capital-17",
        "front": "Kentucky",
        "answer": "Frankfort",
        "date": "Capital city",
        "meta": "Geography",
        "detail": "Frankfort is the capital of Kentucky."
      },
      {
        "id": "state-capital-18",
        "front": "Louisiana",
        "answer": "Baton Rouge",
        "date": "Capital city",
        "meta": "Geography",
        "detail": "Baton Rouge is the capital of Louisiana."
      },
      {
        "id": "state-capital-19",
        "front": "Maine",
        "answer": "Augusta",
        "date": "Capital city",
        "meta": "Geography",
        "detail": "Augusta is the capital of Maine."
      },
      {
        "id": "state-capital-20",
        "front": "Maryland",
        "answer": "Annapolis",
        "date": "Capital city",
        "meta": "Geography",
        "detail": "Annapolis is the capital of Maryland."
      },
      {
        "id": "state-capital-21",
        "front": "Massachusetts",
        "answer": "Boston",
        "date": "Capital city",
        "meta": "Geography",
        "detail": "Boston is the capital of Massachusetts."
      },
      {
        "id": "state-capital-22",
        "front": "Michigan",
        "answer": "Lansing",
        "date": "Capital city",
        "meta": "Geography",
        "detail": "Lansing is the capital of Michigan."
      },
      {
        "id": "state-capital-23",
        "front": "Minnesota",
        "answer": "Saint Paul",
        "date": "Capital city",
        "meta": "Geography",
        "detail": "Saint Paul is the capital of Minnesota."
      },
      {
        "id": "state-capital-24",
        "front": "Mississippi",
        "answer": "Jackson",
        "date": "Capital city",
        "meta": "Geography",
        "detail": "Jackson is the capital of Mississippi."
      },
      {
        "id": "state-capital-25",
        "front": "Missouri",
        "answer": "Jefferson City",
        "date": "Capital city",
        "meta": "Geography",
        "detail": "Jefferson City is the capital of Missouri."
      },
      {
        "id": "state-capital-26",
        "front": "Montana",
        "answer": "Helena",
        "date": "Capital city",
        "meta": "Geography",
        "detail": "Helena is the capital of Montana."
      },
      {
        "id": "state-capital-27",
        "front": "Nebraska",
        "answer": "Lincoln",
        "date": "Capital city",
        "meta": "Geography",
        "detail": "Lincoln is the capital of Nebraska."
      },
      {
        "id": "state-capital-28",
        "front": "Nevada",
        "answer": "Carson City",
        "date": "Capital city",
        "meta": "Geography",
        "detail": "Carson City is the capital of Nevada."
      },
      {
        "id": "state-capital-29",
        "front": "New Hampshire",
        "answer": "Concord",
        "date": "Capital city",
        "meta": "Geography",
        "detail": "Concord is the capital of New Hampshire."
      },
      {
        "id": "state-capital-30",
        "front": "New Jersey",
        "answer": "Trenton",
        "date": "Capital city",
        "meta": "Geography",
        "detail": "Trenton is the capital of New Jersey."
      },
      {
        "id": "state-capital-31",
        "front": "New Mexico",
        "answer": "Santa Fe",
        "date": "Capital city",
        "meta": "Geography",
        "detail": "Santa Fe is the capital of New Mexico."
      },
      {
        "id": "state-capital-32",
        "front": "New York",
        "answer": "Albany",
        "date": "Capital city",
        "meta": "Geography",
        "detail": "Albany is the capital of New York."
      },
      {
        "id": "state-capital-33",
        "front": "North Carolina",
        "answer": "Raleigh",
        "date": "Capital city",
        "meta": "Geography",
        "detail": "Raleigh is the capital of North Carolina."
      },
      {
        "id": "state-capital-34",
        "front": "North Dakota",
        "answer": "Bismarck",
        "date": "Capital city",
        "meta": "Geography",
        "detail": "Bismarck is the capital of North Dakota."
      },
      {
        "id": "state-capital-35",
        "front": "Ohio",
        "answer": "Columbus",
        "date": "Capital city",
        "meta": "Geography",
        "detail": "Columbus is the capital of Ohio."
      },
      {
        "id": "state-capital-36",
        "front": "Oklahoma",
        "answer": "Oklahoma City",
        "date": "Capital city",
        "meta": "Geography",
        "detail": "Oklahoma City is the capital of Oklahoma."
      },
      {
        "id": "state-capital-37",
        "front": "Oregon",
        "answer": "Salem",
        "date": "Capital city",
        "meta": "Geography",
        "detail": "Salem is the capital of Oregon."
      },
      {
        "id": "state-capital-38",
        "front": "Pennsylvania",
        "answer": "Harrisburg",
        "date": "Capital city",
        "meta": "Geography",
        "detail": "Harrisburg is the capital of Pennsylvania."
      },
      {
        "id": "state-capital-39",
        "front": "Rhode Island",
        "answer": "Providence",
        "date": "Capital city",
        "meta": "Geography",
        "detail": "Providence is the capital of Rhode Island."
      },
      {
        "id": "state-capital-40",
        "front": "South Carolina",
        "answer": "Columbia",
        "date": "Capital city",
        "meta": "Geography",
        "detail": "Columbia is the capital of South Carolina."
      },
      {
        "id": "state-capital-41",
        "front": "South Dakota",
        "answer": "Pierre",
        "date": "Capital city",
        "meta": "Geography",
        "detail": "Pierre is the capital of South Dakota."
      },
      {
        "id": "state-capital-42",
        "front": "Tennessee",
        "answer": "Nashville",
        "date": "Capital city",
        "meta": "Geography",
        "detail": "Nashville is the capital of Tennessee."
      },
      {
        "id": "state-capital-43",
        "front": "Texas",
        "answer": "Austin",
        "date": "Capital city",
        "meta": "Geography",
        "detail": "Austin is the capital of Texas."
      },
      {
        "id": "state-capital-44",
        "front": "Utah",
        "answer": "Salt Lake City",
        "date": "Capital city",
        "meta": "Geography",
        "detail": "Salt Lake City is the capital of Utah."
      },
      {
        "id": "state-capital-45",
        "front": "Vermont",
        "answer": "Montpelier",
        "date": "Capital city",
        "meta": "Geography",
        "detail": "Montpelier is the capital of Vermont."
      },
      {
        "id": "state-capital-46",
        "front": "Virginia",
        "answer": "Richmond",
        "date": "Capital city",
        "meta": "Geography",
        "detail": "Richmond is the capital of Virginia."
      },
      {
        "id": "state-capital-47",
        "front": "Washington",
        "answer": "Olympia",
        "date": "Capital city",
        "meta": "Geography",
        "detail": "Olympia is the capital of Washington."
      },
      {
        "id": "state-capital-48",
        "front": "West Virginia",
        "answer": "Charleston",
        "date": "Capital city",
        "meta": "Geography",
        "detail": "Charleston is the capital of West Virginia."
      },
      {
        "id": "state-capital-49",
        "front": "Wisconsin",
        "answer": "Madison",
        "date": "Capital city",
        "meta": "Geography",
        "detail": "Madison is the capital of Wisconsin."
      },
      {
        "id": "state-capital-50",
        "front": "Wyoming",
        "answer": "Cheyenne",
        "date": "Capital city",
        "meta": "Geography",
        "detail": "Cheyenne is the capital of Wyoming."
      }
    ]
  },
  {
    "id": "word-origins",
    "name": "Word Origins",
    "subtitle": "Word → origin",
    "category": 3,
    "entries": [
      {
        "id": "word-origin-1",
        "front": "Salary",
        "answer": "Latin salarium — stipend, said to be 'salt-money,' from sal (salt)",
        "date": "Word origin",
        "meta": "Words",
        "detail": "Latin salarium — stipend, said to be 'salt-money,' from sal (salt)"
      },
      {
        "id": "word-origin-2",
        "front": "Muscle",
        "answer": "Latin musculus — 'little mouse,' diminutive of mus (mouse)",
        "date": "Word origin",
        "meta": "Words",
        "detail": "Latin musculus — 'little mouse,' diminutive of mus (mouse)"
      },
      {
        "id": "word-origin-3",
        "front": "Disaster",
        "answer": "Italian disastro — 'ill-starred,' dis- (bad) + astro (star)",
        "date": "Word origin",
        "meta": "Words",
        "detail": "Italian disastro — 'ill-starred,' dis- (bad) + astro (star)"
      },
      {
        "id": "word-origin-4",
        "front": "Trivia",
        "answer": "Latin trivia — plural of trivium, 'place where three roads meet'",
        "date": "Word origin",
        "meta": "Words",
        "detail": "Latin trivia — plural of trivium, 'place where three roads meet'"
      },
      {
        "id": "word-origin-5",
        "front": "Clue",
        "answer": "Variant of clew — 'ball of thread'; Ariadne's thread guided Theseus",
        "date": "Word origin",
        "meta": "Words",
        "detail": "Variant of clew — 'ball of thread'; Ariadne's thread guided Theseus"
      },
      {
        "id": "word-origin-6",
        "front": "Lord",
        "answer": "Old English hlafweard — 'loaf-guardian,' hlaf (bread) + weard (keeper)",
        "date": "Word origin",
        "meta": "Words",
        "detail": "Old English hlafweard — 'loaf-guardian,' hlaf (bread) + weard (keeper)"
      },
      {
        "id": "word-origin-7",
        "front": "Companion",
        "answer": "Late Latin companio — 'bread fellow,' com (with) + panis (bread)",
        "date": "Word origin",
        "meta": "Words",
        "detail": "Late Latin companio — 'bread fellow,' com (with) + panis (bread)"
      },
      {
        "id": "word-origin-8",
        "front": "Panic",
        "answer": "Greek panikon — 'of Pan'; panikon deima, 'panic fright' from god Pan",
        "date": "Word origin",
        "meta": "Words",
        "detail": "Greek panikon — 'of Pan'; panikon deima, 'panic fright' from god Pan"
      },
      {
        "id": "word-origin-9",
        "front": "Tantalize",
        "answer": "From Tantalus — Greek myth king teased by receding food and water",
        "date": "Word origin",
        "meta": "Words",
        "detail": "From Tantalus — Greek myth king teased by receding food and water"
      },
      {
        "id": "word-origin-10",
        "front": "Siren",
        "answer": "Greek Seiren — sea nymph whose song lured sailors to destruction",
        "date": "Word origin",
        "meta": "Words",
        "detail": "Greek Seiren — sea nymph whose song lured sailors to destruction"
      },
      {
        "id": "word-origin-11",
        "front": "Atlas",
        "answer": "Greek Atlas — Titan upholding heaven; pictured on Mercator's map book",
        "date": "Word origin",
        "meta": "Words",
        "detail": "Greek Atlas — Titan upholding heaven; pictured on Mercator's map book"
      },
      {
        "id": "word-origin-12",
        "front": "Cereal",
        "answer": "Latin Cerealis — 'of Ceres,' Italic goddess of agriculture / grain",
        "date": "Word origin",
        "meta": "Words",
        "detail": "Latin Cerealis — 'of Ceres,' Italic goddess of agriculture / grain"
      },
      {
        "id": "word-origin-13",
        "front": "Tragedy",
        "answer": "Greek tragodia — apparently 'goat song,' tragos (goat) + oide (song)",
        "date": "Word origin",
        "meta": "Words",
        "detail": "Greek tragodia — apparently 'goat song,' tragos (goat) + oide (song)"
      },
      {
        "id": "word-origin-14",
        "front": "Sarcasm",
        "answer": "Greek sarkasmos — sneer, from sarkazein, lit. 'strip flesh,' sarx (flesh)",
        "date": "Word origin",
        "meta": "Words",
        "detail": "Greek sarkasmos — sneer, from sarkazein, lit. 'strip flesh,' sarx (flesh)"
      },
      {
        "id": "word-origin-15",
        "front": "School",
        "answer": "Greek skhole — 'leisure, spare time,' later learned discussion / school",
        "date": "Word origin",
        "meta": "Words",
        "detail": "Greek skhole — 'leisure, spare time,' later learned discussion / school"
      },
      {
        "id": "word-origin-16",
        "front": "Gymnasium",
        "answer": "Greek gymnasion — place to 'train naked,' from gymnos (naked)",
        "date": "Word origin",
        "meta": "Words",
        "detail": "Greek gymnasion — place to 'train naked,' from gymnos (naked)"
      },
      {
        "id": "word-origin-17",
        "front": "Galaxy",
        "answer": "Greek galaxias kyklos — 'milky circle,' from gala (milk)",
        "date": "Word origin",
        "meta": "Words",
        "detail": "Greek galaxias kyklos — 'milky circle,' from gala (milk)"
      },
      {
        "id": "word-origin-18",
        "front": "Amethyst",
        "answer": "Greek amethystos — 'not drunken,' a- (not) + methyskein (make drunk)",
        "date": "Word origin",
        "meta": "Words",
        "detail": "Greek amethystos — 'not drunken,' a- (not) + methyskein (make drunk)"
      },
      {
        "id": "word-origin-19",
        "front": "January",
        "answer": "Latin Ianuarius (mensis) — '(month) of Janus,' god of beginnings",
        "date": "Word origin",
        "meta": "Words",
        "detail": "Latin Ianuarius (mensis) — '(month) of Janus,' god of beginnings"
      },
      {
        "id": "word-origin-20",
        "front": "March",
        "answer": "Latin Martius (mensis) — '(month) of Mars,' Roman god of war",
        "date": "Word origin",
        "meta": "Words",
        "detail": "Latin Martius (mensis) — '(month) of Mars,' Roman god of war"
      },
      {
        "id": "word-origin-21",
        "front": "July",
        "answer": "Latin Iulius — renamed for Julius Caesar; formerly Quintilis, 'fifth'",
        "date": "Word origin",
        "meta": "Words",
        "detail": "Latin Iulius — renamed for Julius Caesar; formerly Quintilis, 'fifth'"
      },
      {
        "id": "word-origin-22",
        "front": "August",
        "answer": "Latin Augustus (mensis) — renamed from Sextilis 'sixth' for Augustus Caesar",
        "date": "Word origin",
        "meta": "Words",
        "detail": "Latin Augustus (mensis) — renamed from Sextilis 'sixth' for Augustus Caesar"
      },
      {
        "id": "word-origin-23",
        "front": "September",
        "answer": "Latin September — from septem 'seven'; 7th month of old Roman calendar",
        "date": "Word origin",
        "meta": "Words",
        "detail": "Latin September — from septem 'seven'; 7th month of old Roman calendar"
      },
      {
        "id": "word-origin-24",
        "front": "Wednesday",
        "answer": "Old English wodnesdæg — 'Woden's day' (Woden = Odin)",
        "date": "Word origin",
        "meta": "Words",
        "detail": "Old English wodnesdæg — 'Woden's day' (Woden = Odin)"
      },
      {
        "id": "word-origin-25",
        "front": "Thursday",
        "answer": "Old English thunresdæg — 'Thor's day,' calque of Latin 'Jupiter's day'",
        "date": "Word origin",
        "meta": "Words",
        "detail": "Old English thunresdæg — 'Thor's day,' calque of Latin 'Jupiter's day'"
      },
      {
        "id": "word-origin-26",
        "front": "Window",
        "answer": "Old Norse vindauga — 'wind-eye,' vindr (wind) + auga (eye)",
        "date": "Word origin",
        "meta": "Words",
        "detail": "Old Norse vindauga — 'wind-eye,' vindr (wind) + auga (eye)"
      },
      {
        "id": "word-origin-27",
        "front": "Berserk",
        "answer": "Old Norse berserkr — probably 'bear-shirt,' a warrior in a bearskin",
        "date": "Word origin",
        "meta": "Words",
        "detail": "Old Norse berserkr — probably 'bear-shirt,' a warrior in a bearskin"
      },
      {
        "id": "word-origin-28",
        "front": "Goodbye",
        "answer": "English godbwye — contraction of 'God be with ye'",
        "date": "Word origin",
        "meta": "Words",
        "detail": "English godbwye — contraction of 'God be with ye'"
      },
      {
        "id": "word-origin-29",
        "front": "Assassin",
        "answer": "Arabic hashishin — 'hashish users' (Crusades-era sect)",
        "date": "Word origin",
        "meta": "Words",
        "detail": "Arabic hashishin — 'hashish users' (Crusades-era sect)"
      },
      {
        "id": "word-origin-30",
        "front": "Alcohol",
        "answer": "Arabic al-kuhul — 'the kohl', fine powder for eyelids",
        "date": "Word origin",
        "meta": "Words",
        "detail": "Arabic al-kuhul — 'the kohl', fine powder for eyelids"
      },
      {
        "id": "word-origin-31",
        "front": "Algebra",
        "answer": "Arabic al-jabr — 'reunion of broken parts'",
        "date": "Word origin",
        "meta": "Words",
        "detail": "Arabic al-jabr — 'reunion of broken parts'"
      },
      {
        "id": "word-origin-32",
        "front": "Checkmate",
        "answer": "Persian shah mat — 'the king is helpless'",
        "date": "Word origin",
        "meta": "Words",
        "detail": "Persian shah mat — 'the king is helpless'"
      },
      {
        "id": "word-origin-33",
        "front": "Magazine",
        "answer": "Arabic makhazin — 'storehouses' (via Italian)",
        "date": "Word origin",
        "meta": "Words",
        "detail": "Arabic makhazin — 'storehouses' (via Italian)"
      },
      {
        "id": "word-origin-34",
        "front": "Arsenal",
        "answer": "Arabic dar as-sina'ah — 'house of manufacture'",
        "date": "Word origin",
        "meta": "Words",
        "detail": "Arabic dar as-sina'ah — 'house of manufacture'"
      },
      {
        "id": "word-origin-35",
        "front": "Safari",
        "answer": "Swahili, from Arabic safar — 'journey, expedition'",
        "date": "Word origin",
        "meta": "Words",
        "detail": "Swahili, from Arabic safar — 'journey, expedition'"
      },
      {
        "id": "word-origin-36",
        "front": "Zero",
        "answer": "Arabic sifr — 'empty, cipher', for Sanskrit sunya 'empty'",
        "date": "Word origin",
        "meta": "Words",
        "detail": "Arabic sifr — 'empty, cipher', for Sanskrit sunya 'empty'"
      },
      {
        "id": "word-origin-37",
        "front": "Zenith",
        "answer": "Arabic samt ar-ras — 'the way over the head'",
        "date": "Word origin",
        "meta": "Words",
        "detail": "Arabic samt ar-ras — 'the way over the head'"
      },
      {
        "id": "word-origin-38",
        "front": "Paradise",
        "answer": "Avestan pairidaeza — 'enclosure, park' (walled around)",
        "date": "Word origin",
        "meta": "Words",
        "detail": "Avestan pairidaeza — 'enclosure, park' (walled around)"
      },
      {
        "id": "word-origin-39",
        "front": "Sugar",
        "answer": "Sanskrit sharkara 'grit, ground sugar' via Persian/Arabic sukkar",
        "date": "Word origin",
        "meta": "Words",
        "detail": "Sanskrit sharkara 'grit, ground sugar' via Persian/Arabic sukkar"
      },
      {
        "id": "word-origin-40",
        "front": "Coffee",
        "answer": "Arabic qahwah via Turkish kahveh — 'coffee'",
        "date": "Word origin",
        "meta": "Words",
        "detail": "Arabic qahwah via Turkish kahveh — 'coffee'"
      },
      {
        "id": "word-origin-41",
        "front": "Tycoon",
        "answer": "Japanese taikun — 'great lord' (the shogun's title)",
        "date": "Word origin",
        "meta": "Words",
        "detail": "Japanese taikun — 'great lord' (the shogun's title)"
      },
      {
        "id": "word-origin-42",
        "front": "Shampoo",
        "answer": "Hindi champo — 'press! knead!' (originally a massage)",
        "date": "Word origin",
        "meta": "Words",
        "detail": "Hindi champo — 'press! knead!' (originally a massage)"
      },
      {
        "id": "word-origin-43",
        "front": "Jungle",
        "answer": "Hindi jangal — 'wasteland, forest', from Sanskrit 'arid'",
        "date": "Word origin",
        "meta": "Words",
        "detail": "Hindi jangal — 'wasteland, forest', from Sanskrit 'arid'"
      },
      {
        "id": "word-origin-44",
        "front": "Orange",
        "answer": "Arabic naranj, from Persian/Sanskrit naranga — 'orange tree'",
        "date": "Word origin",
        "meta": "Words",
        "detail": "Arabic naranj, from Persian/Sanskrit naranga — 'orange tree'"
      },
      {
        "id": "word-origin-45",
        "front": "Quarantine",
        "answer": "Italian quaranta giorni — 'forty days' (Venice held ships 40 days, from 1377)",
        "date": "Word origin",
        "meta": "Words",
        "detail": "Italian quaranta giorni — 'forty days' (Venice held ships 40 days, from 1377)"
      },
      {
        "id": "word-origin-46",
        "front": "Malaria",
        "answer": "Italian mal'aria — 'bad air' (the marsh air once blamed for the fever)",
        "date": "Word origin",
        "meta": "Words",
        "detail": "Italian mal'aria — 'bad air' (the marsh air once blamed for the fever)"
      },
      {
        "id": "word-origin-47",
        "front": "Influenza",
        "answer": "Italian influenza — 'influence' (of the stars), Medieval Latin influentia",
        "date": "Word origin",
        "meta": "Words",
        "detail": "Italian influenza — 'influence' (of the stars), Medieval Latin influentia"
      },
      {
        "id": "word-origin-48",
        "front": "Candidate",
        "answer": "Latin candidatus — 'white-robed' (Roman office-seekers wore white togas)",
        "date": "Word origin",
        "meta": "Words",
        "detail": "Latin candidatus — 'white-robed' (Roman office-seekers wore white togas)"
      },
      {
        "id": "word-origin-49",
        "front": "Mentor",
        "answer": "Greek Mentor — Odysseus's friend, adviser to Telemachus in the Odyssey",
        "date": "Word origin",
        "meta": "Words",
        "detail": "Greek Mentor — Odysseus's friend, adviser to Telemachus in the Odyssey"
      },
      {
        "id": "word-origin-50",
        "front": "Hypocrite",
        "answer": "Greek hypokrites — 'stage actor; pretender, dissembler'",
        "date": "Word origin",
        "meta": "Words",
        "detail": "Greek hypokrites — 'stage actor; pretender, dissembler'"
      },
      {
        "id": "word-origin-51",
        "front": "Cynic",
        "answer": "Greek kynikos — 'dog-like,' from kyon 'dog' (Diogenes' sect)",
        "date": "Word origin",
        "meta": "Words",
        "detail": "Greek kynikos — 'dog-like,' from kyon 'dog' (Diogenes' sect)"
      },
      {
        "id": "word-origin-52",
        "front": "Stoic",
        "answer": "Greek stoikos — from stoa 'porch'; Zeno taught at the Painted Porch",
        "date": "Word origin",
        "meta": "Words",
        "detail": "Greek stoikos — from stoa 'porch'; Zeno taught at the Painted Porch"
      },
      {
        "id": "word-origin-53",
        "front": "Volcano",
        "answer": "Italian vulcano — 'burning mountain,' from Vulcan, Roman god of fire",
        "date": "Word origin",
        "meta": "Words",
        "detail": "Italian vulcano — 'burning mountain,' from Vulcan, Roman god of fire"
      },
      {
        "id": "word-origin-54",
        "front": "Robot",
        "answer": "Czech robota — 'forced labor' (from Capek's 1920 play R.U.R.)",
        "date": "Word origin",
        "meta": "Words",
        "detail": "Czech robota — 'forced labor' (from Capek's 1920 play R.U.R.)"
      },
      {
        "id": "word-origin-55",
        "front": "Boycott",
        "answer": "Capt. Charles Boycott — Irish land agent ostracized in 1880 for refusing rent cuts",
        "date": "Word origin",
        "meta": "Words",
        "detail": "Capt. Charles Boycott — Irish land agent ostracized in 1880 for refusing rent cuts"
      },
      {
        "id": "word-origin-56",
        "front": "Sandwich",
        "answer": "John Montagu, 4th Earl of Sandwich — said to eat meat in bread at gaming table, 1762",
        "date": "Word origin",
        "meta": "Words",
        "detail": "John Montagu, 4th Earl of Sandwich — said to eat meat in bread at gaming table, 1762"
      },
      {
        "id": "word-origin-57",
        "front": "Silhouette",
        "answer": "Etienne de Silhouette — French finance minister, 1759; name mocked his petty economies",
        "date": "Word origin",
        "meta": "Words",
        "detail": "Etienne de Silhouette — French finance minister, 1759; name mocked his petty economies"
      },
      {
        "id": "word-origin-58",
        "front": "Mesmerize",
        "answer": "Franz Anton Mesmer — Austrian physician behind 'animal magnetism,' propounded 1778",
        "date": "Word origin",
        "meta": "Words",
        "detail": "Franz Anton Mesmer — Austrian physician behind 'animal magnetism,' propounded 1778"
      },
      {
        "id": "word-origin-59",
        "front": "Maverick",
        "answer": "Samuel A. Maverick — Texas rancher notoriously negligent in branding his calves, 1867",
        "date": "Word origin",
        "meta": "Words",
        "detail": "Samuel A. Maverick — Texas rancher notoriously negligent in branding his calves, 1867"
      },
      {
        "id": "word-origin-60",
        "front": "Sideburns",
        "answer": "Gen. Ambrose E. Burnside — Civil War general; his side-whiskers were first 'burnsides'",
        "date": "Word origin",
        "meta": "Words",
        "detail": "Gen. Ambrose E. Burnside — Civil War general; his side-whiskers were first 'burnsides'"
      },
      {
        "id": "word-origin-61",
        "front": "Diesel",
        "answer": "Rudolf Diesel — German mechanical engineer who designed this engine type, 1894",
        "date": "Word origin",
        "meta": "Words",
        "detail": "Rudolf Diesel — German mechanical engineer who designed this engine type, 1894"
      },
      {
        "id": "word-origin-62",
        "front": "Leotard",
        "answer": "Jules Leotard — French trapeze artist who performed in such a garment; word from 1881",
        "date": "Word origin",
        "meta": "Words",
        "detail": "Jules Leotard — French trapeze artist who performed in such a garment; word from 1881"
      },
      {
        "id": "word-origin-63",
        "front": "Saxophone",
        "answer": "Adolphe Sax — Belgian instrument maker who devised it c.1840, + Greek phone 'sound'",
        "date": "Word origin",
        "meta": "Words",
        "detail": "Adolphe Sax — Belgian instrument maker who devised it c.1840, + Greek phone 'sound'"
      },
      {
        "id": "word-origin-64",
        "front": "Jeans",
        "answer": "Genoa, Italy — short for 'jean fustian,' twilled cotton cloth of Genoa",
        "date": "Word origin",
        "meta": "Words",
        "detail": "Genoa, Italy — short for 'jean fustian,' twilled cotton cloth of Genoa"
      },
      {
        "id": "word-origin-65",
        "front": "Denim",
        "answer": "Nimes, France — from French serge de Nimes, 'serge from Nimes,' 1690s",
        "date": "Word origin",
        "meta": "Words",
        "detail": "Nimes, France — from French serge de Nimes, 'serge from Nimes,' 1690s"
      },
      {
        "id": "word-origin-66",
        "front": "Bikini",
        "answer": "Bikini Atoll — named for the 1946 U.S. A-bomb test there; swimsuit coined 1947",
        "date": "Word origin",
        "meta": "Words",
        "detail": "Bikini Atoll — named for the 1946 U.S. A-bomb test there; swimsuit coined 1947"
      },
      {
        "id": "word-origin-67",
        "front": "Canary",
        "answer": "Canary Islands — bird native there; Spanish canario, 'of the Canary Islands'",
        "date": "Word origin",
        "meta": "Words",
        "detail": "Canary Islands — bird native there; Spanish canario, 'of the Canary Islands'"
      },
      {
        "id": "word-origin-68",
        "front": "Vandal",
        "answer": "The Vandals — Germanic tribe that sacked Rome in 455 under Genseric",
        "date": "Word origin",
        "meta": "Words",
        "detail": "The Vandals — Germanic tribe that sacked Rome in 455 under Genseric"
      },
      {
        "id": "word-origin-69",
        "front": "Ostracize",
        "answer": "Greek ostrakon, 'potsherd' — Athenians voted to banish by scratching names on potsherds",
        "date": "Word origin",
        "meta": "Words",
        "detail": "Greek ostrakon, 'potsherd' — Athenians voted to banish by scratching names on potsherds"
      },
      {
        "id": "word-origin-70",
        "front": "Marathon",
        "answer": "Marathon, Greece — town in Attica; long-distance race named for it, 1896 Olympics",
        "date": "Word origin",
        "meta": "Words",
        "detail": "Marathon, Greece — town in Attica; long-distance race named for it, 1896 Olympics"
      },
      {
        "id": "word-origin-71",
        "front": "Spartan",
        "answer": "Sparta, Greece — city famed for frugality and valor; extended sense from 1640s",
        "date": "Word origin",
        "meta": "Words",
        "detail": "Sparta, Greece — city famed for frugality and valor; extended sense from 1640s"
      },
      {
        "id": "word-origin-72",
        "front": "Dollar",
        "answer": "Joachimsthal, Bohemia — from Joachimstaler, coin minted 1519 from silver mined there",
        "date": "Word origin",
        "meta": "Words",
        "detail": "Joachimsthal, Bohemia — from Joachimstaler, coin minted 1519 from silver mined there"
      },
      {
        "id": "word-origin-73",
        "front": "Coach",
        "answer": "Hungarian kocsi — '(carriage) of Kocs,' the village where it was first made",
        "date": "Word origin",
        "meta": "Words",
        "detail": "Hungarian kocsi — '(carriage) of Kocs,' the village where it was first made"
      }
    ]
  },
  {
    "id": "hits-60s",
    "name": "#1 Hits of the '60s",
    "subtitle": "Song → artist",
    "category": 6,
    "entries": [
      {
        "id": "hit60-1",
        "front": "El Paso",
        "answer": "Marty Robbins",
        "date": "1960",
        "meta": "Music",
        "detail": "'El Paso' — Marty Robbins hit #1 in 1960."
      },
      {
        "id": "hit60-2",
        "front": "Running Bear",
        "answer": "Johnny Preston",
        "date": "1960",
        "meta": "Music",
        "detail": "'Running Bear' — Johnny Preston hit #1 in 1960."
      },
      {
        "id": "hit60-3",
        "front": "Teen Angel",
        "answer": "Mark Dinning",
        "date": "1960",
        "meta": "Music",
        "detail": "'Teen Angel' — Mark Dinning hit #1 in 1960."
      },
      {
        "id": "hit60-4",
        "front": "Theme from 'A Summer Place'",
        "answer": "Percy Faith",
        "date": "1960",
        "meta": "Music",
        "detail": "'Theme from 'A Summer Place'' — Percy Faith hit #1 in 1960."
      },
      {
        "id": "hit60-5",
        "front": "Stuck on You",
        "answer": "Elvis Presley",
        "date": "1960",
        "meta": "Music",
        "detail": "'Stuck on You' — Elvis Presley hit #1 in 1960."
      },
      {
        "id": "hit60-6",
        "front": "Cathy's Clown",
        "answer": "The Everly Brothers",
        "date": "1960",
        "meta": "Music",
        "detail": "'Cathy's Clown' — The Everly Brothers hit #1 in 1960."
      },
      {
        "id": "hit60-7",
        "front": "Everybody's Somebody's Fool",
        "answer": "Connie Francis",
        "date": "1960",
        "meta": "Music",
        "detail": "'Everybody's Somebody's Fool' — Connie Francis hit #1 in 1960."
      },
      {
        "id": "hit60-8",
        "front": "Alley-Oop",
        "answer": "Hollywood Argyles",
        "date": "1960",
        "meta": "Music",
        "detail": "'Alley-Oop' — Hollywood Argyles hit #1 in 1960."
      },
      {
        "id": "hit60-9",
        "front": "I'm Sorry",
        "answer": "Brenda Lee",
        "date": "1960",
        "meta": "Music",
        "detail": "'I'm Sorry' — Brenda Lee hit #1 in 1960."
      },
      {
        "id": "hit60-10",
        "front": "Itsy Bitsy Teenie Weenie Yellow Polka Dot Bikini",
        "answer": "Brian Hyland",
        "date": "1960",
        "meta": "Music",
        "detail": "'Itsy Bitsy Teenie Weenie Yellow Polka Dot Bikini' — Brian Hyland hit #1 in 1960."
      },
      {
        "id": "hit60-11",
        "front": "It's Now or Never",
        "answer": "Elvis Presley",
        "date": "1960",
        "meta": "Music",
        "detail": "'It's Now or Never' — Elvis Presley hit #1 in 1960."
      },
      {
        "id": "hit60-12",
        "front": "The Twist",
        "answer": "Chubby Checker",
        "date": "1960",
        "meta": "Music",
        "detail": "'The Twist' — Chubby Checker hit #1 in 1960."
      },
      {
        "id": "hit60-13",
        "front": "My Heart Has a Mind of Its Own",
        "answer": "Connie Francis",
        "date": "1960",
        "meta": "Music",
        "detail": "'My Heart Has a Mind of Its Own' — Connie Francis hit #1 in 1960."
      },
      {
        "id": "hit60-14",
        "front": "Mr. Custer",
        "answer": "Larry Verne",
        "date": "1960",
        "meta": "Music",
        "detail": "'Mr. Custer' — Larry Verne hit #1 in 1960."
      },
      {
        "id": "hit60-15",
        "front": "Save the Last Dance for Me",
        "answer": "The Drifters",
        "date": "1960",
        "meta": "Music",
        "detail": "'Save the Last Dance for Me' — The Drifters hit #1 in 1960."
      },
      {
        "id": "hit60-16",
        "front": "I Want to Be Wanted",
        "answer": "Brenda Lee",
        "date": "1960",
        "meta": "Music",
        "detail": "'I Want to Be Wanted' — Brenda Lee hit #1 in 1960."
      },
      {
        "id": "hit60-17",
        "front": "Georgia on My Mind",
        "answer": "Ray Charles",
        "date": "1960",
        "meta": "Music",
        "detail": "'Georgia on My Mind' — Ray Charles hit #1 in 1960."
      },
      {
        "id": "hit60-18",
        "front": "Stay",
        "answer": "Maurice Williams and the Zodiacs",
        "date": "1960",
        "meta": "Music",
        "detail": "'Stay' — Maurice Williams and the Zodiacs hit #1 in 1960."
      },
      {
        "id": "hit60-19",
        "front": "Are You Lonesome Tonight?",
        "answer": "Elvis Presley",
        "date": "1960",
        "meta": "Music",
        "detail": "'Are You Lonesome Tonight?' — Elvis Presley hit #1 in 1960."
      },
      {
        "id": "hit60-20",
        "front": "Wonderland by Night",
        "answer": "Bert Kaempfert",
        "date": "1961",
        "meta": "Music",
        "detail": "'Wonderland by Night' — Bert Kaempfert hit #1 in 1961."
      },
      {
        "id": "hit60-21",
        "front": "Will You Love Me Tomorrow",
        "answer": "The Shirelles",
        "date": "1961",
        "meta": "Music",
        "detail": "'Will You Love Me Tomorrow' — The Shirelles hit #1 in 1961."
      },
      {
        "id": "hit60-22",
        "front": "Calcutta",
        "answer": "Lawrence Welk",
        "date": "1961",
        "meta": "Music",
        "detail": "'Calcutta' — Lawrence Welk hit #1 in 1961."
      },
      {
        "id": "hit60-23",
        "front": "Pony Time",
        "answer": "Chubby Checker",
        "date": "1961",
        "meta": "Music",
        "detail": "'Pony Time' — Chubby Checker hit #1 in 1961."
      },
      {
        "id": "hit60-24",
        "front": "Surrender",
        "answer": "Elvis Presley",
        "date": "1961",
        "meta": "Music",
        "detail": "'Surrender' — Elvis Presley hit #1 in 1961."
      },
      {
        "id": "hit60-25",
        "front": "Blue Moon",
        "answer": "The Marcels",
        "date": "1961",
        "meta": "Music",
        "detail": "'Blue Moon' — The Marcels hit #1 in 1961."
      },
      {
        "id": "hit60-26",
        "front": "Runaway",
        "answer": "Del Shannon",
        "date": "1961",
        "meta": "Music",
        "detail": "'Runaway' — Del Shannon hit #1 in 1961."
      },
      {
        "id": "hit60-27",
        "front": "Mother-in-Law",
        "answer": "Ernie K-Doe",
        "date": "1961",
        "meta": "Music",
        "detail": "'Mother-in-Law' — Ernie K-Doe hit #1 in 1961."
      },
      {
        "id": "hit60-28",
        "front": "Travelin' Man",
        "answer": "Ricky Nelson",
        "date": "1961",
        "meta": "Music",
        "detail": "'Travelin' Man' — Ricky Nelson hit #1 in 1961."
      },
      {
        "id": "hit60-29",
        "front": "Running Scared",
        "answer": "Roy Orbison",
        "date": "1961",
        "meta": "Music",
        "detail": "'Running Scared' — Roy Orbison hit #1 in 1961."
      },
      {
        "id": "hit60-30",
        "front": "Moody River",
        "answer": "Pat Boone",
        "date": "1961",
        "meta": "Music",
        "detail": "'Moody River' — Pat Boone hit #1 in 1961."
      },
      {
        "id": "hit60-31",
        "front": "Quarter to Three",
        "answer": "Gary U.S. Bonds",
        "date": "1961",
        "meta": "Music",
        "detail": "'Quarter to Three' — Gary U.S. Bonds hit #1 in 1961."
      },
      {
        "id": "hit60-32",
        "front": "Tossin' and Turnin'",
        "answer": "Bobby Lewis",
        "date": "1961",
        "meta": "Music",
        "detail": "'Tossin' and Turnin'' — Bobby Lewis hit #1 in 1961."
      },
      {
        "id": "hit60-33",
        "front": "Wooden Heart (Muss I Denn)",
        "answer": "Joe Dowell",
        "date": "1961",
        "meta": "Music",
        "detail": "'Wooden Heart (Muss I Denn)' — Joe Dowell hit #1 in 1961."
      },
      {
        "id": "hit60-34",
        "front": "Michael",
        "answer": "The Highwaymen",
        "date": "1961",
        "meta": "Music",
        "detail": "'Michael' — The Highwaymen hit #1 in 1961."
      },
      {
        "id": "hit60-35",
        "front": "Take Good Care of My Baby",
        "answer": "Bobby Vee",
        "date": "1961",
        "meta": "Music",
        "detail": "'Take Good Care of My Baby' — Bobby Vee hit #1 in 1961."
      },
      {
        "id": "hit60-36",
        "front": "Hit the Road Jack",
        "answer": "Ray Charles",
        "date": "1961",
        "meta": "Music",
        "detail": "'Hit the Road Jack' — Ray Charles hit #1 in 1961."
      },
      {
        "id": "hit60-37",
        "front": "Runaround Sue",
        "answer": "Dion",
        "date": "1961",
        "meta": "Music",
        "detail": "'Runaround Sue' — Dion hit #1 in 1961."
      },
      {
        "id": "hit60-38",
        "front": "Big Bad John",
        "answer": "Jimmy Dean",
        "date": "1961",
        "meta": "Music",
        "detail": "'Big Bad John' — Jimmy Dean hit #1 in 1961."
      },
      {
        "id": "hit60-39",
        "front": "Please Mr. Postman",
        "answer": "The Marvelettes",
        "date": "1961",
        "meta": "Music",
        "detail": "'Please Mr. Postman' — The Marvelettes hit #1 in 1961."
      },
      {
        "id": "hit60-40",
        "front": "The Lion Sleeps Tonight",
        "answer": "The Tokens",
        "date": "1961",
        "meta": "Music",
        "detail": "'The Lion Sleeps Tonight' — The Tokens hit #1 in 1961."
      },
      {
        "id": "hit60-41",
        "front": "The Twist",
        "answer": "Chubby Checker",
        "date": "1962",
        "meta": "Music",
        "detail": "'The Twist' — Chubby Checker hit #1 in 1962."
      },
      {
        "id": "hit60-42",
        "front": "Peppermint Twist",
        "answer": "Joey Dee and the Starliters",
        "date": "1962",
        "meta": "Music",
        "detail": "'Peppermint Twist' — Joey Dee and the Starliters hit #1 in 1962."
      },
      {
        "id": "hit60-43",
        "front": "Duke of Earl",
        "answer": "Gene Chandler",
        "date": "1962",
        "meta": "Music",
        "detail": "'Duke of Earl' — Gene Chandler hit #1 in 1962."
      },
      {
        "id": "hit60-44",
        "front": "Hey! Baby",
        "answer": "Bruce Channel",
        "date": "1962",
        "meta": "Music",
        "detail": "'Hey! Baby' — Bruce Channel hit #1 in 1962."
      },
      {
        "id": "hit60-45",
        "front": "Don't Break the Heart That Loves You",
        "answer": "Connie Francis",
        "date": "1962",
        "meta": "Music",
        "detail": "'Don't Break the Heart That Loves You' — Connie Francis hit #1 in 1962."
      },
      {
        "id": "hit60-46",
        "front": "Johnny Angel",
        "answer": "Shelley Fabares",
        "date": "1962",
        "meta": "Music",
        "detail": "'Johnny Angel' — Shelley Fabares hit #1 in 1962."
      },
      {
        "id": "hit60-47",
        "front": "Good Luck Charm",
        "answer": "Elvis Presley",
        "date": "1962",
        "meta": "Music",
        "detail": "'Good Luck Charm' — Elvis Presley hit #1 in 1962."
      },
      {
        "id": "hit60-48",
        "front": "Soldier Boy",
        "answer": "The Shirelles",
        "date": "1962",
        "meta": "Music",
        "detail": "'Soldier Boy' — The Shirelles hit #1 in 1962."
      },
      {
        "id": "hit60-49",
        "front": "Stranger on the Shore",
        "answer": "Mr. Acker Bilk",
        "date": "1962",
        "meta": "Music",
        "detail": "'Stranger on the Shore' — Mr. Acker Bilk hit #1 in 1962."
      },
      {
        "id": "hit60-50",
        "front": "I Can't Stop Loving You",
        "answer": "Ray Charles",
        "date": "1962",
        "meta": "Music",
        "detail": "'I Can't Stop Loving You' — Ray Charles hit #1 in 1962."
      },
      {
        "id": "hit60-51",
        "front": "The Stripper",
        "answer": "David Rose",
        "date": "1962",
        "meta": "Music",
        "detail": "'The Stripper' — David Rose hit #1 in 1962."
      },
      {
        "id": "hit60-52",
        "front": "Roses Are Red (My Love)",
        "answer": "Bobby Vinton",
        "date": "1962",
        "meta": "Music",
        "detail": "'Roses Are Red (My Love)' — Bobby Vinton hit #1 in 1962."
      },
      {
        "id": "hit60-53",
        "front": "Breaking Up Is Hard to Do",
        "answer": "Neil Sedaka",
        "date": "1962",
        "meta": "Music",
        "detail": "'Breaking Up Is Hard to Do' — Neil Sedaka hit #1 in 1962."
      },
      {
        "id": "hit60-54",
        "front": "The Loco-Motion",
        "answer": "Little Eva",
        "date": "1962",
        "meta": "Music",
        "detail": "'The Loco-Motion' — Little Eva hit #1 in 1962."
      },
      {
        "id": "hit60-55",
        "front": "Sheila",
        "answer": "Tommy Roe",
        "date": "1962",
        "meta": "Music",
        "detail": "'Sheila' — Tommy Roe hit #1 in 1962."
      },
      {
        "id": "hit60-56",
        "front": "Sherry",
        "answer": "The Four Seasons",
        "date": "1962",
        "meta": "Music",
        "detail": "'Sherry' — The Four Seasons hit #1 in 1962."
      },
      {
        "id": "hit60-57",
        "front": "Monster Mash",
        "answer": "Bobby \"Boris\" Pickett and the Crypt-Kickers",
        "date": "1962",
        "meta": "Music",
        "detail": "'Monster Mash' — Bobby \"Boris\" Pickett and the Crypt-Kickers hit #1 in 1962."
      },
      {
        "id": "hit60-58",
        "front": "He's a Rebel",
        "answer": "The Crystals",
        "date": "1962",
        "meta": "Music",
        "detail": "'He's a Rebel' — The Crystals hit #1 in 1962."
      },
      {
        "id": "hit60-59",
        "front": "Big Girls Don't Cry",
        "answer": "The Four Seasons",
        "date": "1962",
        "meta": "Music",
        "detail": "'Big Girls Don't Cry' — The Four Seasons hit #1 in 1962."
      },
      {
        "id": "hit60-60",
        "front": "Telstar",
        "answer": "The Tornados",
        "date": "1962",
        "meta": "Music",
        "detail": "'Telstar' — The Tornados hit #1 in 1962."
      },
      {
        "id": "hit60-61",
        "front": "Go Away Little Girl",
        "answer": "Steve Lawrence",
        "date": "1963",
        "meta": "Music",
        "detail": "'Go Away Little Girl' — Steve Lawrence hit #1 in 1963."
      },
      {
        "id": "hit60-62",
        "front": "Walk Right In",
        "answer": "The Rooftop Singers",
        "date": "1963",
        "meta": "Music",
        "detail": "'Walk Right In' — The Rooftop Singers hit #1 in 1963."
      },
      {
        "id": "hit60-63",
        "front": "Hey Paula",
        "answer": "Paul & Paula",
        "date": "1963",
        "meta": "Music",
        "detail": "'Hey Paula' — Paul & Paula hit #1 in 1963."
      },
      {
        "id": "hit60-64",
        "front": "Walk Like a Man",
        "answer": "The Four Seasons",
        "date": "1963",
        "meta": "Music",
        "detail": "'Walk Like a Man' — The Four Seasons hit #1 in 1963."
      },
      {
        "id": "hit60-65",
        "front": "Our Day Will Come",
        "answer": "Ruby & the Romantics",
        "date": "1963",
        "meta": "Music",
        "detail": "'Our Day Will Come' — Ruby & the Romantics hit #1 in 1963."
      },
      {
        "id": "hit60-66",
        "front": "He's So Fine",
        "answer": "The Chiffons",
        "date": "1963",
        "meta": "Music",
        "detail": "'He's So Fine' — The Chiffons hit #1 in 1963."
      },
      {
        "id": "hit60-67",
        "front": "I Will Follow Him",
        "answer": "Little Peggy March",
        "date": "1963",
        "meta": "Music",
        "detail": "'I Will Follow Him' — Little Peggy March hit #1 in 1963."
      },
      {
        "id": "hit60-68",
        "front": "If You Wanna Be Happy",
        "answer": "Jimmy Soul",
        "date": "1963",
        "meta": "Music",
        "detail": "'If You Wanna Be Happy' — Jimmy Soul hit #1 in 1963."
      },
      {
        "id": "hit60-69",
        "front": "It's My Party",
        "answer": "Lesley Gore",
        "date": "1963",
        "meta": "Music",
        "detail": "'It's My Party' — Lesley Gore hit #1 in 1963."
      },
      {
        "id": "hit60-70",
        "front": "Sukiyaki",
        "answer": "Kyu Sakamoto",
        "date": "1963",
        "meta": "Music",
        "detail": "'Sukiyaki' — Kyu Sakamoto hit #1 in 1963."
      },
      {
        "id": "hit60-71",
        "front": "Easier Said Than Done",
        "answer": "The Essex",
        "date": "1963",
        "meta": "Music",
        "detail": "'Easier Said Than Done' — The Essex hit #1 in 1963."
      },
      {
        "id": "hit60-72",
        "front": "Surf City",
        "answer": "Jan and Dean",
        "date": "1963",
        "meta": "Music",
        "detail": "'Surf City' — Jan and Dean hit #1 in 1963."
      },
      {
        "id": "hit60-73",
        "front": "So Much in Love",
        "answer": "The Tymes",
        "date": "1963",
        "meta": "Music",
        "detail": "'So Much in Love' — The Tymes hit #1 in 1963."
      },
      {
        "id": "hit60-74",
        "front": "Fingertips",
        "answer": "Little Stevie Wonder",
        "date": "1963",
        "meta": "Music",
        "detail": "'Fingertips' — Little Stevie Wonder hit #1 in 1963."
      },
      {
        "id": "hit60-75",
        "front": "My Boyfriend's Back",
        "answer": "The Angels",
        "date": "1963",
        "meta": "Music",
        "detail": "'My Boyfriend's Back' — The Angels hit #1 in 1963."
      },
      {
        "id": "hit60-76",
        "front": "Blue Velvet",
        "answer": "Bobby Vinton",
        "date": "1963",
        "meta": "Music",
        "detail": "'Blue Velvet' — Bobby Vinton hit #1 in 1963."
      },
      {
        "id": "hit60-77",
        "front": "Sugar Shack",
        "answer": "Jimmy Gilmer and the Fireballs",
        "date": "1963",
        "meta": "Music",
        "detail": "'Sugar Shack' — Jimmy Gilmer and the Fireballs hit #1 in 1963."
      },
      {
        "id": "hit60-78",
        "front": "Deep Purple",
        "answer": "Nino Tempo and April Stevens",
        "date": "1963",
        "meta": "Music",
        "detail": "'Deep Purple' — Nino Tempo and April Stevens hit #1 in 1963."
      },
      {
        "id": "hit60-79",
        "front": "I'm Leaving It Up to You",
        "answer": "Dale & Grace",
        "date": "1963",
        "meta": "Music",
        "detail": "'I'm Leaving It Up to You' — Dale & Grace hit #1 in 1963."
      },
      {
        "id": "hit60-80",
        "front": "Dominique",
        "answer": "The Singing Nun",
        "date": "1963",
        "meta": "Music",
        "detail": "'Dominique' — The Singing Nun hit #1 in 1963."
      },
      {
        "id": "hit60-81",
        "front": "There! I've Said It Again",
        "answer": "Bobby Vinton",
        "date": "1964",
        "meta": "Music",
        "detail": "'There! I've Said It Again' — Bobby Vinton hit #1 in 1964."
      },
      {
        "id": "hit60-82",
        "front": "I Want to Hold Your Hand",
        "answer": "The Beatles",
        "date": "1964",
        "meta": "Music",
        "detail": "'I Want to Hold Your Hand' — The Beatles hit #1 in 1964."
      },
      {
        "id": "hit60-83",
        "front": "She Loves You",
        "answer": "The Beatles",
        "date": "1964",
        "meta": "Music",
        "detail": "'She Loves You' — The Beatles hit #1 in 1964."
      },
      {
        "id": "hit60-84",
        "front": "Can't Buy Me Love",
        "answer": "The Beatles",
        "date": "1964",
        "meta": "Music",
        "detail": "'Can't Buy Me Love' — The Beatles hit #1 in 1964."
      },
      {
        "id": "hit60-85",
        "front": "Hello, Dolly!",
        "answer": "Louis Armstrong",
        "date": "1964",
        "meta": "Music",
        "detail": "'Hello, Dolly!' — Louis Armstrong hit #1 in 1964."
      },
      {
        "id": "hit60-86",
        "front": "My Guy",
        "answer": "Mary Wells",
        "date": "1964",
        "meta": "Music",
        "detail": "'My Guy' — Mary Wells hit #1 in 1964."
      },
      {
        "id": "hit60-87",
        "front": "Love Me Do",
        "answer": "The Beatles",
        "date": "1964",
        "meta": "Music",
        "detail": "'Love Me Do' — The Beatles hit #1 in 1964."
      },
      {
        "id": "hit60-88",
        "front": "Chapel of Love",
        "answer": "The Dixie Cups",
        "date": "1964",
        "meta": "Music",
        "detail": "'Chapel of Love' — The Dixie Cups hit #1 in 1964."
      },
      {
        "id": "hit60-89",
        "front": "A World Without Love",
        "answer": "Peter and Gordon",
        "date": "1964",
        "meta": "Music",
        "detail": "'A World Without Love' — Peter and Gordon hit #1 in 1964."
      },
      {
        "id": "hit60-90",
        "front": "I Get Around",
        "answer": "The Beach Boys",
        "date": "1964",
        "meta": "Music",
        "detail": "'I Get Around' — The Beach Boys hit #1 in 1964."
      },
      {
        "id": "hit60-91",
        "front": "Rag Doll",
        "answer": "The Four Seasons",
        "date": "1964",
        "meta": "Music",
        "detail": "'Rag Doll' — The Four Seasons hit #1 in 1964."
      },
      {
        "id": "hit60-92",
        "front": "A Hard Day's Night",
        "answer": "The Beatles",
        "date": "1964",
        "meta": "Music",
        "detail": "'A Hard Day's Night' — The Beatles hit #1 in 1964."
      },
      {
        "id": "hit60-93",
        "front": "Everybody Loves Somebody",
        "answer": "Dean Martin",
        "date": "1964",
        "meta": "Music",
        "detail": "'Everybody Loves Somebody' — Dean Martin hit #1 in 1964."
      },
      {
        "id": "hit60-94",
        "front": "Where Did Our Love Go",
        "answer": "The Supremes",
        "date": "1964",
        "meta": "Music",
        "detail": "'Where Did Our Love Go' — The Supremes hit #1 in 1964."
      },
      {
        "id": "hit60-95",
        "front": "The House of the Rising Sun",
        "answer": "The Animals",
        "date": "1964",
        "meta": "Music",
        "detail": "'The House of the Rising Sun' — The Animals hit #1 in 1964."
      },
      {
        "id": "hit60-96",
        "front": "Oh, Pretty Woman",
        "answer": "Roy Orbison",
        "date": "1964",
        "meta": "Music",
        "detail": "'Oh, Pretty Woman' — Roy Orbison hit #1 in 1964."
      },
      {
        "id": "hit60-97",
        "front": "Do Wah Diddy Diddy",
        "answer": "Manfred Mann",
        "date": "1964",
        "meta": "Music",
        "detail": "'Do Wah Diddy Diddy' — Manfred Mann hit #1 in 1964."
      },
      {
        "id": "hit60-98",
        "front": "Baby Love",
        "answer": "The Supremes",
        "date": "1964",
        "meta": "Music",
        "detail": "'Baby Love' — The Supremes hit #1 in 1964."
      },
      {
        "id": "hit60-99",
        "front": "Leader of the Pack",
        "answer": "The Shangri-Las",
        "date": "1964",
        "meta": "Music",
        "detail": "'Leader of the Pack' — The Shangri-Las hit #1 in 1964."
      },
      {
        "id": "hit60-100",
        "front": "Ringo",
        "answer": "Lorne Greene",
        "date": "1964",
        "meta": "Music",
        "detail": "'Ringo' — Lorne Greene hit #1 in 1964."
      },
      {
        "id": "hit60-101",
        "front": "Mr. Lonely",
        "answer": "Bobby Vinton",
        "date": "1964",
        "meta": "Music",
        "detail": "'Mr. Lonely' — Bobby Vinton hit #1 in 1964."
      },
      {
        "id": "hit60-102",
        "front": "Come See About Me",
        "answer": "The Supremes",
        "date": "1964",
        "meta": "Music",
        "detail": "'Come See About Me' — The Supremes hit #1 in 1964."
      },
      {
        "id": "hit60-103",
        "front": "I Feel Fine",
        "answer": "The Beatles",
        "date": "1964",
        "meta": "Music",
        "detail": "'I Feel Fine' — The Beatles hit #1 in 1964."
      },
      {
        "id": "hit60-104",
        "front": "Downtown",
        "answer": "Petula Clark",
        "date": "1965",
        "meta": "Music",
        "detail": "'Downtown' — Petula Clark hit #1 in 1965."
      },
      {
        "id": "hit60-105",
        "front": "You've Lost That Lovin' Feelin'",
        "answer": "The Righteous Brothers",
        "date": "1965",
        "meta": "Music",
        "detail": "'You've Lost That Lovin' Feelin'' — The Righteous Brothers hit #1 in 1965."
      },
      {
        "id": "hit60-106",
        "front": "This Diamond Ring",
        "answer": "Gary Lewis & The Playboys",
        "date": "1965",
        "meta": "Music",
        "detail": "'This Diamond Ring' — Gary Lewis & The Playboys hit #1 in 1965."
      },
      {
        "id": "hit60-107",
        "front": "My Girl",
        "answer": "The Temptations",
        "date": "1965",
        "meta": "Music",
        "detail": "'My Girl' — The Temptations hit #1 in 1965."
      },
      {
        "id": "hit60-108",
        "front": "Eight Days a Week",
        "answer": "The Beatles",
        "date": "1965",
        "meta": "Music",
        "detail": "'Eight Days a Week' — The Beatles hit #1 in 1965."
      },
      {
        "id": "hit60-109",
        "front": "Stop! In the Name of Love",
        "answer": "The Supremes",
        "date": "1965",
        "meta": "Music",
        "detail": "'Stop! In the Name of Love' — The Supremes hit #1 in 1965."
      },
      {
        "id": "hit60-110",
        "front": "I'm Telling You Now",
        "answer": "Freddie and the Dreamers",
        "date": "1965",
        "meta": "Music",
        "detail": "'I'm Telling You Now' — Freddie and the Dreamers hit #1 in 1965."
      },
      {
        "id": "hit60-111",
        "front": "Game of Love",
        "answer": "Wayne Fontana & The Mindbenders",
        "date": "1965",
        "meta": "Music",
        "detail": "'Game of Love' — Wayne Fontana & The Mindbenders hit #1 in 1965."
      },
      {
        "id": "hit60-112",
        "front": "Mrs. Brown, You've Got a Lovely Daughter",
        "answer": "Herman's Hermits",
        "date": "1965",
        "meta": "Music",
        "detail": "'Mrs. Brown, You've Got a Lovely Daughter' — Herman's Hermits hit #1 in 1965."
      },
      {
        "id": "hit60-113",
        "front": "Ticket to Ride",
        "answer": "The Beatles",
        "date": "1965",
        "meta": "Music",
        "detail": "'Ticket to Ride' — The Beatles hit #1 in 1965."
      },
      {
        "id": "hit60-114",
        "front": "Help Me, Rhonda",
        "answer": "The Beach Boys",
        "date": "1965",
        "meta": "Music",
        "detail": "'Help Me, Rhonda' — The Beach Boys hit #1 in 1965."
      },
      {
        "id": "hit60-115",
        "front": "Back in My Arms Again",
        "answer": "The Supremes",
        "date": "1965",
        "meta": "Music",
        "detail": "'Back in My Arms Again' — The Supremes hit #1 in 1965."
      },
      {
        "id": "hit60-116",
        "front": "I Can't Help Myself (Sugar Pie, Honey Bunch)",
        "answer": "Four Tops",
        "date": "1965",
        "meta": "Music",
        "detail": "'I Can't Help Myself (Sugar Pie, Honey Bunch)' — Four Tops hit #1 in 1965."
      },
      {
        "id": "hit60-117",
        "front": "Mr. Tambourine Man",
        "answer": "The Byrds",
        "date": "1965",
        "meta": "Music",
        "detail": "'Mr. Tambourine Man' — The Byrds hit #1 in 1965."
      },
      {
        "id": "hit60-118",
        "front": "(I Can't Get No) Satisfaction",
        "answer": "The Rolling Stones",
        "date": "1965",
        "meta": "Music",
        "detail": "'(I Can't Get No) Satisfaction' — The Rolling Stones hit #1 in 1965."
      },
      {
        "id": "hit60-119",
        "front": "I'm Henry VIII, I Am",
        "answer": "Herman's Hermits",
        "date": "1965",
        "meta": "Music",
        "detail": "'I'm Henry VIII, I Am' — Herman's Hermits hit #1 in 1965."
      },
      {
        "id": "hit60-120",
        "front": "I Got You Babe",
        "answer": "Sonny & Cher",
        "date": "1965",
        "meta": "Music",
        "detail": "'I Got You Babe' — Sonny & Cher hit #1 in 1965."
      },
      {
        "id": "hit60-121",
        "front": "Help!",
        "answer": "The Beatles",
        "date": "1965",
        "meta": "Music",
        "detail": "'Help!' — The Beatles hit #1 in 1965."
      },
      {
        "id": "hit60-122",
        "front": "Eve of Destruction",
        "answer": "Barry McGuire",
        "date": "1965",
        "meta": "Music",
        "detail": "'Eve of Destruction' — Barry McGuire hit #1 in 1965."
      },
      {
        "id": "hit60-123",
        "front": "Hang On Sloopy",
        "answer": "The McCoys",
        "date": "1965",
        "meta": "Music",
        "detail": "'Hang On Sloopy' — The McCoys hit #1 in 1965."
      },
      {
        "id": "hit60-124",
        "front": "Yesterday",
        "answer": "The Beatles",
        "date": "1965",
        "meta": "Music",
        "detail": "'Yesterday' — The Beatles hit #1 in 1965."
      },
      {
        "id": "hit60-125",
        "front": "Get Off of My Cloud",
        "answer": "The Rolling Stones",
        "date": "1965",
        "meta": "Music",
        "detail": "'Get Off of My Cloud' — The Rolling Stones hit #1 in 1965."
      },
      {
        "id": "hit60-126",
        "front": "I Hear a Symphony",
        "answer": "The Supremes",
        "date": "1965",
        "meta": "Music",
        "detail": "'I Hear a Symphony' — The Supremes hit #1 in 1965."
      },
      {
        "id": "hit60-127",
        "front": "Turn! Turn! Turn! (To Everything There Is a Season)",
        "answer": "The Byrds",
        "date": "1965",
        "meta": "Music",
        "detail": "'Turn! Turn! Turn! (To Everything There Is a Season)' — The Byrds hit #1 in 1965."
      },
      {
        "id": "hit60-128",
        "front": "Over and Over",
        "answer": "The Dave Clark Five",
        "date": "1965",
        "meta": "Music",
        "detail": "'Over and Over' — The Dave Clark Five hit #1 in 1965."
      },
      {
        "id": "hit60-129",
        "front": "The Sound of Silence",
        "answer": "Simon & Garfunkel",
        "date": "1966",
        "meta": "Music",
        "detail": "'The Sound of Silence' — Simon & Garfunkel hit #1 in 1966."
      },
      {
        "id": "hit60-130",
        "front": "We Can Work It Out",
        "answer": "The Beatles",
        "date": "1966",
        "meta": "Music",
        "detail": "'We Can Work It Out' — The Beatles hit #1 in 1966."
      },
      {
        "id": "hit60-131",
        "front": "My Love",
        "answer": "Petula Clark",
        "date": "1966",
        "meta": "Music",
        "detail": "'My Love' — Petula Clark hit #1 in 1966."
      },
      {
        "id": "hit60-132",
        "front": "Lightnin' Strikes",
        "answer": "Lou Christie",
        "date": "1966",
        "meta": "Music",
        "detail": "'Lightnin' Strikes' — Lou Christie hit #1 in 1966."
      },
      {
        "id": "hit60-133",
        "front": "These Boots Are Made for Walkin'",
        "answer": "Nancy Sinatra",
        "date": "1966",
        "meta": "Music",
        "detail": "'These Boots Are Made for Walkin'' — Nancy Sinatra hit #1 in 1966."
      },
      {
        "id": "hit60-134",
        "front": "The Ballad of the Green Berets",
        "answer": "Barry Sadler",
        "date": "1966",
        "meta": "Music",
        "detail": "'The Ballad of the Green Berets' — Barry Sadler hit #1 in 1966."
      },
      {
        "id": "hit60-135",
        "front": "(You're My) Soul and Inspiration",
        "answer": "The Righteous Brothers",
        "date": "1966",
        "meta": "Music",
        "detail": "'(You're My) Soul and Inspiration' — The Righteous Brothers hit #1 in 1966."
      },
      {
        "id": "hit60-136",
        "front": "Good Lovin'",
        "answer": "The Young Rascals",
        "date": "1966",
        "meta": "Music",
        "detail": "'Good Lovin'' — The Young Rascals hit #1 in 1966."
      },
      {
        "id": "hit60-137",
        "front": "Monday, Monday",
        "answer": "The Mamas & the Papas",
        "date": "1966",
        "meta": "Music",
        "detail": "'Monday, Monday' — The Mamas & the Papas hit #1 in 1966."
      },
      {
        "id": "hit60-138",
        "front": "When a Man Loves a Woman",
        "answer": "Percy Sledge",
        "date": "1966",
        "meta": "Music",
        "detail": "'When a Man Loves a Woman' — Percy Sledge hit #1 in 1966."
      },
      {
        "id": "hit60-139",
        "front": "Paint It Black",
        "answer": "The Rolling Stones",
        "date": "1966",
        "meta": "Music",
        "detail": "'Paint It Black' — The Rolling Stones hit #1 in 1966."
      },
      {
        "id": "hit60-140",
        "front": "Paperback Writer",
        "answer": "The Beatles",
        "date": "1966",
        "meta": "Music",
        "detail": "'Paperback Writer' — The Beatles hit #1 in 1966."
      },
      {
        "id": "hit60-141",
        "front": "Strangers in the Night",
        "answer": "Frank Sinatra",
        "date": "1966",
        "meta": "Music",
        "detail": "'Strangers in the Night' — Frank Sinatra hit #1 in 1966."
      },
      {
        "id": "hit60-142",
        "front": "Hanky Panky",
        "answer": "Tommy James and the Shondells",
        "date": "1966",
        "meta": "Music",
        "detail": "'Hanky Panky' — Tommy James and the Shondells hit #1 in 1966."
      },
      {
        "id": "hit60-143",
        "front": "Wild Thing",
        "answer": "The Troggs",
        "date": "1966",
        "meta": "Music",
        "detail": "'Wild Thing' — The Troggs hit #1 in 1966."
      },
      {
        "id": "hit60-144",
        "front": "Summer in the City",
        "answer": "The Lovin' Spoonful",
        "date": "1966",
        "meta": "Music",
        "detail": "'Summer in the City' — The Lovin' Spoonful hit #1 in 1966."
      },
      {
        "id": "hit60-145",
        "front": "Sunshine Superman",
        "answer": "Donovan",
        "date": "1966",
        "meta": "Music",
        "detail": "'Sunshine Superman' — Donovan hit #1 in 1966."
      },
      {
        "id": "hit60-146",
        "front": "You Can't Hurry Love",
        "answer": "The Supremes",
        "date": "1966",
        "meta": "Music",
        "detail": "'You Can't Hurry Love' — The Supremes hit #1 in 1966."
      },
      {
        "id": "hit60-147",
        "front": "Cherish",
        "answer": "The Association",
        "date": "1966",
        "meta": "Music",
        "detail": "'Cherish' — The Association hit #1 in 1966."
      },
      {
        "id": "hit60-148",
        "front": "Reach Out I'll Be There",
        "answer": "Four Tops",
        "date": "1966",
        "meta": "Music",
        "detail": "'Reach Out I'll Be There' — Four Tops hit #1 in 1966."
      },
      {
        "id": "hit60-149",
        "front": "96 Tears",
        "answer": "? & the Mysterians",
        "date": "1966",
        "meta": "Music",
        "detail": "'96 Tears' — ? & the Mysterians hit #1 in 1966."
      },
      {
        "id": "hit60-150",
        "front": "Last Train to Clarksville",
        "answer": "The Monkees",
        "date": "1966",
        "meta": "Music",
        "detail": "'Last Train to Clarksville' — The Monkees hit #1 in 1966."
      },
      {
        "id": "hit60-151",
        "front": "Poor Side of Town",
        "answer": "Johnny Rivers",
        "date": "1966",
        "meta": "Music",
        "detail": "'Poor Side of Town' — Johnny Rivers hit #1 in 1966."
      },
      {
        "id": "hit60-152",
        "front": "You Keep Me Hangin' On",
        "answer": "The Supremes",
        "date": "1966",
        "meta": "Music",
        "detail": "'You Keep Me Hangin' On' — The Supremes hit #1 in 1966."
      },
      {
        "id": "hit60-153",
        "front": "Winchester Cathedral",
        "answer": "The New Vaudeville Band",
        "date": "1966",
        "meta": "Music",
        "detail": "'Winchester Cathedral' — The New Vaudeville Band hit #1 in 1966."
      },
      {
        "id": "hit60-154",
        "front": "Good Vibrations",
        "answer": "The Beach Boys",
        "date": "1966",
        "meta": "Music",
        "detail": "'Good Vibrations' — The Beach Boys hit #1 in 1966."
      },
      {
        "id": "hit60-155",
        "front": "I'm a Believer",
        "answer": "The Monkees",
        "date": "1966",
        "meta": "Music",
        "detail": "'I'm a Believer' — The Monkees hit #1 in 1966."
      },
      {
        "id": "hit60-156",
        "front": "Kind of a Drag",
        "answer": "The Buckinghams",
        "date": "1967",
        "meta": "Music",
        "detail": "'Kind of a Drag' — The Buckinghams hit #1 in 1967."
      },
      {
        "id": "hit60-157",
        "front": "Ruby Tuesday",
        "answer": "The Rolling Stones",
        "date": "1967",
        "meta": "Music",
        "detail": "'Ruby Tuesday' — The Rolling Stones hit #1 in 1967."
      },
      {
        "id": "hit60-158",
        "front": "Love Is Here and Now You're Gone",
        "answer": "The Supremes",
        "date": "1967",
        "meta": "Music",
        "detail": "'Love Is Here and Now You're Gone' — The Supremes hit #1 in 1967."
      },
      {
        "id": "hit60-159",
        "front": "Penny Lane",
        "answer": "The Beatles",
        "date": "1967",
        "meta": "Music",
        "detail": "'Penny Lane' — The Beatles hit #1 in 1967."
      },
      {
        "id": "hit60-160",
        "front": "Happy Together",
        "answer": "The Turtles",
        "date": "1967",
        "meta": "Music",
        "detail": "'Happy Together' — The Turtles hit #1 in 1967."
      },
      {
        "id": "hit60-161",
        "front": "Somethin' Stupid",
        "answer": "Nancy Sinatra and Frank Sinatra",
        "date": "1967",
        "meta": "Music",
        "detail": "'Somethin' Stupid' — Nancy Sinatra and Frank Sinatra hit #1 in 1967."
      },
      {
        "id": "hit60-162",
        "front": "The Happening",
        "answer": "The Supremes",
        "date": "1967",
        "meta": "Music",
        "detail": "'The Happening' — The Supremes hit #1 in 1967."
      },
      {
        "id": "hit60-163",
        "front": "Groovin'",
        "answer": "The Young Rascals",
        "date": "1967",
        "meta": "Music",
        "detail": "'Groovin'' — The Young Rascals hit #1 in 1967."
      },
      {
        "id": "hit60-164",
        "front": "Respect",
        "answer": "Aretha Franklin",
        "date": "1967",
        "meta": "Music",
        "detail": "'Respect' — Aretha Franklin hit #1 in 1967."
      },
      {
        "id": "hit60-165",
        "front": "Windy",
        "answer": "The Association",
        "date": "1967",
        "meta": "Music",
        "detail": "'Windy' — The Association hit #1 in 1967."
      },
      {
        "id": "hit60-166",
        "front": "Light My Fire",
        "answer": "The Doors",
        "date": "1967",
        "meta": "Music",
        "detail": "'Light My Fire' — The Doors hit #1 in 1967."
      },
      {
        "id": "hit60-167",
        "front": "All You Need Is Love",
        "answer": "The Beatles",
        "date": "1967",
        "meta": "Music",
        "detail": "'All You Need Is Love' — The Beatles hit #1 in 1967."
      },
      {
        "id": "hit60-168",
        "front": "Ode to Billie Joe",
        "answer": "Bobbie Gentry",
        "date": "1967",
        "meta": "Music",
        "detail": "'Ode to Billie Joe' — Bobbie Gentry hit #1 in 1967."
      },
      {
        "id": "hit60-169",
        "front": "The Letter",
        "answer": "Box Tops",
        "date": "1967",
        "meta": "Music",
        "detail": "'The Letter' — Box Tops hit #1 in 1967."
      },
      {
        "id": "hit60-170",
        "front": "To Sir With Love",
        "answer": "Lulu",
        "date": "1967",
        "meta": "Music",
        "detail": "'To Sir With Love' — Lulu hit #1 in 1967."
      },
      {
        "id": "hit60-171",
        "front": "Incense and Peppermints",
        "answer": "Strawberry Alarm Clock",
        "date": "1967",
        "meta": "Music",
        "detail": "'Incense and Peppermints' — Strawberry Alarm Clock hit #1 in 1967."
      },
      {
        "id": "hit60-172",
        "front": "Daydream Believer",
        "answer": "The Monkees",
        "date": "1967",
        "meta": "Music",
        "detail": "'Daydream Believer' — The Monkees hit #1 in 1967."
      },
      {
        "id": "hit60-173",
        "front": "Hello, Goodbye",
        "answer": "The Beatles",
        "date": "1967",
        "meta": "Music",
        "detail": "'Hello, Goodbye' — The Beatles hit #1 in 1967."
      },
      {
        "id": "hit60-174",
        "front": "Judy in Disguise (With Glasses)",
        "answer": "John Fred & His Playboy Band",
        "date": "1968",
        "meta": "Music",
        "detail": "'Judy in Disguise (With Glasses)' — John Fred & His Playboy Band hit #1 in 1968."
      },
      {
        "id": "hit60-175",
        "front": "Green Tambourine",
        "answer": "The Lemon Pipers",
        "date": "1968",
        "meta": "Music",
        "detail": "'Green Tambourine' — The Lemon Pipers hit #1 in 1968."
      },
      {
        "id": "hit60-176",
        "front": "Love Is Blue",
        "answer": "Paul Mauriat",
        "date": "1968",
        "meta": "Music",
        "detail": "'Love Is Blue' — Paul Mauriat hit #1 in 1968."
      },
      {
        "id": "hit60-177",
        "front": "(Sittin' On) The Dock of the Bay",
        "answer": "Otis Redding",
        "date": "1968",
        "meta": "Music",
        "detail": "'(Sittin' On) The Dock of the Bay' — Otis Redding hit #1 in 1968."
      },
      {
        "id": "hit60-178",
        "front": "Honey",
        "answer": "Bobby Goldsboro",
        "date": "1968",
        "meta": "Music",
        "detail": "'Honey' — Bobby Goldsboro hit #1 in 1968."
      },
      {
        "id": "hit60-179",
        "front": "Tighten Up",
        "answer": "Archie Bell & the Drells",
        "date": "1968",
        "meta": "Music",
        "detail": "'Tighten Up' — Archie Bell & the Drells hit #1 in 1968."
      },
      {
        "id": "hit60-180",
        "front": "Mrs. Robinson",
        "answer": "Simon & Garfunkel",
        "date": "1968",
        "meta": "Music",
        "detail": "'Mrs. Robinson' — Simon & Garfunkel hit #1 in 1968."
      },
      {
        "id": "hit60-181",
        "front": "This Guy's in Love with You",
        "answer": "Herb Alpert",
        "date": "1968",
        "meta": "Music",
        "detail": "'This Guy's in Love with You' — Herb Alpert hit #1 in 1968."
      },
      {
        "id": "hit60-182",
        "front": "Grazing in the Grass",
        "answer": "Hugh Masekela",
        "date": "1968",
        "meta": "Music",
        "detail": "'Grazing in the Grass' — Hugh Masekela hit #1 in 1968."
      },
      {
        "id": "hit60-183",
        "front": "Hello, I Love You",
        "answer": "The Doors",
        "date": "1968",
        "meta": "Music",
        "detail": "'Hello, I Love You' — The Doors hit #1 in 1968."
      },
      {
        "id": "hit60-184",
        "front": "People Got to Be Free",
        "answer": "The Rascals",
        "date": "1968",
        "meta": "Music",
        "detail": "'People Got to Be Free' — The Rascals hit #1 in 1968."
      },
      {
        "id": "hit60-185",
        "front": "Harper Valley P.T.A.",
        "answer": "Jeannie C. Riley",
        "date": "1968",
        "meta": "Music",
        "detail": "'Harper Valley P.T.A.' — Jeannie C. Riley hit #1 in 1968."
      },
      {
        "id": "hit60-186",
        "front": "Hey Jude",
        "answer": "The Beatles",
        "date": "1968",
        "meta": "Music",
        "detail": "'Hey Jude' — The Beatles hit #1 in 1968."
      },
      {
        "id": "hit60-187",
        "front": "Love Child",
        "answer": "Diana Ross & the Supremes",
        "date": "1968",
        "meta": "Music",
        "detail": "'Love Child' — Diana Ross & the Supremes hit #1 in 1968."
      },
      {
        "id": "hit60-188",
        "front": "I Heard It Through the Grapevine",
        "answer": "Marvin Gaye",
        "date": "1968",
        "meta": "Music",
        "detail": "'I Heard It Through the Grapevine' — Marvin Gaye hit #1 in 1968."
      },
      {
        "id": "hit60-189",
        "front": "Crimson and Clover",
        "answer": "Tommy James and the Shondells",
        "date": "1969",
        "meta": "Music",
        "detail": "'Crimson and Clover' — Tommy James and the Shondells hit #1 in 1969."
      },
      {
        "id": "hit60-190",
        "front": "Everyday People",
        "answer": "Sly and the Family Stone",
        "date": "1969",
        "meta": "Music",
        "detail": "'Everyday People' — Sly and the Family Stone hit #1 in 1969."
      },
      {
        "id": "hit60-191",
        "front": "Dizzy",
        "answer": "Tommy Roe",
        "date": "1969",
        "meta": "Music",
        "detail": "'Dizzy' — Tommy Roe hit #1 in 1969."
      },
      {
        "id": "hit60-192",
        "front": "Aquarius/Let the Sunshine In",
        "answer": "The 5th Dimension",
        "date": "1969",
        "meta": "Music",
        "detail": "'Aquarius/Let the Sunshine In' — The 5th Dimension hit #1 in 1969."
      },
      {
        "id": "hit60-193",
        "front": "Get Back",
        "answer": "The Beatles with Billy Preston",
        "date": "1969",
        "meta": "Music",
        "detail": "'Get Back' — The Beatles with Billy Preston hit #1 in 1969."
      },
      {
        "id": "hit60-194",
        "front": "Love Theme from Romeo and Juliet",
        "answer": "Henry Mancini",
        "date": "1969",
        "meta": "Music",
        "detail": "'Love Theme from Romeo and Juliet' — Henry Mancini hit #1 in 1969."
      },
      {
        "id": "hit60-195",
        "front": "In the Year 2525",
        "answer": "Zager and Evans",
        "date": "1969",
        "meta": "Music",
        "detail": "'In the Year 2525' — Zager and Evans hit #1 in 1969."
      },
      {
        "id": "hit60-196",
        "front": "Honky Tonk Women",
        "answer": "The Rolling Stones",
        "date": "1969",
        "meta": "Music",
        "detail": "'Honky Tonk Women' — The Rolling Stones hit #1 in 1969."
      },
      {
        "id": "hit60-197",
        "front": "Sugar, Sugar",
        "answer": "The Archies",
        "date": "1969",
        "meta": "Music",
        "detail": "'Sugar, Sugar' — The Archies hit #1 in 1969."
      },
      {
        "id": "hit60-198",
        "front": "I Can't Get Next to You",
        "answer": "The Temptations",
        "date": "1969",
        "meta": "Music",
        "detail": "'I Can't Get Next to You' — The Temptations hit #1 in 1969."
      },
      {
        "id": "hit60-199",
        "front": "Suspicious Minds",
        "answer": "Elvis Presley",
        "date": "1969",
        "meta": "Music",
        "detail": "'Suspicious Minds' — Elvis Presley hit #1 in 1969."
      },
      {
        "id": "hit60-200",
        "front": "Wedding Bell Blues",
        "answer": "The 5th Dimension",
        "date": "1969",
        "meta": "Music",
        "detail": "'Wedding Bell Blues' — The 5th Dimension hit #1 in 1969."
      },
      {
        "id": "hit60-201",
        "front": "Come Together / Something",
        "answer": "The Beatles",
        "date": "1969",
        "meta": "Music",
        "detail": "'Come Together / Something' — The Beatles hit #1 in 1969."
      },
      {
        "id": "hit60-202",
        "front": "Na Na Hey Hey Kiss Him Goodbye",
        "answer": "Steam",
        "date": "1969",
        "meta": "Music",
        "detail": "'Na Na Hey Hey Kiss Him Goodbye' — Steam hit #1 in 1969."
      },
      {
        "id": "hit60-203",
        "front": "Leaving on a Jet Plane",
        "answer": "Peter, Paul & Mary",
        "date": "1969",
        "meta": "Music",
        "detail": "'Leaving on a Jet Plane' — Peter, Paul & Mary hit #1 in 1969."
      },
      {
        "id": "hit60-204",
        "front": "Someday We'll Be Together",
        "answer": "Diana Ross & the Supremes",
        "date": "1969",
        "meta": "Music",
        "detail": "'Someday We'll Be Together' — Diana Ross & the Supremes hit #1 in 1969."
      }
    ]
  },
  {
    "id": "hits-70s",
    "name": "#1 Hits of the '70s",
    "subtitle": "Song → artist",
    "category": 6,
    "entries": [
      {
        "id": "hit70-1",
        "front": "Raindrops Keep Fallin' On My Head",
        "answer": "B. J. Thomas",
        "date": "1970",
        "meta": "Music",
        "detail": "'Raindrops Keep Fallin' On My Head' — B. J. Thomas hit #1 in 1970."
      },
      {
        "id": "hit70-2",
        "front": "I Want You Back",
        "answer": "The Jackson 5",
        "date": "1970",
        "meta": "Music",
        "detail": "'I Want You Back' — The Jackson 5 hit #1 in 1970."
      },
      {
        "id": "hit70-3",
        "front": "Venus",
        "answer": "Shocking Blue",
        "date": "1970",
        "meta": "Music",
        "detail": "'Venus' — Shocking Blue hit #1 in 1970."
      },
      {
        "id": "hit70-4",
        "front": "Thank You (Falettinme Be Mice Elf Agin) / Everybody Is a Star",
        "answer": "Sly & the Family Stone",
        "date": "1970",
        "meta": "Music",
        "detail": "'Thank You (Falettinme Be Mice Elf Agin) / Everybody Is a Star' — Sly & the Family Stone hit #1 in 1970."
      },
      {
        "id": "hit70-5",
        "front": "Bridge Over Troubled Water",
        "answer": "Simon & Garfunkel",
        "date": "1970",
        "meta": "Music",
        "detail": "'Bridge Over Troubled Water' — Simon & Garfunkel hit #1 in 1970."
      },
      {
        "id": "hit70-6",
        "front": "Let It Be",
        "answer": "The Beatles",
        "date": "1970",
        "meta": "Music",
        "detail": "'Let It Be' — The Beatles hit #1 in 1970."
      },
      {
        "id": "hit70-7",
        "front": "ABC",
        "answer": "The Jackson 5",
        "date": "1970",
        "meta": "Music",
        "detail": "'ABC' — The Jackson 5 hit #1 in 1970."
      },
      {
        "id": "hit70-8",
        "front": "American Woman / No Sugar Tonight",
        "answer": "The Guess Who",
        "date": "1970",
        "meta": "Music",
        "detail": "'American Woman / No Sugar Tonight' — The Guess Who hit #1 in 1970."
      },
      {
        "id": "hit70-9",
        "front": "Everything Is Beautiful",
        "answer": "Ray Stevens",
        "date": "1970",
        "meta": "Music",
        "detail": "'Everything Is Beautiful' — Ray Stevens hit #1 in 1970."
      },
      {
        "id": "hit70-10",
        "front": "The Long and Winding Road / For You Blue",
        "answer": "The Beatles",
        "date": "1970",
        "meta": "Music",
        "detail": "'The Long and Winding Road / For You Blue' — The Beatles hit #1 in 1970."
      },
      {
        "id": "hit70-11",
        "front": "The Love You Save",
        "answer": "The Jackson 5",
        "date": "1970",
        "meta": "Music",
        "detail": "'The Love You Save' — The Jackson 5 hit #1 in 1970."
      },
      {
        "id": "hit70-12",
        "front": "Mama Told Me (Not to Come)",
        "answer": "Three Dog Night",
        "date": "1970",
        "meta": "Music",
        "detail": "'Mama Told Me (Not to Come)' — Three Dog Night hit #1 in 1970."
      },
      {
        "id": "hit70-13",
        "front": "(They Long to Be) Close to You",
        "answer": "The Carpenters",
        "date": "1970",
        "meta": "Music",
        "detail": "'(They Long to Be) Close to You' — The Carpenters hit #1 in 1970."
      },
      {
        "id": "hit70-14",
        "front": "Make It with You",
        "answer": "Bread",
        "date": "1970",
        "meta": "Music",
        "detail": "'Make It with You' — Bread hit #1 in 1970."
      },
      {
        "id": "hit70-15",
        "front": "War",
        "answer": "Edwin Starr",
        "date": "1970",
        "meta": "Music",
        "detail": "'War' — Edwin Starr hit #1 in 1970."
      },
      {
        "id": "hit70-16",
        "front": "Ain't No Mountain High Enough",
        "answer": "Diana Ross",
        "date": "1970",
        "meta": "Music",
        "detail": "'Ain't No Mountain High Enough' — Diana Ross hit #1 in 1970."
      },
      {
        "id": "hit70-17",
        "front": "Cracklin' Rosie",
        "answer": "Neil Diamond",
        "date": "1970",
        "meta": "Music",
        "detail": "'Cracklin' Rosie' — Neil Diamond hit #1 in 1970."
      },
      {
        "id": "hit70-18",
        "front": "I'll Be There",
        "answer": "The Jackson 5",
        "date": "1970",
        "meta": "Music",
        "detail": "'I'll Be There' — The Jackson 5 hit #1 in 1970."
      },
      {
        "id": "hit70-19",
        "front": "I Think I Love You",
        "answer": "The Partridge Family",
        "date": "1970",
        "meta": "Music",
        "detail": "'I Think I Love You' — The Partridge Family hit #1 in 1970."
      },
      {
        "id": "hit70-20",
        "front": "The Tears of a Clown",
        "answer": "Smokey Robinson & the Miracles",
        "date": "1970",
        "meta": "Music",
        "detail": "'The Tears of a Clown' — Smokey Robinson & the Miracles hit #1 in 1970."
      },
      {
        "id": "hit70-21",
        "front": "My Sweet Lord / Isn't It a Pity",
        "answer": "George Harrison",
        "date": "1970",
        "meta": "Music",
        "detail": "'My Sweet Lord / Isn't It a Pity' — George Harrison hit #1 in 1970."
      },
      {
        "id": "hit70-22",
        "front": "Knock Three Times",
        "answer": "Tony Orlando and Dawn",
        "date": "1971",
        "meta": "Music",
        "detail": "'Knock Three Times' — Tony Orlando and Dawn hit #1 in 1971."
      },
      {
        "id": "hit70-23",
        "front": "One Bad Apple",
        "answer": "The Osmonds",
        "date": "1971",
        "meta": "Music",
        "detail": "'One Bad Apple' — The Osmonds hit #1 in 1971."
      },
      {
        "id": "hit70-24",
        "front": "Me and Bobby McGee",
        "answer": "Janis Joplin",
        "date": "1971",
        "meta": "Music",
        "detail": "'Me and Bobby McGee' — Janis Joplin hit #1 in 1971."
      },
      {
        "id": "hit70-25",
        "front": "Just My Imagination (Running Away with Me)",
        "answer": "The Temptations",
        "date": "1971",
        "meta": "Music",
        "detail": "'Just My Imagination (Running Away with Me)' — The Temptations hit #1 in 1971."
      },
      {
        "id": "hit70-26",
        "front": "Joy to the World",
        "answer": "Three Dog Night",
        "date": "1971",
        "meta": "Music",
        "detail": "'Joy to the World' — Three Dog Night hit #1 in 1971."
      },
      {
        "id": "hit70-27",
        "front": "Brown Sugar",
        "answer": "The Rolling Stones",
        "date": "1971",
        "meta": "Music",
        "detail": "'Brown Sugar' — The Rolling Stones hit #1 in 1971."
      },
      {
        "id": "hit70-28",
        "front": "Want Ads",
        "answer": "The Honey Cone",
        "date": "1971",
        "meta": "Music",
        "detail": "'Want Ads' — The Honey Cone hit #1 in 1971."
      },
      {
        "id": "hit70-29",
        "front": "It's Too Late / I Feel the Earth Move",
        "answer": "Carole King",
        "date": "1971",
        "meta": "Music",
        "detail": "'It's Too Late / I Feel the Earth Move' — Carole King hit #1 in 1971."
      },
      {
        "id": "hit70-30",
        "front": "Indian Reservation (The Lament of the Cherokee Reservation Indian)",
        "answer": "Paul Revere & the Raiders",
        "date": "1971",
        "meta": "Music",
        "detail": "'Indian Reservation (The Lament of the Cherokee Reservation Indian)' — Paul Revere & the Raiders hit #1 in 1971."
      },
      {
        "id": "hit70-31",
        "front": "You've Got a Friend",
        "answer": "James Taylor",
        "date": "1971",
        "meta": "Music",
        "detail": "'You've Got a Friend' — James Taylor hit #1 in 1971."
      },
      {
        "id": "hit70-32",
        "front": "How Can You Mend a Broken Heart",
        "answer": "Bee Gees",
        "date": "1971",
        "meta": "Music",
        "detail": "'How Can You Mend a Broken Heart' — Bee Gees hit #1 in 1971."
      },
      {
        "id": "hit70-33",
        "front": "Uncle Albert/Admiral Halsey",
        "answer": "Paul McCartney and Linda McCartney",
        "date": "1971",
        "meta": "Music",
        "detail": "'Uncle Albert/Admiral Halsey' — Paul McCartney and Linda McCartney hit #1 in 1971."
      },
      {
        "id": "hit70-34",
        "front": "Go Away Little Girl",
        "answer": "Donny Osmond",
        "date": "1971",
        "meta": "Music",
        "detail": "'Go Away Little Girl' — Donny Osmond hit #1 in 1971."
      },
      {
        "id": "hit70-35",
        "front": "Maggie May / Reason to Believe",
        "answer": "Rod Stewart",
        "date": "1971",
        "meta": "Music",
        "detail": "'Maggie May / Reason to Believe' — Rod Stewart hit #1 in 1971."
      },
      {
        "id": "hit70-36",
        "front": "Gypsys, Tramps & Thieves",
        "answer": "Cher",
        "date": "1971",
        "meta": "Music",
        "detail": "'Gypsys, Tramps & Thieves' — Cher hit #1 in 1971."
      },
      {
        "id": "hit70-37",
        "front": "Theme from Shaft",
        "answer": "Isaac Hayes",
        "date": "1971",
        "meta": "Music",
        "detail": "'Theme from Shaft' — Isaac Hayes hit #1 in 1971."
      },
      {
        "id": "hit70-38",
        "front": "Family Affair",
        "answer": "Sly and the Family Stone",
        "date": "1971",
        "meta": "Music",
        "detail": "'Family Affair' — Sly and the Family Stone hit #1 in 1971."
      },
      {
        "id": "hit70-39",
        "front": "Brand New Key",
        "answer": "Melanie",
        "date": "1971",
        "meta": "Music",
        "detail": "'Brand New Key' — Melanie hit #1 in 1971."
      },
      {
        "id": "hit70-40",
        "front": "American Pie",
        "answer": "Don McLean",
        "date": "1972",
        "meta": "Music",
        "detail": "'American Pie' — Don McLean hit #1 in 1972."
      },
      {
        "id": "hit70-41",
        "front": "Let's Stay Together",
        "answer": "Al Green",
        "date": "1972",
        "meta": "Music",
        "detail": "'Let's Stay Together' — Al Green hit #1 in 1972."
      },
      {
        "id": "hit70-42",
        "front": "Without You",
        "answer": "Nilsson",
        "date": "1972",
        "meta": "Music",
        "detail": "'Without You' — Nilsson hit #1 in 1972."
      },
      {
        "id": "hit70-43",
        "front": "Heart of Gold",
        "answer": "Neil Young",
        "date": "1972",
        "meta": "Music",
        "detail": "'Heart of Gold' — Neil Young hit #1 in 1972."
      },
      {
        "id": "hit70-44",
        "front": "A Horse with No Name",
        "answer": "America",
        "date": "1972",
        "meta": "Music",
        "detail": "'A Horse with No Name' — America hit #1 in 1972."
      },
      {
        "id": "hit70-45",
        "front": "The First Time Ever I Saw Your Face",
        "answer": "Roberta Flack",
        "date": "1972",
        "meta": "Music",
        "detail": "'The First Time Ever I Saw Your Face' — Roberta Flack hit #1 in 1972."
      },
      {
        "id": "hit70-46",
        "front": "Oh Girl",
        "answer": "The Chi-Lites",
        "date": "1972",
        "meta": "Music",
        "detail": "'Oh Girl' — The Chi-Lites hit #1 in 1972."
      },
      {
        "id": "hit70-47",
        "front": "I'll Take You There",
        "answer": "The Staple Singers",
        "date": "1972",
        "meta": "Music",
        "detail": "'I'll Take You There' — The Staple Singers hit #1 in 1972."
      },
      {
        "id": "hit70-48",
        "front": "Candy Man",
        "answer": "Sammy Davis Jr.",
        "date": "1972",
        "meta": "Music",
        "detail": "'Candy Man' — Sammy Davis Jr. hit #1 in 1972."
      },
      {
        "id": "hit70-49",
        "front": "Song Sung Blue",
        "answer": "Neil Diamond",
        "date": "1972",
        "meta": "Music",
        "detail": "'Song Sung Blue' — Neil Diamond hit #1 in 1972."
      },
      {
        "id": "hit70-50",
        "front": "Lean On Me",
        "answer": "Bill Withers",
        "date": "1972",
        "meta": "Music",
        "detail": "'Lean On Me' — Bill Withers hit #1 in 1972."
      },
      {
        "id": "hit70-51",
        "front": "Alone Again (Naturally)",
        "answer": "Gilbert O'Sullivan",
        "date": "1972",
        "meta": "Music",
        "detail": "'Alone Again (Naturally)' — Gilbert O'Sullivan hit #1 in 1972."
      },
      {
        "id": "hit70-52",
        "front": "Brandy (You're a Fine Girl)",
        "answer": "Looking Glass",
        "date": "1972",
        "meta": "Music",
        "detail": "'Brandy (You're a Fine Girl)' — Looking Glass hit #1 in 1972."
      },
      {
        "id": "hit70-53",
        "front": "Black and White",
        "answer": "Three Dog Night",
        "date": "1972",
        "meta": "Music",
        "detail": "'Black and White' — Three Dog Night hit #1 in 1972."
      },
      {
        "id": "hit70-54",
        "front": "Baby, Don't Get Hooked on Me",
        "answer": "Mac Davis",
        "date": "1972",
        "meta": "Music",
        "detail": "'Baby, Don't Get Hooked on Me' — Mac Davis hit #1 in 1972."
      },
      {
        "id": "hit70-55",
        "front": "Ben",
        "answer": "Michael Jackson",
        "date": "1972",
        "meta": "Music",
        "detail": "'Ben' — Michael Jackson hit #1 in 1972."
      },
      {
        "id": "hit70-56",
        "front": "My Ding-a-Ling",
        "answer": "Chuck Berry",
        "date": "1972",
        "meta": "Music",
        "detail": "'My Ding-a-Ling' — Chuck Berry hit #1 in 1972."
      },
      {
        "id": "hit70-57",
        "front": "I Can See Clearly Now",
        "answer": "Johnny Nash",
        "date": "1972",
        "meta": "Music",
        "detail": "'I Can See Clearly Now' — Johnny Nash hit #1 in 1972."
      },
      {
        "id": "hit70-58",
        "front": "Papa Was a Rollin' Stone",
        "answer": "The Temptations",
        "date": "1972",
        "meta": "Music",
        "detail": "'Papa Was a Rollin' Stone' — The Temptations hit #1 in 1972."
      },
      {
        "id": "hit70-59",
        "front": "I Am Woman",
        "answer": "Helen Reddy",
        "date": "1972",
        "meta": "Music",
        "detail": "'I Am Woman' — Helen Reddy hit #1 in 1972."
      },
      {
        "id": "hit70-60",
        "front": "Me and Mrs. Jones",
        "answer": "Billy Paul",
        "date": "1972",
        "meta": "Music",
        "detail": "'Me and Mrs. Jones' — Billy Paul hit #1 in 1972."
      },
      {
        "id": "hit70-61",
        "front": "You're So Vain",
        "answer": "Carly Simon",
        "date": "1973",
        "meta": "Music",
        "detail": "'You're So Vain' — Carly Simon hit #1 in 1973."
      },
      {
        "id": "hit70-62",
        "front": "Superstition",
        "answer": "Stevie Wonder",
        "date": "1973",
        "meta": "Music",
        "detail": "'Superstition' — Stevie Wonder hit #1 in 1973."
      },
      {
        "id": "hit70-63",
        "front": "Crocodile Rock",
        "answer": "Elton John",
        "date": "1973",
        "meta": "Music",
        "detail": "'Crocodile Rock' — Elton John hit #1 in 1973."
      },
      {
        "id": "hit70-64",
        "front": "Killing Me Softly with His Song",
        "answer": "Roberta Flack",
        "date": "1973",
        "meta": "Music",
        "detail": "'Killing Me Softly with His Song' — Roberta Flack hit #1 in 1973."
      },
      {
        "id": "hit70-65",
        "front": "Love Train",
        "answer": "The O'Jays",
        "date": "1973",
        "meta": "Music",
        "detail": "'Love Train' — The O'Jays hit #1 in 1973."
      },
      {
        "id": "hit70-66",
        "front": "The Night the Lights Went Out in Georgia",
        "answer": "Vicki Lawrence",
        "date": "1973",
        "meta": "Music",
        "detail": "'The Night the Lights Went Out in Georgia' — Vicki Lawrence hit #1 in 1973."
      },
      {
        "id": "hit70-67",
        "front": "Tie a Yellow Ribbon Round the Ole Oak Tree",
        "answer": "Tony Orlando and Dawn",
        "date": "1973",
        "meta": "Music",
        "detail": "'Tie a Yellow Ribbon Round the Ole Oak Tree' — Tony Orlando and Dawn hit #1 in 1973."
      },
      {
        "id": "hit70-68",
        "front": "You Are the Sunshine of My Life",
        "answer": "Stevie Wonder",
        "date": "1973",
        "meta": "Music",
        "detail": "'You Are the Sunshine of My Life' — Stevie Wonder hit #1 in 1973."
      },
      {
        "id": "hit70-69",
        "front": "Frankenstein",
        "answer": "The Edgar Winter Group",
        "date": "1973",
        "meta": "Music",
        "detail": "'Frankenstein' — The Edgar Winter Group hit #1 in 1973."
      },
      {
        "id": "hit70-70",
        "front": "My Love",
        "answer": "Paul McCartney and Wings",
        "date": "1973",
        "meta": "Music",
        "detail": "'My Love' — Paul McCartney and Wings hit #1 in 1973."
      },
      {
        "id": "hit70-71",
        "front": "Give Me Love (Give Me Peace On Earth)",
        "answer": "George Harrison",
        "date": "1973",
        "meta": "Music",
        "detail": "'Give Me Love (Give Me Peace On Earth)' — George Harrison hit #1 in 1973."
      },
      {
        "id": "hit70-72",
        "front": "Will It Go Round in Circles",
        "answer": "Billy Preston",
        "date": "1973",
        "meta": "Music",
        "detail": "'Will It Go Round in Circles' — Billy Preston hit #1 in 1973."
      },
      {
        "id": "hit70-73",
        "front": "Bad, Bad Leroy Brown",
        "answer": "Jim Croce",
        "date": "1973",
        "meta": "Music",
        "detail": "'Bad, Bad Leroy Brown' — Jim Croce hit #1 in 1973."
      },
      {
        "id": "hit70-74",
        "front": "The Morning After",
        "answer": "Maureen McGovern",
        "date": "1973",
        "meta": "Music",
        "detail": "'The Morning After' — Maureen McGovern hit #1 in 1973."
      },
      {
        "id": "hit70-75",
        "front": "Touch Me in the Morning",
        "answer": "Diana Ross",
        "date": "1973",
        "meta": "Music",
        "detail": "'Touch Me in the Morning' — Diana Ross hit #1 in 1973."
      },
      {
        "id": "hit70-76",
        "front": "Brother Louie",
        "answer": "Stories",
        "date": "1973",
        "meta": "Music",
        "detail": "'Brother Louie' — Stories hit #1 in 1973."
      },
      {
        "id": "hit70-77",
        "front": "Let's Get It On",
        "answer": "Marvin Gaye",
        "date": "1973",
        "meta": "Music",
        "detail": "'Let's Get It On' — Marvin Gaye hit #1 in 1973."
      },
      {
        "id": "hit70-78",
        "front": "Delta Dawn",
        "answer": "Helen Reddy",
        "date": "1973",
        "meta": "Music",
        "detail": "'Delta Dawn' — Helen Reddy hit #1 in 1973."
      },
      {
        "id": "hit70-79",
        "front": "We're an American Band",
        "answer": "Grand Funk",
        "date": "1973",
        "meta": "Music",
        "detail": "'We're an American Band' — Grand Funk hit #1 in 1973."
      },
      {
        "id": "hit70-80",
        "front": "Half-Breed",
        "answer": "Cher",
        "date": "1973",
        "meta": "Music",
        "detail": "'Half-Breed' — Cher hit #1 in 1973."
      },
      {
        "id": "hit70-81",
        "front": "Angie",
        "answer": "The Rolling Stones",
        "date": "1973",
        "meta": "Music",
        "detail": "'Angie' — The Rolling Stones hit #1 in 1973."
      },
      {
        "id": "hit70-82",
        "front": "Midnight Train to Georgia",
        "answer": "Gladys Knight & the Pips",
        "date": "1973",
        "meta": "Music",
        "detail": "'Midnight Train to Georgia' — Gladys Knight & the Pips hit #1 in 1973."
      },
      {
        "id": "hit70-83",
        "front": "Keep On Truckin'",
        "answer": "Eddie Kendricks",
        "date": "1973",
        "meta": "Music",
        "detail": "'Keep On Truckin'' — Eddie Kendricks hit #1 in 1973."
      },
      {
        "id": "hit70-84",
        "front": "Photograph",
        "answer": "Ringo Starr",
        "date": "1973",
        "meta": "Music",
        "detail": "'Photograph' — Ringo Starr hit #1 in 1973."
      },
      {
        "id": "hit70-85",
        "front": "Top of the World",
        "answer": "The Carpenters",
        "date": "1973",
        "meta": "Music",
        "detail": "'Top of the World' — The Carpenters hit #1 in 1973."
      },
      {
        "id": "hit70-86",
        "front": "The Most Beautiful Girl",
        "answer": "Charlie Rich",
        "date": "1973",
        "meta": "Music",
        "detail": "'The Most Beautiful Girl' — Charlie Rich hit #1 in 1973."
      },
      {
        "id": "hit70-87",
        "front": "Time in a Bottle",
        "answer": "Jim Croce",
        "date": "1973",
        "meta": "Music",
        "detail": "'Time in a Bottle' — Jim Croce hit #1 in 1973."
      },
      {
        "id": "hit70-88",
        "front": "The Joker",
        "answer": "Steve Miller Band",
        "date": "1974",
        "meta": "Music",
        "detail": "'The Joker' — Steve Miller Band hit #1 in 1974."
      },
      {
        "id": "hit70-89",
        "front": "Show and Tell",
        "answer": "Al Wilson",
        "date": "1974",
        "meta": "Music",
        "detail": "'Show and Tell' — Al Wilson hit #1 in 1974."
      },
      {
        "id": "hit70-90",
        "front": "You're Sixteen",
        "answer": "Ringo Starr",
        "date": "1974",
        "meta": "Music",
        "detail": "'You're Sixteen' — Ringo Starr hit #1 in 1974."
      },
      {
        "id": "hit70-91",
        "front": "The Way We Were",
        "answer": "Barbra Streisand",
        "date": "1974",
        "meta": "Music",
        "detail": "'The Way We Were' — Barbra Streisand hit #1 in 1974."
      },
      {
        "id": "hit70-92",
        "front": "Love's Theme",
        "answer": "Love Unlimited Orchestra",
        "date": "1974",
        "meta": "Music",
        "detail": "'Love's Theme' — Love Unlimited Orchestra hit #1 in 1974."
      },
      {
        "id": "hit70-93",
        "front": "Seasons in the Sun",
        "answer": "Terry Jacks",
        "date": "1974",
        "meta": "Music",
        "detail": "'Seasons in the Sun' — Terry Jacks hit #1 in 1974."
      },
      {
        "id": "hit70-94",
        "front": "Dark Lady",
        "answer": "Cher",
        "date": "1974",
        "meta": "Music",
        "detail": "'Dark Lady' — Cher hit #1 in 1974."
      },
      {
        "id": "hit70-95",
        "front": "Sunshine on My Shoulders",
        "answer": "John Denver",
        "date": "1974",
        "meta": "Music",
        "detail": "'Sunshine on My Shoulders' — John Denver hit #1 in 1974."
      },
      {
        "id": "hit70-96",
        "front": "Hooked on a Feeling",
        "answer": "Blue Swede",
        "date": "1974",
        "meta": "Music",
        "detail": "'Hooked on a Feeling' — Blue Swede hit #1 in 1974."
      },
      {
        "id": "hit70-97",
        "front": "Bennie and the Jets",
        "answer": "Elton John",
        "date": "1974",
        "meta": "Music",
        "detail": "'Bennie and the Jets' — Elton John hit #1 in 1974."
      },
      {
        "id": "hit70-98",
        "front": "TSOP",
        "answer": "MFSB and The Three Degrees",
        "date": "1974",
        "meta": "Music",
        "detail": "'TSOP' — MFSB and The Three Degrees hit #1 in 1974."
      },
      {
        "id": "hit70-99",
        "front": "The Loco-Motion",
        "answer": "Grand Funk",
        "date": "1974",
        "meta": "Music",
        "detail": "'The Loco-Motion' — Grand Funk hit #1 in 1974."
      },
      {
        "id": "hit70-100",
        "front": "The Streak",
        "answer": "Ray Stevens",
        "date": "1974",
        "meta": "Music",
        "detail": "'The Streak' — Ray Stevens hit #1 in 1974."
      },
      {
        "id": "hit70-101",
        "front": "Band on the Run",
        "answer": "Paul McCartney and Wings",
        "date": "1974",
        "meta": "Music",
        "detail": "'Band on the Run' — Paul McCartney and Wings hit #1 in 1974."
      },
      {
        "id": "hit70-102",
        "front": "Billy, Don't Be a Hero",
        "answer": "Bo Donaldson and The Heywoods",
        "date": "1974",
        "meta": "Music",
        "detail": "'Billy, Don't Be a Hero' — Bo Donaldson and The Heywoods hit #1 in 1974."
      },
      {
        "id": "hit70-103",
        "front": "Sundown",
        "answer": "Gordon Lightfoot",
        "date": "1974",
        "meta": "Music",
        "detail": "'Sundown' — Gordon Lightfoot hit #1 in 1974."
      },
      {
        "id": "hit70-104",
        "front": "Rock the Boat",
        "answer": "The Hues Corporation",
        "date": "1974",
        "meta": "Music",
        "detail": "'Rock the Boat' — The Hues Corporation hit #1 in 1974."
      },
      {
        "id": "hit70-105",
        "front": "Rock Your Baby",
        "answer": "George McCrae",
        "date": "1974",
        "meta": "Music",
        "detail": "'Rock Your Baby' — George McCrae hit #1 in 1974."
      },
      {
        "id": "hit70-106",
        "front": "Annie's Song",
        "answer": "John Denver",
        "date": "1974",
        "meta": "Music",
        "detail": "'Annie's Song' — John Denver hit #1 in 1974."
      },
      {
        "id": "hit70-107",
        "front": "Feel Like Makin' Love",
        "answer": "Roberta Flack",
        "date": "1974",
        "meta": "Music",
        "detail": "'Feel Like Makin' Love' — Roberta Flack hit #1 in 1974."
      },
      {
        "id": "hit70-108",
        "front": "The Night Chicago Died",
        "answer": "Paper Lace",
        "date": "1974",
        "meta": "Music",
        "detail": "'The Night Chicago Died' — Paper Lace hit #1 in 1974."
      },
      {
        "id": "hit70-109",
        "front": "(You're) Having My Baby",
        "answer": "Paul Anka and Odia Coates",
        "date": "1974",
        "meta": "Music",
        "detail": "'(You're) Having My Baby' — Paul Anka and Odia Coates hit #1 in 1974."
      },
      {
        "id": "hit70-110",
        "front": "I Shot the Sheriff",
        "answer": "Eric Clapton",
        "date": "1974",
        "meta": "Music",
        "detail": "'I Shot the Sheriff' — Eric Clapton hit #1 in 1974."
      },
      {
        "id": "hit70-111",
        "front": "Can't Get Enough of Your Love, Babe",
        "answer": "Barry White",
        "date": "1974",
        "meta": "Music",
        "detail": "'Can't Get Enough of Your Love, Babe' — Barry White hit #1 in 1974."
      },
      {
        "id": "hit70-112",
        "front": "Rock Me Gently",
        "answer": "Andy Kim",
        "date": "1974",
        "meta": "Music",
        "detail": "'Rock Me Gently' — Andy Kim hit #1 in 1974."
      },
      {
        "id": "hit70-113",
        "front": "I Honestly Love You",
        "answer": "Olivia Newton-John",
        "date": "1974",
        "meta": "Music",
        "detail": "'I Honestly Love You' — Olivia Newton-John hit #1 in 1974."
      },
      {
        "id": "hit70-114",
        "front": "Nothing from Nothing",
        "answer": "Billy Preston",
        "date": "1974",
        "meta": "Music",
        "detail": "'Nothing from Nothing' — Billy Preston hit #1 in 1974."
      },
      {
        "id": "hit70-115",
        "front": "Then Came You",
        "answer": "Dionne Warwick and The Spinners",
        "date": "1974",
        "meta": "Music",
        "detail": "'Then Came You' — Dionne Warwick and The Spinners hit #1 in 1974."
      },
      {
        "id": "hit70-116",
        "front": "You Haven't Done Nothin'",
        "answer": "Stevie Wonder",
        "date": "1974",
        "meta": "Music",
        "detail": "'You Haven't Done Nothin'' — Stevie Wonder hit #1 in 1974."
      },
      {
        "id": "hit70-117",
        "front": "You Ain't Seen Nothing Yet",
        "answer": "Bachman-Turner Overdrive",
        "date": "1974",
        "meta": "Music",
        "detail": "'You Ain't Seen Nothing Yet' — Bachman-Turner Overdrive hit #1 in 1974."
      },
      {
        "id": "hit70-118",
        "front": "Whatever Gets You Thru the Night",
        "answer": "John Lennon",
        "date": "1974",
        "meta": "Music",
        "detail": "'Whatever Gets You Thru the Night' — John Lennon hit #1 in 1974."
      },
      {
        "id": "hit70-119",
        "front": "I Can Help",
        "answer": "Billy Swan",
        "date": "1974",
        "meta": "Music",
        "detail": "'I Can Help' — Billy Swan hit #1 in 1974."
      },
      {
        "id": "hit70-120",
        "front": "Kung Fu Fighting",
        "answer": "Carl Douglas",
        "date": "1974",
        "meta": "Music",
        "detail": "'Kung Fu Fighting' — Carl Douglas hit #1 in 1974."
      },
      {
        "id": "hit70-121",
        "front": "Cat's in the Cradle",
        "answer": "Harry Chapin",
        "date": "1974",
        "meta": "Music",
        "detail": "'Cat's in the Cradle' — Harry Chapin hit #1 in 1974."
      },
      {
        "id": "hit70-122",
        "front": "Angie Baby",
        "answer": "Helen Reddy",
        "date": "1974",
        "meta": "Music",
        "detail": "'Angie Baby' — Helen Reddy hit #1 in 1974."
      },
      {
        "id": "hit70-123",
        "front": "Lucy in the Sky with Diamonds",
        "answer": "Elton John",
        "date": "1975",
        "meta": "Music",
        "detail": "'Lucy in the Sky with Diamonds' — Elton John hit #1 in 1975."
      },
      {
        "id": "hit70-124",
        "front": "Mandy",
        "answer": "Barry Manilow",
        "date": "1975",
        "meta": "Music",
        "detail": "'Mandy' — Barry Manilow hit #1 in 1975."
      },
      {
        "id": "hit70-125",
        "front": "Please Mr. Postman",
        "answer": "The Carpenters",
        "date": "1975",
        "meta": "Music",
        "detail": "'Please Mr. Postman' — The Carpenters hit #1 in 1975."
      },
      {
        "id": "hit70-126",
        "front": "Laughter in the Rain",
        "answer": "Neil Sedaka",
        "date": "1975",
        "meta": "Music",
        "detail": "'Laughter in the Rain' — Neil Sedaka hit #1 in 1975."
      },
      {
        "id": "hit70-127",
        "front": "Fire",
        "answer": "Ohio Players",
        "date": "1975",
        "meta": "Music",
        "detail": "'Fire' — Ohio Players hit #1 in 1975."
      },
      {
        "id": "hit70-128",
        "front": "You're No Good",
        "answer": "Linda Ronstadt",
        "date": "1975",
        "meta": "Music",
        "detail": "'You're No Good' — Linda Ronstadt hit #1 in 1975."
      },
      {
        "id": "hit70-129",
        "front": "Pick Up the Pieces",
        "answer": "Average White Band",
        "date": "1975",
        "meta": "Music",
        "detail": "'Pick Up the Pieces' — Average White Band hit #1 in 1975."
      },
      {
        "id": "hit70-130",
        "front": "Best of My Love",
        "answer": "Eagles",
        "date": "1975",
        "meta": "Music",
        "detail": "'Best of My Love' — Eagles hit #1 in 1975."
      },
      {
        "id": "hit70-131",
        "front": "Have You Never Been Mellow",
        "answer": "Olivia Newton-John",
        "date": "1975",
        "meta": "Music",
        "detail": "'Have You Never Been Mellow' — Olivia Newton-John hit #1 in 1975."
      },
      {
        "id": "hit70-132",
        "front": "Black Water",
        "answer": "The Doobie Brothers",
        "date": "1975",
        "meta": "Music",
        "detail": "'Black Water' — The Doobie Brothers hit #1 in 1975."
      },
      {
        "id": "hit70-133",
        "front": "My Eyes Adored You",
        "answer": "Frankie Valli",
        "date": "1975",
        "meta": "Music",
        "detail": "'My Eyes Adored You' — Frankie Valli hit #1 in 1975."
      },
      {
        "id": "hit70-134",
        "front": "Lady Marmalade",
        "answer": "LaBelle",
        "date": "1975",
        "meta": "Music",
        "detail": "'Lady Marmalade' — LaBelle hit #1 in 1975."
      },
      {
        "id": "hit70-135",
        "front": "Lovin' You",
        "answer": "Minnie Riperton",
        "date": "1975",
        "meta": "Music",
        "detail": "'Lovin' You' — Minnie Riperton hit #1 in 1975."
      },
      {
        "id": "hit70-136",
        "front": "Philadelphia Freedom",
        "answer": "Elton John",
        "date": "1975",
        "meta": "Music",
        "detail": "'Philadelphia Freedom' — Elton John hit #1 in 1975."
      },
      {
        "id": "hit70-137",
        "front": "(Hey Won't You Play) Another Somebody Done Somebody Wrong Song",
        "answer": "B. J. Thomas",
        "date": "1975",
        "meta": "Music",
        "detail": "'(Hey Won't You Play) Another Somebody Done Somebody Wrong Song' — B. J. Thomas hit #1 in 1975."
      },
      {
        "id": "hit70-138",
        "front": "He Don't Love You (Like I Love You)",
        "answer": "Tony Orlando and Dawn",
        "date": "1975",
        "meta": "Music",
        "detail": "'He Don't Love You (Like I Love You)' — Tony Orlando and Dawn hit #1 in 1975."
      },
      {
        "id": "hit70-139",
        "front": "Shining Star",
        "answer": "Earth, Wind & Fire",
        "date": "1975",
        "meta": "Music",
        "detail": "'Shining Star' — Earth, Wind & Fire hit #1 in 1975."
      },
      {
        "id": "hit70-140",
        "front": "Before the Next Teardrop Falls",
        "answer": "Freddy Fender",
        "date": "1975",
        "meta": "Music",
        "detail": "'Before the Next Teardrop Falls' — Freddy Fender hit #1 in 1975."
      },
      {
        "id": "hit70-141",
        "front": "Thank God I'm a Country Boy",
        "answer": "John Denver",
        "date": "1975",
        "meta": "Music",
        "detail": "'Thank God I'm a Country Boy' — John Denver hit #1 in 1975."
      },
      {
        "id": "hit70-142",
        "front": "Sister Golden Hair",
        "answer": "America",
        "date": "1975",
        "meta": "Music",
        "detail": "'Sister Golden Hair' — America hit #1 in 1975."
      },
      {
        "id": "hit70-143",
        "front": "Love Will Keep Us Together",
        "answer": "Captain & Tennille",
        "date": "1975",
        "meta": "Music",
        "detail": "'Love Will Keep Us Together' — Captain & Tennille hit #1 in 1975."
      },
      {
        "id": "hit70-144",
        "front": "Listen to What the Man Said",
        "answer": "Paul McCartney and Wings",
        "date": "1975",
        "meta": "Music",
        "detail": "'Listen to What the Man Said' — Paul McCartney and Wings hit #1 in 1975."
      },
      {
        "id": "hit70-145",
        "front": "The Hustle",
        "answer": "Van McCoy and the Soul City Symphony",
        "date": "1975",
        "meta": "Music",
        "detail": "'The Hustle' — Van McCoy and the Soul City Symphony hit #1 in 1975."
      },
      {
        "id": "hit70-146",
        "front": "One of These Nights",
        "answer": "Eagles",
        "date": "1975",
        "meta": "Music",
        "detail": "'One of These Nights' — Eagles hit #1 in 1975."
      },
      {
        "id": "hit70-147",
        "front": "Jive Talkin'",
        "answer": "Bee Gees",
        "date": "1975",
        "meta": "Music",
        "detail": "'Jive Talkin'' — Bee Gees hit #1 in 1975."
      },
      {
        "id": "hit70-148",
        "front": "Fallin' in Love",
        "answer": "Hamilton, Joe Frank & Reynolds",
        "date": "1975",
        "meta": "Music",
        "detail": "'Fallin' in Love' — Hamilton, Joe Frank & Reynolds hit #1 in 1975."
      },
      {
        "id": "hit70-149",
        "front": "Get Down Tonight",
        "answer": "KC and the Sunshine Band",
        "date": "1975",
        "meta": "Music",
        "detail": "'Get Down Tonight' — KC and the Sunshine Band hit #1 in 1975."
      },
      {
        "id": "hit70-150",
        "front": "Rhinestone Cowboy",
        "answer": "Glen Campbell",
        "date": "1975",
        "meta": "Music",
        "detail": "'Rhinestone Cowboy' — Glen Campbell hit #1 in 1975."
      },
      {
        "id": "hit70-151",
        "front": "Fame",
        "answer": "David Bowie",
        "date": "1975",
        "meta": "Music",
        "detail": "'Fame' — David Bowie hit #1 in 1975."
      },
      {
        "id": "hit70-152",
        "front": "I'm Sorry",
        "answer": "John Denver",
        "date": "1975",
        "meta": "Music",
        "detail": "'I'm Sorry' — John Denver hit #1 in 1975."
      },
      {
        "id": "hit70-153",
        "front": "Bad Blood",
        "answer": "Neil Sedaka",
        "date": "1975",
        "meta": "Music",
        "detail": "'Bad Blood' — Neil Sedaka hit #1 in 1975."
      },
      {
        "id": "hit70-154",
        "front": "Island Girl",
        "answer": "Elton John",
        "date": "1975",
        "meta": "Music",
        "detail": "'Island Girl' — Elton John hit #1 in 1975."
      },
      {
        "id": "hit70-155",
        "front": "That's the Way (I Like It)",
        "answer": "KC and the Sunshine Band",
        "date": "1975",
        "meta": "Music",
        "detail": "'That's the Way (I Like It)' — KC and the Sunshine Band hit #1 in 1975."
      },
      {
        "id": "hit70-156",
        "front": "Fly, Robin, Fly",
        "answer": "Silver Convention",
        "date": "1975",
        "meta": "Music",
        "detail": "'Fly, Robin, Fly' — Silver Convention hit #1 in 1975."
      },
      {
        "id": "hit70-157",
        "front": "Let's Do It Again",
        "answer": "The Staple Singers",
        "date": "1975",
        "meta": "Music",
        "detail": "'Let's Do It Again' — The Staple Singers hit #1 in 1975."
      },
      {
        "id": "hit70-158",
        "front": "Saturday Night",
        "answer": "Bay City Rollers",
        "date": "1976",
        "meta": "Music",
        "detail": "'Saturday Night' — Bay City Rollers hit #1 in 1976."
      },
      {
        "id": "hit70-159",
        "front": "Convoy",
        "answer": "C. W. McCall",
        "date": "1976",
        "meta": "Music",
        "detail": "'Convoy' — C. W. McCall hit #1 in 1976."
      },
      {
        "id": "hit70-160",
        "front": "I Write the Songs",
        "answer": "Barry Manilow",
        "date": "1976",
        "meta": "Music",
        "detail": "'I Write the Songs' — Barry Manilow hit #1 in 1976."
      },
      {
        "id": "hit70-161",
        "front": "Theme from Mahogany (Do You Know Where You're Going To)",
        "answer": "Diana Ross",
        "date": "1976",
        "meta": "Music",
        "detail": "'Theme from Mahogany (Do You Know Where You're Going To)' — Diana Ross hit #1 in 1976."
      },
      {
        "id": "hit70-162",
        "front": "Love Rollercoaster",
        "answer": "Ohio Players",
        "date": "1976",
        "meta": "Music",
        "detail": "'Love Rollercoaster' — Ohio Players hit #1 in 1976."
      },
      {
        "id": "hit70-163",
        "front": "50 Ways to Leave Your Lover",
        "answer": "Paul Simon",
        "date": "1976",
        "meta": "Music",
        "detail": "'50 Ways to Leave Your Lover' — Paul Simon hit #1 in 1976."
      },
      {
        "id": "hit70-164",
        "front": "Theme From S.W.A.T.",
        "answer": "Rhythm Heritage",
        "date": "1976",
        "meta": "Music",
        "detail": "'Theme From S.W.A.T.' — Rhythm Heritage hit #1 in 1976."
      },
      {
        "id": "hit70-165",
        "front": "Love Machine",
        "answer": "The Miracles",
        "date": "1976",
        "meta": "Music",
        "detail": "'Love Machine' — The Miracles hit #1 in 1976."
      },
      {
        "id": "hit70-166",
        "front": "December 1963 (Oh, What a Night)",
        "answer": "The Four Seasons",
        "date": "1976",
        "meta": "Music",
        "detail": "'December 1963 (Oh, What a Night)' — The Four Seasons hit #1 in 1976."
      },
      {
        "id": "hit70-167",
        "front": "Disco Lady",
        "answer": "Johnnie Taylor",
        "date": "1976",
        "meta": "Music",
        "detail": "'Disco Lady' — Johnnie Taylor hit #1 in 1976."
      },
      {
        "id": "hit70-168",
        "front": "Let Your Love Flow",
        "answer": "The Bellamy Brothers",
        "date": "1976",
        "meta": "Music",
        "detail": "'Let Your Love Flow' — The Bellamy Brothers hit #1 in 1976."
      },
      {
        "id": "hit70-169",
        "front": "Welcome Back",
        "answer": "John Sebastian",
        "date": "1976",
        "meta": "Music",
        "detail": "'Welcome Back' — John Sebastian hit #1 in 1976."
      },
      {
        "id": "hit70-170",
        "front": "Boogie Fever",
        "answer": "The Sylvers",
        "date": "1976",
        "meta": "Music",
        "detail": "'Boogie Fever' — The Sylvers hit #1 in 1976."
      },
      {
        "id": "hit70-171",
        "front": "Silly Love Songs",
        "answer": "Wings",
        "date": "1976",
        "meta": "Music",
        "detail": "'Silly Love Songs' — Wings hit #1 in 1976."
      },
      {
        "id": "hit70-172",
        "front": "Love Hangover",
        "answer": "Diana Ross",
        "date": "1976",
        "meta": "Music",
        "detail": "'Love Hangover' — Diana Ross hit #1 in 1976."
      },
      {
        "id": "hit70-173",
        "front": "Afternoon Delight",
        "answer": "Starland Vocal Band",
        "date": "1976",
        "meta": "Music",
        "detail": "'Afternoon Delight' — Starland Vocal Band hit #1 in 1976."
      },
      {
        "id": "hit70-174",
        "front": "Kiss and Say Goodbye",
        "answer": "The Manhattans",
        "date": "1976",
        "meta": "Music",
        "detail": "'Kiss and Say Goodbye' — The Manhattans hit #1 in 1976."
      },
      {
        "id": "hit70-175",
        "front": "Don't Go Breaking My Heart",
        "answer": "Elton John and Kiki Dee",
        "date": "1976",
        "meta": "Music",
        "detail": "'Don't Go Breaking My Heart' — Elton John and Kiki Dee hit #1 in 1976."
      },
      {
        "id": "hit70-176",
        "front": "You Should Be Dancing",
        "answer": "Bee Gees",
        "date": "1976",
        "meta": "Music",
        "detail": "'You Should Be Dancing' — Bee Gees hit #1 in 1976."
      },
      {
        "id": "hit70-177",
        "front": "(Shake, Shake, Shake) Shake Your Booty",
        "answer": "KC and the Sunshine Band",
        "date": "1976",
        "meta": "Music",
        "detail": "'(Shake, Shake, Shake) Shake Your Booty' — KC and the Sunshine Band hit #1 in 1976."
      },
      {
        "id": "hit70-178",
        "front": "Play That Funky Music",
        "answer": "Wild Cherry",
        "date": "1976",
        "meta": "Music",
        "detail": "'Play That Funky Music' — Wild Cherry hit #1 in 1976."
      },
      {
        "id": "hit70-179",
        "front": "A Fifth of Beethoven",
        "answer": "Walter Murphy and the Big Apple Band",
        "date": "1976",
        "meta": "Music",
        "detail": "'A Fifth of Beethoven' — Walter Murphy and the Big Apple Band hit #1 in 1976."
      },
      {
        "id": "hit70-180",
        "front": "Disco Duck",
        "answer": "Rick Dees and His Cast of Idiots",
        "date": "1976",
        "meta": "Music",
        "detail": "'Disco Duck' — Rick Dees and His Cast of Idiots hit #1 in 1976."
      },
      {
        "id": "hit70-181",
        "front": "If You Leave Me Now",
        "answer": "Chicago",
        "date": "1976",
        "meta": "Music",
        "detail": "'If You Leave Me Now' — Chicago hit #1 in 1976."
      },
      {
        "id": "hit70-182",
        "front": "Rock'n Me",
        "answer": "Steve Miller Band",
        "date": "1976",
        "meta": "Music",
        "detail": "'Rock'n Me' — Steve Miller Band hit #1 in 1976."
      },
      {
        "id": "hit70-183",
        "front": "Tonight's the Night (Gonna Be Alright)",
        "answer": "Rod Stewart",
        "date": "1976",
        "meta": "Music",
        "detail": "'Tonight's the Night (Gonna Be Alright)' — Rod Stewart hit #1 in 1976."
      },
      {
        "id": "hit70-184",
        "front": "You Don't Have to Be a Star (To Be in My Show)",
        "answer": "Marilyn McCoo and Billy Davis, Jr.",
        "date": "1977",
        "meta": "Music",
        "detail": "'You Don't Have to Be a Star (To Be in My Show)' — Marilyn McCoo and Billy Davis, Jr. hit #1 in 1977."
      },
      {
        "id": "hit70-185",
        "front": "You Make Me Feel Like Dancing",
        "answer": "Leo Sayer",
        "date": "1977",
        "meta": "Music",
        "detail": "'You Make Me Feel Like Dancing' — Leo Sayer hit #1 in 1977."
      },
      {
        "id": "hit70-186",
        "front": "I Wish",
        "answer": "Stevie Wonder",
        "date": "1977",
        "meta": "Music",
        "detail": "'I Wish' — Stevie Wonder hit #1 in 1977."
      },
      {
        "id": "hit70-187",
        "front": "Car Wash",
        "answer": "Rose Royce",
        "date": "1977",
        "meta": "Music",
        "detail": "'Car Wash' — Rose Royce hit #1 in 1977."
      },
      {
        "id": "hit70-188",
        "front": "Torn Between Two Lovers",
        "answer": "Mary MacGregor",
        "date": "1977",
        "meta": "Music",
        "detail": "'Torn Between Two Lovers' — Mary MacGregor hit #1 in 1977."
      },
      {
        "id": "hit70-189",
        "front": "Blinded by the Light",
        "answer": "Manfred Mann's Earth Band",
        "date": "1977",
        "meta": "Music",
        "detail": "'Blinded by the Light' — Manfred Mann's Earth Band hit #1 in 1977."
      },
      {
        "id": "hit70-190",
        "front": "New Kid in Town",
        "answer": "Eagles",
        "date": "1977",
        "meta": "Music",
        "detail": "'New Kid in Town' — Eagles hit #1 in 1977."
      },
      {
        "id": "hit70-191",
        "front": "Love Theme From A Star Is Born (Evergreen)",
        "answer": "Barbra Streisand",
        "date": "1977",
        "meta": "Music",
        "detail": "'Love Theme From A Star Is Born (Evergreen)' — Barbra Streisand hit #1 in 1977."
      },
      {
        "id": "hit70-192",
        "front": "Rich Girl",
        "answer": "Daryl Hall and John Oates",
        "date": "1977",
        "meta": "Music",
        "detail": "'Rich Girl' — Daryl Hall and John Oates hit #1 in 1977."
      },
      {
        "id": "hit70-193",
        "front": "Dancing Queen",
        "answer": "ABBA",
        "date": "1977",
        "meta": "Music",
        "detail": "'Dancing Queen' — ABBA hit #1 in 1977."
      },
      {
        "id": "hit70-194",
        "front": "Don't Give Up on Us",
        "answer": "David Soul",
        "date": "1977",
        "meta": "Music",
        "detail": "'Don't Give Up on Us' — David Soul hit #1 in 1977."
      },
      {
        "id": "hit70-195",
        "front": "Don't Leave Me This Way",
        "answer": "Thelma Houston",
        "date": "1977",
        "meta": "Music",
        "detail": "'Don't Leave Me This Way' — Thelma Houston hit #1 in 1977."
      },
      {
        "id": "hit70-196",
        "front": "Southern Nights",
        "answer": "Glen Campbell",
        "date": "1977",
        "meta": "Music",
        "detail": "'Southern Nights' — Glen Campbell hit #1 in 1977."
      },
      {
        "id": "hit70-197",
        "front": "Hotel California",
        "answer": "Eagles",
        "date": "1977",
        "meta": "Music",
        "detail": "'Hotel California' — Eagles hit #1 in 1977."
      },
      {
        "id": "hit70-198",
        "front": "When I Need You",
        "answer": "Leo Sayer",
        "date": "1977",
        "meta": "Music",
        "detail": "'When I Need You' — Leo Sayer hit #1 in 1977."
      },
      {
        "id": "hit70-199",
        "front": "Sir Duke",
        "answer": "Stevie Wonder",
        "date": "1977",
        "meta": "Music",
        "detail": "'Sir Duke' — Stevie Wonder hit #1 in 1977."
      },
      {
        "id": "hit70-200",
        "front": "I'm Your Boogie Man",
        "answer": "KC and the Sunshine Band",
        "date": "1977",
        "meta": "Music",
        "detail": "'I'm Your Boogie Man' — KC and the Sunshine Band hit #1 in 1977."
      },
      {
        "id": "hit70-201",
        "front": "Dreams",
        "answer": "Fleetwood Mac",
        "date": "1977",
        "meta": "Music",
        "detail": "'Dreams' — Fleetwood Mac hit #1 in 1977."
      },
      {
        "id": "hit70-202",
        "front": "Got to Give It Up (Part 1)",
        "answer": "Marvin Gaye",
        "date": "1977",
        "meta": "Music",
        "detail": "'Got to Give It Up (Part 1)' — Marvin Gaye hit #1 in 1977."
      },
      {
        "id": "hit70-203",
        "front": "Gonna Fly Now (Theme From Rocky)",
        "answer": "Bill Conti",
        "date": "1977",
        "meta": "Music",
        "detail": "'Gonna Fly Now (Theme From Rocky)' — Bill Conti hit #1 in 1977."
      },
      {
        "id": "hit70-204",
        "front": "Undercover Angel",
        "answer": "Alan O'Day",
        "date": "1977",
        "meta": "Music",
        "detail": "'Undercover Angel' — Alan O'Day hit #1 in 1977."
      },
      {
        "id": "hit70-205",
        "front": "Da Doo Ron Ron",
        "answer": "Shaun Cassidy",
        "date": "1977",
        "meta": "Music",
        "detail": "'Da Doo Ron Ron' — Shaun Cassidy hit #1 in 1977."
      },
      {
        "id": "hit70-206",
        "front": "Looks Like We Made It",
        "answer": "Barry Manilow",
        "date": "1977",
        "meta": "Music",
        "detail": "'Looks Like We Made It' — Barry Manilow hit #1 in 1977."
      },
      {
        "id": "hit70-207",
        "front": "I Just Want to Be Your Everything",
        "answer": "Andy Gibb",
        "date": "1977",
        "meta": "Music",
        "detail": "'I Just Want to Be Your Everything' — Andy Gibb hit #1 in 1977."
      },
      {
        "id": "hit70-208",
        "front": "Best of My Love",
        "answer": "The Emotions",
        "date": "1977",
        "meta": "Music",
        "detail": "'Best of My Love' — The Emotions hit #1 in 1977."
      },
      {
        "id": "hit70-209",
        "front": "Star Wars Theme/Cantina Band",
        "answer": "Meco",
        "date": "1977",
        "meta": "Music",
        "detail": "'Star Wars Theme/Cantina Band' — Meco hit #1 in 1977."
      },
      {
        "id": "hit70-210",
        "front": "You Light Up My Life",
        "answer": "Debby Boone",
        "date": "1977",
        "meta": "Music",
        "detail": "'You Light Up My Life' — Debby Boone hit #1 in 1977."
      },
      {
        "id": "hit70-211",
        "front": "How Deep Is Your Love",
        "answer": "Bee Gees",
        "date": "1977",
        "meta": "Music",
        "detail": "'How Deep Is Your Love' — Bee Gees hit #1 in 1977."
      },
      {
        "id": "hit70-212",
        "front": "Baby Come Back",
        "answer": "Player",
        "date": "1978",
        "meta": "Music",
        "detail": "'Baby Come Back' — Player hit #1 in 1978."
      },
      {
        "id": "hit70-213",
        "front": "Stayin' Alive",
        "answer": "Bee Gees",
        "date": "1978",
        "meta": "Music",
        "detail": "'Stayin' Alive' — Bee Gees hit #1 in 1978."
      },
      {
        "id": "hit70-214",
        "front": "(Love Is) Thicker Than Water",
        "answer": "Andy Gibb",
        "date": "1978",
        "meta": "Music",
        "detail": "'(Love Is) Thicker Than Water' — Andy Gibb hit #1 in 1978."
      },
      {
        "id": "hit70-215",
        "front": "Night Fever",
        "answer": "Bee Gees",
        "date": "1978",
        "meta": "Music",
        "detail": "'Night Fever' — Bee Gees hit #1 in 1978."
      },
      {
        "id": "hit70-216",
        "front": "If I Can't Have You",
        "answer": "Yvonne Elliman",
        "date": "1978",
        "meta": "Music",
        "detail": "'If I Can't Have You' — Yvonne Elliman hit #1 in 1978."
      },
      {
        "id": "hit70-217",
        "front": "With a Little Luck",
        "answer": "Wings",
        "date": "1978",
        "meta": "Music",
        "detail": "'With a Little Luck' — Wings hit #1 in 1978."
      },
      {
        "id": "hit70-218",
        "front": "Too Much, Too Little, Too Late",
        "answer": "Johnny Mathis and Deniece Williams",
        "date": "1978",
        "meta": "Music",
        "detail": "'Too Much, Too Little, Too Late' — Johnny Mathis and Deniece Williams hit #1 in 1978."
      },
      {
        "id": "hit70-219",
        "front": "You're the One That I Want",
        "answer": "John Travolta and Olivia Newton-John",
        "date": "1978",
        "meta": "Music",
        "detail": "'You're the One That I Want' — John Travolta and Olivia Newton-John hit #1 in 1978."
      },
      {
        "id": "hit70-220",
        "front": "Shadow Dancing",
        "answer": "Andy Gibb",
        "date": "1978",
        "meta": "Music",
        "detail": "'Shadow Dancing' — Andy Gibb hit #1 in 1978."
      },
      {
        "id": "hit70-221",
        "front": "Miss You",
        "answer": "The Rolling Stones",
        "date": "1978",
        "meta": "Music",
        "detail": "'Miss You' — The Rolling Stones hit #1 in 1978."
      },
      {
        "id": "hit70-222",
        "front": "Three Times a Lady",
        "answer": "Commodores",
        "date": "1978",
        "meta": "Music",
        "detail": "'Three Times a Lady' — Commodores hit #1 in 1978."
      },
      {
        "id": "hit70-223",
        "front": "Grease",
        "answer": "Frankie Valli",
        "date": "1978",
        "meta": "Music",
        "detail": "'Grease' — Frankie Valli hit #1 in 1978."
      },
      {
        "id": "hit70-224",
        "front": "Boogie Oogie Oogie",
        "answer": "A Taste of Honey",
        "date": "1978",
        "meta": "Music",
        "detail": "'Boogie Oogie Oogie' — A Taste of Honey hit #1 in 1978."
      },
      {
        "id": "hit70-225",
        "front": "Kiss You All Over",
        "answer": "Exile",
        "date": "1978",
        "meta": "Music",
        "detail": "'Kiss You All Over' — Exile hit #1 in 1978."
      },
      {
        "id": "hit70-226",
        "front": "Hot Child in the City",
        "answer": "Nick Gilder",
        "date": "1978",
        "meta": "Music",
        "detail": "'Hot Child in the City' — Nick Gilder hit #1 in 1978."
      },
      {
        "id": "hit70-227",
        "front": "You Needed Me",
        "answer": "Anne Murray",
        "date": "1978",
        "meta": "Music",
        "detail": "'You Needed Me' — Anne Murray hit #1 in 1978."
      },
      {
        "id": "hit70-228",
        "front": "MacArthur Park",
        "answer": "Donna Summer",
        "date": "1978",
        "meta": "Music",
        "detail": "'MacArthur Park' — Donna Summer hit #1 in 1978."
      },
      {
        "id": "hit70-229",
        "front": "You Don't Bring Me Flowers",
        "answer": "Barbra Streisand and Neil Diamond",
        "date": "1978",
        "meta": "Music",
        "detail": "'You Don't Bring Me Flowers' — Barbra Streisand and Neil Diamond hit #1 in 1978."
      },
      {
        "id": "hit70-230",
        "front": "Le Freak",
        "answer": "Chic",
        "date": "1978",
        "meta": "Music",
        "detail": "'Le Freak' — Chic hit #1 in 1978."
      },
      {
        "id": "hit70-231",
        "front": "Too Much Heaven",
        "answer": "Bee Gees",
        "date": "1979",
        "meta": "Music",
        "detail": "'Too Much Heaven' — Bee Gees hit #1 in 1979."
      },
      {
        "id": "hit70-232",
        "front": "Da Ya Think I'm Sexy?",
        "answer": "Rod Stewart",
        "date": "1979",
        "meta": "Music",
        "detail": "'Da Ya Think I'm Sexy?' — Rod Stewart hit #1 in 1979."
      },
      {
        "id": "hit70-233",
        "front": "I Will Survive",
        "answer": "Gloria Gaynor",
        "date": "1979",
        "meta": "Music",
        "detail": "'I Will Survive' — Gloria Gaynor hit #1 in 1979."
      },
      {
        "id": "hit70-234",
        "front": "Tragedy",
        "answer": "Bee Gees",
        "date": "1979",
        "meta": "Music",
        "detail": "'Tragedy' — Bee Gees hit #1 in 1979."
      },
      {
        "id": "hit70-235",
        "front": "What a Fool Believes",
        "answer": "The Doobie Brothers",
        "date": "1979",
        "meta": "Music",
        "detail": "'What a Fool Believes' — The Doobie Brothers hit #1 in 1979."
      },
      {
        "id": "hit70-236",
        "front": "Knock on Wood",
        "answer": "Amii Stewart",
        "date": "1979",
        "meta": "Music",
        "detail": "'Knock on Wood' — Amii Stewart hit #1 in 1979."
      },
      {
        "id": "hit70-237",
        "front": "Heart of Glass",
        "answer": "Blondie",
        "date": "1979",
        "meta": "Music",
        "detail": "'Heart of Glass' — Blondie hit #1 in 1979."
      },
      {
        "id": "hit70-238",
        "front": "Reunited",
        "answer": "Peaches & Herb",
        "date": "1979",
        "meta": "Music",
        "detail": "'Reunited' — Peaches & Herb hit #1 in 1979."
      },
      {
        "id": "hit70-239",
        "front": "Hot Stuff",
        "answer": "Donna Summer",
        "date": "1979",
        "meta": "Music",
        "detail": "'Hot Stuff' — Donna Summer hit #1 in 1979."
      },
      {
        "id": "hit70-240",
        "front": "Love You Inside Out",
        "answer": "Bee Gees",
        "date": "1979",
        "meta": "Music",
        "detail": "'Love You Inside Out' — Bee Gees hit #1 in 1979."
      },
      {
        "id": "hit70-241",
        "front": "Ring My Bell",
        "answer": "Anita Ward",
        "date": "1979",
        "meta": "Music",
        "detail": "'Ring My Bell' — Anita Ward hit #1 in 1979."
      },
      {
        "id": "hit70-242",
        "front": "Bad Girls",
        "answer": "Donna Summer",
        "date": "1979",
        "meta": "Music",
        "detail": "'Bad Girls' — Donna Summer hit #1 in 1979."
      },
      {
        "id": "hit70-243",
        "front": "Good Times",
        "answer": "Chic",
        "date": "1979",
        "meta": "Music",
        "detail": "'Good Times' — Chic hit #1 in 1979."
      },
      {
        "id": "hit70-244",
        "front": "My Sharona",
        "answer": "The Knack",
        "date": "1979",
        "meta": "Music",
        "detail": "'My Sharona' — The Knack hit #1 in 1979."
      },
      {
        "id": "hit70-245",
        "front": "Sad Eyes",
        "answer": "Robert John",
        "date": "1979",
        "meta": "Music",
        "detail": "'Sad Eyes' — Robert John hit #1 in 1979."
      },
      {
        "id": "hit70-246",
        "front": "Don't Stop 'til You Get Enough",
        "answer": "Michael Jackson",
        "date": "1979",
        "meta": "Music",
        "detail": "'Don't Stop 'til You Get Enough' — Michael Jackson hit #1 in 1979."
      },
      {
        "id": "hit70-247",
        "front": "Rise",
        "answer": "Herb Alpert",
        "date": "1979",
        "meta": "Music",
        "detail": "'Rise' — Herb Alpert hit #1 in 1979."
      },
      {
        "id": "hit70-248",
        "front": "Pop Muzik",
        "answer": "M",
        "date": "1979",
        "meta": "Music",
        "detail": "'Pop Muzik' — M hit #1 in 1979."
      },
      {
        "id": "hit70-249",
        "front": "Heartache Tonight",
        "answer": "Eagles",
        "date": "1979",
        "meta": "Music",
        "detail": "'Heartache Tonight' — Eagles hit #1 in 1979."
      },
      {
        "id": "hit70-250",
        "front": "Still",
        "answer": "Commodores",
        "date": "1979",
        "meta": "Music",
        "detail": "'Still' — Commodores hit #1 in 1979."
      },
      {
        "id": "hit70-251",
        "front": "No More Tears (Enough Is Enough)",
        "answer": "Barbra Streisand and Donna Summer",
        "date": "1979",
        "meta": "Music",
        "detail": "'No More Tears (Enough Is Enough)' — Barbra Streisand and Donna Summer hit #1 in 1979."
      },
      {
        "id": "hit70-252",
        "front": "Babe",
        "answer": "Styx",
        "date": "1979",
        "meta": "Music",
        "detail": "'Babe' — Styx hit #1 in 1979."
      },
      {
        "id": "hit70-253",
        "front": "Escape (The Piña Colada Song)",
        "answer": "Rupert Holmes",
        "date": "1979",
        "meta": "Music",
        "detail": "'Escape (The Piña Colada Song)' — Rupert Holmes hit #1 in 1979."
      }
    ]
  },
  {
    "id": "hits-80s",
    "name": "#1 Hits of the '80s",
    "subtitle": "Song → artist",
    "category": 6,
    "entries": [
      {
        "id": "hit80-1",
        "front": "Please Don't Go",
        "answer": "KC and the Sunshine Band",
        "date": "1980",
        "meta": "Music",
        "detail": "'Please Don't Go' — KC and the Sunshine Band hit #1 in 1980."
      },
      {
        "id": "hit80-2",
        "front": "Rock with You",
        "answer": "Michael Jackson",
        "date": "1980",
        "meta": "Music",
        "detail": "'Rock with You' — Michael Jackson hit #1 in 1980."
      },
      {
        "id": "hit80-3",
        "front": "Do That to Me One More Time",
        "answer": "Captain & Tennille",
        "date": "1980",
        "meta": "Music",
        "detail": "'Do That to Me One More Time' — Captain & Tennille hit #1 in 1980."
      },
      {
        "id": "hit80-4",
        "front": "Crazy Little Thing Called Love",
        "answer": "Queen",
        "date": "1980",
        "meta": "Music",
        "detail": "'Crazy Little Thing Called Love' — Queen hit #1 in 1980."
      },
      {
        "id": "hit80-5",
        "front": "Another Brick in the Wall (Part 2)",
        "answer": "Pink Floyd",
        "date": "1980",
        "meta": "Music",
        "detail": "'Another Brick in the Wall (Part 2)' — Pink Floyd hit #1 in 1980."
      },
      {
        "id": "hit80-6",
        "front": "Call Me",
        "answer": "Blondie",
        "date": "1980",
        "meta": "Music",
        "detail": "'Call Me' — Blondie hit #1 in 1980."
      },
      {
        "id": "hit80-7",
        "front": "Funkytown",
        "answer": "Lipps, Inc.",
        "date": "1980",
        "meta": "Music",
        "detail": "'Funkytown' — Lipps, Inc. hit #1 in 1980."
      },
      {
        "id": "hit80-8",
        "front": "Coming Up (Live at Glasgow)",
        "answer": "Paul McCartney",
        "date": "1980",
        "meta": "Music",
        "detail": "'Coming Up (Live at Glasgow)' — Paul McCartney hit #1 in 1980."
      },
      {
        "id": "hit80-9",
        "front": "It's Still Rock and Roll to Me",
        "answer": "Billy Joel",
        "date": "1980",
        "meta": "Music",
        "detail": "'It's Still Rock and Roll to Me' — Billy Joel hit #1 in 1980."
      },
      {
        "id": "hit80-10",
        "front": "Magic",
        "answer": "Olivia Newton-John",
        "date": "1980",
        "meta": "Music",
        "detail": "'Magic' — Olivia Newton-John hit #1 in 1980."
      },
      {
        "id": "hit80-11",
        "front": "Sailing",
        "answer": "Christopher Cross",
        "date": "1980",
        "meta": "Music",
        "detail": "'Sailing' — Christopher Cross hit #1 in 1980."
      },
      {
        "id": "hit80-12",
        "front": "Upside Down",
        "answer": "Diana Ross",
        "date": "1980",
        "meta": "Music",
        "detail": "'Upside Down' — Diana Ross hit #1 in 1980."
      },
      {
        "id": "hit80-13",
        "front": "Another One Bites the Dust",
        "answer": "Queen",
        "date": "1980",
        "meta": "Music",
        "detail": "'Another One Bites the Dust' — Queen hit #1 in 1980."
      },
      {
        "id": "hit80-14",
        "front": "Woman in Love",
        "answer": "Barbra Streisand",
        "date": "1980",
        "meta": "Music",
        "detail": "'Woman in Love' — Barbra Streisand hit #1 in 1980."
      },
      {
        "id": "hit80-15",
        "front": "Lady",
        "answer": "Kenny Rogers",
        "date": "1980",
        "meta": "Music",
        "detail": "'Lady' — Kenny Rogers hit #1 in 1980."
      },
      {
        "id": "hit80-16",
        "front": "(Just Like) Starting Over",
        "answer": "John Lennon",
        "date": "1980",
        "meta": "Music",
        "detail": "'(Just Like) Starting Over' — John Lennon hit #1 in 1980."
      },
      {
        "id": "hit80-17",
        "front": "The Tide Is High",
        "answer": "Blondie",
        "date": "1981",
        "meta": "Music",
        "detail": "'The Tide Is High' — Blondie hit #1 in 1981."
      },
      {
        "id": "hit80-18",
        "front": "Celebration",
        "answer": "Kool & the Gang",
        "date": "1981",
        "meta": "Music",
        "detail": "'Celebration' — Kool & the Gang hit #1 in 1981."
      },
      {
        "id": "hit80-19",
        "front": "9 to 5",
        "answer": "Dolly Parton",
        "date": "1981",
        "meta": "Music",
        "detail": "'9 to 5' — Dolly Parton hit #1 in 1981."
      },
      {
        "id": "hit80-20",
        "front": "I Love a Rainy Night",
        "answer": "Eddie Rabbitt",
        "date": "1981",
        "meta": "Music",
        "detail": "'I Love a Rainy Night' — Eddie Rabbitt hit #1 in 1981."
      },
      {
        "id": "hit80-21",
        "front": "9 to 5",
        "answer": "Dolly Parton",
        "date": "1981",
        "meta": "Music",
        "detail": "'9 to 5' — Dolly Parton hit #1 in 1981."
      },
      {
        "id": "hit80-22",
        "front": "Keep On Loving You",
        "answer": "REO Speedwagon",
        "date": "1981",
        "meta": "Music",
        "detail": "'Keep On Loving You' — REO Speedwagon hit #1 in 1981."
      },
      {
        "id": "hit80-23",
        "front": "Rapture",
        "answer": "Blondie",
        "date": "1981",
        "meta": "Music",
        "detail": "'Rapture' — Blondie hit #1 in 1981."
      },
      {
        "id": "hit80-24",
        "front": "Kiss on My List",
        "answer": "Daryl Hall and John Oates",
        "date": "1981",
        "meta": "Music",
        "detail": "'Kiss on My List' — Daryl Hall and John Oates hit #1 in 1981."
      },
      {
        "id": "hit80-25",
        "front": "Morning Train (Nine to Five)",
        "answer": "Sheena Easton",
        "date": "1981",
        "meta": "Music",
        "detail": "'Morning Train (Nine to Five)' — Sheena Easton hit #1 in 1981."
      },
      {
        "id": "hit80-26",
        "front": "Bette Davis Eyes",
        "answer": "Kim Carnes",
        "date": "1981",
        "meta": "Music",
        "detail": "'Bette Davis Eyes' — Kim Carnes hit #1 in 1981."
      },
      {
        "id": "hit80-27",
        "front": "Stars on 45",
        "answer": "Stars on 45",
        "date": "1981",
        "meta": "Music",
        "detail": "'Stars on 45' — Stars on 45 hit #1 in 1981."
      },
      {
        "id": "hit80-28",
        "front": "Bette Davis Eyes",
        "answer": "Kim Carnes",
        "date": "1981",
        "meta": "Music",
        "detail": "'Bette Davis Eyes' — Kim Carnes hit #1 in 1981."
      },
      {
        "id": "hit80-29",
        "front": "The One That You Love",
        "answer": "Air Supply",
        "date": "1981",
        "meta": "Music",
        "detail": "'The One That You Love' — Air Supply hit #1 in 1981."
      },
      {
        "id": "hit80-30",
        "front": "Jessie's Girl",
        "answer": "Rick Springfield",
        "date": "1981",
        "meta": "Music",
        "detail": "'Jessie's Girl' — Rick Springfield hit #1 in 1981."
      },
      {
        "id": "hit80-31",
        "front": "Endless Love",
        "answer": "Diana Ross and Lionel Richie",
        "date": "1981",
        "meta": "Music",
        "detail": "'Endless Love' — Diana Ross and Lionel Richie hit #1 in 1981."
      },
      {
        "id": "hit80-32",
        "front": "Arthur's Theme (Best That You Can Do)",
        "answer": "Christopher Cross",
        "date": "1981",
        "meta": "Music",
        "detail": "'Arthur's Theme (Best That You Can Do)' — Christopher Cross hit #1 in 1981."
      },
      {
        "id": "hit80-33",
        "front": "Private Eyes",
        "answer": "Daryl Hall and John Oates",
        "date": "1981",
        "meta": "Music",
        "detail": "'Private Eyes' — Daryl Hall and John Oates hit #1 in 1981."
      },
      {
        "id": "hit80-34",
        "front": "Physical",
        "answer": "Olivia Newton-John",
        "date": "1981",
        "meta": "Music",
        "detail": "'Physical' — Olivia Newton-John hit #1 in 1981."
      },
      {
        "id": "hit80-35",
        "front": "I Can't Go for That (No Can Do)",
        "answer": "Daryl Hall and John Oates",
        "date": "1982",
        "meta": "Music",
        "detail": "'I Can't Go for That (No Can Do)' — Daryl Hall and John Oates hit #1 in 1982."
      },
      {
        "id": "hit80-36",
        "front": "Centerfold",
        "answer": "The J. Geils Band",
        "date": "1982",
        "meta": "Music",
        "detail": "'Centerfold' — The J. Geils Band hit #1 in 1982."
      },
      {
        "id": "hit80-37",
        "front": "I Love Rock 'n' Roll",
        "answer": "Joan Jett and the Blackhearts",
        "date": "1982",
        "meta": "Music",
        "detail": "'I Love Rock 'n' Roll' — Joan Jett and the Blackhearts hit #1 in 1982."
      },
      {
        "id": "hit80-38",
        "front": "Chariots of Fire",
        "answer": "Vangelis",
        "date": "1982",
        "meta": "Music",
        "detail": "'Chariots of Fire' — Vangelis hit #1 in 1982."
      },
      {
        "id": "hit80-39",
        "front": "Ebony and Ivory",
        "answer": "Paul McCartney with Stevie Wonder",
        "date": "1982",
        "meta": "Music",
        "detail": "'Ebony and Ivory' — Paul McCartney with Stevie Wonder hit #1 in 1982."
      },
      {
        "id": "hit80-40",
        "front": "Don't You Want Me",
        "answer": "The Human League",
        "date": "1982",
        "meta": "Music",
        "detail": "'Don't You Want Me' — The Human League hit #1 in 1982."
      },
      {
        "id": "hit80-41",
        "front": "Eye of the Tiger",
        "answer": "Survivor",
        "date": "1982",
        "meta": "Music",
        "detail": "'Eye of the Tiger' — Survivor hit #1 in 1982."
      },
      {
        "id": "hit80-42",
        "front": "Abracadabra",
        "answer": "Steve Miller Band",
        "date": "1982",
        "meta": "Music",
        "detail": "'Abracadabra' — Steve Miller Band hit #1 in 1982."
      },
      {
        "id": "hit80-43",
        "front": "Hard to Say I'm Sorry",
        "answer": "Chicago",
        "date": "1982",
        "meta": "Music",
        "detail": "'Hard to Say I'm Sorry' — Chicago hit #1 in 1982."
      },
      {
        "id": "hit80-44",
        "front": "Abracadabra",
        "answer": "Steve Miller Band",
        "date": "1982",
        "meta": "Music",
        "detail": "'Abracadabra' — Steve Miller Band hit #1 in 1982."
      },
      {
        "id": "hit80-45",
        "front": "Jack & Diane",
        "answer": "John Mellencamp",
        "date": "1982",
        "meta": "Music",
        "detail": "'Jack & Diane' — John Mellencamp hit #1 in 1982."
      },
      {
        "id": "hit80-46",
        "front": "Who Can It Be Now",
        "answer": "Men at Work",
        "date": "1982",
        "meta": "Music",
        "detail": "'Who Can It Be Now' — Men at Work hit #1 in 1982."
      },
      {
        "id": "hit80-47",
        "front": "Up Where We Belong",
        "answer": "Joe Cocker and Jennifer Warnes",
        "date": "1982",
        "meta": "Music",
        "detail": "'Up Where We Belong' — Joe Cocker and Jennifer Warnes hit #1 in 1982."
      },
      {
        "id": "hit80-48",
        "front": "Truly",
        "answer": "Lionel Richie",
        "date": "1982",
        "meta": "Music",
        "detail": "'Truly' — Lionel Richie hit #1 in 1982."
      },
      {
        "id": "hit80-49",
        "front": "Mickey",
        "answer": "Toni Basil",
        "date": "1982",
        "meta": "Music",
        "detail": "'Mickey' — Toni Basil hit #1 in 1982."
      },
      {
        "id": "hit80-50",
        "front": "Maneater",
        "answer": "Daryl Hall and John Oates",
        "date": "1982",
        "meta": "Music",
        "detail": "'Maneater' — Daryl Hall and John Oates hit #1 in 1982."
      },
      {
        "id": "hit80-51",
        "front": "Down Under",
        "answer": "Men at Work",
        "date": "1983",
        "meta": "Music",
        "detail": "'Down Under' — Men at Work hit #1 in 1983."
      },
      {
        "id": "hit80-52",
        "front": "Africa",
        "answer": "Toto",
        "date": "1983",
        "meta": "Music",
        "detail": "'Africa' — Toto hit #1 in 1983."
      },
      {
        "id": "hit80-53",
        "front": "Down Under",
        "answer": "Men at Work",
        "date": "1983",
        "meta": "Music",
        "detail": "'Down Under' — Men at Work hit #1 in 1983."
      },
      {
        "id": "hit80-54",
        "front": "Baby, Come to Me",
        "answer": "Patti Austin and James Ingram",
        "date": "1983",
        "meta": "Music",
        "detail": "'Baby, Come to Me' — Patti Austin and James Ingram hit #1 in 1983."
      },
      {
        "id": "hit80-55",
        "front": "Billie Jean",
        "answer": "Michael Jackson",
        "date": "1983",
        "meta": "Music",
        "detail": "'Billie Jean' — Michael Jackson hit #1 in 1983."
      },
      {
        "id": "hit80-56",
        "front": "Come On Eileen",
        "answer": "Dexys Midnight Runners",
        "date": "1983",
        "meta": "Music",
        "detail": "'Come On Eileen' — Dexys Midnight Runners hit #1 in 1983."
      },
      {
        "id": "hit80-57",
        "front": "Beat It",
        "answer": "Michael Jackson",
        "date": "1983",
        "meta": "Music",
        "detail": "'Beat It' — Michael Jackson hit #1 in 1983."
      },
      {
        "id": "hit80-58",
        "front": "Let's Dance",
        "answer": "David Bowie",
        "date": "1983",
        "meta": "Music",
        "detail": "'Let's Dance' — David Bowie hit #1 in 1983."
      },
      {
        "id": "hit80-59",
        "front": "Flashdance... What a Feeling",
        "answer": "Irene Cara",
        "date": "1983",
        "meta": "Music",
        "detail": "'Flashdance... What a Feeling' — Irene Cara hit #1 in 1983."
      },
      {
        "id": "hit80-60",
        "front": "Every Breath You Take",
        "answer": "The Police",
        "date": "1983",
        "meta": "Music",
        "detail": "'Every Breath You Take' — The Police hit #1 in 1983."
      },
      {
        "id": "hit80-61",
        "front": "Sweet Dreams (Are Made of This)",
        "answer": "Eurythmics",
        "date": "1983",
        "meta": "Music",
        "detail": "'Sweet Dreams (Are Made of This)' — Eurythmics hit #1 in 1983."
      },
      {
        "id": "hit80-62",
        "front": "Maniac",
        "answer": "Michael Sembello",
        "date": "1983",
        "meta": "Music",
        "detail": "'Maniac' — Michael Sembello hit #1 in 1983."
      },
      {
        "id": "hit80-63",
        "front": "Tell Her About It",
        "answer": "Billy Joel",
        "date": "1983",
        "meta": "Music",
        "detail": "'Tell Her About It' — Billy Joel hit #1 in 1983."
      },
      {
        "id": "hit80-64",
        "front": "Total Eclipse of the Heart",
        "answer": "Bonnie Tyler",
        "date": "1983",
        "meta": "Music",
        "detail": "'Total Eclipse of the Heart' — Bonnie Tyler hit #1 in 1983."
      },
      {
        "id": "hit80-65",
        "front": "Islands in the Stream",
        "answer": "Kenny Rogers with Dolly Parton",
        "date": "1983",
        "meta": "Music",
        "detail": "'Islands in the Stream' — Kenny Rogers with Dolly Parton hit #1 in 1983."
      },
      {
        "id": "hit80-66",
        "front": "All Night Long (All Night)",
        "answer": "Lionel Richie",
        "date": "1983",
        "meta": "Music",
        "detail": "'All Night Long (All Night)' — Lionel Richie hit #1 in 1983."
      },
      {
        "id": "hit80-67",
        "front": "Say, Say, Say",
        "answer": "Paul McCartney and Michael Jackson",
        "date": "1983",
        "meta": "Music",
        "detail": "'Say, Say, Say' — Paul McCartney and Michael Jackson hit #1 in 1983."
      },
      {
        "id": "hit80-68",
        "front": "Owner of a Lonely Heart",
        "answer": "Yes",
        "date": "1984",
        "meta": "Music",
        "detail": "'Owner of a Lonely Heart' — Yes hit #1 in 1984."
      },
      {
        "id": "hit80-69",
        "front": "Karma Chameleon",
        "answer": "Culture Club",
        "date": "1984",
        "meta": "Music",
        "detail": "'Karma Chameleon' — Culture Club hit #1 in 1984."
      },
      {
        "id": "hit80-70",
        "front": "Jump",
        "answer": "Van Halen",
        "date": "1984",
        "meta": "Music",
        "detail": "'Jump' — Van Halen hit #1 in 1984."
      },
      {
        "id": "hit80-71",
        "front": "Footloose",
        "answer": "Kenny Loggins",
        "date": "1984",
        "meta": "Music",
        "detail": "'Footloose' — Kenny Loggins hit #1 in 1984."
      },
      {
        "id": "hit80-72",
        "front": "Against All Odds (Take a Look at Me Now)",
        "answer": "Phil Collins",
        "date": "1984",
        "meta": "Music",
        "detail": "'Against All Odds (Take a Look at Me Now)' — Phil Collins hit #1 in 1984."
      },
      {
        "id": "hit80-73",
        "front": "Hello",
        "answer": "Lionel Richie",
        "date": "1984",
        "meta": "Music",
        "detail": "'Hello' — Lionel Richie hit #1 in 1984."
      },
      {
        "id": "hit80-74",
        "front": "Let's Hear It for the Boy",
        "answer": "Deniece Williams",
        "date": "1984",
        "meta": "Music",
        "detail": "'Let's Hear It for the Boy' — Deniece Williams hit #1 in 1984."
      },
      {
        "id": "hit80-75",
        "front": "Time After Time",
        "answer": "Cyndi Lauper",
        "date": "1984",
        "meta": "Music",
        "detail": "'Time After Time' — Cyndi Lauper hit #1 in 1984."
      },
      {
        "id": "hit80-76",
        "front": "The Reflex",
        "answer": "Duran Duran",
        "date": "1984",
        "meta": "Music",
        "detail": "'The Reflex' — Duran Duran hit #1 in 1984."
      },
      {
        "id": "hit80-77",
        "front": "When Doves Cry",
        "answer": "Prince",
        "date": "1984",
        "meta": "Music",
        "detail": "'When Doves Cry' — Prince hit #1 in 1984."
      },
      {
        "id": "hit80-78",
        "front": "Ghostbusters",
        "answer": "Ray Parker Jr.",
        "date": "1984",
        "meta": "Music",
        "detail": "'Ghostbusters' — Ray Parker Jr. hit #1 in 1984."
      },
      {
        "id": "hit80-79",
        "front": "What's Love Got to Do with It",
        "answer": "Tina Turner",
        "date": "1984",
        "meta": "Music",
        "detail": "'What's Love Got to Do with It' — Tina Turner hit #1 in 1984."
      },
      {
        "id": "hit80-80",
        "front": "Missing You",
        "answer": "John Waite",
        "date": "1984",
        "meta": "Music",
        "detail": "'Missing You' — John Waite hit #1 in 1984."
      },
      {
        "id": "hit80-81",
        "front": "Let's Go Crazy",
        "answer": "Prince and The Revolution",
        "date": "1984",
        "meta": "Music",
        "detail": "'Let's Go Crazy' — Prince and The Revolution hit #1 in 1984."
      },
      {
        "id": "hit80-82",
        "front": "I Just Called to Say I Love You",
        "answer": "Stevie Wonder",
        "date": "1984",
        "meta": "Music",
        "detail": "'I Just Called to Say I Love You' — Stevie Wonder hit #1 in 1984."
      },
      {
        "id": "hit80-83",
        "front": "Caribbean Queen (No More Love on the Run)",
        "answer": "Billy Ocean",
        "date": "1984",
        "meta": "Music",
        "detail": "'Caribbean Queen (No More Love on the Run)' — Billy Ocean hit #1 in 1984."
      },
      {
        "id": "hit80-84",
        "front": "Wake Me Up Before You Go-Go",
        "answer": "Wham!",
        "date": "1984",
        "meta": "Music",
        "detail": "'Wake Me Up Before You Go-Go' — Wham! hit #1 in 1984."
      },
      {
        "id": "hit80-85",
        "front": "Out of Touch",
        "answer": "Daryl Hall and John Oates",
        "date": "1984",
        "meta": "Music",
        "detail": "'Out of Touch' — Daryl Hall and John Oates hit #1 in 1984."
      },
      {
        "id": "hit80-86",
        "front": "Like a Virgin",
        "answer": "Madonna",
        "date": "1984",
        "meta": "Music",
        "detail": "'Like a Virgin' — Madonna hit #1 in 1984."
      },
      {
        "id": "hit80-87",
        "front": "I Want to Know What Love Is",
        "answer": "Foreigner",
        "date": "1985",
        "meta": "Music",
        "detail": "'I Want to Know What Love Is' — Foreigner hit #1 in 1985."
      },
      {
        "id": "hit80-88",
        "front": "Careless Whisper",
        "answer": "Wham! featuring George Michael",
        "date": "1985",
        "meta": "Music",
        "detail": "'Careless Whisper' — Wham! featuring George Michael hit #1 in 1985."
      },
      {
        "id": "hit80-89",
        "front": "Can't Fight This Feeling",
        "answer": "REO Speedwagon",
        "date": "1985",
        "meta": "Music",
        "detail": "'Can't Fight This Feeling' — REO Speedwagon hit #1 in 1985."
      },
      {
        "id": "hit80-90",
        "front": "One More Night",
        "answer": "Phil Collins",
        "date": "1985",
        "meta": "Music",
        "detail": "'One More Night' — Phil Collins hit #1 in 1985."
      },
      {
        "id": "hit80-91",
        "front": "We Are the World",
        "answer": "USA for Africa",
        "date": "1985",
        "meta": "Music",
        "detail": "'We Are the World' — USA for Africa hit #1 in 1985."
      },
      {
        "id": "hit80-92",
        "front": "Crazy for You",
        "answer": "Madonna",
        "date": "1985",
        "meta": "Music",
        "detail": "'Crazy for You' — Madonna hit #1 in 1985."
      },
      {
        "id": "hit80-93",
        "front": "Don't You (Forget About Me)",
        "answer": "Simple Minds",
        "date": "1985",
        "meta": "Music",
        "detail": "'Don't You (Forget About Me)' — Simple Minds hit #1 in 1985."
      },
      {
        "id": "hit80-94",
        "front": "Everything She Wants",
        "answer": "Wham!",
        "date": "1985",
        "meta": "Music",
        "detail": "'Everything She Wants' — Wham! hit #1 in 1985."
      },
      {
        "id": "hit80-95",
        "front": "Everybody Wants to Rule the World",
        "answer": "Tears for Fears",
        "date": "1985",
        "meta": "Music",
        "detail": "'Everybody Wants to Rule the World' — Tears for Fears hit #1 in 1985."
      },
      {
        "id": "hit80-96",
        "front": "Heaven",
        "answer": "Bryan Adams",
        "date": "1985",
        "meta": "Music",
        "detail": "'Heaven' — Bryan Adams hit #1 in 1985."
      },
      {
        "id": "hit80-97",
        "front": "Sussudio",
        "answer": "Phil Collins",
        "date": "1985",
        "meta": "Music",
        "detail": "'Sussudio' — Phil Collins hit #1 in 1985."
      },
      {
        "id": "hit80-98",
        "front": "A View to a Kill",
        "answer": "Duran Duran",
        "date": "1985",
        "meta": "Music",
        "detail": "'A View to a Kill' — Duran Duran hit #1 in 1985."
      },
      {
        "id": "hit80-99",
        "front": "Everytime You Go Away",
        "answer": "Paul Young",
        "date": "1985",
        "meta": "Music",
        "detail": "'Everytime You Go Away' — Paul Young hit #1 in 1985."
      },
      {
        "id": "hit80-100",
        "front": "Shout",
        "answer": "Tears for Fears",
        "date": "1985",
        "meta": "Music",
        "detail": "'Shout' — Tears for Fears hit #1 in 1985."
      },
      {
        "id": "hit80-101",
        "front": "The Power of Love",
        "answer": "Huey Lewis and the News",
        "date": "1985",
        "meta": "Music",
        "detail": "'The Power of Love' — Huey Lewis and the News hit #1 in 1985."
      },
      {
        "id": "hit80-102",
        "front": "St. Elmo's Fire (Man in Motion)",
        "answer": "John Parr",
        "date": "1985",
        "meta": "Music",
        "detail": "'St. Elmo's Fire (Man in Motion)' — John Parr hit #1 in 1985."
      },
      {
        "id": "hit80-103",
        "front": "Money for Nothing",
        "answer": "Dire Straits",
        "date": "1985",
        "meta": "Music",
        "detail": "'Money for Nothing' — Dire Straits hit #1 in 1985."
      },
      {
        "id": "hit80-104",
        "front": "Oh Sheila",
        "answer": "Ready for the World",
        "date": "1985",
        "meta": "Music",
        "detail": "'Oh Sheila' — Ready for the World hit #1 in 1985."
      },
      {
        "id": "hit80-105",
        "front": "Take On Me",
        "answer": "a-ha",
        "date": "1985",
        "meta": "Music",
        "detail": "'Take On Me' — a-ha hit #1 in 1985."
      },
      {
        "id": "hit80-106",
        "front": "Saving All My Love for You",
        "answer": "Whitney Houston",
        "date": "1985",
        "meta": "Music",
        "detail": "'Saving All My Love for You' — Whitney Houston hit #1 in 1985."
      },
      {
        "id": "hit80-107",
        "front": "Part-Time Lover",
        "answer": "Stevie Wonder",
        "date": "1985",
        "meta": "Music",
        "detail": "'Part-Time Lover' — Stevie Wonder hit #1 in 1985."
      },
      {
        "id": "hit80-108",
        "front": "Miami Vice Theme",
        "answer": "Jan Hammer",
        "date": "1985",
        "meta": "Music",
        "detail": "'Miami Vice Theme' — Jan Hammer hit #1 in 1985."
      },
      {
        "id": "hit80-109",
        "front": "We Built This City",
        "answer": "Starship",
        "date": "1985",
        "meta": "Music",
        "detail": "'We Built This City' — Starship hit #1 in 1985."
      },
      {
        "id": "hit80-110",
        "front": "Separate Lives",
        "answer": "Phil Collins and Marilyn Martin",
        "date": "1985",
        "meta": "Music",
        "detail": "'Separate Lives' — Phil Collins and Marilyn Martin hit #1 in 1985."
      },
      {
        "id": "hit80-111",
        "front": "Broken Wings",
        "answer": "Mr. Mister",
        "date": "1985",
        "meta": "Music",
        "detail": "'Broken Wings' — Mr. Mister hit #1 in 1985."
      },
      {
        "id": "hit80-112",
        "front": "Say You, Say Me",
        "answer": "Lionel Richie",
        "date": "1985",
        "meta": "Music",
        "detail": "'Say You, Say Me' — Lionel Richie hit #1 in 1985."
      },
      {
        "id": "hit80-113",
        "front": "That's What Friends Are For",
        "answer": "Dionne & Friends",
        "date": "1986",
        "meta": "Music",
        "detail": "'That's What Friends Are For' — Dionne & Friends hit #1 in 1986."
      },
      {
        "id": "hit80-114",
        "front": "How Will I Know",
        "answer": "Whitney Houston",
        "date": "1986",
        "meta": "Music",
        "detail": "'How Will I Know' — Whitney Houston hit #1 in 1986."
      },
      {
        "id": "hit80-115",
        "front": "Kyrie",
        "answer": "Mr. Mister",
        "date": "1986",
        "meta": "Music",
        "detail": "'Kyrie' — Mr. Mister hit #1 in 1986."
      },
      {
        "id": "hit80-116",
        "front": "Sara",
        "answer": "Starship",
        "date": "1986",
        "meta": "Music",
        "detail": "'Sara' — Starship hit #1 in 1986."
      },
      {
        "id": "hit80-117",
        "front": "These Dreams",
        "answer": "Heart",
        "date": "1986",
        "meta": "Music",
        "detail": "'These Dreams' — Heart hit #1 in 1986."
      },
      {
        "id": "hit80-118",
        "front": "Rock Me Amadeus",
        "answer": "Falco",
        "date": "1986",
        "meta": "Music",
        "detail": "'Rock Me Amadeus' — Falco hit #1 in 1986."
      },
      {
        "id": "hit80-119",
        "front": "Kiss",
        "answer": "Prince and The Revolution",
        "date": "1986",
        "meta": "Music",
        "detail": "'Kiss' — Prince and The Revolution hit #1 in 1986."
      },
      {
        "id": "hit80-120",
        "front": "Addicted to Love",
        "answer": "Robert Palmer",
        "date": "1986",
        "meta": "Music",
        "detail": "'Addicted to Love' — Robert Palmer hit #1 in 1986."
      },
      {
        "id": "hit80-121",
        "front": "West End Girls",
        "answer": "Pet Shop Boys",
        "date": "1986",
        "meta": "Music",
        "detail": "'West End Girls' — Pet Shop Boys hit #1 in 1986."
      },
      {
        "id": "hit80-122",
        "front": "Greatest Love of All",
        "answer": "Whitney Houston",
        "date": "1986",
        "meta": "Music",
        "detail": "'Greatest Love of All' — Whitney Houston hit #1 in 1986."
      },
      {
        "id": "hit80-123",
        "front": "Live to Tell",
        "answer": "Madonna",
        "date": "1986",
        "meta": "Music",
        "detail": "'Live to Tell' — Madonna hit #1 in 1986."
      },
      {
        "id": "hit80-124",
        "front": "On My Own",
        "answer": "Patti LaBelle and Michael McDonald",
        "date": "1986",
        "meta": "Music",
        "detail": "'On My Own' — Patti LaBelle and Michael McDonald hit #1 in 1986."
      },
      {
        "id": "hit80-125",
        "front": "There'll Be Sad Songs (To Make You Cry)",
        "answer": "Billy Ocean",
        "date": "1986",
        "meta": "Music",
        "detail": "'There'll Be Sad Songs (To Make You Cry)' — Billy Ocean hit #1 in 1986."
      },
      {
        "id": "hit80-126",
        "front": "Holding Back the Years",
        "answer": "Simply Red",
        "date": "1986",
        "meta": "Music",
        "detail": "'Holding Back the Years' — Simply Red hit #1 in 1986."
      },
      {
        "id": "hit80-127",
        "front": "Invisible Touch",
        "answer": "Genesis",
        "date": "1986",
        "meta": "Music",
        "detail": "'Invisible Touch' — Genesis hit #1 in 1986."
      },
      {
        "id": "hit80-128",
        "front": "Sledgehammer",
        "answer": "Peter Gabriel",
        "date": "1986",
        "meta": "Music",
        "detail": "'Sledgehammer' — Peter Gabriel hit #1 in 1986."
      },
      {
        "id": "hit80-129",
        "front": "Glory of Love",
        "answer": "Peter Cetera",
        "date": "1986",
        "meta": "Music",
        "detail": "'Glory of Love' — Peter Cetera hit #1 in 1986."
      },
      {
        "id": "hit80-130",
        "front": "Papa Don't Preach",
        "answer": "Madonna",
        "date": "1986",
        "meta": "Music",
        "detail": "'Papa Don't Preach' — Madonna hit #1 in 1986."
      },
      {
        "id": "hit80-131",
        "front": "Higher Love",
        "answer": "Steve Winwood",
        "date": "1986",
        "meta": "Music",
        "detail": "'Higher Love' — Steve Winwood hit #1 in 1986."
      },
      {
        "id": "hit80-132",
        "front": "Venus",
        "answer": "Bananarama",
        "date": "1986",
        "meta": "Music",
        "detail": "'Venus' — Bananarama hit #1 in 1986."
      },
      {
        "id": "hit80-133",
        "front": "Take My Breath Away",
        "answer": "Berlin",
        "date": "1986",
        "meta": "Music",
        "detail": "'Take My Breath Away' — Berlin hit #1 in 1986."
      },
      {
        "id": "hit80-134",
        "front": "Stuck with You",
        "answer": "Huey Lewis and the News",
        "date": "1986",
        "meta": "Music",
        "detail": "'Stuck with You' — Huey Lewis and the News hit #1 in 1986."
      },
      {
        "id": "hit80-135",
        "front": "When I Think of You",
        "answer": "Janet Jackson",
        "date": "1986",
        "meta": "Music",
        "detail": "'When I Think of You' — Janet Jackson hit #1 in 1986."
      },
      {
        "id": "hit80-136",
        "front": "True Colors",
        "answer": "Cyndi Lauper",
        "date": "1986",
        "meta": "Music",
        "detail": "'True Colors' — Cyndi Lauper hit #1 in 1986."
      },
      {
        "id": "hit80-137",
        "front": "Amanda",
        "answer": "Boston",
        "date": "1986",
        "meta": "Music",
        "detail": "'Amanda' — Boston hit #1 in 1986."
      },
      {
        "id": "hit80-138",
        "front": "Human",
        "answer": "Human League",
        "date": "1986",
        "meta": "Music",
        "detail": "'Human' — Human League hit #1 in 1986."
      },
      {
        "id": "hit80-139",
        "front": "You Give Love a Bad Name",
        "answer": "Bon Jovi",
        "date": "1986",
        "meta": "Music",
        "detail": "'You Give Love a Bad Name' — Bon Jovi hit #1 in 1986."
      },
      {
        "id": "hit80-140",
        "front": "The Next Time I Fall",
        "answer": "Peter Cetera and Amy Grant",
        "date": "1986",
        "meta": "Music",
        "detail": "'The Next Time I Fall' — Peter Cetera and Amy Grant hit #1 in 1986."
      },
      {
        "id": "hit80-141",
        "front": "The Way It Is",
        "answer": "Bruce Hornsby & the Range",
        "date": "1986",
        "meta": "Music",
        "detail": "'The Way It Is' — Bruce Hornsby & the Range hit #1 in 1986."
      },
      {
        "id": "hit80-142",
        "front": "Walk Like an Egyptian",
        "answer": "The Bangles",
        "date": "1986",
        "meta": "Music",
        "detail": "'Walk Like an Egyptian' — The Bangles hit #1 in 1986."
      },
      {
        "id": "hit80-143",
        "front": "Shake You Down",
        "answer": "Gregory Abbott",
        "date": "1987",
        "meta": "Music",
        "detail": "'Shake You Down' — Gregory Abbott hit #1 in 1987."
      },
      {
        "id": "hit80-144",
        "front": "At This Moment",
        "answer": "Billy Vera and the Beaters",
        "date": "1987",
        "meta": "Music",
        "detail": "'At This Moment' — Billy Vera and the Beaters hit #1 in 1987."
      },
      {
        "id": "hit80-145",
        "front": "Open Your Heart",
        "answer": "Madonna",
        "date": "1987",
        "meta": "Music",
        "detail": "'Open Your Heart' — Madonna hit #1 in 1987."
      },
      {
        "id": "hit80-146",
        "front": "Livin' on a Prayer",
        "answer": "Bon Jovi",
        "date": "1987",
        "meta": "Music",
        "detail": "'Livin' on a Prayer' — Bon Jovi hit #1 in 1987."
      },
      {
        "id": "hit80-147",
        "front": "Jacob's Ladder",
        "answer": "Huey Lewis and the News",
        "date": "1987",
        "meta": "Music",
        "detail": "'Jacob's Ladder' — Huey Lewis and the News hit #1 in 1987."
      },
      {
        "id": "hit80-148",
        "front": "Lean on Me",
        "answer": "Club Nouveau",
        "date": "1987",
        "meta": "Music",
        "detail": "'Lean on Me' — Club Nouveau hit #1 in 1987."
      },
      {
        "id": "hit80-149",
        "front": "Nothing's Gonna Stop Us Now",
        "answer": "Starship",
        "date": "1987",
        "meta": "Music",
        "detail": "'Nothing's Gonna Stop Us Now' — Starship hit #1 in 1987."
      },
      {
        "id": "hit80-150",
        "front": "I Knew You Were Waiting (For Me)",
        "answer": "Aretha Franklin and George Michael",
        "date": "1987",
        "meta": "Music",
        "detail": "'I Knew You Were Waiting (For Me)' — Aretha Franklin and George Michael hit #1 in 1987."
      },
      {
        "id": "hit80-151",
        "front": "(I Just) Died in Your Arms",
        "answer": "Cutting Crew",
        "date": "1987",
        "meta": "Music",
        "detail": "'(I Just) Died in Your Arms' — Cutting Crew hit #1 in 1987."
      },
      {
        "id": "hit80-152",
        "front": "With or Without You",
        "answer": "U2",
        "date": "1987",
        "meta": "Music",
        "detail": "'With or Without You' — U2 hit #1 in 1987."
      },
      {
        "id": "hit80-153",
        "front": "You Keep Me Hangin' On",
        "answer": "Kim Wilde",
        "date": "1987",
        "meta": "Music",
        "detail": "'You Keep Me Hangin' On' — Kim Wilde hit #1 in 1987."
      },
      {
        "id": "hit80-154",
        "front": "Always",
        "answer": "Atlantic Starr",
        "date": "1987",
        "meta": "Music",
        "detail": "'Always' — Atlantic Starr hit #1 in 1987."
      },
      {
        "id": "hit80-155",
        "front": "Head to Toe",
        "answer": "Lisa Lisa and Cult Jam",
        "date": "1987",
        "meta": "Music",
        "detail": "'Head to Toe' — Lisa Lisa and Cult Jam hit #1 in 1987."
      },
      {
        "id": "hit80-156",
        "front": "I Wanna Dance with Somebody (Who Loves Me)",
        "answer": "Whitney Houston",
        "date": "1987",
        "meta": "Music",
        "detail": "'I Wanna Dance with Somebody (Who Loves Me)' — Whitney Houston hit #1 in 1987."
      },
      {
        "id": "hit80-157",
        "front": "Alone",
        "answer": "Heart",
        "date": "1987",
        "meta": "Music",
        "detail": "'Alone' — Heart hit #1 in 1987."
      },
      {
        "id": "hit80-158",
        "front": "Shakedown",
        "answer": "Bob Seger",
        "date": "1987",
        "meta": "Music",
        "detail": "'Shakedown' — Bob Seger hit #1 in 1987."
      },
      {
        "id": "hit80-159",
        "front": "I Still Haven't Found What I'm Looking For",
        "answer": "U2",
        "date": "1987",
        "meta": "Music",
        "detail": "'I Still Haven't Found What I'm Looking For' — U2 hit #1 in 1987."
      },
      {
        "id": "hit80-160",
        "front": "Who's That Girl",
        "answer": "Madonna",
        "date": "1987",
        "meta": "Music",
        "detail": "'Who's That Girl' — Madonna hit #1 in 1987."
      },
      {
        "id": "hit80-161",
        "front": "La Bamba",
        "answer": "Los Lobos",
        "date": "1987",
        "meta": "Music",
        "detail": "'La Bamba' — Los Lobos hit #1 in 1987."
      },
      {
        "id": "hit80-162",
        "front": "I Just Can't Stop Loving You",
        "answer": "Michael Jackson with Siedah Garrett",
        "date": "1987",
        "meta": "Music",
        "detail": "'I Just Can't Stop Loving You' — Michael Jackson with Siedah Garrett hit #1 in 1987."
      },
      {
        "id": "hit80-163",
        "front": "Didn't We Almost Have It All",
        "answer": "Whitney Houston",
        "date": "1987",
        "meta": "Music",
        "detail": "'Didn't We Almost Have It All' — Whitney Houston hit #1 in 1987."
      },
      {
        "id": "hit80-164",
        "front": "Here I Go Again",
        "answer": "Whitesnake",
        "date": "1987",
        "meta": "Music",
        "detail": "'Here I Go Again' — Whitesnake hit #1 in 1987."
      },
      {
        "id": "hit80-165",
        "front": "Lost in Emotion",
        "answer": "Lisa Lisa and Cult Jam",
        "date": "1987",
        "meta": "Music",
        "detail": "'Lost in Emotion' — Lisa Lisa and Cult Jam hit #1 in 1987."
      },
      {
        "id": "hit80-166",
        "front": "Bad",
        "answer": "Michael Jackson",
        "date": "1987",
        "meta": "Music",
        "detail": "'Bad' — Michael Jackson hit #1 in 1987."
      },
      {
        "id": "hit80-167",
        "front": "I Think We're Alone Now",
        "answer": "Tiffany",
        "date": "1987",
        "meta": "Music",
        "detail": "'I Think We're Alone Now' — Tiffany hit #1 in 1987."
      },
      {
        "id": "hit80-168",
        "front": "Mony Mony",
        "answer": "Billy Idol",
        "date": "1987",
        "meta": "Music",
        "detail": "'Mony Mony' — Billy Idol hit #1 in 1987."
      },
      {
        "id": "hit80-169",
        "front": "(I've Had) The Time of My Life",
        "answer": "Bill Medley and Jennifer Warnes",
        "date": "1987",
        "meta": "Music",
        "detail": "'(I've Had) The Time of My Life' — Bill Medley and Jennifer Warnes hit #1 in 1987."
      },
      {
        "id": "hit80-170",
        "front": "Heaven Is a Place on Earth",
        "answer": "Belinda Carlisle",
        "date": "1987",
        "meta": "Music",
        "detail": "'Heaven Is a Place on Earth' — Belinda Carlisle hit #1 in 1987."
      },
      {
        "id": "hit80-171",
        "front": "Faith",
        "answer": "George Michael",
        "date": "1987",
        "meta": "Music",
        "detail": "'Faith' — George Michael hit #1 in 1987."
      },
      {
        "id": "hit80-172",
        "front": "So Emotional",
        "answer": "Whitney Houston",
        "date": "1988",
        "meta": "Music",
        "detail": "'So Emotional' — Whitney Houston hit #1 in 1988."
      },
      {
        "id": "hit80-173",
        "front": "Got My Mind Set on You",
        "answer": "George Harrison",
        "date": "1988",
        "meta": "Music",
        "detail": "'Got My Mind Set on You' — George Harrison hit #1 in 1988."
      },
      {
        "id": "hit80-174",
        "front": "The Way You Make Me Feel",
        "answer": "Michael Jackson",
        "date": "1988",
        "meta": "Music",
        "detail": "'The Way You Make Me Feel' — Michael Jackson hit #1 in 1988."
      },
      {
        "id": "hit80-175",
        "front": "Need You Tonight",
        "answer": "INXS",
        "date": "1988",
        "meta": "Music",
        "detail": "'Need You Tonight' — INXS hit #1 in 1988."
      },
      {
        "id": "hit80-176",
        "front": "Could've Been",
        "answer": "Tiffany",
        "date": "1988",
        "meta": "Music",
        "detail": "'Could've Been' — Tiffany hit #1 in 1988."
      },
      {
        "id": "hit80-177",
        "front": "Seasons Change",
        "answer": "Exposé",
        "date": "1988",
        "meta": "Music",
        "detail": "'Seasons Change' — Exposé hit #1 in 1988."
      },
      {
        "id": "hit80-178",
        "front": "Father Figure",
        "answer": "George Michael",
        "date": "1988",
        "meta": "Music",
        "detail": "'Father Figure' — George Michael hit #1 in 1988."
      },
      {
        "id": "hit80-179",
        "front": "Never Gonna Give You Up",
        "answer": "Rick Astley",
        "date": "1988",
        "meta": "Music",
        "detail": "'Never Gonna Give You Up' — Rick Astley hit #1 in 1988."
      },
      {
        "id": "hit80-180",
        "front": "Man in the Mirror",
        "answer": "Michael Jackson",
        "date": "1988",
        "meta": "Music",
        "detail": "'Man in the Mirror' — Michael Jackson hit #1 in 1988."
      },
      {
        "id": "hit80-181",
        "front": "Get Outta My Dreams, Get into My Car",
        "answer": "Billy Ocean",
        "date": "1988",
        "meta": "Music",
        "detail": "'Get Outta My Dreams, Get into My Car' — Billy Ocean hit #1 in 1988."
      },
      {
        "id": "hit80-182",
        "front": "Where Do Broken Hearts Go",
        "answer": "Whitney Houston",
        "date": "1988",
        "meta": "Music",
        "detail": "'Where Do Broken Hearts Go' — Whitney Houston hit #1 in 1988."
      },
      {
        "id": "hit80-183",
        "front": "Wishing Well",
        "answer": "Terence Trent D'Arby",
        "date": "1988",
        "meta": "Music",
        "detail": "'Wishing Well' — Terence Trent D'Arby hit #1 in 1988."
      },
      {
        "id": "hit80-184",
        "front": "Anything for You",
        "answer": "Gloria Estefan and Miami Sound Machine",
        "date": "1988",
        "meta": "Music",
        "detail": "'Anything for You' — Gloria Estefan and Miami Sound Machine hit #1 in 1988."
      },
      {
        "id": "hit80-185",
        "front": "One More Try",
        "answer": "George Michael",
        "date": "1988",
        "meta": "Music",
        "detail": "'One More Try' — George Michael hit #1 in 1988."
      },
      {
        "id": "hit80-186",
        "front": "Together Forever",
        "answer": "Rick Astley",
        "date": "1988",
        "meta": "Music",
        "detail": "'Together Forever' — Rick Astley hit #1 in 1988."
      },
      {
        "id": "hit80-187",
        "front": "Foolish Beat",
        "answer": "Debbie Gibson",
        "date": "1988",
        "meta": "Music",
        "detail": "'Foolish Beat' — Debbie Gibson hit #1 in 1988."
      },
      {
        "id": "hit80-188",
        "front": "Dirty Diana",
        "answer": "Michael Jackson",
        "date": "1988",
        "meta": "Music",
        "detail": "'Dirty Diana' — Michael Jackson hit #1 in 1988."
      },
      {
        "id": "hit80-189",
        "front": "The Flame",
        "answer": "Cheap Trick",
        "date": "1988",
        "meta": "Music",
        "detail": "'The Flame' — Cheap Trick hit #1 in 1988."
      },
      {
        "id": "hit80-190",
        "front": "Hold On to the Nights",
        "answer": "Richard Marx",
        "date": "1988",
        "meta": "Music",
        "detail": "'Hold On to the Nights' — Richard Marx hit #1 in 1988."
      },
      {
        "id": "hit80-191",
        "front": "Roll with It",
        "answer": "Steve Winwood",
        "date": "1988",
        "meta": "Music",
        "detail": "'Roll with It' — Steve Winwood hit #1 in 1988."
      },
      {
        "id": "hit80-192",
        "front": "Monkey",
        "answer": "George Michael",
        "date": "1988",
        "meta": "Music",
        "detail": "'Monkey' — George Michael hit #1 in 1988."
      },
      {
        "id": "hit80-193",
        "front": "Sweet Child o' Mine",
        "answer": "Guns N' Roses",
        "date": "1988",
        "meta": "Music",
        "detail": "'Sweet Child o' Mine' — Guns N' Roses hit #1 in 1988."
      },
      {
        "id": "hit80-194",
        "front": "Don't Worry, Be Happy",
        "answer": "Bobby McFerrin",
        "date": "1988",
        "meta": "Music",
        "detail": "'Don't Worry, Be Happy' — Bobby McFerrin hit #1 in 1988."
      },
      {
        "id": "hit80-195",
        "front": "Love Bites",
        "answer": "Def Leppard",
        "date": "1988",
        "meta": "Music",
        "detail": "'Love Bites' — Def Leppard hit #1 in 1988."
      },
      {
        "id": "hit80-196",
        "front": "Red Red Wine",
        "answer": "UB40",
        "date": "1988",
        "meta": "Music",
        "detail": "'Red Red Wine' — UB40 hit #1 in 1988."
      },
      {
        "id": "hit80-197",
        "front": "A Groovy Kind of Love",
        "answer": "Phil Collins",
        "date": "1988",
        "meta": "Music",
        "detail": "'A Groovy Kind of Love' — Phil Collins hit #1 in 1988."
      },
      {
        "id": "hit80-198",
        "front": "Kokomo",
        "answer": "The Beach Boys",
        "date": "1988",
        "meta": "Music",
        "detail": "'Kokomo' — The Beach Boys hit #1 in 1988."
      },
      {
        "id": "hit80-199",
        "front": "Wild, Wild West",
        "answer": "The Escape Club",
        "date": "1988",
        "meta": "Music",
        "detail": "'Wild, Wild West' — The Escape Club hit #1 in 1988."
      },
      {
        "id": "hit80-200",
        "front": "Bad Medicine",
        "answer": "Bon Jovi",
        "date": "1988",
        "meta": "Music",
        "detail": "'Bad Medicine' — Bon Jovi hit #1 in 1988."
      },
      {
        "id": "hit80-201",
        "front": "Baby, I Love Your Way / Freebird Medley (Free Baby)",
        "answer": "Will to Power",
        "date": "1988",
        "meta": "Music",
        "detail": "'Baby, I Love Your Way / Freebird Medley (Free Baby)' — Will to Power hit #1 in 1988."
      },
      {
        "id": "hit80-202",
        "front": "Look Away",
        "answer": "Chicago",
        "date": "1988",
        "meta": "Music",
        "detail": "'Look Away' — Chicago hit #1 in 1988."
      },
      {
        "id": "hit80-203",
        "front": "Every Rose Has Its Thorn",
        "answer": "Poison",
        "date": "1988",
        "meta": "Music",
        "detail": "'Every Rose Has Its Thorn' — Poison hit #1 in 1988."
      },
      {
        "id": "hit80-204",
        "front": "My Prerogative",
        "answer": "Bobby Brown",
        "date": "1989",
        "meta": "Music",
        "detail": "'My Prerogative' — Bobby Brown hit #1 in 1989."
      },
      {
        "id": "hit80-205",
        "front": "Two Hearts",
        "answer": "Phil Collins",
        "date": "1989",
        "meta": "Music",
        "detail": "'Two Hearts' — Phil Collins hit #1 in 1989."
      },
      {
        "id": "hit80-206",
        "front": "When I'm with You",
        "answer": "Sheriff",
        "date": "1989",
        "meta": "Music",
        "detail": "'When I'm with You' — Sheriff hit #1 in 1989."
      },
      {
        "id": "hit80-207",
        "front": "Straight Up",
        "answer": "Paula Abdul",
        "date": "1989",
        "meta": "Music",
        "detail": "'Straight Up' — Paula Abdul hit #1 in 1989."
      },
      {
        "id": "hit80-208",
        "front": "Lost in Your Eyes",
        "answer": "Debbie Gibson",
        "date": "1989",
        "meta": "Music",
        "detail": "'Lost in Your Eyes' — Debbie Gibson hit #1 in 1989."
      },
      {
        "id": "hit80-209",
        "front": "The Living Years",
        "answer": "Mike + The Mechanics",
        "date": "1989",
        "meta": "Music",
        "detail": "'The Living Years' — Mike + The Mechanics hit #1 in 1989."
      },
      {
        "id": "hit80-210",
        "front": "Eternal Flame",
        "answer": "The Bangles",
        "date": "1989",
        "meta": "Music",
        "detail": "'Eternal Flame' — The Bangles hit #1 in 1989."
      },
      {
        "id": "hit80-211",
        "front": "The Look",
        "answer": "Roxette",
        "date": "1989",
        "meta": "Music",
        "detail": "'The Look' — Roxette hit #1 in 1989."
      },
      {
        "id": "hit80-212",
        "front": "She Drives Me Crazy",
        "answer": "Fine Young Cannibals",
        "date": "1989",
        "meta": "Music",
        "detail": "'She Drives Me Crazy' — Fine Young Cannibals hit #1 in 1989."
      },
      {
        "id": "hit80-213",
        "front": "Like a Prayer",
        "answer": "Madonna",
        "date": "1989",
        "meta": "Music",
        "detail": "'Like a Prayer' — Madonna hit #1 in 1989."
      },
      {
        "id": "hit80-214",
        "front": "I'll Be There for You",
        "answer": "Bon Jovi",
        "date": "1989",
        "meta": "Music",
        "detail": "'I'll Be There for You' — Bon Jovi hit #1 in 1989."
      },
      {
        "id": "hit80-215",
        "front": "Forever Your Girl",
        "answer": "Paula Abdul",
        "date": "1989",
        "meta": "Music",
        "detail": "'Forever Your Girl' — Paula Abdul hit #1 in 1989."
      },
      {
        "id": "hit80-216",
        "front": "Rock On",
        "answer": "Michael Damian",
        "date": "1989",
        "meta": "Music",
        "detail": "'Rock On' — Michael Damian hit #1 in 1989."
      },
      {
        "id": "hit80-217",
        "front": "Wind Beneath My Wings",
        "answer": "Bette Midler",
        "date": "1989",
        "meta": "Music",
        "detail": "'Wind Beneath My Wings' — Bette Midler hit #1 in 1989."
      },
      {
        "id": "hit80-218",
        "front": "I'll Be Loving You (Forever)",
        "answer": "New Kids on the Block",
        "date": "1989",
        "meta": "Music",
        "detail": "'I'll Be Loving You (Forever)' — New Kids on the Block hit #1 in 1989."
      },
      {
        "id": "hit80-219",
        "front": "Satisfied",
        "answer": "Richard Marx",
        "date": "1989",
        "meta": "Music",
        "detail": "'Satisfied' — Richard Marx hit #1 in 1989."
      },
      {
        "id": "hit80-220",
        "front": "Baby Don't Forget My Number",
        "answer": "Milli Vanilli",
        "date": "1989",
        "meta": "Music",
        "detail": "'Baby Don't Forget My Number' — Milli Vanilli hit #1 in 1989."
      },
      {
        "id": "hit80-221",
        "front": "Good Thing",
        "answer": "Fine Young Cannibals",
        "date": "1989",
        "meta": "Music",
        "detail": "'Good Thing' — Fine Young Cannibals hit #1 in 1989."
      },
      {
        "id": "hit80-222",
        "front": "If You Don't Know Me by Now",
        "answer": "Simply Red",
        "date": "1989",
        "meta": "Music",
        "detail": "'If You Don't Know Me by Now' — Simply Red hit #1 in 1989."
      },
      {
        "id": "hit80-223",
        "front": "Toy Soldiers",
        "answer": "Martika",
        "date": "1989",
        "meta": "Music",
        "detail": "'Toy Soldiers' — Martika hit #1 in 1989."
      },
      {
        "id": "hit80-224",
        "front": "Batdance",
        "answer": "Prince",
        "date": "1989",
        "meta": "Music",
        "detail": "'Batdance' — Prince hit #1 in 1989."
      },
      {
        "id": "hit80-225",
        "front": "Right Here Waiting",
        "answer": "Richard Marx",
        "date": "1989",
        "meta": "Music",
        "detail": "'Right Here Waiting' — Richard Marx hit #1 in 1989."
      },
      {
        "id": "hit80-226",
        "front": "Cold Hearted",
        "answer": "Paula Abdul",
        "date": "1989",
        "meta": "Music",
        "detail": "'Cold Hearted' — Paula Abdul hit #1 in 1989."
      },
      {
        "id": "hit80-227",
        "front": "Hangin' Tough",
        "answer": "New Kids on the Block",
        "date": "1989",
        "meta": "Music",
        "detail": "'Hangin' Tough' — New Kids on the Block hit #1 in 1989."
      },
      {
        "id": "hit80-228",
        "front": "Don't Wanna Lose You",
        "answer": "Gloria Estefan",
        "date": "1989",
        "meta": "Music",
        "detail": "'Don't Wanna Lose You' — Gloria Estefan hit #1 in 1989."
      },
      {
        "id": "hit80-229",
        "front": "Girl I'm Gonna Miss You",
        "answer": "Milli Vanilli",
        "date": "1989",
        "meta": "Music",
        "detail": "'Girl I'm Gonna Miss You' — Milli Vanilli hit #1 in 1989."
      },
      {
        "id": "hit80-230",
        "front": "Miss You Much",
        "answer": "Janet Jackson",
        "date": "1989",
        "meta": "Music",
        "detail": "'Miss You Much' — Janet Jackson hit #1 in 1989."
      },
      {
        "id": "hit80-231",
        "front": "Listen to Your Heart",
        "answer": "Roxette",
        "date": "1989",
        "meta": "Music",
        "detail": "'Listen to Your Heart' — Roxette hit #1 in 1989."
      },
      {
        "id": "hit80-232",
        "front": "When I See You Smile",
        "answer": "Bad English",
        "date": "1989",
        "meta": "Music",
        "detail": "'When I See You Smile' — Bad English hit #1 in 1989."
      },
      {
        "id": "hit80-233",
        "front": "Blame It on the Rain",
        "answer": "Milli Vanilli",
        "date": "1989",
        "meta": "Music",
        "detail": "'Blame It on the Rain' — Milli Vanilli hit #1 in 1989."
      },
      {
        "id": "hit80-234",
        "front": "We Didn't Start the Fire",
        "answer": "Billy Joel",
        "date": "1989",
        "meta": "Music",
        "detail": "'We Didn't Start the Fire' — Billy Joel hit #1 in 1989."
      },
      {
        "id": "hit80-235",
        "front": "Another Day in Paradise",
        "answer": "Phil Collins",
        "date": "1989",
        "meta": "Music",
        "detail": "'Another Day in Paradise' — Phil Collins hit #1 in 1989."
      }
    ]
  },
  {
    "id": "composers",
    "name": "Great Composers",
    "subtitle": "Composer → famous works",
    "category": 4,
    "entries": [
      {
        "id": "composer-1",
        "front": "Antonio Vivaldi",
        "answer": "The Four Seasons, Gloria, L'estro armonico",
        "date": "Composer",
        "meta": "Music",
        "detail": "Antonio Vivaldi is known for The Four Seasons, Gloria, L'estro armonico."
      },
      {
        "id": "composer-2",
        "front": "George Frideric Handel",
        "answer": "Messiah, Water Music, Music for the Royal Fireworks",
        "date": "Composer",
        "meta": "Music",
        "detail": "George Frideric Handel is known for Messiah, Water Music, Music for the Royal Fireworks."
      },
      {
        "id": "composer-3",
        "front": "Johann Sebastian Bach",
        "answer": "Brandenburg Concertos, Goldberg Variations, The Well-Tempered Clavier",
        "date": "Composer",
        "meta": "Music",
        "detail": "Johann Sebastian Bach is known for Brandenburg Concertos, Goldberg Variations, The Well-Tempered Clavier."
      },
      {
        "id": "composer-4",
        "front": "Joseph Haydn",
        "answer": "Symphony No. 94 'Surprise', The Creation, Trumpet Concerto",
        "date": "Composer",
        "meta": "Music",
        "detail": "Joseph Haydn is known for Symphony No. 94 'Surprise', The Creation, Trumpet Concerto."
      },
      {
        "id": "composer-5",
        "front": "Wolfgang Amadeus Mozart",
        "answer": "The Marriage of Figaro, Don Giovanni, The Magic Flute",
        "date": "Composer",
        "meta": "Music",
        "detail": "Wolfgang Amadeus Mozart is known for The Marriage of Figaro, Don Giovanni, The Magic Flute."
      },
      {
        "id": "composer-6",
        "front": "Ludwig van Beethoven",
        "answer": "Symphony No. 5, Symphony No. 9, Moonlight Sonata",
        "date": "Composer",
        "meta": "Music",
        "detail": "Ludwig van Beethoven is known for Symphony No. 5, Symphony No. 9, Moonlight Sonata."
      },
      {
        "id": "composer-7",
        "front": "Gioachino Rossini",
        "answer": "The Barber of Seville, William Tell, La Cenerentola",
        "date": "Composer",
        "meta": "Music",
        "detail": "Gioachino Rossini is known for The Barber of Seville, William Tell, La Cenerentola."
      },
      {
        "id": "composer-8",
        "front": "Franz Schubert",
        "answer": "Unfinished Symphony, Trout Quintet, Erlkönig",
        "date": "Composer",
        "meta": "Music",
        "detail": "Franz Schubert is known for Unfinished Symphony, Trout Quintet, Erlkönig."
      },
      {
        "id": "composer-9",
        "front": "Felix Mendelssohn",
        "answer": "A Midsummer Night's Dream, The Hebrides, Violin Concerto",
        "date": "Composer",
        "meta": "Music",
        "detail": "Felix Mendelssohn is known for A Midsummer Night's Dream, The Hebrides, Violin Concerto."
      },
      {
        "id": "composer-10",
        "front": "Frédéric Chopin",
        "answer": "Nocturnes, Funeral March, Heroic Polonaise",
        "date": "Composer",
        "meta": "Music",
        "detail": "Frédéric Chopin is known for Nocturnes, Funeral March, Heroic Polonaise."
      },
      {
        "id": "composer-11",
        "front": "Robert Schumann",
        "answer": "Carnaval, Scenes from Childhood, Piano Concerto in A minor",
        "date": "Composer",
        "meta": "Music",
        "detail": "Robert Schumann is known for Carnaval, Scenes from Childhood, Piano Concerto in A minor."
      },
      {
        "id": "composer-12",
        "front": "Franz Liszt",
        "answer": "Hungarian Rhapsody No. 2, Liebestraum No. 3, Les préludes",
        "date": "Composer",
        "meta": "Music",
        "detail": "Franz Liszt is known for Hungarian Rhapsody No. 2, Liebestraum No. 3, Les préludes."
      },
      {
        "id": "composer-13",
        "front": "Richard Wagner",
        "answer": "The Ring Cycle, Tristan und Isolde, Lohengrin",
        "date": "Composer",
        "meta": "Music",
        "detail": "Richard Wagner is known for The Ring Cycle, Tristan und Isolde, Lohengrin."
      },
      {
        "id": "composer-14",
        "front": "Giuseppe Verdi",
        "answer": "Rigoletto, La traviata, Aida",
        "date": "Composer",
        "meta": "Music",
        "detail": "Giuseppe Verdi is known for Rigoletto, La traviata, Aida."
      },
      {
        "id": "composer-15",
        "front": "Johannes Brahms",
        "answer": "A German Requiem, Hungarian Dances, Brahms's Lullaby",
        "date": "Composer",
        "meta": "Music",
        "detail": "Johannes Brahms is known for A German Requiem, Hungarian Dances, Brahms's Lullaby."
      },
      {
        "id": "composer-16",
        "front": "Camille Saint-Saëns",
        "answer": "The Carnival of the Animals, Danse macabre, Samson and Delilah",
        "date": "Composer",
        "meta": "Music",
        "detail": "Camille Saint-Saëns is known for The Carnival of the Animals, Danse macabre, Samson and Delilah."
      },
      {
        "id": "composer-17",
        "front": "Georges Bizet",
        "answer": "Carmen, L'Arlésienne, The Pearl Fishers",
        "date": "Composer",
        "meta": "Music",
        "detail": "Georges Bizet is known for Carmen, L'Arlésienne, The Pearl Fishers."
      },
      {
        "id": "composer-18",
        "front": "Modest Mussorgsky",
        "answer": "Pictures at an Exhibition, Night on Bald Mountain, Boris Godunov",
        "date": "Composer",
        "meta": "Music",
        "detail": "Modest Mussorgsky is known for Pictures at an Exhibition, Night on Bald Mountain, Boris Godunov."
      },
      {
        "id": "composer-19",
        "front": "Pyotr Ilyich Tchaikovsky",
        "answer": "Swan Lake, The Nutcracker, 1812 Overture",
        "date": "Composer",
        "meta": "Music",
        "detail": "Pyotr Ilyich Tchaikovsky is known for Swan Lake, The Nutcracker, 1812 Overture."
      },
      {
        "id": "composer-20",
        "front": "Antonín Dvořák",
        "answer": "Symphony No. 9 'New World', Slavonic Dances, Cello Concerto",
        "date": "Composer",
        "meta": "Music",
        "detail": "Antonín Dvořák is known for Symphony No. 9 'New World', Slavonic Dances, Cello Concerto."
      },
      {
        "id": "composer-21",
        "front": "Edvard Grieg",
        "answer": "Peer Gynt, Piano Concerto in A minor, Lyric Pieces",
        "date": "Composer",
        "meta": "Music",
        "detail": "Edvard Grieg is known for Peer Gynt, Piano Concerto in A minor, Lyric Pieces."
      },
      {
        "id": "composer-22",
        "front": "Nikolai Rimsky-Korsakov",
        "answer": "Scheherazade, Capriccio espagnol, Russian Easter Festival Overture",
        "date": "Composer",
        "meta": "Music",
        "detail": "Nikolai Rimsky-Korsakov is known for Scheherazade, Capriccio espagnol, Russian Easter Festival Overture."
      },
      {
        "id": "composer-23",
        "front": "Edward Elgar",
        "answer": "Enigma Variations, Pomp and Circumstance Marches, Cello Concerto",
        "date": "Composer",
        "meta": "Music",
        "detail": "Edward Elgar is known for Enigma Variations, Pomp and Circumstance Marches, Cello Concerto."
      },
      {
        "id": "composer-24",
        "front": "Giacomo Puccini",
        "answer": "La bohème, Tosca, Madama Butterfly",
        "date": "Composer",
        "meta": "Music",
        "detail": "Giacomo Puccini is known for La bohème, Tosca, Madama Butterfly."
      },
      {
        "id": "composer-25",
        "front": "Gustav Mahler",
        "answer": "Symphony No. 1 'Titan', Symphony No. 2 'Resurrection', Symphony No. 5",
        "date": "Composer",
        "meta": "Music",
        "detail": "Gustav Mahler is known for Symphony No. 1 'Titan', Symphony No. 2 'Resurrection', Symphony No. 5."
      },
      {
        "id": "composer-26",
        "front": "Claude Debussy",
        "answer": "Clair de lune, Prelude to the Afternoon of a Faun, La mer",
        "date": "Composer",
        "meta": "Music",
        "detail": "Claude Debussy is known for Clair de lune, Prelude to the Afternoon of a Faun, La mer."
      },
      {
        "id": "composer-27",
        "front": "Jean Sibelius",
        "answer": "Finlandia, Karelia Suite, Violin Concerto",
        "date": "Composer",
        "meta": "Music",
        "detail": "Jean Sibelius is known for Finlandia, Karelia Suite, Violin Concerto."
      },
      {
        "id": "composer-28",
        "front": "Sergei Rachmaninoff",
        "answer": "Piano Concerto No. 2, Rhapsody on a Theme of Paganini, Prelude in C-sharp minor",
        "date": "Composer",
        "meta": "Music",
        "detail": "Sergei Rachmaninoff is known for Piano Concerto No. 2, Rhapsody on a Theme of Paganini, Prelude in C-sharp minor."
      },
      {
        "id": "composer-29",
        "front": "Gustav Holst",
        "answer": "The Planets, St Paul's Suite, The Hymn of Jesus",
        "date": "Composer",
        "meta": "Music",
        "detail": "Gustav Holst is known for The Planets, St Paul's Suite, The Hymn of Jesus."
      },
      {
        "id": "composer-30",
        "front": "Maurice Ravel",
        "answer": "Boléro, Daphnis et Chloé, Pavane for a Dead Princess",
        "date": "Composer",
        "meta": "Music",
        "detail": "Maurice Ravel is known for Boléro, Daphnis et Chloé, Pavane for a Dead Princess."
      },
      {
        "id": "composer-31",
        "front": "Béla Bartók",
        "answer": "Concerto for Orchestra, Music for Strings, Percussion and Celesta, Bluebeard's Castle",
        "date": "Composer",
        "meta": "Music",
        "detail": "Béla Bartók is known for Concerto for Orchestra, Music for Strings, Percussion and Celesta, Bluebeard's Castle."
      },
      {
        "id": "composer-32",
        "front": "Igor Stravinsky",
        "answer": "The Rite of Spring, The Firebird, Petrushka",
        "date": "Composer",
        "meta": "Music",
        "detail": "Igor Stravinsky is known for The Rite of Spring, The Firebird, Petrushka."
      },
      {
        "id": "composer-33",
        "front": "Sergei Prokofiev",
        "answer": "Peter and the Wolf, Romeo and Juliet, Lieutenant Kijé",
        "date": "Composer",
        "meta": "Music",
        "detail": "Sergei Prokofiev is known for Peter and the Wolf, Romeo and Juliet, Lieutenant Kijé."
      },
      {
        "id": "composer-34",
        "front": "George Gershwin",
        "answer": "Rhapsody in Blue, An American in Paris, Porgy and Bess",
        "date": "Composer",
        "meta": "Music",
        "detail": "George Gershwin is known for Rhapsody in Blue, An American in Paris, Porgy and Bess."
      },
      {
        "id": "composer-35",
        "front": "Aaron Copland",
        "answer": "Appalachian Spring, Rodeo, Fanfare for the Common Man",
        "date": "Composer",
        "meta": "Music",
        "detail": "Aaron Copland is known for Appalachian Spring, Rodeo, Fanfare for the Common Man."
      },
      {
        "id": "composer-36",
        "front": "Dmitri Shostakovich",
        "answer": "Symphony No. 5, Symphony No. 7 'Leningrad', String Quartet No. 8",
        "date": "Composer",
        "meta": "Music",
        "detail": "Dmitri Shostakovich is known for Symphony No. 5, Symphony No. 7 'Leningrad', String Quartet No. 8."
      }
    ]
  },
  {
    "id": "grammy",
    "name": "Grammy Album of the Year",
    "subtitle": "Ceremony year → Album of the Year winner",
    "category": 6,
    "entries": [
      {
        "id": "grammy-1",
        "front": "1959",
        "answer": "The Music from Peter Gunn — Henry Mancini",
        "date": "Album of the Year",
        "meta": "Music",
        "detail": "The Music from Peter Gunn by Henry Mancini won Album of the Year in 1959."
      },
      {
        "id": "grammy-2",
        "front": "1960",
        "answer": "Come Dance with Me! — Frank Sinatra",
        "date": "Album of the Year",
        "meta": "Music",
        "detail": "Come Dance with Me! by Frank Sinatra won Album of the Year in 1960."
      },
      {
        "id": "grammy-3",
        "front": "1961",
        "answer": "The Button-Down Mind of Bob Newhart — Bob Newhart",
        "date": "Album of the Year",
        "meta": "Music",
        "detail": "The Button-Down Mind of Bob Newhart by Bob Newhart won Album of the Year in 1961."
      },
      {
        "id": "grammy-4",
        "front": "1962",
        "answer": "Judy at Carnegie Hall — Judy Garland",
        "date": "Album of the Year",
        "meta": "Music",
        "detail": "Judy at Carnegie Hall by Judy Garland won Album of the Year in 1962."
      },
      {
        "id": "grammy-5",
        "front": "1963",
        "answer": "The First Family — Vaughn Meader",
        "date": "Album of the Year",
        "meta": "Music",
        "detail": "The First Family by Vaughn Meader won Album of the Year in 1963."
      },
      {
        "id": "grammy-6",
        "front": "1964",
        "answer": "The Barbra Streisand Album — Barbra Streisand",
        "date": "Album of the Year",
        "meta": "Music",
        "detail": "The Barbra Streisand Album by Barbra Streisand won Album of the Year in 1964."
      },
      {
        "id": "grammy-7",
        "front": "1965",
        "answer": "Getz/Gilberto — Stan Getz & João Gilberto",
        "date": "Album of the Year",
        "meta": "Music",
        "detail": "Getz/Gilberto by Stan Getz & João Gilberto won Album of the Year in 1965."
      },
      {
        "id": "grammy-8",
        "front": "1966",
        "answer": "September of My Years — Frank Sinatra",
        "date": "Album of the Year",
        "meta": "Music",
        "detail": "September of My Years by Frank Sinatra won Album of the Year in 1966."
      },
      {
        "id": "grammy-9",
        "front": "1967",
        "answer": "A Man and His Music — Frank Sinatra",
        "date": "Album of the Year",
        "meta": "Music",
        "detail": "A Man and His Music by Frank Sinatra won Album of the Year in 1967."
      },
      {
        "id": "grammy-10",
        "front": "1968",
        "answer": "Sgt. Pepper's Lonely Hearts Club Band — The Beatles",
        "date": "Album of the Year",
        "meta": "Music",
        "detail": "Sgt. Pepper's Lonely Hearts Club Band by The Beatles won Album of the Year in 1968."
      },
      {
        "id": "grammy-11",
        "front": "1969",
        "answer": "By the Time I Get to Phoenix — Glen Campbell",
        "date": "Album of the Year",
        "meta": "Music",
        "detail": "By the Time I Get to Phoenix by Glen Campbell won Album of the Year in 1969."
      },
      {
        "id": "grammy-12",
        "front": "1970",
        "answer": "Blood, Sweat & Tears — Blood, Sweat & Tears",
        "date": "Album of the Year",
        "meta": "Music",
        "detail": "Blood, Sweat & Tears by Blood, Sweat & Tears won Album of the Year in 1970."
      },
      {
        "id": "grammy-13",
        "front": "1971",
        "answer": "Bridge over Troubled Water — Simon & Garfunkel",
        "date": "Album of the Year",
        "meta": "Music",
        "detail": "Bridge over Troubled Water by Simon & Garfunkel won Album of the Year in 1971."
      },
      {
        "id": "grammy-14",
        "front": "1972",
        "answer": "Tapestry — Carole King",
        "date": "Album of the Year",
        "meta": "Music",
        "detail": "Tapestry by Carole King won Album of the Year in 1972."
      },
      {
        "id": "grammy-15",
        "front": "1973",
        "answer": "The Concert for Bangladesh — George Harrison & Friends",
        "date": "Album of the Year",
        "meta": "Music",
        "detail": "The Concert for Bangladesh by George Harrison & Friends won Album of the Year in 1973."
      },
      {
        "id": "grammy-16",
        "front": "1974",
        "answer": "Innervisions — Stevie Wonder",
        "date": "Album of the Year",
        "meta": "Music",
        "detail": "Innervisions by Stevie Wonder won Album of the Year in 1974."
      },
      {
        "id": "grammy-17",
        "front": "1975",
        "answer": "Fulfillingness' First Finale — Stevie Wonder",
        "date": "Album of the Year",
        "meta": "Music",
        "detail": "Fulfillingness' First Finale by Stevie Wonder won Album of the Year in 1975."
      },
      {
        "id": "grammy-18",
        "front": "1976",
        "answer": "Still Crazy After All These Years — Paul Simon",
        "date": "Album of the Year",
        "meta": "Music",
        "detail": "Still Crazy After All These Years by Paul Simon won Album of the Year in 1976."
      },
      {
        "id": "grammy-19",
        "front": "1977",
        "answer": "Songs in the Key of Life — Stevie Wonder",
        "date": "Album of the Year",
        "meta": "Music",
        "detail": "Songs in the Key of Life by Stevie Wonder won Album of the Year in 1977."
      },
      {
        "id": "grammy-20",
        "front": "1978",
        "answer": "Rumours — Fleetwood Mac",
        "date": "Album of the Year",
        "meta": "Music",
        "detail": "Rumours by Fleetwood Mac won Album of the Year in 1978."
      },
      {
        "id": "grammy-21",
        "front": "1979",
        "answer": "Saturday Night Fever – Soundtrack — Various Artists",
        "date": "Album of the Year",
        "meta": "Music",
        "detail": "Saturday Night Fever – Soundtrack by Various Artists won Album of the Year in 1979."
      },
      {
        "id": "grammy-22",
        "front": "1980",
        "answer": "52nd Street — Billy Joel",
        "date": "Album of the Year",
        "meta": "Music",
        "detail": "52nd Street by Billy Joel won Album of the Year in 1980."
      },
      {
        "id": "grammy-23",
        "front": "1981",
        "answer": "Christopher Cross — Christopher Cross",
        "date": "Album of the Year",
        "meta": "Music",
        "detail": "Christopher Cross by Christopher Cross won Album of the Year in 1981."
      },
      {
        "id": "grammy-24",
        "front": "1982",
        "answer": "Double Fantasy — John Lennon & Yoko Ono",
        "date": "Album of the Year",
        "meta": "Music",
        "detail": "Double Fantasy by John Lennon & Yoko Ono won Album of the Year in 1982."
      },
      {
        "id": "grammy-25",
        "front": "1983",
        "answer": "Toto IV — Toto",
        "date": "Album of the Year",
        "meta": "Music",
        "detail": "Toto IV by Toto won Album of the Year in 1983."
      },
      {
        "id": "grammy-26",
        "front": "1984",
        "answer": "Thriller — Michael Jackson",
        "date": "Album of the Year",
        "meta": "Music",
        "detail": "Thriller by Michael Jackson won Album of the Year in 1984."
      },
      {
        "id": "grammy-27",
        "front": "1985",
        "answer": "Can't Slow Down — Lionel Richie",
        "date": "Album of the Year",
        "meta": "Music",
        "detail": "Can't Slow Down by Lionel Richie won Album of the Year in 1985."
      },
      {
        "id": "grammy-28",
        "front": "1986",
        "answer": "No Jacket Required — Phil Collins",
        "date": "Album of the Year",
        "meta": "Music",
        "detail": "No Jacket Required by Phil Collins won Album of the Year in 1986."
      },
      {
        "id": "grammy-29",
        "front": "1987",
        "answer": "Graceland — Paul Simon",
        "date": "Album of the Year",
        "meta": "Music",
        "detail": "Graceland by Paul Simon won Album of the Year in 1987."
      },
      {
        "id": "grammy-30",
        "front": "1988",
        "answer": "The Joshua Tree — U2",
        "date": "Album of the Year",
        "meta": "Music",
        "detail": "The Joshua Tree by U2 won Album of the Year in 1988."
      },
      {
        "id": "grammy-31",
        "front": "1989",
        "answer": "Faith — George Michael",
        "date": "Album of the Year",
        "meta": "Music",
        "detail": "Faith by George Michael won Album of the Year in 1989."
      },
      {
        "id": "grammy-32",
        "front": "1990",
        "answer": "Nick of Time — Bonnie Raitt",
        "date": "Album of the Year",
        "meta": "Music",
        "detail": "Nick of Time by Bonnie Raitt won Album of the Year in 1990."
      },
      {
        "id": "grammy-33",
        "front": "1991",
        "answer": "Back on the Block — Quincy Jones",
        "date": "Album of the Year",
        "meta": "Music",
        "detail": "Back on the Block by Quincy Jones won Album of the Year in 1991."
      },
      {
        "id": "grammy-34",
        "front": "1992",
        "answer": "Unforgettable... with Love — Natalie Cole",
        "date": "Album of the Year",
        "meta": "Music",
        "detail": "Unforgettable... with Love by Natalie Cole won Album of the Year in 1992."
      },
      {
        "id": "grammy-35",
        "front": "1993",
        "answer": "Unplugged — Eric Clapton",
        "date": "Album of the Year",
        "meta": "Music",
        "detail": "Unplugged by Eric Clapton won Album of the Year in 1993."
      },
      {
        "id": "grammy-36",
        "front": "1994",
        "answer": "The Bodyguard – Original Soundtrack Album — Whitney Houston",
        "date": "Album of the Year",
        "meta": "Music",
        "detail": "The Bodyguard – Original Soundtrack Album by Whitney Houston won Album of the Year in 1994."
      },
      {
        "id": "grammy-37",
        "front": "1995",
        "answer": "MTV Unplugged — Tony Bennett",
        "date": "Album of the Year",
        "meta": "Music",
        "detail": "MTV Unplugged by Tony Bennett won Album of the Year in 1995."
      },
      {
        "id": "grammy-38",
        "front": "1996",
        "answer": "Jagged Little Pill — Alanis Morissette",
        "date": "Album of the Year",
        "meta": "Music",
        "detail": "Jagged Little Pill by Alanis Morissette won Album of the Year in 1996."
      },
      {
        "id": "grammy-39",
        "front": "1997",
        "answer": "Falling into You — Celine Dion",
        "date": "Album of the Year",
        "meta": "Music",
        "detail": "Falling into You by Celine Dion won Album of the Year in 1997."
      },
      {
        "id": "grammy-40",
        "front": "1998",
        "answer": "Time Out of Mind — Bob Dylan",
        "date": "Album of the Year",
        "meta": "Music",
        "detail": "Time Out of Mind by Bob Dylan won Album of the Year in 1998."
      },
      {
        "id": "grammy-41",
        "front": "1999",
        "answer": "The Miseducation of Lauryn Hill — Lauryn Hill",
        "date": "Album of the Year",
        "meta": "Music",
        "detail": "The Miseducation of Lauryn Hill by Lauryn Hill won Album of the Year in 1999."
      },
      {
        "id": "grammy-42",
        "front": "2000",
        "answer": "Supernatural — Santana",
        "date": "Album of the Year",
        "meta": "Music",
        "detail": "Supernatural by Santana won Album of the Year in 2000."
      },
      {
        "id": "grammy-43",
        "front": "2001",
        "answer": "Two Against Nature — Steely Dan",
        "date": "Album of the Year",
        "meta": "Music",
        "detail": "Two Against Nature by Steely Dan won Album of the Year in 2001."
      },
      {
        "id": "grammy-44",
        "front": "2002",
        "answer": "O Brother, Where Art Thou? – Soundtrack — Various Artists",
        "date": "Album of the Year",
        "meta": "Music",
        "detail": "O Brother, Where Art Thou? – Soundtrack by Various Artists won Album of the Year in 2002."
      },
      {
        "id": "grammy-45",
        "front": "2003",
        "answer": "Come Away with Me — Norah Jones",
        "date": "Album of the Year",
        "meta": "Music",
        "detail": "Come Away with Me by Norah Jones won Album of the Year in 2003."
      },
      {
        "id": "grammy-46",
        "front": "2004",
        "answer": "Speakerboxxx/The Love Below — OutKast",
        "date": "Album of the Year",
        "meta": "Music",
        "detail": "Speakerboxxx/The Love Below by OutKast won Album of the Year in 2004."
      },
      {
        "id": "grammy-47",
        "front": "2005",
        "answer": "Genius Loves Company — Ray Charles & Various Artists",
        "date": "Album of the Year",
        "meta": "Music",
        "detail": "Genius Loves Company by Ray Charles & Various Artists won Album of the Year in 2005."
      },
      {
        "id": "grammy-48",
        "front": "2006",
        "answer": "How to Dismantle an Atomic Bomb — U2",
        "date": "Album of the Year",
        "meta": "Music",
        "detail": "How to Dismantle an Atomic Bomb by U2 won Album of the Year in 2006."
      },
      {
        "id": "grammy-49",
        "front": "2007",
        "answer": "Taking the Long Way — Dixie Chicks",
        "date": "Album of the Year",
        "meta": "Music",
        "detail": "Taking the Long Way by Dixie Chicks won Album of the Year in 2007."
      },
      {
        "id": "grammy-50",
        "front": "2008",
        "answer": "River: The Joni Letters — Herbie Hancock",
        "date": "Album of the Year",
        "meta": "Music",
        "detail": "River: The Joni Letters by Herbie Hancock won Album of the Year in 2008."
      },
      {
        "id": "grammy-51",
        "front": "2009",
        "answer": "Raising Sand — Robert Plant & Alison Krauss",
        "date": "Album of the Year",
        "meta": "Music",
        "detail": "Raising Sand by Robert Plant & Alison Krauss won Album of the Year in 2009."
      },
      {
        "id": "grammy-52",
        "front": "2010",
        "answer": "Fearless — Taylor Swift",
        "date": "Album of the Year",
        "meta": "Music",
        "detail": "Fearless by Taylor Swift won Album of the Year in 2010."
      },
      {
        "id": "grammy-53",
        "front": "2011",
        "answer": "The Suburbs — Arcade Fire",
        "date": "Album of the Year",
        "meta": "Music",
        "detail": "The Suburbs by Arcade Fire won Album of the Year in 2011."
      },
      {
        "id": "grammy-54",
        "front": "2012",
        "answer": "21 — Adele",
        "date": "Album of the Year",
        "meta": "Music",
        "detail": "21 by Adele won Album of the Year in 2012."
      },
      {
        "id": "grammy-55",
        "front": "2013",
        "answer": "Babel — Mumford & Sons",
        "date": "Album of the Year",
        "meta": "Music",
        "detail": "Babel by Mumford & Sons won Album of the Year in 2013."
      },
      {
        "id": "grammy-56",
        "front": "2014",
        "answer": "Random Access Memories — Daft Punk",
        "date": "Album of the Year",
        "meta": "Music",
        "detail": "Random Access Memories by Daft Punk won Album of the Year in 2014."
      },
      {
        "id": "grammy-57",
        "front": "2015",
        "answer": "Morning Phase — Beck",
        "date": "Album of the Year",
        "meta": "Music",
        "detail": "Morning Phase by Beck won Album of the Year in 2015."
      },
      {
        "id": "grammy-58",
        "front": "2016",
        "answer": "1989 — Taylor Swift",
        "date": "Album of the Year",
        "meta": "Music",
        "detail": "1989 by Taylor Swift won Album of the Year in 2016."
      },
      {
        "id": "grammy-59",
        "front": "2017",
        "answer": "25 — Adele",
        "date": "Album of the Year",
        "meta": "Music",
        "detail": "25 by Adele won Album of the Year in 2017."
      },
      {
        "id": "grammy-60",
        "front": "2018",
        "answer": "24K Magic — Bruno Mars",
        "date": "Album of the Year",
        "meta": "Music",
        "detail": "24K Magic by Bruno Mars won Album of the Year in 2018."
      },
      {
        "id": "grammy-61",
        "front": "2019",
        "answer": "Golden Hour — Kacey Musgraves",
        "date": "Album of the Year",
        "meta": "Music",
        "detail": "Golden Hour by Kacey Musgraves won Album of the Year in 2019."
      },
      {
        "id": "grammy-62",
        "front": "2020",
        "answer": "When We All Fall Asleep, Where Do We Go? — Billie Eilish",
        "date": "Album of the Year",
        "meta": "Music",
        "detail": "When We All Fall Asleep, Where Do We Go? by Billie Eilish won Album of the Year in 2020."
      },
      {
        "id": "grammy-63",
        "front": "2021",
        "answer": "Folklore — Taylor Swift",
        "date": "Album of the Year",
        "meta": "Music",
        "detail": "Folklore by Taylor Swift won Album of the Year in 2021."
      },
      {
        "id": "grammy-64",
        "front": "2022",
        "answer": "We Are — Jon Batiste",
        "date": "Album of the Year",
        "meta": "Music",
        "detail": "We Are by Jon Batiste won Album of the Year in 2022."
      },
      {
        "id": "grammy-65",
        "front": "2023",
        "answer": "Harry's House — Harry Styles",
        "date": "Album of the Year",
        "meta": "Music",
        "detail": "Harry's House by Harry Styles won Album of the Year in 2023."
      },
      {
        "id": "grammy-66",
        "front": "2024",
        "answer": "Midnights — Taylor Swift",
        "date": "Album of the Year",
        "meta": "Music",
        "detail": "Midnights by Taylor Swift won Album of the Year in 2024."
      },
      {
        "id": "grammy-67",
        "front": "2025",
        "answer": "Cowboy Carter — Beyoncé",
        "date": "Album of the Year",
        "meta": "Music",
        "detail": "Cowboy Carter by Beyoncé won Album of the Year in 2025."
      }
    ]
  },
];

export const BUZZER_CLUES = [
  { id: 'amazon-river', c: 0, answer: 'Amazon River', w: ['Nile River', 'Congo River', 'Orinoco River'], clues: ['This river carries more water than any other on Earth.', 'Its basin covers a vast part of northern South America.', 'It flows eastward across Brazil and empties into the Atlantic.'] },
  { id: 'treaty-tordesillas', c: 1, answer: 'Portugal', w: ['France', 'England', 'The Netherlands'], clues: ['In 1494, this kingdom negotiated a line dividing newly claimed lands with Spain.', 'Its Atlantic explorers sought a route to Asia around Africa.', 'The treaty takes its name from a town in western Spain.'] },
  { id: 'tardigrade', c: 2, answer: 'Tardigrade', w: ['Rotifer', 'Copepod', 'Axolotl'], clues: ['This tiny animal is nicknamed a water bear.', 'Some species can enter a dormant state called cryptobiosis.', 'It is a microscopic invertebrate found in water films and moss.'] },
  { id: 'hamlet-author', c: 3, answer: 'William Shakespeare', w: ['Christopher Marlowe', 'Ben Jonson', 'John Webster'], clues: ['This writer created a Danish prince whose uncle takes the throne.', 'The same playwright wrote Othello, Macbeth, and King Lear.', 'His company performed at the Globe Theatre in London.'] },
  { id: 'rite-spring', c: 4, answer: 'Igor Stravinsky', w: ['Claude Debussy', 'Maurice Ravel', 'Sergei Prokofiev'], clues: ['A new ballet by this composer provoked a famously noisy 1913 premiere in Paris.', 'The work was The Rite of Spring.', 'He was born in Russia and later became a French and U.S. citizen.'] },
  { id: 'cricket-hattrick', c: 5, answer: 'Hat-trick', w: ['Maiden', 'Century', 'Duck'], clues: ['In cricket, this feat happens when a bowler takes three wickets in three consecutive deliveries.', 'The term is also used in several other sports for a trio of achievements.', 'Its name is written with a hyphen in many cricket scorecards.'] },
  { id: 'lake-baikal', c: 0, answer: 'Lake Baikal', w: ['Lake Tanganyika', 'Lake Superior', 'Caspian Sea'], clues: ['This Siberian lake is the deepest freshwater lake in the world.', 'It contains roughly one-fifth of the world’s unfrozen surface freshwater.', 'Its name is often translated as “rich lake.”'] },
  { id: 'westphalia', c: 1, answer: "Thirty Years’ War", w: ["Hundred Years’ War", 'War of the Roses', 'Seven Years’ War'], clues: ['A series of treaties signed in 1648 brought this European conflict to an end.', 'The fighting had begun in 1618 in the Holy Roman Empire.', 'The settlement is also associated with the Peace of Westphalia.'] },
  { id: 'genji-author', c: 3, answer: 'Murasaki Shikibu', w: ['Sei Shōnagon', 'Ono no Komachi', 'Izumi Shikibu'], clues: ['A Japanese court lady wrote this early 11th-century work.', 'Its central character is Hikaru Genji.', 'It is often called the world’s first novel.'] },
  { id: 'bauhaus-founder', c: 4, answer: 'Walter Gropius', w: ['Ludwig Mies van der Rohe', 'Le Corbusier', 'Frank Lloyd Wright'], clues: ['This German architect founded a design school in Weimar in 1919.', 'The school joined fine arts and craft with architecture.', 'Its name is now used for a modernist design movement.'] },
];
