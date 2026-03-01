export const difficulties = {
    EASY: "easy",
    MEDIUM: "medium",
    HARD: "hard",
};

export const wordsList = {
    [difficulties.EASY]: [
        "The sun was shining brightly in the clear blue sky. A gentle breeze blew through the trees, making the leaves rustle softly. Birds were singing their cheerful songs: it was a perfect day for a picnic. We packed some sandwiches, fruits, and cold drinks. When we arrived at the park, we found a nice spot under a large oak tree. We spread our blanket on the grass and sat down. Children were playing nearby, laughing and running around. It is always refreshing to spend time outdoors.",
        "My morning routine is very simple and relaxing. I wake up at seven o'clock every day. The first thing I do is drink a glass of water. Then, I go to the kitchen to make some breakfast. Usually, I have toast, eggs, and a hot cup of coffee. I like my coffee black: no milk, no sugar. After eating, I read the newspaper for a few minutes. I look at the headlines, the weather forecast, and sometimes the sports section. Finally, I get dressed.",
        "Learning to ride a bicycle can be an exciting adventure. At first, you might feel a bit scared: balancing on two wheels is not easy! You have to hold the handlebars tightly, keep your eyes looking forward, and start pedaling. Sometimes, you might fall off, but that is perfectly normal. You just have to get back up, dust yourself off, and try again. With a little practice, you will soon get the hang of it. It is a fun and healthy way to travel.",
        "Everyone has a favorite hobby. Some people like to read books, others enjoy playing video games, and many love to play sports. My favorite hobby is gardening: I love watching plants grow. I have a small garden in my backyard where I grow tomatoes, carrots, and lettuce. Every weekend, I water the plants, remove the weeds, and make sure they get enough sunlight. It is very satisfying to eat food that you have grown yourself. Gardening also helps me relax."
    ],
    [difficulties.MEDIUM]: [
        "The rapid evolution of technology has profoundly impacted our daily lives: primarily, in how we communicate. Decades ago, writing a letter was a meticulous process; today, sending an email or a text message takes mere seconds. However, this constant connectivity is not without its drawbacks. Many individuals struggle to unplug from their devices, leading to increased stress and burnout. It is crucial to find a healthy balance: utilizing technology for efficiency, while also ensuring we dedicate time to genuine, face-to-face interactions.",
        "A successful team relies on several core principles: effective communication, mutual respect, and a shared vision. When team members communicate openly, they can quickly identify problems and brainstorm innovative solutions. Respect is equally important; acknowledging each person's unique skills fosters a supportive environment where everyone feels valued. Furthermore, a shared vision ensures that all efforts are aligned toward a common goal, rather than scattered across conflicting objectives. By cultivating these qualities, a group can transform into a cohesive unit.",
        "Exploring the culinary arts offers a fascinating journey through different cultures and traditions. Every region has its signature dishes: Italy is renowned for its pasta and pizza, Mexico for its tacos and mole, and Japan for its sushi and ramen. Cooking allows you to experiment with various ingredients, such as herbs, spices, and fresh produce. It requires patience, precision, and a bit of creativity; a simple mistake can ruin a dish, while a clever substitution can elevate it to new heights.",
        "The concept of sustainable living has gained significant traction in recent years, and for good reason. As our global population continues to expand, the strain on our natural resources becomes more evident. Small changes in our daily habits can yield substantial environmental benefits: reducing water usage, minimizing plastic waste, and opting for renewable energy sources. Composting organic materials and recycling paper, glass, and metal are practical steps that anyone can take to help preserve our beautiful environment."
    ],
    [difficulties.HARD]: [
        "The architectural nuances of the Renaissance period represent a profound departure from the Gothic structures that preceded them; specifically, there was a resurgence of classical antiquity's principles. Architects shifted their focus toward symmetry, proportion, and geometry: elements prominently featured in Roman architecture. Filippo Brunelleschi, a pioneer of this era, famously engineered the dome of the Florence Cathedral, utilizing innovative perspectives and mathematical precision. Consequently, buildings were no longer merely functional structures; they became monumental works of art spanning generations.",
        "Navigating the labyrinthine complexities of macroscopic economics requires an astute understanding of both fiscal policy and geopolitical dynamics. When central banks manipulate interest rates, the cascading effects on inflation, employment, and currency valuation are simultaneously widespread and unpredictable. For instance: when quantitative easing is aggressively implemented, liquidity surges into the market, often inflating asset bubbles while inadvertently exacerbating wealth disparities. Furthermore, international trade tariffs introduce an additional layer of volatility, routinely disrupting established supply chains and markets.",
        "The enigmatic nature of quantum mechanics continuously challenges our classical intuition; it postulates a reality governed by probabilities rather than absolute certainties. Heisenberg's uncertainty principle elegantly encapsulates this phenomenon: one cannot simultaneously pinpoint both the exact position and momentum of a subatomic particle. Furthermore, the concept of quantum entanglement demonstrates that disparate particles can instantaneously influence one another, regardless of the spatial void between them. Such empirical observations compel scientists to entirely reconsider the foundational mechanisms of the universe.",
        "In the realm of constitutional law, the interplay between executive privilege and congressional oversight often precipitates arduous legal battles. The separation of powers, a cornerstone of democratic governance, aims to prevent the unilateral consolidation of authority; however, the boundaries demarcating these jurisdictions are frequently ambiguous. Consequently, the judiciary is routinely tasked with mediating disputes: interpreting statutory language, assessing historical precedents, and safeguarding constitutional integrity. This precarious equilibrium demands constant vigilance, rigorous accountability, and the electorate's unwavering engagement."
    ],
};

/**
 * Helper to generate a random string of paragraphs based on requested word count and difficulty
 */
export const generateWords = (count = 100, difficulty = difficulties.EASY) => {
    const dictionary = wordsList[difficulty] || wordsList[difficulties.EASY];
    let generated = [];
    let currentWordCount = 0;

    // Generate paragraphs until we exceed at least 400 words to ensure we never run out of text during a 120s test
    while (currentWordCount < 400) {
        const randomIndex = Math.floor(Math.random() * dictionary.length);
        const paragraph = dictionary[randomIndex];
        generated.push(paragraph);
        currentWordCount += paragraph.split(" ").length;
    }

    return generated.join(" ");
};

