import 'dotenv/config';
import mongoose from 'mongoose';
import Category from '../models/Category.js';
import Article from '../models/Article.js';
import User from '../models/User.js';

await mongoose.connect(process.env.MONGODB_URI);
const admin = await User.findOne().sort({ createdAt: 1 });
if (!admin) {
  console.error('Create the admin first: npm run seed:admin');
  process.exit(1);
}

const groups = [
  { name: 'Business', slug: 'business', description: 'Markets, companies, leadership and the global economy.', order: 1 },
  { name: 'Technology', slug: 'technology', description: 'Technology, artificial intelligence, innovation and digital transformation.', order: 2 },
  { name: 'Startups', slug: 'startups', description: 'Founders, funding, new ventures and the startup ecosystem.', order: 3 },
  { name: 'World', slug: 'world', description: 'Global affairs, diplomacy and stories shaping the world.', order: 4 },
  { name: 'Lifestyle', slug: 'lifestyle', description: 'Culture, ideas, wellbeing, travel and modern living.', order: 5 }
];

const stories = {
  business: [
    ['India’s next growth chapter is being shaped by new-age manufacturing', 'A new generation of manufacturers is investing in automation, skilled talent and resilient supply chains.', 'India’s manufacturing story is entering a more sophisticated phase. Businesses are moving beyond scale alone and focusing on productivity, quality and global competitiveness. The shift is being supported by investments in modern facilities, digital systems and workforce development.\n\nIndustry leaders say the next phase will depend on consistent policy, access to patient capital and stronger links between research institutions and factories. Smaller suppliers will also need support to meet global standards.\n\nFor companies that can combine technology with operational discipline, the opportunity extends well beyond domestic demand.'],
    ['What changing consumer habits mean for India’s retail industry', 'Retailers are rethinking stores, digital experiences and customer loyalty as shoppers become more selective.', 'India’s retail market is being reshaped by consumers who expect convenience, value and a consistent experience across channels. Physical stores remain important, but digital discovery increasingly influences what people buy and where they shop.\n\nRetailers are responding with sharper inventory planning, personalised services and more flexible fulfilment. The strongest brands are treating customer trust as a long-term asset rather than a short-term promotion.'],
    ['Small businesses turn to data to make smarter decisions', 'Affordable digital tools are helping entrepreneurs understand customers, cash flow and demand.', 'For small businesses, data is becoming a practical management tool. Simple dashboards can reveal which products move quickly, when customers return and where operating costs are rising.\n\nThe challenge is not collecting more information but turning it into clear decisions. Owners who build a regular habit of reviewing a few meaningful metrics can respond faster and plan with greater confidence.']
  ],
  technology: [
    ['AI moves from experimentation to everyday business workflows', 'Companies are testing practical AI applications in customer support, research and internal operations.', 'Artificial intelligence is moving into everyday workflows as organisations look for measurable improvements rather than novelty. Teams are beginning with focused use cases such as document search, customer response assistance and routine analysis.\n\nThe most successful deployments pair capable tools with human review, clear data rules and employee training. Leaders say trust and accountability will be just as important as technical performance.'],
    ['India’s digital infrastructure creates room for new innovation', 'Developers and businesses are building services on top of increasingly accessible digital rails.', 'Digital public infrastructure has helped make online services more accessible to businesses and consumers. Entrepreneurs are using these foundations to develop products in finance, commerce, logistics and public services.\n\nThe next opportunity lies in making these services easier to use, safer and more inclusive. Strong privacy practices and reliable customer support will help determine which products earn lasting adoption.'],
    ['Cybersecurity becomes a boardroom priority for growing companies', 'As more operations move online, security planning is becoming essential for business continuity.', 'Cybersecurity is no longer only an IT concern. A single disruption can affect customer trust, business operations and regulatory obligations. Growing companies are therefore reviewing access controls, backups and incident response plans.\n\nExperts recommend starting with basic safeguards: multi-factor authentication, timely updates, staff awareness and tested recovery procedures. A practical security culture can reduce risk without slowing innovation.']
  ],
  startups: [
    ['Founder-led startups focus on sustainable growth over headline numbers', 'A more measured funding environment is encouraging teams to prioritise revenue quality and retention.', 'Startup founders are increasingly discussing business fundamentals alongside growth. Revenue quality, customer retention and efficient operations are receiving greater attention as companies plan their next stages.\n\nThis does not mean ambition has disappeared. Instead, founders are looking to build companies that can withstand market cycles and invest in products customers genuinely value.'],
    ['The new generation of founders is building for overlooked markets', 'Entrepreneurs are finding opportunities in regional demand, specialist services and local supply chains.', 'Some of the most interesting startup opportunities are emerging outside familiar categories. Founders are building for regional customers, specialised industries and fragmented supply chains that have historically lacked modern tools.\n\nUnderstanding local needs is often more important than copying a proven model. Businesses that listen carefully and deliver dependable service can build defensible relationships over time.'],
    ['Early-stage teams rethink hiring as skills become more specialised', 'Startups are combining lean teams with targeted expertise and flexible collaboration.', 'Early-stage companies are becoming more deliberate about hiring. Rather than building large teams quickly, many founders are identifying the capabilities that directly improve product quality and customer outcomes.\n\nClear roles, strong documentation and focused collaboration can help small teams move quickly while maintaining a healthy working culture.']
  ],
  world: [
    ['Global businesses reassess supply chains amid shifting trade patterns', 'Companies are balancing cost, resilience and access to new markets in a changing global environment.', 'Businesses operating across borders are reviewing where they source materials and how they move products. Recent disruptions have highlighted the importance of having reliable alternatives and better visibility across suppliers.\n\nDiversification can increase resilience, but it also requires careful planning. Companies are weighing logistics, skills, infrastructure and long-term market access when making decisions.'],
    ['Climate adaptation rises on the agenda for major cities', 'Urban planners are looking at heat, water and transport systems as climate risks become more visible.', 'Cities are increasingly treating climate adaptation as an essential part of infrastructure planning. Heat management, drainage, water security and resilient public transport are receiving greater attention.\n\nThe most effective plans connect long-term engineering with neighbourhood-level needs. Public information and community participation can help ensure that investments reach the people most exposed to climate risks.'],
    ['Education partnerships aim to prepare workers for a changing economy', 'Employers and institutions are exploring practical training pathways for emerging roles.', 'As industries adopt new tools and business models, workers need opportunities to update their skills. Partnerships between employers, colleges and training providers can connect learning more closely with real workplace needs.\n\nShort courses, apprenticeships and project-based learning can make career transitions more accessible when programmes are designed around clear outcomes.']
  ],
  lifestyle: [
    ['Why thoughtful routines are becoming part of modern productivity', 'People are paying more attention to sustainable habits, rest and focused work.', 'Productivity is increasingly being understood as a long-term practice rather than a race to fill every hour. Many professionals are experimenting with routines that protect focused time, encourage movement and make room for rest.\n\nSmall, repeatable habits often prove more useful than complicated systems. The aim is to create a rhythm that supports good work without exhausting the people doing it.'],
    ['Independent travel gains appeal among experience-seeking visitors', 'Travellers are looking for local food, slower itineraries and meaningful cultural connections.', 'Travel choices are changing as visitors seek experiences that feel personal and connected to local communities. Smaller destinations, regional food and slower itineraries are becoming part of the conversation.\n\nResponsible travel also means respecting local customs, supporting independent businesses and considering the environmental impact of each journey.'],
    ['Designers bring craftsmanship back into contemporary living spaces', 'Natural materials and practical layouts are influencing a new wave of home design.', 'Contemporary interiors are making room for craftsmanship, durable materials and practical design. Instead of following short-lived trends, homeowners are choosing pieces that can adapt as their needs change.\n\nThe result is a more personal approach to living spaces, where comfort and function matter as much as appearance.']
  ]
};

for (const item of groups) {
  const category = await Category.findOneAndUpdate({ slug: item.slug }, item, { upsert: true, new: true, setDefaultsOnInsert: true });
  for (let i = 0; i < stories[item.slug].length; i++) {
    const [title, shortDescription, content] = stories[item.slug][i];
    const slug = title.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '');
    await Article.findOneAndUpdate(
      { slug },
      {
        title, slug, shortDescription,
        content: content.split('\n\n').map(p => `<p>${p}</p>`).join(''),
        categories: [category._id], author: admin._id, status: 'published',
        publishedAt: new Date(Date.now() - (i * 86400000)),
        featured: i === 0, trending: i === 1, tags: [item.slug, 'editorial', 'news'],
        featuredImage: {
          url: `https://images.unsplash.com/photo-${['1497366754035-f200968a6e72','1516321318423-f06f85e504b3','1521737711867-e3b97375f902'][i]}?auto=format&fit=crop&w=1400&q=80`,
          alt: title, caption: '', credit: 'Illustrative image'
        },
        seo: { title, description: shortDescription }
      },
      { upsert: true, new: true, setDefaultsOnInsert: true }
    );
  }
}
console.log('Demo content ready: 5 categories and 15 published sample articles.');
await mongoose.disconnect();
