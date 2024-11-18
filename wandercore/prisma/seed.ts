import { PrismaClient } from "@prisma/client";

const prisma = new PrismaClient();

async function main() {
  const continentsData = [
    { name: "Asia" },
    { name: "South America" },
    { name: "North America" },
    { name: "Africa" },
    { name: "Oceania" },
    { name: "Europe" },
  ];

  const countriesData = [
    { name: "Japan", continentName: "Asia", isocode: "jp" },
    { name: "Indonesia", continentName: "Asia", isocode: "id" },
    { name: "India", continentName: "Asia", isocode: "in" },
    { name: "China", continentName: "Asia", isocode: "cn" },
    { name: "Philippines", continentName: "Asia", isocode: "ph" },
    { name: "Brazil", continentName: "South America", isocode: "br" },
    { name: "Korea, South", continentName: "Asia", isocode: "kr" },
    { name: "Mexico", continentName: "North America", isocode: "mx" },
    { name: "Egypt", continentName: "Africa", isocode: "eg" },
    { name: "United States", continentName: "North America", isocode: "us" },
    { name: "Bangladesh", continentName: "Asia", isocode: "bd" },
    { name: "Argentina", continentName: "South America", isocode: "ar" },
    { name: "Nigeria", continentName: "Africa", isocode: "ng" },
    { name: "South Africa", continentName: "Africa", isocode: "za" },
    { name: "Canada", continentName: "North America", isocode: "ca" },
    { name: "Australia", continentName: "Oceania", isocode: "au" },
    { name: "Ecuador", continentName: "South America", isocode: "ec" },
    { name: "Austria", continentName: "Europe", isocode: "at" },
    { name: "Peru", continentName: "South America", isocode: "pe" },
    { name: "Finland", continentName: "Europe", isocode: "fi" },
    { name: "Thailand", continentName: "Asia", isocode: "th" },
    { name: "Turkey", continentName: "Asia", isocode: "tr" },
    { name: "United Kingdom", continentName: "Europe", isocode: "gi" },
    { name: "Switzerland", continentName: "Europe", isocode: "ch" },
    { name: "Scotland", continentName: "Europe", isocode: "gb" },
    { name: "Netherlands", continentName: "Europe", isocode: "nl" },
    { name: "Poland", continentName: "Europe", isocode: "pl" },
    { name: "Belgium", continentName: "Europe", isocode: "be" },
    { name: "Italy", continentName: "Europe", isocode: "it" },
    { name: "Ireland", continentName: "Europe", isocode: "ie" },
    { name: "Greece", continentName: "Europe", isocode: "gr" },
    { name: "Norway", continentName: "Europe", isocode: "no" },
    { name: "Germany", continentName: "Europe", isocode: "de" },
    { name: "Denmark", continentName: "Europe", isocode: "dk" },
    { name: "New Zealand", continentName: "Oceania", isocode: "nz" },
    { name: "United Arab Emirates", continentName: "Asia", isocode: "ae" },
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
        "https://vacationspotindonesia.wordpress.com/wp-content/uploads/2015/06/green-canyon-pangandaran-12.jpg?w=768",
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
        "https://images.ctfassets.net/bth3mlrehms2/Xc9cLrDA3NX1W9mvcuCzQ/2521938a3a8d0d172dcc49d3e6f371fe/Inde_New_Dehli_Humayun_Tomb.jpg?w=1408&h=744&fl=progressive&q=50&fm=jpg",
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
        "https://cdn.silverdoor.com/blog/sd-media/2024-01/image_65b28a15f2fc80_90391344.jpg?ooMediaId=12024",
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
        "https://www.spottedbylocals.com/wp-content/uploads/2024/07/Mexico-City.jpeg",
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
        "https://images.nationalgeographic.org/image/upload/t_edhub_resource_key_image/v1638892506/EducationHub/photos/the-great-wall-of-china.jpg",
    },
    {
      name: "Buenos Aires",
      latitude: -34.6037,
      longitude: -58.3816,
      inhabitants: 3075646,
      description:
        "Buenos Aires, the capital city of Argentina, is known for its European-style architecture, tango music, and vibrant cultural scene. It’s a bustling port city with historic neighborhoods, lively arts, and world-renowned cuisine.",
      countryName: "Argentina",
      image:
        "https://www.latinroutes.co.uk/news/wp-content/uploads/2021/06/800x600_argentina_iguazu_falls.jpg",
    },
    {
      name: "Lagos",
      latitude: 6.5244,
      longitude: 3.3792,
      inhabitants: 9000000,
      description:
        "Lagos, Nigeria’s largest city, is known for its thriving music scene, beaches, and bustling markets. A major financial center, Lagos is fast-growing with a dynamic economy and vibrant urban life.",
      countryName: "Nigeria",
      image:
        "https://images.unsplash.com/photo-1493558103817-58b2924bce98?q=80&w=1026&auto=format&fit=crop&ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D",
    },
    {
      name: "Cape Town",
      latitude: -33.9249,
      longitude: 18.4241,
      inhabitants: 4300000,
      description:
        "Cape Town, a coastal city in South Africa, is famous for its Table Mountain, scenic landscapes, and cultural diversity. It’s a popular tourist destination offering rich history, beaches, and beautiful vineyards.",
      countryName: "South Africa",
      image:
        "https://images.unsplash.com/photo-1576485290814-1c72aa4bbb8e?q=80&w=1170&auto=format&fit=crop&ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D",
    },
    {
      name: "Toronto",
      latitude: 43.65107,
      longitude: -79.347015,
      inhabitants: 2930000,
      description:
        "Toronto, Canada’s largest city, is known for its multiculturalism, CN Tower, and vibrant arts scene. It’s a financial and cultural hub offering a mix of modernity and green spaces.",
      countryName: "Canada",
      image:
        "https://images.unsplash.com/photo-1503206557829-9a9979ad1227?q=80&w=1025&auto=format&fit=crop&ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D",
    },
    {
      name: "Sydney",
      latitude: -33.8688,
      longitude: 151.2093,
      inhabitants: 5312163,
      description:
        "Sydney, Australia’s largest city, is known for its iconic Opera House, Harbour Bridge, and beaches. It’s a global city with a lively cultural scene, beautiful coastal areas, and a diverse economy.",
      countryName: "Australia",
      image:
        "https://plus.unsplash.com/premium_photo-1697730198238-48ee2f2fe1b7?q=80&w=1032&auto=format&fit=crop&ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D",
    },
    {
      name: "Kyoto",
      latitude: 35.0116,
      longitude: 135.7681,
      inhabitants: 1475000,
      description:
        "Kyoto, a city in Japan, is renowned for its classical Buddhist temples, gardens, imperial palaces, and Shinto shrines. As a cultural heart of Japan, it offers a deep dive into traditional arts like tea ceremonies and geisha performances.",
      countryName: "Japan",
      image:
        "https://content.r9cdn.net/rimg/dimg/10/dd/c1632a46-city-20339-15873436110.jpg?width=1366&height=768&xhint=792&yhint=1072&crop=true",
    },
    {
      name: "Quito",
      latitude: -0.1807,
      longitude: -78.4678,
      inhabitants: 2200000,
      description:
        "Quito, the capital of Ecuador, is one of the highest capital cities in the world. It's known for its well-preserved historic center, a UNESCO World Heritage site, and its stunning views of the Andes.",
      countryName: "Ecuador",
      image: "https://media.nomadicmatt.com/2024/quitothings.jpeg",
    },
    {
      name: "Vienna",
      latitude: 48.2082,
      longitude: 16.3738,
      inhabitants: 1901000,
      description:
        "Vienna, Austria's capital, is celebrated for its classical music heritage, imperial palaces, and vibrant cultural life. It consistently ranks as one of the world’s most livable cities.",
      countryName: "Austria",
      image:
        "https://images.panoramatours.com/pt/crop-resize/3870/1935/1/255/1920/960/user_upload/Sehenswuerdigkeiten/Wien/Vienna_Sightseeing_Tours/Historische_Stadtrundfahrt_Wien_-_Schloss_Schoenbrunn_mit_Brunnen__c__Vienna_Sightseeing_Tours_-_Bernhard_Luck.jpg",
    },
    {
      name: "Lima",
      latitude: -12.0464,
      longitude: -77.0428,
      inhabitants: 9734000,
      description:
        "Lima, the capital of Peru, is known for its colonial architecture, vibrant culinary scene, and historic landmarks such as the Plaza Mayor.",
      countryName: "Peru",
      image:
        "https://img.delicious.com.au/CUQ1XYkN/del/2018/12/lima-peru-97406-2.jpg",
    },
    {
      name: "Rio de Janeiro",
      latitude: -22.9068,
      longitude: -43.1729,
      inhabitants: 6748000,
      description:
        "Rio de Janeiro, in Brazil, is famous for its Copacabana and Ipanema beaches, Christ the Redeemer statue, and the annual Carnival festival.",
      countryName: "Brazil",
      image:
        "https://img.delicious.com.au/JkpxIMZo/del/2018/12/rio-de-janeiro-brazil-97399-2.jpg",
    },
    {
      name: "Las Vegas",
      latitude: 36.1699,
      longitude: -115.1398,
      inhabitants: 641903,
      description:
        "Las Vegas, known for its vibrant nightlife centered around 24-hour casinos and other entertainment options, is a major resort city in the Nevada desert.",
      countryName: "United States",
      image:
        "https://img.delicious.com.au/r2iDWaS5/del/2018/12/las-vegas-usa-97395-2.jpg",
    },
    {
      name: "Ubud",
      latitude: -8.5069,
      longitude: 115.2625,
      inhabitants: 74000,
      description:
        "Ubud, located in Bali, Indonesia, is famous for its arts scene, traditional crafts, and lush tropical surroundings including rice terraces and monkey forests.",
      countryName: "Indonesia",
      image:
        "https://img.delicious.com.au/0UYOAZzI/del/2018/12/ubud-bali-indonesia-97392-2.jpg",
    },
    {
      name: "Helsinki",
      latitude: 60.1699,
      longitude: 24.9384,
      inhabitants: 656229,
      description:
        "Helsinki, the capital of Finland, is known for its design scene, seafront promenades, and unique architecture, blending modern and neoclassical styles.",
      countryName: "Finland",
      image:
        "https://img.delicious.com.au/zYT2qxH4/del/2018/12/helsinki-finland-97391-2.jpg",
    },
    {
      name: "Bangkok",
      latitude: 13.7563,
      longitude: 100.5018,
      inhabitants: 10539000,
      description:
        "Bangkok, the capital of Thailand, is known for its vibrant street life, ornate temples, and bustling markets like Chatuchak Weekend Market.",
      countryName: "Thailand",
      image:
        "https://img.delicious.com.au/QvcF4Hu0/del/2018/12/bangkok-thailand-97383-2.jpg",
    },
    {
      name: "Istanbul",
      latitude: 41.0082,
      longitude: 28.9784,
      inhabitants: 15460000,
      description:
        "Istanbul, straddling Europe and Asia, is a city of rich history with famous landmarks like the Hagia Sophia, Blue Mosque, and Topkapi Palace.",
      countryName: "Turkey",
      image:
        "https://img.delicious.com.au/WIXeICQZ/del/2018/12/istanbul-turkey-97382-2.jpg",
    },
    {
      name: "London",
      latitude: 51.5074,
      longitude: -0.1278,
      inhabitants: 8982000,
      description:
        "London, the capital of the United Kingdom, is a global financial hub and historic city known for landmarks such as the Tower of London, Buckingham Palace, and the British Museum.",
      countryName: "United Kingdom",
      image:
        "https://img.delicious.com.au/ZOmI5Coz/del/2018/12/london-uk-97375-2.jpg",
    },
    {
      name: "Honolulu",
      latitude: 21.3069,
      longitude: -157.8583,
      inhabitants: 350964,
      description:
        "Honolulu, the capital of Hawaii, is known for its stunning beaches, historical landmarks like Pearl Harbor, and as a popular destination for surfing and snorkeling.",
      countryName: "United States",
      image:
        "https://img.delicious.com.au/x0_XXdmh/del/2018/12/honolulu-hawaii-97380-2.jpg",
    },
    {
      name: "Geneva",
      latitude: 46.2044,
      longitude: 6.1432,
      inhabitants: 201800,
      description:
        "Geneva, a city in Switzerland, is renowned as a global center for diplomacy. It is home to numerous international organizations, including the UN and Red Cross.",
      countryName: "Switzerland",
      image:
        "https://pipr.restplass.no/rg/resized/980x/http://www.restplass.no/guide/sveits/geneve/gallery/shutterstock_418408996.jpg",
    },
    //herfra nytt
    {
      name: "Edinburgh",
      latitude: 55.9533,
      longitude: -3.1883,
      inhabitants: 488100,
      description:
        "Edinburgh, the capital of Scotland, is renowned for its historic and cultural attractions, including the iconic Edinburgh Castle and annual festivals such as the Edinburgh Fringe.",
      countryName: "Scotland",
      image:
        "https://img.delicious.com.au/NSk5SvLt/del/2018/12/edinburgh-scotland-97409-2.jpg",
    },
    {
      name: "Copenhagen",
      latitude: 55.6761,
      longitude: 12.5683,
      inhabitants: 602481,
      description:
        "Copenhagen, Denmark's capital, is celebrated for its cycling culture, waterfront areas, and attractions like the Tivoli Gardens and the Little Mermaid statue.",
      countryName: "Denmark",
      image:
        "https://img.delicious.com.au/IfD4cIOg/del/2018/12/copenhagen-denmark-97411-2.jpg",
    },
    {
      name: "Los Angeles",
      latitude: 34.0522,
      longitude: -118.2437,
      inhabitants: 3980400,
      description:
        "Los Angeles, the entertainment capital of the world, is famous for its film and television industry, beautiful beaches, and vibrant cultural diversity.",
      countryName: "United States",
      image:
        "https://img.delicious.com.au/y8WbXmoN/del/2018/12/los-angeles-97410-2.jpg",
    },
    {
      name: "Auckland",
      latitude: -36.8485,
      longitude: 174.7633,
      inhabitants: 1657000,
      description:
        "Auckland, New Zealand's largest city, is known for its stunning harbors, volcanic islands, and vibrant mix of Polynesian and European cultures.",
      countryName: "New Zealand",
      image:
        "https://img.delicious.com.au/h5ocbm6d/del/2018/12/auckland-new-zealand-97413-2.jpg",
    },
    {
      name: "Mumbai",
      latitude: 19.076,
      longitude: 72.8777,
      inhabitants: 20411000,
      description:
        "Mumbai, India's bustling financial hub, is famous for Bollywood, the Gateway of India, and its rich cultural and culinary scene.",
      countryName: "India",
      image:
        "https://img.delicious.com.au/tJbFHPBs/del/2018/12/mumbai-india-97414-2.jpg",
    },
    {
      name: "Dubai",
      latitude: 25.2048,
      longitude: 55.2708,
      inhabitants: 3331000,
      description:
        "Dubai is known for its modern architecture, luxury shopping, and vibrant nightlife, featuring landmarks like the Burj Khalifa and Palm Jumeirah.",
      countryName: "United Arab Emirates",
      image:
        "https://img.delicious.com.au/JRqPDi6I/del/2018/12/dubai-united-arab-emirates-97416-2.jpg",
    },
    {
      name: "Munich",
      latitude: 48.1351,
      longitude: 11.582,
      inhabitants: 1472000,
      description:
        "Munich, Germany’s beer capital, is celebrated for its Oktoberfest, historical buildings, and rich Bavarian culture.",
      countryName: "Germany",
      image:
        "https://img.delicious.com.au/Pq5tF1id/del/2019/01/munich-germany-99993-3.jpg",
    },
    {
      name: "Hong Kong",
      latitude: 22.3193,
      longitude: 114.1694,
      inhabitants: 7496981,
      description:
        "Hong Kong is known for its impressive skyline, vibrant markets, and fusion of Eastern and Western cultures.",
      countryName: "China",
      image:
        "https://img.delicious.com.au/RKkLKri4/del/2018/12/hong-kong-china-97417-2.jpg",
    },
    {
      name: "Seattle",
      latitude: 47.6062,
      longitude: -122.3321,
      inhabitants: 737015,
      description:
        "Seattle, surrounded by mountains and water, is famous for the Space Needle, tech industry, and a rich coffee culture.",
      countryName: "United States",
      image:
        "https://img.delicious.com.au/dUsJaCMv/del/2018/12/seattle-usa-97420-2.jpg",
    },
    {
      name: "Oslo",
      latitude: 59.9139,
      longitude: 10.7522,
      inhabitants: 681067,
      description:
        "Oslo, Norway’s capital, is known for its green spaces, museums, and proximity to beautiful fjords.",
      countryName: "Norway",
      image:
        "https://img.delicious.com.au/HXG-5zOx/del/2018/12/oslo-norway-97421-2.jpg",
    },
    {
      name: "Athens",
      latitude: 37.9838,
      longitude: 23.7275,
      inhabitants: 664046,
      description:
        "Athens, the historical capital of Greece, is home to ancient landmarks such as the Acropolis and Parthenon.",
      countryName: "Greece",
      image:
        "https://img.delicious.com.au/po-s_ja5/del/2018/11/athens-greece-92871-3.jpg",
    },
    {
      name: "Dublin",
      latitude: 53.3498,
      longitude: -6.2603,
      inhabitants: 1173179,
      description:
        "Dublin, Ireland's vibrant capital, is famous for its historic pubs, literary heritage, and landmarks like the Guinness Storehouse.",
      countryName: "Ireland",
      image:
        "https://img.delicious.com.au/MmaZLcyU/del/2018/12/dublin-republic-of-ireland-97428-2.jpg",
    },
    {
      name: "Florence",
      latitude: 43.7696,
      longitude: 11.2558,
      inhabitants: 383083,
      description:
        "Florence, the heart of Italy's Tuscany region, is celebrated for its Renaissance art, architecture, and rich cultural heritage.",
      countryName: "Italy",
      image:
        "https://img.delicious.com.au/E6jO20Oq/del/2018/12/florence-italy-97429-2.jpg",
    },
    {
      name: "Bruges",
      latitude: 51.2093,
      longitude: 3.2247,
      inhabitants: 118000,
      description:
        "Bruges, Belgium’s medieval town, is known for its picturesque canals, cobbled streets, and historical buildings.",
      countryName: "Belgium",
      image:
        "https://img.delicious.com.au/w0ZIWSz6/del/2018/12/bruges-belgium-97430-2.jpg",
    },
    {
      name: "Krakow",
      latitude: 50.0647,
      longitude: 19.945,
      inhabitants: 779115,
      description:
        "Krakow, Poland’s historic city, is known for its medieval core, Wawel Castle, and the Jewish quarter of Kazimierz.",
      countryName: "Poland",
      image:
        "https://img.delicious.com.au/sRlG9Yqa/del/2018/12/krakow-poland-97431-2.jpg",
    },
    {
      name: "Amsterdam",
      latitude: 52.3676,
      longitude: 4.9041,
      inhabitants: 872680,
      description:
        "Amsterdam, the capital of the Netherlands, is known for its canals, art museums, and cycling culture.",
      countryName: "Netherlands",
      image:
        "https://img.delicious.com.au/qNXdJPqd/del/2018/12/amsterdam-holland-97432-2.jpg",
    },
  ];

  for (const continentData of continentsData) {
    await prisma.continent.upsert({
      where: { name: continentData.name },
      update: {},
      create: { name: continentData.name },
    });
  }

  for (const countryData of countriesData) {
    await prisma.country.upsert({
      where: { name: countryData.name },
      update: {},
      create: {
        name: countryData.name,
        isocode: countryData.isocode,
        continent: {
          connect: { name: countryData.continentName },
        },
      },
    });
  }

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

  const usersData = [
    { id: "user1", username: "traveler1", password_hash: "hashedpassword1" },
    { id: "user2", username: "wanderer2", password_hash: "hashedpassword2" },
    { id: "user3", username: "explorer3", password_hash: "hashedpassword3" },
    { id: "user4", username: "adventurer4", password_hash: "hashedpassword4" },
    { id: "user5", username: "nomad5", password_hash: "hashedpassword5" },
  ];

  for (const userData of usersData) {
    await prisma.user.upsert({
      where: { id: userData.id },
      update: {},
      create: userData,
    });
  }

  const commentsData = [
    "Amazing city with great culture and landmarks!",
    "A must-visit destination for any traveler.",
    "The food and architecture here are stunning.",
    "Loved the local markets and the vibrant atmosphere.",
    "An unforgettable experience with so much history.",
  ];

  const randomCommentsForCities = async () => {
    const cities = await prisma.city.findMany();
    const users = await prisma.user.findMany();
    const citiesToComment = cities.slice(0, Math.ceil(cities.length * 0.6));

    for (const city of citiesToComment) {
      const numberOfComments = Math.floor(Math.random() * 2) + 2;
      const usedUsers = new Set();

      for (let i = 0; i < numberOfComments; i++) {
        let randomUser;
        do {
          randomUser = users[Math.floor(Math.random() * users.length)];
        } while (usedUsers.has(randomUser.id));

        const randomComment =
          commentsData[Math.floor(Math.random() * commentsData.length)];
        const randomRating = Math.floor(Math.random() * 5) + 1;

        await prisma.comment.upsert({
          where: {
            userId_cityId: {
              userId: randomUser.id,
              cityId: city.name,
            },
          },
          update: {},
          create: {
            description: randomComment,
            rating: randomRating,
            userId: randomUser.id,
            cityId: city.name,
          },
        });

        usedUsers.add(randomUser.id);
      }
    }
  };

  await randomCommentsForCities();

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
