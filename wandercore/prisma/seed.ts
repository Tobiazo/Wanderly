import { PrismaClient } from "@prisma/client";

const prisma = new PrismaClient();

async function main() {
  // Define data for continents and countries
  const continentsData = [
    { name: "Asia" },
    { name: "South America" },
    { name: "North America" },
    { name: "Africa" },
  ];

  const countriesData = [
    { name: "Japan", continentName: "Asia" },
    { name: "Indonesia", continentName: "Asia" },
    { name: "India", continentName: "Asia" },
    { name: "China", continentName: "Asia" },
    { name: "Philippines", continentName: "Asia" },
    { name: "Brazil", continentName: "South America" },
    { name: "Korea, South", continentName: "Asia" },
    { name: "Mexico", continentName: "North America" },
    { name: "Egypt", continentName: "Africa" },
    { name: "United States", continentName: "North America" },
    { name: "Bangladesh", continentName: "Asia" },
  ];

  const citiesData = [
    {
      name: "Tokyo",
      latitude: 35.6895,
      longitude: 139.6917,
      inhabitants: 37732000,
      description:
        "Tokyo, the bustling capital of Japan, is known for its blend of modernity and tradition. It hosts famous landmarks such as the Tokyo Tower, Senso-ji Temple, and the Imperial Palace. Tokyo is also a global financial center and renowned for its world-class cuisine, vibrant fashion scene, and advanced technology.",
      countryName: "Japan",
      image:
        "https://images.unsplash.com/photo-1540959733332-eab4deabeeaf?fm=jpg&q=60&w=3000&ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxzZWFyY2h8M3x8dG9reW98ZW58MHx8MHx8fDA%3D",
    },
    {
      name: "Jakarta",
      latitude: -6.2088,
      longitude: 106.8456,
      inhabitants: 11356000,
      description:
        "Jakarta, the capital city of Indonesia, is a sprawling metropolis known for its rich culture and history. The city has vibrant markets, traditional Betawi culture, and colonial architecture. Jakarta is the economic, political, and cultural center of Indonesia and one of Southeast Asia's fastest-growing urban centers.",
      countryName: "Indonesia",
      image:
        "https://content.r9cdn.net/rimg/dimg/1b/61/ad879e55-city-22380-17ea1cf2107.jpg?crop=true&width=1020&height=498",
    },
    {
      name: "Delhi",
      latitude: 28.6139,
      longitude: 77.209,
      inhabitants: 33807000,
      description:
        "Delhi, the capital city of India, is known for its historical landmarks, including the Red Fort, India Gate, and Humayun's Tomb. As one of the oldest cities in the world, Delhi blends ancient history with a rapidly modernizing landscape. It is a major cultural, political, and economic hub of India.",
      countryName: "India",
      image:
        "https://www.formulaindia.com/blog/wp-content/uploads/2021/06/delhi-1-1024x683.jpg",
    },
    {
      name: "Guangzhou",
      latitude: 23.1291,
      longitude: 113.2644,
      inhabitants: 18680000,
      description:
        "Guangzhou, a city in southern China, is famous for its vibrant economy and being a key port city. Known historically as Canton, Guangzhou is a cultural melting pot with a rich history of trade and diverse culinary heritage. It also hosts the Canton Fair, China's largest trade fair.",
      countryName: "China",
      image:
        "https://media.istockphoto.com/id/579219156/photo/skyline-of-modern-city-with-cloudscape-in-guangzhou.jpg?s=612x612&w=0&k=20&c=3NZCYaXJi6Xw428_gQHowfZA5zBVDUNsxmMNdw5S9Co=",
    },
    {
      name: "Mumbai",
      latitude: 19.076,
      longitude: 72.8777,
      inhabitants: 20961000,
      description:
        "Mumbai, the financial capital of India, is known for its fast-paced life, Bollywood film industry, and iconic landmarks such as the Gateway of India and Marine Drive. Mumbai is also a melting pot of cultures, offering a mix of colonial architecture, vibrant street life, and diverse cuisine.",
      countryName: "India",
      image:
        "https://cms.finnair.com/resource/blob/2574050/a14e037941fbe6646a68cd56a8fea9d0/mumbai-main-data.jpg?impolicy=crop&width=3555&height=2666&x=223&y=0&imwidth=768",
    },
    {
      name: "Manila",
      latitude: 14.5995,
      longitude: 120.9842,
      inhabitants: 1780000,
      description:
        "Manila, the capital of the Philippines, is a densely populated city on the island of Luzon. Known for its waterfront promenade and centuries-old Chinatown, Manila offers a blend of Spanish colonial architecture and modern skyscrapers. It’s a center for commerce, finance, and culture in the Philippines.",
      countryName: "Philippines",
      image:
        "https://media.wired.com/photos/59266b1daf95806129f4f64a/master/w_1280,c_limit/Manila_BLang_010.jpg",
    },
    {
      name: "Shanghai",
      latitude: 31.2304,
      longitude: 121.4737,
      inhabitants: 24073000,
      description:
        "Shanghai, China’s largest city, is known for its stunning skyline along the Bund, which includes the futuristic Oriental Pearl Tower. As a global financial hub, Shanghai combines modern skyscrapers with traditional Chinese gardens, historic temples, and bustling markets.",
      countryName: "China",
      image:
        "https://i.natgeofe.com/n/10fbdedb-70d8-4d1e-bac3-173e5f2f2682/bund-shanghai-china.jpg?w=718&h=479",
    },
    {
      name: "São Paulo",
      latitude: -23.5505,
      longitude: -46.6333,
      inhabitants: 11450000,
      description:
        "São Paulo, the largest city in Brazil, is known for its multiculturalism and economic influence in South America. The city offers an extensive arts scene, vibrant nightlife, and a rich gastronomic landscape. São Paulo is a global financial center and a major player in commerce, finance, and the arts.",
      countryName: "Brazil",
      image:
        "https://www.worldtravelguide.net/wp-content/uploads/2017/04/Think-Brazil-SaoPaulo-Cathedral-518722015-filipefrazao-copy.jpg",
    },
    {
      name: "Seoul",
      latitude: 37.5665,
      longitude: 126.978,
      inhabitants: 9776000,
      description:
        "Seoul, the capital city of South Korea, is famous for its K-pop music, high-tech industry, and ancient palaces such as Gyeongbokgung. It’s a bustling city where traditional culture meets cutting-edge technology, and home to thriving fashion and culinary scenes.",
      countryName: "Korea, South",
      image:
        "https://149990825.v2.pressablecdn.com/wp-content/uploads/2023/09/Seoul1.jpg",
    },
    {
      name: "Mexico City",
      latitude: 19.4326,
      longitude: -99.1332,
      inhabitants: 8800000,
      description:
        "Mexico City, the capital of Mexico, is a vibrant and historic city with roots going back to the Aztec Empire. Known for its grand colonial architecture, historic landmarks, and world-class museums, Mexico City is a major cultural and economic center in Latin America.",
      countryName: "Mexico",
      image:
        "https://cdn.britannica.com/42/145942-050-DB979479/view-Mexico-City.jpg?w=300",
    },
    {
      name: "Cairo",
      latitude: 30.0444,
      longitude: 31.2357,
      inhabitants: 10200000,
      description:
        "Cairo, the capital of Egypt, is known as the gateway to the ancient world, with landmarks like the Great Pyramids of Giza and the Sphinx. This bustling metropolis sits along the Nile River and is also famous for its Islamic architecture and vibrant culture.",
      countryName: "Egypt",
      image:
        "https://www.touristegypt.com/wp-content/uploads/2023/03/giza-pyramids-cairo-egypt-with-palm-1024x634.jpg",
    },
    {
      name: "New York",
      latitude: 40.7128,
      longitude: -74.006,
      inhabitants: 8336000,
      description:
        "New York City, the most populous city in the United States, is known for its towering skyscrapers, iconic landmarks like Times Square, Central Park, and the Statue of Liberty, and its diverse cultural scene. It is a global center for finance, media, fashion, and entertainment.",
      countryName: "United States",
      image:
        "https://media.cntraveller.com/photos/64f4fc5f663208f83a21af16/16:9/w_1280%2Cc_limit/New%2520York%2520City_GettyImages-1347979016.jpg",
    },
    {
      name: "Dhaka",
      latitude: 23.8103,
      longitude: 90.4125,
      inhabitants: 21280000,
      description:
        "Dhaka, the capital of Bangladesh, is known for its bustling streets, rich history, and vibrant culture. Located along the Buriganga River, Dhaka is an important economic and political hub in South Asia with a diverse cultural heritage and rapid urban development.",
      countryName: "Bangladesh",
      image:
        "https://i.guim.co.uk/img/media/a6fd9508fe930b3d16d06e18ee1ff465c05c736d/0_333_5329_3198/master/5329.jpg?width=1200&height=1200&quality=85&auto=format&fit=crop&s=ff5e448792fed0e946f6ba2b1c9dd4d6",
    },
    {
      name: "Beijing",
      latitude: 39.9042,
      longitude: 116.4074,
      inhabitants: 21890000,
      description:
        "Beijing, the capital city of China, is known for its historic landmarks, including the Forbidden City, Tiananmen Square, and the Great Wall. A city of political and cultural significance, Beijing is a major hub for business, technology, and the arts in China.",
      countryName: "China",
      image:
        "https://nationalparks-15bc7.kxcdn.com/images/parks/beijing-great-wall/20210207172418-China%27s%20Great%20Wall%20national%20park%20area.jpg?width=1170&height=360",
    },
  ];

  // Insert continents
  for (const continentData of continentsData) {
    await prisma.continent.upsert({
      where: { name: continentData.name },
      update: {},
      create: { name: continentData.name },
    });
  }

  // Insert countries
  for (const countryData of countriesData) {
    await prisma.country.upsert({
      where: { name: countryData.name },
      update: {},
      create: {
        name: countryData.name,
        continent: {
          connect: { name: countryData.continentName },
        },
      },
    });
  }

  // Insert cities
  for (const cityData of citiesData) {
    await prisma.city.upsert({
      where: { name: cityData.name },
      update: {},
      create: {
        name: cityData.name,
        latitude: cityData.latitude,
        longitude: cityData.longitude,
        inhabitants: cityData.inhabitants,
        description: cityData.description,
        image:
          cityData.image ??
          "https://images.newscientist.com/wp-content/uploads/2020/09/16181027/credit_mohamed-khaki-eyeem-getty-images_web.jpg?width=1003",
        country: {
          connect: { name: cityData.countryName },
        },
      },
    });
  }

  console.log("Database seeded successfully");
}

main()
  .catch((e) => {
    console.error(e);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });
