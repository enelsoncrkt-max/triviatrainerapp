/*
 TEMPLATE NOTES — question data format
 Each entry: [category, level, form, prompt, answer, wrong1, wrong2, wrong3]
   category: 0 Geography, 1 History, 2 Science, 3 Literature, 4 Arts, 5 Sports & Pop Culture
   level: 0 Junior, 1 High School, 2 College, 3 Rhodes Scholar
   form: "Q" straight question, "P" Pavlov trigger, "B" before-and-after, "C" common bond
 To grow the bank, append rows. Points = (level + 1) * 200.
 TRIGGERS: extra [trigger phrase, answer] pairs used by Pavlov Sprint.
 CANON: { name: [[front, back], ...] } study lists for The Canon.
*/
export const CATS = ['Geography', 'History', 'Science', 'Literature', 'Arts', 'Sports & Pop Culture'];
export const LEVELS = ['Junior', 'High School', 'College', 'Rhodes Scholar'];

const RAW = [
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
  [5, 1, 'B', "Connect these two meanings: Disney's first full-length animated feature film, and the fairy-tale heroine who lived with seven dwarfs.", 'Snow White', 'Cinderella', 'Sleeping Beauty', 'Rapunzel'],
  [5, 2, 'P', '“The Fastest Man Alive”', 'Usain Bolt', 'Carl Lewis', 'Jesse Owens', 'Noah Lyles'],
  [5, 3, 'Q', "The Beatles' first album, released in 1963, was titled what?", 'Please Please Me', 'With the Beatles', "A Hard Day's Night", 'Rubber Soul'],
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
  [5, 1, 'B', "Connect these two meanings: the silent film that won the first Best Picture Oscar, and the Paul McCartney band that sang 'Band on the Run'.", 'Wings', 'Eagles', 'Queen', 'ABBA'],
  [5, 0, 'Q', 'Which film about a doomed ocean liner won Best Picture at the 1998 Oscar ceremony?', 'Titanic', 'Avatar', 'The Poseidon Adventure', 'A Night to Remember'],
  [5, 1, 'Q', "Which of these countries has never won the men's FIFA World Cup?", 'Netherlands', 'Brazil', 'Italy', 'France'],
  [5, 1, 'P', '“The Azzurri”', 'Italy', 'Spain', 'France', 'Brazil'],
  [5, 0, 'Q', 'Which country won the first FIFA World Cup, in 1930?', 'Uruguay', 'Brazil', 'Italy', 'Argentina'],
  [5, 0, 'Q', 'Fill the blank: In 1966, ____ won the World Cup for the only time, on home soil.', 'England', 'Germany', 'Argentina', 'France'],
  [5, 2, 'C', "What do 'Forrest Gump', 'Schindler's List', and 'The Silence of the Lambs' share?", 'They won the Best Picture Oscar in the 1990s', 'They were all directed by Steven Spielberg', 'They are all war films', 'They all lost the Best Picture Oscar'],
  [5, 0, 'Q', 'Which film won Best Picture at the 2020 Oscar ceremony, the first non-English-language winner?', 'Parasite', 'Roma', 'Amour', 'Crouching Tiger, Hidden Dragon'],
  [5, 1, 'B', 'Connect these two meanings: the 1976 boxing film that won Best Picture, and its title character, the Italian Stallion.', 'Rocky', 'Rambo', 'Creed', 'Apollo'],
  [5, 2, 'P', '“The Three Lions”', 'England', 'Scotland', 'Wales', 'Ireland'],
  [5, 0, 'Q', 'Which country won the 2010 FIFA World Cup in South Africa?', 'Spain', 'Netherlands', 'Germany', 'Italy'],
  [5, 1, 'Q', 'Which of these films did NOT win the Best Picture Oscar?', 'Star Wars', 'Rocky', 'The Godfather', 'Casablanca'],
  [5, 3, 'C', 'What do the World Cups of 1954, 1974, and 1990 share?', 'They were won by West Germany', 'They were won by Brazil', 'They were all hosted in Germany', 'They were all decided by penalty shootouts'],
  [5, 1, 'Q', "Which Humphrey Bogart film, featuring the song 'As Time Goes By', won Best Picture at the 1944 ceremony?", 'Casablanca', 'Rebecca', 'Mrs. Miniver', 'Going My Way'],
  [5, 2, 'B', 'Connect these two meanings: the film that won Best Picture at the 1971 ceremony, and the flamboyant American general it portrays.', 'Patton', 'MacArthur', 'Eisenhower', 'Bradley'],
  [5, 3, 'P', '“The film that won all 11 of its Oscar nominations in 2004”', 'The Lord of the Rings: The Return of the King', 'Titanic', 'Ben-Hur', 'Gladiator'],
  // ---- Batch 003 (30 rows, Kayla Round-2 Sci-Fi batch, ids 228-257) ----
  [3, 0, 'Q', 'In The Lord of the Rings, Gandalf returns after his fall in Moria as Gandalf the what?', 'White', 'Grey', 'Blue', 'Black'],
  [3, 1, 'Q', 'In The Fellowship of the Ring, the hobbits first meet the ranger Strider in which town?', 'Bree', 'Hobbiton', 'Rivendell', 'Edoras'],
  [3, 1, 'Q', "In the Ring verse, how many Rings of Power were given to the Dwarf-lords?", 'Seven', 'Nine', 'Three', 'One'],
  [3, 2, 'Q', "In The Two Towers, the fortress of Helm's Deep stands in which kingdom?", 'Rohan', 'Gondor', 'Arnor', 'Eriador'],
  [3, 2, 'Q', 'What was Gollum’s original name, before the Ring corrupted him?', 'Sméagol', 'Déagol', 'Gríma', 'Saruman'],
  [3, 3, 'Q', "Tolkien's The Silmarillion, edited by his son Christopher, was published posthumously in which year?", '1977', '1954', '1968', '1980'],
  [3, 1, 'C', 'What do Bilbo, Frodo, and Samwise share?', 'They each bore the One Ring at some point', 'They are all members of the Baggins family', 'They all sailed to the Undying Lands as children', 'They were all born in Bree'],
  [5, 0, 'Q', "In Star Wars, what is the name of Han Solo's ship?", 'Millennium Falcon', 'USS Enterprise', 'Serenity', 'Nostromo'],
  [5, 0, 'P', '“May the Force be with you”', 'Star Wars', 'Star Trek', 'Battlestar Galactica', 'Dune'],
  [5, 1, 'Q', 'Which actor played Luke Skywalker in the original Star Wars trilogy?', 'Mark Hamill', 'Harrison Ford', 'Alec Guinness', 'Billy Dee Williams'],
  [5, 1, 'Q', 'The first Star Wars film, released in 1977, was later given which subtitle?', 'A New Hope', 'The Empire Strikes Back', 'Return of the Jedi', 'The Phantom Menace'],
  [5, 1, 'Q', 'In The Empire Strikes Back, the Rebel base attacked by Imperial walkers sits on which ice planet?', 'Hoth', 'Tatooine', 'Endor', 'Dagobah'],
  [5, 1, 'Q', 'Who composed the music for the original Star Wars trilogy?', 'John Williams', 'Jerry Goldsmith', 'James Horner', 'Ennio Morricone'],
  [5, 2, 'C', 'What do Tatooine, Endor, and Naboo share?', 'They are planets in Star Wars', 'They are moons of Jupiter', 'They are starships in Star Trek', 'They are cities in Dune'],
  [5, 3, 'Q', 'In Star Wars, the Wookiee homeworld — a planet of giant wroshyr trees — is called what?', 'Kashyyyk', 'Endor', 'Coruscant', 'Alderaan'],
  [5, 0, 'Q', 'In Star Trek, Mr. Spock belongs to which species?', 'Vulcan', 'Klingon', 'Romulan', 'Ferengi'],
  [5, 1, 'Q', 'Which starship does Captain Kirk command in the original Star Trek series?', 'USS Enterprise', 'USS Voyager', 'USS Discovery', 'USS Defiant'],
  [5, 1, 'P', '“Live long and prosper”', 'Star Trek', 'Star Wars', 'Doctor Who', 'Stargate'],
  [5, 2, 'Q', 'Who created Star Trek, which first aired in 1966?', 'Gene Roddenberry', 'Gene Wilder', 'Rod Serling', 'Irwin Allen'],
  [5, 1, 'Q', 'In Star Trek: The Next Generation, the android officer with a positronic brain is named what?', 'Data', 'Lore', 'Borg', 'Odo'],
  [5, 3, 'Q', 'The Klingon language was developed into a full spoken language for the Star Trek films by which linguist?', 'Marc Okrand', 'J. R. R. Tolkien', 'Noam Chomsky', 'David J. Peterson'],
  [5, 2, 'C', 'What do the Borg, the Ferengi, and the Romulans share?', 'They are alien peoples in Star Trek', 'They are planets in Star Wars', 'They are robots in Doctor Who', 'They are houses in Dune'],
  [5, 2, 'B', 'Connect these two meanings: the Roman god of fire and the forge, and the logical, pointed-eared people of Star Trek.', 'Vulcan', 'Romulan', 'Klingon', 'Andorian'],
  [3, 1, 'Q', "Isaac Asimov's robot stories are governed by how many Laws of Robotics?", 'Three', 'Two', 'Four', 'Five'],
  [3, 2, 'Q', 'Arthur C. Clarke co-wrote the screenplay for which 1968 film with Stanley Kubrick?', '2001: A Space Odyssey', 'Silent Running', 'Planet of the Apes', 'Solaris'],
  [3, 2, 'Q', "In Frank Herbert's Dune, the spice melange is harvested only on which planet?", 'Arrakis', 'Caladan', 'Giedi Prime', 'Kaitain'],
  [3, 3, 'Q', 'The Hugo Awards, given for science fiction and fantasy, are named after which pioneering magazine editor?', 'Hugo Gernsback', 'Hugo Cabret', 'Victor Hugo', 'Hugo Strange'],
  [3, 1, 'Q', "Ray Bradbury's Fahrenheit 451 is named for the temperature at which what catches fire?", 'Book paper', 'Gasoline', 'Wood', 'Coal'],
  [5, 2, 'Q', 'The 1968 film 2001: A Space Odyssey features which soft-spoken, red-eyed computer?', 'HAL 9000', 'Mother', 'Joshua', 'Skynet'],
  [3, 0, 'Q', 'Jules Verne sent Captain Nemo roaming the oceans in which novel?', 'Twenty Thousand Leagues Under the Sea', 'Five Weeks in a Balloon', 'Journey to the Centre of the Earth', 'From the Earth to the Moon'],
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
    id: 'capitals', name: 'World Capitals', subtitle: 'Country → capital', category: 0,
    entries: [
      ['Australia', 'Canberra'], ['Canada', 'Ottawa'], ['Brazil', 'Brasília'], ['Turkey', 'Ankara'], ['Nigeria', 'Abuja'], ['Kazakhstan', 'Astana'],
      ['Myanmar', 'Naypyidaw'], ['New Zealand', 'Wellington'], ['Morocco', 'Rabat'], ['Switzerland', 'Bern'], ['Pakistan', 'Islamabad'], ['Bolivia (seat of government)', 'La Paz'],
      ['Mongolia', 'Ulaanbaatar'], ['Senegal', 'Dakar'], ['Ghana', 'Accra'], ['Portugal', 'Lisbon'], ['Ethiopia', 'Addis Ababa'], ['Uruguay', 'Montevideo'],
    ].map(([country, capital], index) => ({ id: `capital-${index + 1}`, front: country, answer: capital, date: 'Capital city', meta: 'Geography', detail: `${capital} is the capital of ${country}.` })),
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
