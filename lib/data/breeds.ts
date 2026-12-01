export interface BreedItem {
  name: string;
  aliases?: string[];
}

export const DOG_BREEDS: BreedItem[] = [
  { name: 'Golden Retriever', aliases: ['Golden'] },
  { name: 'Labrador Retriever', aliases: ['Labrador', 'Lab'] },
  { name: 'German Shepherd', aliases: ['Alman Çoban Köpeği', 'Pastore Tedesco', 'Alsatian'] },
  { name: 'French Bulldog', aliases: ['Fransız Bulldog', 'Frenchie', 'Bouledogue Français'] },
  { name: 'English Bulldog', aliases: ['Bulldog', 'İngiliz Bulldog'] },
  { name: 'Poodle', aliases: ['Kaniş', 'Barboncino', 'Toy Poodle', 'Standard Poodle', 'Miniature Poodle'] },
  { name: 'Beagle', aliases: ['Bigıl'] },
  { name: 'Rottweiler', aliases: ['Rot'] },
  { name: 'Dachshund', aliases: ['Teckel', 'Sosis Köpek', 'Bassotto', 'Doxie'] },
  { name: 'German Shorthaired Pointer', aliases: ['Alman Pointer'] },
  { name: 'Pembroke Welsh Corgi', aliases: ['Corgi', 'Welsh Corgi'] },
  { name: 'Australian Shepherd', aliases: ['Avustralya Çoban Köpeği', 'Aussie'] },
  { name: 'Yorkshire Terrier', aliases: ['Yorkie'] },
  { name: 'Boxer', aliases: ['Boksör'] },
  { name: 'Great Dane', aliases: ['Danua', 'Alano'] },
  { name: 'Doberman Pinscher', aliases: ['Doberman'] },
  { name: 'Siberian Husky', aliases: ['Sibirya Kurdu', 'Husky'] },
  { name: 'Bernese Mountain Dog', aliases: ['Bernese Dağ Köpeği', 'Bovaro Bernese'] },
  { name: 'Cane Corso', aliases: ['Cane Corso Italiano'] },
  { name: 'Cavalier King Charles Spaniel', aliases: ['Cavalier', 'King Charles'] },
  { name: 'Shih Tzu', aliases: ['Şitsu'] },
  { name: 'Boston Terrier', aliases: [] },
  { name: 'Pomeranian', aliases: ['Pom', 'Boo', 'Pomeranian Boo'] },
  { name: 'Havanese', aliases: ['Havana Köpeği'] },
  { name: 'English Springer Spaniel', aliases: ['Springer Spaniel'] },
  { name: 'Brittany Spaniel', aliases: ['Breton'] },
  { name: 'Pug', aliases: ['Mops', 'Carlino'] },
  { name: 'Cocker Spaniel', aliases: ['English Cocker Spaniel', 'American Cocker'] },
  { name: 'Border Collie', aliases: ['Collie'] },
  { name: 'Miniature Schnauzer', aliases: ['Schnauzer', 'Minyatür Schnauzer'] },
  { name: 'Basset Hound', aliases: ['Basset'] },
  { name: 'English Mastiff', aliases: ['Mastiff'] },
  { name: 'Bullmastiff', aliases: [] },
  { name: 'Belgian Malinois', aliases: ['Belçika Kurdu', 'Malinois', 'Pastore Belga'] },
  { name: 'Chihuahua', aliases: ['Şivava', 'Ciuhuahua'] },
  { name: 'Maltese', aliases: ['Malta Köpeği', 'Maltese Terrier', 'Maltese'] },
  { name: 'Weimaraner', aliases: ['Hayalet Köpek'] },
  { name: 'Newfoundland', aliases: ['Terranova'] },
  { name: 'Rhodesian Ridgeback', aliases: [] },
  { name: 'Shiba Inu', aliases: ['Shiba'] },
  { name: 'Akita Inu', aliases: ['Akita', 'Japon Akitası'] },
  { name: 'Samoyed', aliases: ['Samoyit'] },
  { name: 'Bichon Frise', aliases: ['Bişon'] },
  { name: 'St. Bernard', aliases: ['Saint Bernard', 'Sen Bernard', 'San Bernardo'] },
  { name: 'Bloodhound', aliases: [] },
  { name: 'Bull Terrier', aliases: [] },
  { name: 'Chow Chow', aliases: ['Çin Aslanı', 'Çov Çov'] },
  { name: 'Collie', aliases: ['Rough Collie', 'Lassie'] },
  { name: 'Dalmatian', aliases: ['Dalmaçyalı', 'Dalmata'] },
  { name: 'Dogo Argentino', aliases: ['Dogo'] },
  { name: 'Greyhound', aliases: ['Tazı', 'Levriero'] },
  { name: 'Jack Russell Terrier', aliases: ['Jack Russell', 'JRT'] },
  { name: 'Kangal', aliases: ['Kangal Çoban Köpeği', 'Turkish Kangal', 'Sivas Kangalı'] },
  { name: 'Anatolian Shepherd', aliases: ['Anadolu Çoban Köpeği'] },
  { name: 'Akbash', aliases: ['Akbaş'] },
  { name: 'Lhasa Apso', aliases: [] },
  { name: 'Papillon', aliases: ['Kelebek Köpek'] },
  { name: 'Pekingese', aliases: ['Pekinez'] },
  { name: 'Pit Bull', aliases: ['American Pit Bull Terrier', 'APBT'] },
  { name: 'American Staffordshire Terrier', aliases: ['Amstaff'] },
  { name: 'Staffordshire Bull Terrier', aliases: ['Staffy'] },
  { name: 'Scottish Terrier', aliases: ['Scottie'] },
  { name: 'Shar Pei', aliases: ['Kırışık Köpek'] },
  { name: 'Tibetan Mastiff', aliases: ['Tibet Mastifi'] },
  { name: 'Whippet', aliases: [] },
  { name: 'Airedale Terrier', aliases: [] },
  { name: 'Alaskan Malamute', aliases: ['Malamut'] },
  { name: 'Australian Cattle Dog', aliases: ['Blue Heeler'] },
  { name: 'Basenji', aliases: [] },
  { name: 'Belgian Shepherd', aliases: ['Groenendael', 'Tervuren'] },
  { name: 'Border Terrier', aliases: [] },
  { name: 'Cairn Terrier', aliases: [] },
  { name: 'Coton de Tulear', aliases: [] },
  { name: 'English Setter', aliases: ['İngiliz Seteri'] },
  { name: 'Fox Terrier', aliases: [] },
  { name: 'Giant Schnauzer', aliases: ['Dev Schnauzer'] },
  { name: 'Irish Setter', aliases: ['İrlanda Seteri'] },
  { name: 'Irish Wolfhound', aliases: [] },
  { name: 'Italian Greyhound', aliases: ['Küçük İtalyan Tazısı', 'Piccolo Levriero Italiano'] },
  { name: 'Japanese Chin', aliases: [] },
  { name: 'Keeshond', aliases: [] },
  { name: 'Lagotto Romagnolo', aliases: ['Truffe Dog'] },
  { name: 'Old English Sheepdog', aliases: ['Bobtail'] },
  { name: 'Portuguese Water Dog', aliases: ['Portekiz Su Köpeği'] },
  { name: 'Saluki', aliases: ['Gazal Tazısı'] },
  { name: 'Tibetan Spaniel', aliases: [] },
  { name: 'Vizsla', aliases: ['Macar Vizsla'] },
  { name: 'Mixed Breed', aliases: ['Melez', 'Kırma', 'Meticcio', 'Mongrel', 'Mutt'] },
];

