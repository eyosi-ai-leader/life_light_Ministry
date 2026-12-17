// One entry per people group.
// short   = very short overview (home page slider)
// facts   = 4 quick facts (focus page)
// story, life, beliefs, needs = arrays of paragraphs (focus page)
// prayers = prayer requests (first one also shows on the home page)
// To add a new profile, copy one entry and change the text. Keep id lowercase with no spaces.

export const peoples = [
  {
    id: "afar",
    name: "Afar",
    region: "Danakil Desert",
    short: "Proud desert herders of the Danakil, living among salt pans, volcanoes and heat.",
    facts: [
      { label: "Where", value: "Djibouti, Ethiopia and Eritrea" },
      { label: "Life", value: "Nomadic herders and salt miners" },
      { label: "Faith", value: "Islam, mixed with pre-Islamic customs" },
      { label: "Need", value: "Pure water, and the water of life" },
    ],
    story: [
      "The Afar (Danakil) claim to be descendants of Ham (Noah's son). They live in the East African countries of Djibouti, Ethiopia and Eritrea. They prefer to be known as the Afar, since the Arabic word “danakil” is an offensive term to them. They are a proud people, emphasizing a man's strength and bravery. Prestige comes from killing one's enemies.",
      "The Afar consist of two subgroups: the Asaemara (“red ones”), the more prestigious and powerful nobles who live mainly around Assayita, and the Adaemara (“white ones”), the commoners who live in the desert areas.",
      "Those who live in the desert inhabit one of the most rugged regions in the world, known as the Afar Plain or the Danakil Desert. One area, the Danakil Depression, is a vast plain of salt pans and active volcanoes. Much of it lies 200 feet below sea level, with daily temperatures as high as 125 degrees F. The average yearly rainfall is less than seven inches.",
    ],
    life: [
      "Most of the Afar are nomads who herd sheep, goats, cattle and camels. A man's wealth is measured by the size of his herds.",
      "Not all of the Afar are herdsmen. Many who work in the Danakil Depression pry loose slabs of solid salt during the dry season, supplying ready-to-use salt in the form of crude blocks. Some live in apartment buildings in the capital city, Addis Ababa.",
      "Although some Muslims are permitted to have four wives, Afar marriages are usually monogamous. Girls may marry as early as age ten. Marriages between first cousins are preferred, particularly between a man and his father's sister's daughter. The night of the full moon is favored for a wedding ceremony, and the presence of someone able to read the Koran is required.",
      "Meat and milk are the major components of the Afar diet. Milk is also an important social “offering”. When a guest is given fresh warm milk to drink, the host is implying that he will provide immediate protection for the guest. If a person is killed while under the protection of an Afar, his death must be avenged as if he were a member of the clan.",
      "The Afar live in camps surrounded by thorn barricades, which protect them from the attacks of wild animals or enemy tribesmen. Their oval-shaped huts, called ari, are made of palm mats and are easily moved.",
    ],
    beliefs: [
      "Early in their history, the Afar were heavily influenced by the Islamic religion, and today Islam is still held in great esteem. The people do not eat pork and rarely drink alcohol. Those who can afford to do so make a pilgrimage to Mecca.",
      "Many pre-Islamic beliefs and customs are also prevalent among the Afar. They believe that certain trees and groves have sacred powers. They also have religious rites such as anointing their bodies with ghee (a type of butter). Spirits of the dead are believed to be very powerful, and a “feast of the dead”, called Rabena, is celebrated each year. They also give annual offerings to the sea to ensure safety for their villages. Many people wear protective leather amulets that contain herbs and verses from the Koran.",
    ],
    needs: [
      "There is a great need for pure water sources for the Afar and their herds. Droughts, leading to famine, are always a possibility.",
    ],
    prayers: [
      "Pray for their physical and spiritual needs to be met; both physical water and the water of life.",
      "Ask the Lord of the harvest to send forth long-term Christian laborers to the Afar people.",
      "Ask God to anoint the gospel as it goes forth via radio.",
      "Pray that culturally appropriate evangelistic tools will be made available to the Afar.",
      "Ask the Lord to raise prayer teams who will begin breaking up the soil through worship and intercession.",
    ],
  },

  {
    id: "somali",
    name: "Somali",
    region: "Horn of Africa",
    short: "Millions across the Horn, united by one language, one faith and a culture of hospitality.",
    facts: [
      { label: "Where", value: "Eight countries of the Horn; over two million in Ethiopia" },
      { label: "Life", value: "Nomadic herders, farmers and craftsmen" },
      { label: "Faith", value: "Shafiite Muslims with local traditions" },
      { label: "Need", value: "Schools, health care and loving workers" },
    ],
    story: [
      "Several million Somali live scattered across eight countries in the northeastern portion of Africa, commonly called the “Horn of Africa”, and in the Middle East. They are one of the most homogenous people groups on the continent. Over two million live in Ethiopia, where they are known as the Western Somali.",
      "The Somali share a common language, adhere to a single faith, and share a cultural heritage that is an integral part of their nomadic lifestyle. Their name comes from the words “so maal”, which literally mean “Go milk a beast for yourself!” To the Somali, this is actually a rough expression of hospitality.",
      "Somalis first appeared in the Horn of Africa around 1200 A.D. and began expanding westward and southward about 150 years later. They converted to Islam around 1550, under the influence of Arab traders who had settled along the coast of present-day Somalia. By 1650 they had moved into Ethiopia, though there had been a Somali presence before that time.",
      "Ethiopians and Somalis have had a complex relationship for decades. Both countries have been unstable at various times during the last 50 years, resulting in refugees fleeing from one country to the other. The number of Somalis in Ethiopia is in the millions. There is a region in eastern Ethiopia where most of them live.",
    ],
    life: [
      "Somali society is based on the nuclear family: a husband, wife and children. A typical family owns a herd of sheep or goats and a few burden camels. Some may also own a herd of milking camels. The more camels a man has, the greater his prestige.",
      "The Somali consider themselves warriors. The men often leave the women in charge of the herds so that they can train to become more effective fighters. They are a very individualistic people, sharply divided by clans, and fights between clans often result in many deaths.",
      "There are four major Somali clan groups. The two largest are the Somaal and the Sab. The Somaal are primarily nomadic shepherds. The Sab usually settle in communities and live as farmers or craftsmen.",
      "The nomads live in portable huts made of wooden branches covered with grass mats, easily collapsed so they can be loaded on pack animals and moved along with the herds. Their diet includes milk, meat and wild fruits. The more settled Somali farmers live in permanent, round huts six to nine feet high, with a more varied diet that includes maize, beans, rice, eggs, poultry, bananas, dates, mangoes and tea.",
      "Having an abundant supply of food is a status symbol among the clans. Each family periodically holds banquets for relatives and friends. A family's prestige is determined by the frequency of its feasts, the number of people invited, and the quality and quantity of food served.",
    ],
    beliefs: [
      "Although the Somali are nearly all Shafiite Muslims, numerous beliefs and traditions have been intermingled with their Islamic practices. The standard Islamic prayers are usually observed; however, Somali women have never worn the required veils. Villagers and urban settlers frequently turn to the wadaad (a religious expert) for blessings, charms and advice in worldly matters.",
    ],
    needs: [
      "Very few Somali children attend school, and over half of the adults are illiterate. This is not surprising since they did not have a written script until 1972.",
      "Access to modern health services is very limited in Ethiopia. Droughts, famines and wars have created numerous problems.",
      "The activities of missionaries among the Somali have met with little success. There are only a few known believers among the Somali living in Ethiopia.",
    ],
    prayers: [
      "Ask the Lord of the harvest to send out loving laborers to the Somali people in Ethiopia.",
      "Pray that God will raise up prayer teams to go and break up the soil through worship and intercession.",
      "Pray for effectiveness of the JESUS Film among the Somali.",
      "Ask God to anoint the gospel as it goes forth via radio and television to the Somali.",
      "Ask the Lord to raise up Somali disciples who will make other disciples in Ethiopia and Somalia.",
    ],
  },

  {
    id: "tigray",
    name: "Tigray",
    region: "Northern Highlands",
    short: "An ancient highland people of northern Ethiopia, mostly Orthodox, who need Jesus above tradition.",
    facts: [
      { label: "Where", value: "Northern highlands of Ethiopia and southern plateau of Eritrea" },
      { label: "Life", value: "Farmers and pastoralists" },
      { label: "Faith", value: "Mostly Ethiopian Orthodox, some Sunni and Sufi Muslims" },
      { label: "Need", value: "Faith placed entirely in Jesus Christ" },
    ],
    story: [
      "The Tigray (Tigrigna) people are related to the Amhara and Tigre people of Ethiopia and Eritrea, who together make up the Habeshans. They can trace their origins back thousands of years. They settled on the African side of the Red Sea, inhabiting the Nile Delta and all land east of the valley down to the Ethiopian Highlands, and established great kingdoms such as Sheba/Saba and Axum.",
      "After the Middle Ages they split into three tribes: Amhara, Tigre and Tigray, each with its own language, all derived from Ge'ez, their ancient language. Habeshans settled in the Ethiopian Highlands and on the Red Sea coast of present-day Eritrea and north-eastern Sudan.",
      "The Tigray live primarily in the northern highlands of Ethiopia and the southern plateau in Eritrea. Others have migrated to various North American and European countries.",
    ],
    life: [
      "The lives of the Tigray are much like those of the Highland Amhara. They are mainly farmers and pastoralists. In older times there were several large urban communities in the Tigray Region that flourished and created much Christian art in the Abyssinian middle ages.",
    ],
    beliefs: [
      "From early encounters with the Hebrew people, many Habeshans adopted an early form of proto-Judaism, though the high and ruling class continued to practice the Egyptian pagan religion until Queen Makda of Sheba was converted by King Solomon to Judaism. Christianity came to the Tigray through Coptic missionaries.",
      "The Tigray and other Habeshans were the first African converts to Islam after sheltering Muhammad's followers in the holy city of Negash, in the Tigray Region, from their enemies in Mecca. The converted Habeshans (especially Tigray Muslims) became known as the Jeberti (Elect of God). They became the religious leaders and university teachers in the powerful Islamic city of Zeila in north-west Somalia.",
      "Because of the Islamic expansion, Aksum was cut off from other Christian kingdoms, which created their own unique form of Coptic Christianity by incorporating Judaistic rituals and laws and putting a large focus on monasticism. Today the majority of Tigray people are Ethiopian Orthodox and the minority are Sunni/Sufi Muslim.",
    ],
    needs: [
      "The Tigray need to put their faith entirely in the person of Jesus Christ, who died to pay for their sins and rose to victory over death.",
    ],
    prayers: [
      "Pray for a Holy Spirit sent revival in the Ethiopian Orthodox Church that will purify the Tigray people, causing them to focus on Jesus Christ.",
      "Pray for them to put Jesus ahead of religious traditions.",
      "Pray for Tigray disciples to make more disciples.",
    ],
  },

  {
    id: "beja",
    name: "Beja",
    region: "Red Sea Hills",
    short: "Semi-nomadic camel herders of the Amarar, with no known evangelical believers.",
    facts: [
      { label: "Where", value: "West of the Red Sea, from Suakin north into Eritrea" },
      { label: "Life", value: "Semi-nomadic herders of camels and cattle" },
      { label: "Faith", value: "100% Sunni Muslim, practiced as folk Islam" },
      { label: "Need", value: "A complete Bible in Bedawiyet" },
    ],
    story: [
      "The Amarar are a nomadic tribe of the Beja people, indigenous to the mountainous region west of the Red Sea, extending from Suakin northwards and into Eritrea. They are part of the Cushitic-speaking peoples and speak Bedawiyet (Beja), a language with fewer loanwords than other Beja dialects. The Amarar are divided into four major families: Weled Gwilei, Weled Aliab, Weled Kurbab Wagadab, and the Amarar proper of the Ariab district.",
      "Historically, the Amarar claim descent from Arab ancestry, specifically from Quraysh blood through Ammar Aqiili, suggesting a blend of indigenous and Arab heritage. They have maintained a strong tribal identity and have historically sided with the British in regional conflicts, unlike other Beja subgroups such as the Hadendowa.",
    ],
    life: [
      "The Amarar lead a semi-nomadic pastoral lifestyle, primarily raising camels in the north and cattle in the south. Their society is organized into clans, each with its own pastures and water sources. These resources may be shared with others upon permission, and disputes are settled through traditional Beja law.",
      "In recent decades, many Amarar have adopted farming and wage labor to adapt to changing economic conditions. Despite modernization, they retain strong cultural traditions, including cross-cousin marriages and elaborate bridewealth customs involving livestock and goods.",
    ],
    beliefs: [
      "The Amarar Beja are 100% Muslim, practicing Sunni Islam. However, their religious observance is often described as folk Islam, blending Islamic practices with traditional beliefs. Their conversion to Islam began around the 15th century, influenced by Arab migration and trade, and was solidified in the 19th century through Sufi revival movements.",
    ],
    needs: [
      "With no known evangelical Christians, there is a need for culturally sensitive gospel engagement. While Bible portions exist in Bedawiyet, there is no complete Bible or New Testament translation available.",
      "Literacy and formal education are limited, especially in remote areas. Medical infrastructure is sparse, and traditional medicine is often the only option. Many live in poverty, and sustainable livelihoods are needed to reduce dependence on pastoralism.",
    ],
    prayers: [
      "Pray for the translation and distribution of the complete Bible in the Bedawiyet language.",
      "Ask God to send workers to share the gospel with the Amarar in culturally appropriate ways.",
      "Pray for improved access to education and healthcare in Amarar communities.",
      "Intercede for peace and stability in eastern Sudan, where the Amarar live.",
      "Pray that traditional barriers to the gospel would be broken down through love and service.",
    ],
  },

  {
    id: "rashaida",
    name: "Rashaida",
    region: "Red Sea Coast",
    short: "Nomads of the desert coast, famed for hospitality, with very few known believers.",
    facts: [
      { label: "Where", value: "Northern coastal lowlands of Eritrea and north-eastern Sudan" },
      { label: "Life", value: "Nomadic camel herders and traders" },
      { label: "Faith", value: "Devout Sunni Muslims" },
      { label: "Need", value: "Water, health care, schools and gospel workers" },
    ],
    story: [
      "The Rashaida are probably related to the ethnic Bedouin tribes of the Arabian Peninsula. Originally they roamed the deserts along the coastline of the Red Sea. They came to Eritrea from Saudi Arabia about 170 years ago, after escaping tribal wars and starvation. Now they live in the northern coastal lowlands of Eritrea and the north-eastern coasts of Sudan. After the post-independence war of Eritrea, many of them moved inland and settled in villages.",
      "The name Rashaida means “refugee.” At one time the government of Eritrea waged war on them, making them incessant refugees. As days passed, the Rashaida acted harshly against the Eritreans in their midst and became their oppressors. Documented evidence shows that the Rashaida have kidnapped Eritreans and sold them into slavery.",
      "The Rashaida speak Arabic, while some also speak Tigre. They are the smallest of the nine recognized ethnic groups in Eritrea and the only true nomadic people left there.",
    ],
    life: [
      "The Rashaida are primarily nomadic pastoralists who breed goats, sheep and camels. Since they are largely illiterate, they memorize in great detail the pedigree of their animals, keeping mental records of their herds over seven or eight generations, usually emphasizing only the female lines. They live in tents made of goatskin and of camel or sheep hair. They are known for their hospitality, and will sit down and have water, tea and coffee with strangers.",
      "Camel milk is an extremely important part of their diet, a fundamental source of vitamins and proteins, which makes it their primary focus for herding. They breed camels for meat to sell to the Egyptians and for racing to sell to the Gulf States. The combination of animal herding, occasional agriculture and trade has allowed the Rashaida to attain considerable prosperity, mainly in large herds and gold stores. The men are excellent traders, using their camels and Toyota pickup trucks to distribute goods imported from Middle Eastern countries.",
      "Rashaida women wear beautiful veils over their faces. They are famous for their black-and-red geometrically patterned dresses or brightly colored skirts, and their burkas (long, heavy veils), elaborately embroidered with silver thread, beads and sometimes seed pearls. Unlike other Arab and Muslim cultures, Rashaida women can keep part of their hair uncovered. They also adorn themselves with silver jewelry, which they craft themselves and often sell at local markets. Once a girl reaches age 5, she is required to wear a veil that covers most of her face except her eyes.",
      "Families arrange marriages. Since the sexes do not mix freely, young men and women have few chances to meet of their own accord. However, if a Rashaida girl is ready to marry, she will approach the man she wants and flirtatiously lift her veil so that he can see her chin. If he accepts her offer, he must find 100 camels for her bride price.",
      "The Rashaida live in isolated communities, preferring not to live with people of other tribes, though they are sometimes found in Tigre villages, and Rashaida men sometimes marry Tigre women. Since Eritrea won its independence in 1991, the government has asked the Rashaida to become settled agriculturists. A large piece of land has been set aside near Sheeb, a village over 35 miles northwest of Massawa, to provide schools and health clinics for people who have never known such things.",
    ],
    beliefs: [
      "The Rashaida are devout Sunni Muslims. Their culture revolves around the core concepts of Islam. Because of their mobile lifestyle, a family prayer house is central to their worship of Allah.",
      "Until 1998 there were no known Christians among them. That changed when hundreds of Rashaida youth were drafted into the Eritrean army during the 1998-2000 war between Eritrea and Ethiopia. Sharing a bunker with born-again soldiers gave many Muslim Rashaida soldiers the chance to hear the gospel for the first time. In July 2000 there were seven known discipled believers among the Rashaida soldiers.",
      "Even though half the population of Eritrea is Christian (Orthodox, Catholic, Lutheran), those who belong to groups not recognized by the state come under severe persecution. Surveillance, imprisonment and solitary confinement face the faithful, who have no judicial rights. Christians from Muslim or Orthodox backgrounds are more susceptible to persecution from their families and communities.",
    ],
    needs: [
      "The Rashaida are slowly settling into villages, even though there is very little or no proper health care or drinking water. Illiteracy is common, and the government is making efforts to enroll the younger generation in school. There is a great need for Christian educational and gospel workers to reach the villages and transform them.",
    ],
    prayers: [
      "Pray for physical and spiritual freedom for the Rashaida people.",
      "Pray that the few Rashaida Christian believers will continue to share their faith, grow strong in it, and find ways to bring others into God's kingdom.",
      "Pray that the Rashaida people will continue to respond to the gospel message.",
      "Pray for Open Doors, an organization that works through local church partners in Eritrea to provide discipleship training, economic empowerment projects and persecution survival training.",
      "Pray that God's grace and presence will sustain the imprisoned Christians and their families.",
    ],
  },

  {
    id: "tigre",
    name: "Tigre",
    region: "Eritrea and Sudan",
    short: "Herders and farmers of Eritrea and Sudan, where only a few have accepted Christ.",
    facts: [
      { label: "Where", value: "Eritrea and north-eastern Sudan" },
      { label: "Life", value: "Nomadic, semi-nomadic and settled herders and farmers" },
      { label: "Faith", value: "Sunni Muslims with folk beliefs" },
      { label: "Need", value: "Strong local churches and disciples" },
    ],
    story: [
      "The Tigre are traditionally nomadic shepherds who live in Eritrea and north-eastern Sudan. They are distinguished from other regional peoples by the fact that they possess hereditary slaves. Historically, most of the Tigre have been scattered between Eritrea's northern highlands and western lowlands. Some moved to Sudan in search of water and grazing lands.",
      "The Tigre are descendants of the ancient Egyptians. Since their language, Tigre, has no script of its own, most literate Tigre write in Arabic. The Tigre in Ethiopia have suffered from a brutal war, causing many to relocate to Sudan.",
    ],
    life: [
      "The nomadic Tigre raise cattle, goats, sheep and camels. These animals are sold in the markets, and the earnings are used to buy essential items. The nomads do not live in villages but roam the countryside with their herds, in round huts usually covered with mats of woven goat or camel hair.",
      "For part of the year the semi-nomadic Tigre live in villages with only two or three huts, also round and covered with mats of woven goat hair. They also tend livestock, usually cattle and goats.",
      "The settled Tigre farmers raise corn, sorghum, wheat, barley, legumes and linseed. They live in villages, and their homes are usually round with cone-shaped roofs made of branches and leaves, with walls typically made of palm mats. Most of the farmers raise goats and, occasionally, cattle, and use oxen, mules and donkeys as pack animals. With unpredictable rainfall and families averaging seven children, many Tigre depend on aid for survival.",
      "The Tigre's traditional animal skin clothing has now been almost entirely replaced with commercial clothes. Their diet consists of dairy products, fruit, grain and some slaughtered stock. The men tend the livestock while the women carry water from local water holes, build the huts and care for the children. Tigre women like to wear jewelry, especially silver bracelets and strings of pearls, and prefer clothing made from colored cloth from the trading markets. Tobacco, coffee and beer are frequent indulgences.",
      "Tigre society is patrilineal, meaning descent is traced through the males. Marriages are arranged by the parents; however, wedding customs have varied somewhat since the Tigre converted to Islam. Some now follow Islamic customs, while others continue the traditional ones.",
    ],
    beliefs: [
      "Influenced by Muslim Arab missionaries, most Tigre converted to Islam during the 1800s. They now profess to be Sunni Muslims, though they also practice folk Islam, a blend of Islam and ethnic beliefs. Their traditional beliefs include animal sacrifices and rain-making rituals. They offer sacrifices of livestock or corn whenever they think their sins are numerous, believing the sacrifice becomes the scapegoat for their sins.",
      "The Tigre also believe in an evil spirit named Zar, who possesses people and causes accidents, illnesses and sometimes death. The people depend on shamans (priests) to cure the sick, communicate with the spirits and control events. The shamans also exorcise demons and perform services by entering a trance.",
    ],
    needs: [
      "Only a few Tigre have accepted Christ. The others are lost in a futile dependence on spirits and the works and righteousness of Islam.",
    ],
    prayers: [
      "Pray for the Holy Spirit to anoint the gospel as it goes forth via the JESUS Film among the Tigre.",
      "Ask the Lord to raise up strong local churches among the Tigre of Sudan.",
      "Pray for elders and family leaders to have dreams of Jesus, leading them to open their hearts to the only Savior.",
    ],
  },

  {
    id: "sudanese-arabic",
    name: "Sudanese Arabic speakers",
    region: "Profile coming soon",
    short: "Profile coming soon. Pray for open hearts among Sudanese Arabic speakers.",
    facts: [
      { label: "Where", value: "Coming soon" },
      { label: "Life", value: "Coming soon" },
      { label: "Faith", value: "Coming soon" },
      { label: "Need", value: "Coming soon" },
    ],
    // story, life, beliefs and needs are left out on purpose: the page shows a "coming soon" note.
    prayers: [
      "Open hearts to the gospel",
      "Workers sent and prepared",
      "Local leaders who multiply disciples",
    ],
  },
];