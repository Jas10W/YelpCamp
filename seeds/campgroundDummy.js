const campgroundDummyData = [
  {
    title: "Pine Ridge Camp",
    price: 120,
    description:
      "A peaceful campsite surrounded by tall pine trees and hiking trails.",
    location: "Manali",
  },
  {
    title: "Riverside Escape",
    price: 180,
    description:
      "A quiet riverside campground with beautiful views and plenty of space.",
    location: "Rishikesh",
  },
  {
    title: "Mountain View",
    price: 250,
    description:
      "Enjoy stunning mountain views from this comfortable campground.",
    location: "Shimla",
  },
  {
    title: "Sunny Meadows",
    price: 100,
    description:
      "An open meadow surrounded by forests, perfect for a relaxing weekend.",
    location: "Mussoorie",
  },
  {
    title: "Forest Haven",
    price: 160,
    description:
      "A secluded campground deep in the forest with excellent walking trails.",
    location: "Nainital",
  },
  {
    title: "Lakefront Camp",
    price: 220,
    description:
      "Camp beside a beautiful lake and enjoy peaceful mornings by the water.",
    location: "Udaipur",
  },
  {
    title: "Desert Stars",
    price: 190,
    description:
      "Experience quiet desert nights and spectacular views of the stars.",
    location: "Jaisalmer",
  },
  {
    title: "Valley Retreat",
    price: 210,
    description: "A scenic campground nestled inside a green mountain valley.",
    location: "Kullu",
  },
  {
    title: "Ocean Breeze",
    price: 280,
    description:
      "A relaxing coastal campsite with ocean views and cool evening breezes.",
    location: "Goa",
  },
  {
    title: "Hidden Pines",
    price: 140,
    description:
      "A small hidden campsite surrounded by pine forests and quiet trails.",
    location: "Dalhousie",
  },
  {
    title: "River Bend",
    price: 130,
    description:
      "Set up camp near a gentle river with excellent spots for fishing.",
    location: "Kasol",
  },
  {
    title: "Eagle Peak",
    price: 300,
    description:
      "A high-altitude campground offering panoramic views of the mountains.",
    location: "Ladakh",
  },
  {
    title: "Green Valley",
    price: 150,
    description:
      "A lush campground surrounded by green hills and peaceful walking paths.",
    location: "Ooty",
  },
  {
    title: "Sunset Point",
    price: 200,
    description:
      "Watch spectacular sunsets from this scenic campground overlooking the valley.",
    location: "Mount Abu",
  },
  {
    title: "Cedar Grove",
    price: 170,
    description:
      "A quiet campground beneath cedar trees with cool mountain air.",
    location: "Dharamshala",
  },
  {
    title: "Wildflower Camp",
    price: 145,
    description:
      "Camp among colorful wildflowers with beautiful views of the surrounding hills.",
    location: "Munnar",
  },
  {
    title: "Moonlight Camp",
    price: 230,
    description:
      "A peaceful campsite known for clear night skies and bright moonlit views.",
    location: "Spiti",
  },
  {
    title: "Bear Creek",
    price: 125,
    description:
      "A rustic campground beside a small creek surrounded by dense woodland.",
    location: "Coorg",
  },
  {
    title: "Cliffside Camp",
    price: 270,
    description:
      "A dramatic campsite perched above the valley with breathtaking scenery.",
    location: "Lansdowne",
  },
  {
    title: "Maple Woods",
    price: 155,
    description:
      "A cozy campground surrounded by woodland and quiet nature trails.",
    location: "Kasauli",
  },
  {
    title: "Golden Sands",
    price: 240,
    description:
      "A sandy coastal campsite offering warm evenings and beautiful sunsets.",
    location: "Puri",
  },
  {
    title: "Whispering Woods",
    price: 135,
    description:
      "A tranquil forest retreat where you can escape the noise of the city.",
    location: "Wayanad",
  },
  {
    title: "Hilltop Haven",
    price: 190,
    description:
      "A comfortable hilltop campsite with cool weather and scenic views.",
    location: "Auli",
  },
  {
    title: "Creekside Camp",
    price: 115,
    description:
      "A simple campsite beside a clear mountain creek and forest trails.",
    location: "Tirthan Valley",
  },
  {
    title: "Starry Meadows",
    price: 175,
    description: "An open campground with excellent views of the night sky.",
    location: "Chopta",
  },
  {
    title: "Forest Edge",
    price: 110,
    description:
      "A budget-friendly campsite located right at the edge of a dense forest.",
    location: "Jim Corbett",
  },
  {
    title: "Alpine Escape",
    price: 320,
    description:
      "A premium mountain campsite surrounded by dramatic alpine scenery.",
    location: "Gulmarg",
  },
  {
    title: "Canyon Camp",
    price: 260,
    description:
      "A rugged campsite overlooking a spectacular canyon landscape.",
    location: "Hampi",
  },
  {
    title: "Riverstone Camp",
    price: 145,
    description:
      "A peaceful campground with smooth river stones and shady trees.",
    location: "Chakrata",
  },
  {
    title: "Palm Grove",
    price: 210,
    description:
      "A tropical campground surrounded by palm trees near the coast.",
    location: "Alleppey",
  },
  {
    title: "Himalayan Base",
    price: 280,
    description:
      "A scenic basecamp for travelers looking to explore the Himalayas.",
    location: "Kasol",
  },
  {
    title: "Sunrise Camp",
    price: 185,
    description:
      "Wake up to beautiful sunrise views over the surrounding mountains.",
    location: "Darjeeling",
  },
  {
    title: "Misty Hills",
    price: 165,
    description: "A cool and misty campground hidden among lush green hills.",
    location: "Meghalaya",
  },
  {
    title: "Wild Ridge",
    price: 225,
    description:
      "A remote campground offering rugged trails and spectacular mountain views.",
    location: "Sikkim",
  },
  {
    title: "Lakeview Retreat",
    price: 195,
    description:
      "Relax beside a peaceful lake surrounded by forests and rolling hills.",
    location: "Bhimtal",
  },
  {
    title: "Bamboo Grove",
    price: 130,
    description:
      "A quiet campground surrounded by bamboo forests and natural streams.",
    location: "Kaziranga",
  },
  {
    title: "Valley Pines",
    price: 155,
    description:
      "A comfortable campsite surrounded by pine trees and mountain scenery.",
    location: "Kufri",
  },
  {
    title: "Coastal Haven",
    price: 250,
    description:
      "A peaceful coastal campground with access to a quiet sandy beach.",
    location: "Gokarna",
  },
  {
    title: "Rustic Trails",
    price: 105,
    description:
      "A basic and affordable campground close to several scenic hiking routes.",
    location: "McLeod Ganj",
  },
  {
    title: "Highland Camp",
    price: 235,
    description:
      "A beautiful highland campsite with fresh air and wide-open views.",
    location: "Kodaikanal",
  },
  {
    title: "Pine Valley",
    price: 180,
    description:
      "A peaceful valley campsite surrounded by fragrant pine forests.",
    location: "Binsar",
  },
  {
    title: "River Valley",
    price: 150,
    description:
      "A scenic campground beside a river with easy access to hiking trails.",
    location: "Dandeli",
  },
  {
    title: "Cloud Camp",
    price: 290,
    description:
      "A mountain campsite often surrounded by clouds and cool misty weather.",
    location: "Tawang",
  },
  {
    title: "Sandy Trails",
    price: 160,
    description:
      "A desert campground surrounded by dunes and traditional village trails.",
    location: "Pushkar",
  },
  {
    title: "Forest Springs",
    price: 175,
    description:
      "A quiet woodland campsite located near natural springs and hiking paths.",
    location: "Thekkady",
  },
  {
    title: "Mountain Creek",
    price: 205,
    description:
      "A peaceful mountain campground beside a cold and clear flowing creek.",
    location: "Pahalgam",
  },
  {
    title: "Sunset Meadows",
    price: 140,
    description:
      "An open meadow campsite famous for colorful sunsets and quiet evenings.",
    location: "Kanatal",
  },
  {
    title: "Rocky Trails",
    price: 190,
    description:
      "A rugged campsite surrounded by rocky terrain and adventurous hiking trails.",
    location: "Lahaul",
  },
  {
    title: "Green Hills",
    price: 125,
    description:
      "A simple campground surrounded by lush hills and peaceful countryside.",
    location: "Coonoor",
  },
  {
    title: "Lakeside Pines",
    price: 215,
    description:
      "A relaxing campsite combining lake views with beautiful pine forests.",
    location: "Naukuchiatal",
  },
  {
    title: "Wild Valley",
    price: 275,
    description:
      "A remote wilderness campground for travelers looking for solitude and adventure.",
    location: "Zanskar",
  },
];

campgroundDummyData.forEach((campground) => {
  campground.image = `https://picsum.photos/600/400?random=${Math.random()}`;
});

module.exports = campgroundDummyData;