export const CAT_BREEDS: BreedItem[] = [
  { name: 'British Shorthair', aliases: ['British', 'Biritish'] },
  { name: 'Scottish Fold', aliases: ['Kıvrık Kulak', 'Scottish'] },
  { name: 'Scottish Straight', aliases: ['Dik Kulak'] },
  { name: 'Persian', aliases: ['İran Kedisi', 'Persiano'] },
  { name: 'Maine Coon', aliases: ['Dev Kedi'] },
  { name: 'Siamese', aliases: ['Siyam Kedisi', 'Siam'] },
  { name: 'Ragdoll', aliases: [] },
  { name: 'Bengal', aliases: ['Bengal Kedisi', 'Leopar Kedi'] },
  { name: 'Sphynx', aliases: ['Tüysüz Kedi', 'Sfenks'] },
  { name: 'Russian Blue', aliases: ['Rus Mavisi', 'Blu di Russia'] },
  { name: 'Abyssinian', aliases: ['Habeş Kedisi', 'Abisinio'] },
  { name: 'Birman', aliases: ['Kutsal Birman', 'Sacred Birman'] },
  { name: 'Oriental Shorthair', aliases: ['Oryantal'] },
  { name: 'Devon Rex', aliases: [] },
  { name: 'Cornish Rex', aliases: [] },
  { name: 'Norwegian Forest Cat', aliases: ['Norveç Orman Kedisi', 'Gatto delle Foreste Norvegesi'] },
  { name: 'Siberian Cat', aliases: ['Sibirya Kedisi'] },
  { name: 'Turkish Van', aliases: ['Van Kedisi', 'Gatto di Van'] },
  { name: 'Turkish Angora', aliases: ['Ankara Kedisi', 'Gatto d Angora', 'Angora'] },
  { name: 'American Shorthair', aliases: [] },
  { name: 'Exotic Shorthair', aliases: ['Exotic'] },
  { name: 'Burmese', aliases: ['Burma Kedisi'] },
  { name: 'Chartreux', aliases: ['Kartuzyen'] },
  { name: 'Bombay', aliases: ['Bombay Kedisi', 'Kara Panter'] },
  { name: 'Tonkinese', aliases: [] },
  { name: 'Somali', aliases: [] },
  { name: 'Balinese', aliases: ['Balinez'] },
  { name: 'Egyptian Mau', aliases: ['Mısır Mausu'] },
  { name: 'Korat', aliases: [] },
  { name: 'Japanese Bobtail', aliases: [] },
  { name: 'Manx', aliases: ['Kuyruksuz Kedi'] },
  { name: 'Selkirk Rex', aliases: ['Kıvırcık Kedi'] },
  { name: 'Singapura', aliases: [] },
  { name: 'Snowshoe', aliases: [] },
  { name: 'Ocicat', aliases: [] },
  { name: 'European Shorthair', aliases: ['Avrupa Kısa Tüylü'] },
  { name: 'Chinchilla Persian', aliases: ['Çinçila'] },
  { name: 'Ragamuffin', aliases: [] },
  { name: 'Savannah Cat', aliases: ['Savannah'] },
  { name: 'Domestic Shorthair', aliases: ['Tekir', 'Sokak Kedisi', 'Meticcio Comune', 'Tabby'] },
  { name: 'Domestic Longhair', aliases: ['Uzun Tüylü Melez'] },
  { name: 'Mixed Breed', aliases: ['Melez', 'Kırma', 'Meticcio'] },
];

