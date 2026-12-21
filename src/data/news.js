// The newest post goes first: the Home page shows the first three.
// Card colour is used only when a post has no image.
export const newsItems = [
  {
    id: "fruitful-practices",
    category: "Training",
    lang: "am",
    color: "#4B5126",
    image: "/images/news/fruitful-practices.jpg",
    date: "ጥር 4፡5፡6",
    title: "ፍሬያማ ልምምዶች",
    summary: "በሙስሊም ዓለም ውስጥ በቤተክርስቲያን ተከላ ፍሬያማ ከሆኑ ሰራተኞች ለመማር የተዘጋጀ ስልጠና።",
    body: [
      "ይህ ስልጠና በሙስሊም ዓለም ውስጥ በቤተክርስቲያን ተከላ ውስጥ ፍሬያማ በሆኑ ከ100 በላይ ሚስዮናውያን ላይ በተደረገ ጥናት ውስጥ የተገኙ ፍሬያማ ተግባሮቻቸው ነው። እነዚህ ሚስዮናውያን ከ30 በላይ የሚሽን ተቋማቶች የተላኩ የቤተክርስቲያን ሲሆኑ በሙስሊም ዓለም ውስጥ ቤተክርስቲያን ተከላ እንቅስቃሴ ላይ ትኩረት አድርገው ለሚሰሩ ቤተክርስቲያናትና ሚሽን ተቋማት ለመማሪያነት የሚያግዝ ነው።",
    ],
    details: [
      { label: "የስልጠናው ቀን", value: "ጥር 4፡5፡6" },
      { label: "የስልጠናው ቦታ", value: "ቢሾፍቱ ገሊላ ማዕከል" },
      { label: "መመዝገቢያ", value: "8,000 (3 ቀን የመኝታ፣ ምግብ፣ እና የማቴሪያል)" },
      { label: "ለበለጠ መረጃ", value: "+251 91 055 9648" },
    ],
    register: { label: "ለመመዝገብ", href: "https://forms.cloud.microsoft/r/JpjCv0qqMA?origin=lprLink" },
  },
];

// Filter chips are built from the posts, so there are no empty filters.
export const newsCategories = ["All", ...new Set(newsItems.map((n) => n.category))];