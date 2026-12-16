import {
  Terminal,
  Cpu,
  Layers,
  Cloud,
  Database,
  GitBranch,
  Flame,
  Award,
  Timer,
} from 'lucide-react';

export const PORTFOLIO_DATA = {
  profile: {
    name: 'Jagadeesh Barbari',
    monogram: 'JB',
    tagline: 'Software Engineer by Profession. Endurance Athlete by Passion.',
    headline: 'Lead Full-Stack Software Engineer • AWS Certified Architect ',
    subheadline:
      '14+ years building resilient web, API, and cloud architectures across Finance, E-commerce, Healthcare, and Loyalty platforms—paired with the relentless discipline of an IRONMAN 140.6 triathlete, pacer, and endurance coach.',
    email: 'jagdish151947@gmail.com',
    phone: '91+ 9999999999',
    github: 'https://github.com/monk151947',
    stackoverflow: 'http://stackoverflow.com/users/1136813/jagdish-barabari',
    rubygems: 'https://rubygems.org/gems/infusion',
    freelancer: 'https://www.upwork.com/freelancers/~01899036d9fa50da0e?mp_source=share'
  },
  navLinks: [
    { label: 'About', id: 'about' },
    { label: 'Engineering', id: 'engineering' },
    { label: 'Tech Stack', id: 'tech-stack' },
    { label: 'Endurance & Coaching', id: 'endurance' },
    { label: 'Achievements', id: 'achievements' },
    { label: 'Contact', id: 'contact' },
  ],
  keyMetrics: [
    { label: 'Years Engineering', value: '14+', accent: 'cyan' },
    { label: 'AWS Certified', value: 'Solutions Architect', accent: 'cyan' },
    { label: 'Triathlon Milestones', value: 'IRONMAN 140.6 & 70.3', accent: 'amber' },
    { label: 'Race Finishes', value: '3x Podium Athlete', accent: 'amber' },
  ],
  experience: [
    {
      id: 'dmi',
      company: 'DMI: Digital Transformation Services',
      role: 'Lead Software Engineer (Ruby on Rails, Vue.js)',
      period: 'Current / Recent',
      domain: 'Multi-Domain Enterprise',
      stack: ['Ruby on Rails', 'Vue.js', 'Node.js', 'TypeScript', 'NestJS', 'Go', 'AWS', 'DevOps'],
      summary:
        'Leading full-stack and backend architecture for enterprise digital transformation initiatives across E-commerce, Finance (Asset Management), Healthcare, Marketing, and Loyalty platforms.',
      highlights: [
        'Architected scalable REST/GraphQL APIs, complex system migrations, and content management workflows across diverse industry verticals.',
        'Spearheaded chatbot integrations, automated deployment pipelines, and cloud infrastructure best practices.',
        'Mentored engineering teams, enforced code quality standards through rigorous code reviews, and partnered with product stakeholders from discovery to production.',
      ],
    },
    {
      id: 'amtex',
      company: 'Amtex Systems Pvt. Ltd (Client: LAZARD)',
      role: 'Principal Engineer (NestJS, TypeScript)',
      period: 'Jul 2021 – Apr 2023',
      domain: 'Asset Management & FinTech',
      stack: ['NestJS', 'TypeScript', 'Monorepos', 'Box API', 'SharePoint', 'IIS', 'CyberArk', 'Jest'],
      summary:
        'Engineered secure backend microservices and automated document migration systems within a global asset management environment.',
      highlights: [
        'Designed and built modular APIs using NestJS and TypeScript inside a unified Monorepo structure to support multiple concurrent applications.',
        'Engineered automated enterprise file migration pipelines from SharePoint to Box utilizing Box APIs with full audit integrity.',
        'Authored comprehensive unit test suites and managed hardened IIS deployments integrated with CyberArk privileged access security.',
      ],
    },
    {
      id: 'ilink',
      company: 'Ilink Systems Pvt. Ltd (Client: Medecision)',
      role: 'Senior Ruby on Rails Developer',
      period: 'Sep 2020 – Feb 2021',
      domain: 'Healthcare Technology',
      stack: ['Ruby on Rails', 'PostgreSQL', 'REST APIs', 'RSpec', 'Agile'],
      summary:
        'Delivered mission-critical healthcare platform features and platform maintenance in close collaboration with product owners and QA teams.',
      highlights: [
        'Led technical requirement gathering, effort estimation, and architectural scoping for new clinical workflow features.',
        'Developed, tested, and maintained high-reliability Ruby on Rails modules adhering to healthcare data quality expectations.',
      ],
    },
    {
      id: 'williams-sonoma',
      company: 'Williams-Sonoma Inc. (Rejuvenation)',
      role: 'Senior Software Engineer (Ruby on Rails, Node.js, Vue.js, TypeScript)',
      period: 'Nov 2018 – Jul 2020',
      domain: 'High-Traffic E-Commerce',
      stack: ['Ruby on Rails 6', 'Vue.js', 'TypeScript', 'Node.js', 'BloomReach', 'ElasticSearch'],
      summary:
        'Modernized core e-commerce storefront architecture, framework versions, and enterprise product search infrastructure.',
      highlights: [
        'Executed major framework upgrades migrating legacy Rails 4 systems to Rails 6 and transitioning Backbone/legacy JS views to modern Vue.js.',
        'Re-architected full-text product search from ElasticSearch to BloomReach, improving search relevance and merchandising velocity.',
        'Built automated background delta-feed pipelines to synchronize product catalogs and collections cleanly in real time.',
      ],
    },
    {
      id: 'intelliswift',
      company: 'Intelliswift India Pvt. Ltd (Incentive Networks)',
      role: 'Senior Software Engineer (Ruby on Rails, Go, Node.js)',
      period: 'Nov 2016 – Jul 2018',
      domain: 'Loyalty & Consumer Engagement',
      stack: ['Ruby on Rails', 'Golang', 'Node.js', 'React', 'React Native', 'Docker', 'Browser Extensions'],
      summary:
        'Built omnichannel loyalty applications, high-throughput Go services, and cross-browser extensions.',
      highlights: [
        'Developed Go (Golang) microservices and Dockerized backend components to power high-volume loyalty reward workflows.',
        'Built mobile and web interfaces using React and React Native alongside administrative dashboards in Ruby on Rails.',
        'Engineered and maintained cross-browser extensions across Chrome, Firefox, and Microsoft Edge.',
      ],
    },
    {
      id: 'earlier-leadership',
      company: 'Netwin InfoSolutions, Icicle Technologies & Early Leadership',
      role: 'Lead RoR Developer & Senior Software Engineer',
      period: 'Sep 2010 – Apr 2016',
      domain: 'SaaS Products, Messaging & Search',
      stack: ['Ruby on Rails', 'Node.js', 'Meteor.js', 'Go', 'MongoDB', 'PostgreSQL', 'RabbitMQ', 'AWS Elastic Beanstalk'],
      summary:
        'Led greenfield product builds, database migrations, open-source gem creation, and distributed messaging systems.',
      highlights: [
        'Netwin InfoSolutions (Lead RoR Developer): Built LifeJournal from scratch, led client delivery, built iPhone APIs, and authored the open-source Infusion RubyGem for Infusionsoft.',
        'Built and deployed two full products in Ruby and Meteor.js; published libraries across NPM, RubyGems, and Atmosphere; deployed Node.js clusters on AWS Elastic Beanstalk.',
        'Executed large-scale MongoDB-to-PostgreSQL migrations, implemented multi-threaded Ruby email engines, Go web services, and RabbitMQ message queues.',
        'Developed the Inventory Management plugin for Fedena, social integrations for Revenizer (Icicle Technologies), and Sphinx-powered search engines.',
      ],
    },
  ],
  coreTechCards: [
    {
      id: 'ruby',
      name: 'Ruby',
      category: 'languages',
      experience: '14+ Yrs • Core',
      accent: '#CC342D',
      domain: 'Rails 3→6 & Open Source RubyGem (infusion)',
    },
    {
      id: 'rails',
      name: 'Ruby on Rails',
      category: 'frameworks',
      experience: '14+ Yrs • Lead',
      accent: '#D30001',
      domain: 'Enterprise E-Commerce, Healthcare & Loyalty',
    },
    {
      id: 'nodejs',
      name: 'Node.js',
      category: 'languages',
      experience: '10+ Yrs • Scale',
      accent: '#339933',
      domain: 'High-Throughput APIs & Event Pipelines',
    },
    {
      id: 'typescript',
      name: 'TypeScript',
      category: 'languages',
      experience: '7+ Yrs • Strict',
      accent: '#3178C6',
      domain: 'Strict Full-Stack & Monorepo Architecture',
    },
    {
      id: 'nestjs',
      name: 'NestJS',
      category: 'frameworks',
      experience: 'Principal Level',
      accent: '#E0234E',
      domain: 'Modular Asset Management Microservices',
    },
    {
      id: 'golang',
      name: 'Go (Golang)',
      category: 'languages',
      experience: 'Production Go',
      accent: '#00ADD8',
      domain: 'Concurrent Web Services & CLI/DB Tooling',
    },
    {
      id: 'react-vue',
      name: 'React & Vue.js',
      category: 'frameworks',
      experience: 'Full-Stack UI',
      accent: '#42B883',
      domain: 'Modern Reactive Frontends & React Native',
    },
    {
      id: 'aws',
      name: 'AWS Cloud',
      category: 'cloud-data',
      experience: 'Certified SAA',
      accent: '#FF9900',
      domain: 'Certified Solutions Architect – Associate',
    },
    {
      id: 'databases',
      name: 'PostgreSQL & MongoDB',
      category: 'cloud-data',
      experience: 'Data & Search',
      accent: '#4169E1',
      domain: 'RDBMS Migrations, Clusters & BloomReach',
    },
    {
      id: 'docker-k8s',
      name: 'Docker & Kubernetes',
      category: 'cloud-data',
      experience: 'DevOps & CI/CD',
      accent: '#2496ED',
      domain: 'Containerized CI/CD & Orchestration',
    },
  ],
  skillCategories: [
    {
      id: 'languages',
      title: 'Languages',
      icon: Terminal,
      skills: ['Ruby', 'JavaScript (ES6+)', 'TypeScript', 'Go (Golang)', 'SQL', 'HTML5', 'CSS3'],
    },
    {
      id: 'backend',
      title: 'Backend & Frameworks',
      icon: Cpu,
      skills: ['Ruby on Rails', 'Node.js', 'NestJS', 'Express.js', 'Meteor.js', 'GraphQL / REST APIs'],
    },
    {
      id: 'frontend',
      title: 'Frontend & Mobile',
      icon: Layers,
      skills: ['React.js', 'React Native', 'Vue.js', 'Next.js', 'Bootstrap', 'Browser Extensions'],
    },
    {
      id: 'cloud',
      title: 'Cloud, DevOps & Messaging',
      icon: Cloud,
      skills: [
        'AWS (Solutions Architect)',
        'Docker',
        'Kubernetes',
        'Heroku',
        'EC2 & Elastic Beanstalk',
        'Jenkins',
        'RabbitMQ',
        'Kafka',
      ],
    },
    {
      id: 'databases',
      title: 'Databases & Search',
      icon: Database,
      skills: [
        'PostgreSQL',
        'MySQL',
        'Oracle',
        'MongoDB',
        'CouchDB',
        'Redis',
        'SQLite',
        'ElasticSearch',
        'BloomReach',
        'Sphinx',
      ],
    },
    {
      id: 'practices',
      title: 'Testing & Leadership',
      icon: GitBranch,
      skills: ['RSpec', 'Jest', 'Cucumber', 'Monorepos', 'Code Reviews', 'Team Mentoring', 'Agile Delivery'],
    },
  ],
  engineeringHighlights: [
    {
      title: 'Infusion RubyGem (Open Source)',
      badge: 'RubyGems Author',
      description:
        'Authored and published an open-source Ruby wrapper library for the Infusionsoft API, simplifying CRM and payment API integrations for Rails developers.',
      link: 'https://rubygems.org/gems/infusion',
      linkLabel: 'View on RubyGems.org',
    },
    {
      title: 'AWS Certified Solutions Architect',
      badge: 'Associate Certification',
      description:
        'Validated expertise in designing distributed, fault-tolerant, cost-optimized, and secure cloud architectures on Amazon Web Services.',
      link: null,
      linkLabel: 'Verified Cloud Credential',
    },
    {
      title: 'Technical Mentorship & Team Building',
      badge: 'Engineering Leadership',
      description:
        'Trained incoming software engineers in Ruby on Rails, HTML, and CSS and helped build a productive developer team from the ground up at Axenic Technologies (Pune, India).',
      link: null,
      linkLabel: 'Startup Team Builder',
    },
  ],
  raceTelemetryProfiles: {
    im140: {
      key: 'im140',
      label: 'IRONMAN 140.6 Malaysia',
      subtitle: 'Full Distance Triathlon • Langkawi (2025)',
      totalDistance: '226.2 km / 140.6 mi',
      stages: [
        {
          name: 'Open-Water Swim',
          distance: '3.8 km',
          sharePct: 16,
          color: 'from-cyan-400 to-sky-500',
          note: 'Andaman Sea coastal navigation & calm rhythm',
        },
        {
          name: 'Aero Road Cycling',
          distance: '180.2 km',
          sharePct: 62,
          color: 'from-amber-400 to-orange-500',
          note: 'Tropical heat, rolling island climbs & aero nutrition',
        },
        {
          name: 'Full Marathon Run',
          distance: '42.2 km',
          sharePct: 22,
          color: 'from-rose-400 to-amber-500',
          note: 'Mental resilience through the iconic Langkawi finish chute',
        },
      ],
    },
    im703goa: {
      key: 'im703goa',
      label: 'IRONMAN 70.3 Goa',
      subtitle: 'Half Distance Triathlon • Goa, India',
      totalDistance: '113.0 km / 70.3 mi',
      stages: [
        {
          name: 'Miramar Sea Swim',
          distance: '1.9 km',
          sharePct: 18,
          color: 'from-cyan-400 to-sky-500',
          note: 'Open-water ocean start & fast beach transition',
        },
        {
          name: 'Coastal Bike Course',
          distance: '90.0 km',
          sharePct: 60,
          color: 'from-amber-400 to-orange-500',
          note: 'Rolling Goan terrain with disciplined power pacing',
        },
        {
          name: 'Half Marathon Run',
          distance: '21.1 km',
          sharePct: 22,
          color: 'from-rose-400 to-amber-500',
          note: 'High-humidity hydration execution to the finish line',
        },
      ],
    },
    im703colombo: {
      key: 'im703colombo',
      label: 'IRONMAN 70.3 Colombo',
      subtitle: 'International Half Distance • Sri Lanka',
      totalDistance: '113.0 km / 70.3 mi',
      stages: [
        {
          name: 'Port City Ocean Swim',
          distance: '1.9 km',
          sharePct: 18,
          color: 'from-cyan-400 to-sky-500',
          note: 'Strong international wave start & clean sighting',
        },
        {
          name: 'Fast Flat Bike',
          distance: '90.0 km',
          sharePct: 60,
          color: 'from-amber-400 to-orange-500',
          note: 'Sustained aero cadence along Colombo’s oceanfront',
        },
        {
          name: 'Galle Face Run',
          distance: '21.1 km',
          sharePct: 22,
          color: 'from-rose-400 to-amber-500',
          note: 'Consistent negative splits under coastal sun',
        },
      ],
    },
    tata50k: {
      key: 'tata50k',
      label: 'TATA Ultra 50K',
      subtitle: 'Endurance Hill Ultra Marathon • Lonavala',
      totalDistance: '50.0 km / 31.1 mi',
      stages: [
        {
          name: 'Opening Ascent',
          distance: '15.0 km',
          sharePct: 30,
          color: 'from-cyan-400 to-emerald-500',
          note: 'Controlled heart-rate climb into the Western Ghats',
        },
        {
          name: 'Plateau Endurance',
          distance: '20.0 km',
          sharePct: 40,
          color: 'from-amber-400 to-orange-500',
          note: 'Steady fueling & ultra-distance cadence control',
        },
        {
          name: 'Final Ultra Push',
          distance: '15.0 km',
          sharePct: 30,
          color: 'from-rose-400 to-amber-500',
          note: 'Closing strong past the 42.2 km marathon mark to 50K',
        },
      ],
    },
  },
  endurance: {
    triathlon: [
      {
        title: 'IRONMAN 140.6 Finisher',
        event: 'IRONMAN Malaysia — Langkawi (2025)',
        distance: '3.8 km Swim • 180 km Bike • 42.2 km Run',
        badge: 'IRONMAN',
        description:
          'Completed the grueling full-distance tropical IRONMAN in Langkawi, demonstrating peak endurance across 226.2 km of open-water swimming, cycling, and marathon running.',
      },
      {
        title: 'IRONMAN 70.3 Finisher',
        event: 'IRONMAN 70.3 Goa, India',
        distance: '1.9 km Swim • 90 km Bike • 21.1 km Run',
        badge: 'IRONMAN 70.3',
        description:
          'Conquered coastal open-water conditions, rolling Goan terrain, and high humidity to cross the IRONMAN 70.3 finish line strong.',
      },
      {
        title: 'IRONMAN 70.3 Finisher',
        event: 'IRONMAN 70.3 Colombo, Sri Lanka',
        distance: '1.9 km Swim • 90 km Bike • 21.1 km Run',
        badge: 'International 70.3',
        description:
          'Represented Indian endurance athletes on the international stage in Colombo, executing disciplined swim-bike-run transitions.',
      },
    ],
    podiums: [
      {
        title: 'Gold Plus — 3rd Age Category',
        event: 'Nippani Rasai Marathon 25K',
        badge: 'Podium Finish',
        description:
          'Secured a Gold Plus podium finish placing 3rd in Age Category over a demanding 25 km endurance course.',
      },
      {
        title: '2nd Place — Age Category',
        event: 'Pargad Heritage Jungle Run',
        badge: 'Silver Podium',
        description:
          'Navigated rugged trail elevation and technical terrain to claim 2nd place in Age Category.',
      },
      {
        title: '2nd Place — Age Category',
        event: 'PARYAVARUN — 2nd Edition Marathon',
        badge: 'Silver Podium',
        description:
          'Earned 2nd place in Age Category through disciplined negative-split pacing.',
      },
    ],
    ultra: [
      {
        title: 'TATA Ultra 50K Finisher',
        event: 'TATA Ultra Marathon (50 Kilometers)',
        badge: 'Ultra Marathon',
        description:
          'Successfully completed the challenging 50 km ultra-distance hill marathon, pushing beyond standard marathon limits.',
      },
      {
        title: 'Full & Half Marathon Veteran',
        event: 'Multiple Regional & National Races',
        badge: 'Endurance Consistency',
        description:
          'Year-round dedication to long-distance running with numerous Full Marathons (42.2K) and Half Marathons (21.1K) completed.',
      },
    ],
    leadership: [
      {
        title: 'Triathlon & Endurance Coach',
        icon: Flame,
        description:
          'Mentoring and coaching aspiring athletes from their first 10K or Half Marathon all the way to IRONMAN 70.3 and Full IRONMAN 140.6 finish lines.',
      },
      {
        title: 'Official Sports Ambassador',
        icon: Award,
        description:
          'Representing major running and multisport events as a Sports Ambassador to inspire grassroots participation and fitness culture.',
      },
      {
        title: 'Experienced Official Race Pacer',
        icon: Timer,
        description:
          'Serving as an official bus pacer at distance events, providing steady splits, hydration reminders, and mental encouragement so fellow runners hit their target times.',
      },
    ],
  },
};