export const RABBIT_BREEDS: BreedItem[] = [
  { name: 'Holland Lop', aliases: ['Hollanda Lop Tavşanı', 'Lop'] },
  { name: 'Netherland Dwarf', aliases: ['Hollanda Cüce Tavşanı', 'Cüce Tavşan'] },
  { name: 'Mini Rex', aliases: ['Kadife Tavşan'] },
  { name: 'Lionhead', aliases: ['Aslanbaş Tavşan', 'Testa di Leone'] },
  { name: 'French Lop', aliases: ['Fransız Lop Tavşanı'] },
  { name: 'English Angora', aliases: ['Ankara Tavşanı', 'Angora'] },
  { name: 'Flemish Giant', aliases: ['Flaman Devi', 'Gigante Fiammingo'] },
  { name: 'Mini Lop', aliases: [] },
  { name: 'Dutch Rabbit', aliases: ['Hollanda Tavşanı'] },
  { name: 'Rex Rabbit', aliases: ['Rex'] },
  { name: 'Harlequin', aliases: [] },
  { name: 'Polish Rabbit', aliases: [] },
  { name: 'Havana Rabbit', aliases: [] },
  { name: 'Mixed Rabbit', aliases: ['Melez Tavşan', 'Kırma'] },
];

function normalize(str: string): string {
  return str
    .toLowerCase()
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '')
    .trim();
}

export function getBreedsForSpecies(species: string): BreedItem[] {
  const norm = normalize(species);
  if (norm.includes('cat') || norm.includes('kedi') || norm.includes('gatto')) {
    return CAT_BREEDS;
  }
  if (norm.includes('rabbit') || norm.includes('tavsan') || norm.includes('coniglio')) {
    return RABBIT_BREEDS;
  }
  // Default to dog
  return DOG_BREEDS;
}

export function filterBreeds(species: string, query: string, limit = 5): string[] {
  const q = normalize(query);
  if (!q) return [];

  const list = getBreedsForSpecies(species);
  const prefixMatches: string[] = [];
  const substringMatches: string[] = [];

  for (const item of list) {
    const normName = normalize(item.name);
    const aliases = (item.aliases ?? []).map(normalize);

    if (normName.startsWith(q)) {
      prefixMatches.push(item.name);
    } else if (aliases.some(a => a.startsWith(q))) {
      prefixMatches.push(item.name);
    } else if (normName.includes(q)) {
      substringMatches.push(item.name);
    } else if (aliases.some(a => a.includes(q))) {
      substringMatches.push(item.name);
    }
  }

  const combined = Array.from(new Set([...prefixMatches, ...substringMatches]));
  return combined.slice(0, limit);
}
