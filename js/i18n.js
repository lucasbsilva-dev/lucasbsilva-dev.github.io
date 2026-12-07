/*
 * Textos do site em português (pt) e inglês (en).
 * No HTML, cada elemento traduzível aponta para uma chave daqui:
 *   data-i18n="chave"            → texto do elemento
 *   data-i18n-aria-label="chave" → atributo aria-label
 *   data-i18n-content="chave"    → atributo content (meta tags)
 * Toda chave precisa existir nos dois idiomas.
 */
window.I18N = {
  pt: {
    'meta.title': 'Lucas Barbosa — Desenvolvedor Back-end Java',
    'meta.description': 'Lucas Barbosa, desenvolvedor back-end Java e Spring Boot de Recife-PE, co-fundador e CTO da ASCEN. Projetos, habilidades e contato.',
    'meta.imageAlt': 'Lucas Barbosa — Desenvolvedor Back-end Java · Co-fundador e CTO da ASCEN',

    'a11y.skip': 'Pular para o conteúdo',
    'a11y.newtab': '(abre em nova aba)',

    'nav.label': 'Navegação principal',
    'nav.home': 'Lucas Barbosa, voltar ao início',
    'nav.menu': 'Abrir menu',
    'nav.menuClose': 'Fechar menu',
    'nav.about': 'Sobre',
    'nav.projects': 'Projetos',
    'nav.ai': 'IA',
    'nav.ads': 'Tráfego pago',
    'nav.skills': 'Habilidades',
    'nav.timeline': 'Trajetória',
    'nav.contact': 'Contato',

    'lang.label': 'Idioma',
    'lang.pt': 'Português',
    'lang.en': 'English',

    'hero.hello': 'Olá, eu sou',
    'hero.role': 'Desenvolvedor Back-end Java · Co-fundador e CTO da ASCEN',
    'hero.tagline': 'Construo sistemas que conectam tecnologia e crescimento de negócios.',
    'hero.cta.projects': 'Ver projetos',
    'hero.cta.contact': 'Fale comigo',

    'about.title': 'Sobre',
    'about.p1': 'Desenvolvedor back-end focado em Java e Spring Boot, de Recife-PE. Comecei com dois anos como estagiário de suporte de TI na Secretaria de Educação de Pernambuco, atendendo chamados do dia a dia: rede e IP, impressoras e manutenção das máquinas dos usuários. Foi ali que decidi ir para o desenvolvimento.',
    'about.p2': 'Hoje curso Análise e Desenvolvimento de Sistemas na UniFBV (conclusão em 2027) e sou co-fundador e CTO da ASCEN, agência de crescimento de Recife, onde cuido de toda a frente de tecnologia.',

    'projects.title': 'Projetos',
    'projects.highlights': 'Destaques',
    'projects.highlight': 'Destaque',
    'projects.stack': 'Tecnologias',
    'projects.tags': 'Temas',

    'p1.title': 'ASCEN Painel — CRM multi-cliente',
    'p1.badge': 'Repositório privado',
    'p1.desc': 'CRM que estou construindo para a ASCEN. Cada cliente tem sua própria conta, e a agência acompanha todas pelo mesmo painel.',
    'p1.h1': 'Atendimento de WhatsApp e Instagram dentro do Painel, integrado às APIs oficiais da Meta (WhatsApp Cloud API e Instagram API)',
    'p1.h2': 'Comentários em publicações viram leads automaticamente',
    'p1.h3': 'Automações de atendimento',
    'p1.h4': 'API de Conversões da Meta, devolvendo as vendas do CRM para otimizar as campanhas',
    'p1.h5': 'Deploy em VM na Oracle Cloud, com backup no Object Storage',

    'p2.title': 'Sovarais — ERP',
    'p2.desc': 'ERP para uma empresa que vende e instala varais: clientes, produtos, serviços, pedidos e usuários. Projeto em trio, em microserviços com arquitetura hexagonal. Sou responsável pelo back-end na camada BFF (Backend for Frontend), que adapta o formato das telas para o formato dos serviços.',
    'p2.h1': 'Antes de codar, escrevo o contrato da API em Markdown e valido com quem implementa o domínio. Foi assim que encontrei uma divergência entre o CPF gravado sem máscara no banco e a tela enviando com máscara, que quebraria todos os cadastros em produção.',

    'p3.title': 'Veri+ — 1º lugar no Hackathon Inova.aê 2026',
    'p3.badge': '1º lugar',
    'p3.desc': 'App de combate à desinformação para pessoas com deficiência visual em Pernambuco, criado em equipe no Hackathon Inova.aê 2026 (Recife, novembro de 2026), onde ficamos em 1º lugar. Fiz o MVP e participei do teste de usabilidade com um usuário cego de leitor de tela (TalkBack).',
    'p3.tag1': 'Acessibilidade',
    'p3.link': 'Ver MVP',

    'ai.title': 'Desenvolvimento com IA',
    'ai.intro': 'Uso agentes de IA no dia a dia, com o controle do meu lado:',
    'ai.i1': 'Escrevo as regras do projeto (arquitetura, padrões, o que pode e o que não pode) num arquivo de instruções que o agente segue',
    'ai.i2': 'O trabalho é dividido em etapas: uma branch e um pull request por etapa',
    'ai.i3': 'Leio o relatório de cada etapa, reviso o código e só então faço o merge',
    'ai.i4': 'Escrevo prompts completos e específicos, com contexto e critério de pronto',
    'ai.security': 'Também estou começando a estudar segurança aplicada a IA: as falhas que surgem quando sistemas passam a depender de modelos de linguagem.',

    'ads.title': 'Tráfego pago',
    'ads.intro': 'Além do código, faço gestão de tráfego pago em Meta Ads (Facebook e Instagram), com testes no TikTok Ads, para negócios no Brasil e em Portugal: e-commerce de produtos premium, investimento imobiliário e serviços locais.',
    'ads.i1': 'Campanhas de mensagem para o Direct e o WhatsApp, segmentadas por cidade',
    'ads.i2': 'Controle manual de público e orçamento, sem depender das automações do Advantage+',
    'ads.i3': 'Integração entre anúncio e CRM, para medir venda e não só clique',
    'ads.closing': 'É essa ponte entre marketing e tecnologia que levo para o ASCEN Painel.',

    'skills.title': 'Habilidades',
    'skills.backend': 'Back-end',
    'skills.frontend': 'Front-end',
    'skills.data': 'Dados e infra',
    'skills.integrations': 'Integrações',
    'skills.marketing': 'Marketing',
    'skills.rest': 'APIs REST',
    'skills.hexagonal': 'Arquitetura hexagonal',
    'skills.microservices': 'Microserviços',
    'skills.capi': 'API de Conversões da Meta',
    'skills.strategy': 'Estratégia de tráfego pago',

    'timeline.title': 'Formação e experiência',
    'timeline.t1.title': 'Análise e Desenvolvimento de Sistemas',
    'timeline.t1.period': 'conclusão em 2027',
    'timeline.t2.title': 'Co-fundador e CTO',
    'timeline.t2.period': 'atual',
    'timeline.t3.title': 'Estagiário de Suporte de TI',
    'timeline.t3.place': 'Secretaria de Educação de Pernambuco',
    'timeline.t3.period': '2 anos',

    'contact.title': 'Contato',
    'contact.email': 'E-mail',

    'footer.copy': '© 2026 Lucas Barbosa · Recife-PE',
    'footer.email': 'Enviar e-mail para Lucas Barbosa',
    'footer.linkedin': 'LinkedIn de Lucas Barbosa (abre em nova aba)',
    'footer.github': 'GitHub de Lucas Barbosa (abre em nova aba)'
  },

  en: {
    'meta.title': 'Lucas Barbosa — Java Back-end Developer',
    'meta.description': 'Lucas Barbosa, Java and Spring Boot back-end developer from Recife, Brazil, and co-founder & CTO of ASCEN. Projects, skills and contact.',
    'meta.imageAlt': 'Lucas Barbosa — Java Back-end Developer · Co-founder & CTO at ASCEN',

    'a11y.skip': 'Skip to content',
    'a11y.newtab': '(opens in a new tab)',

    'nav.label': 'Main navigation',
    'nav.home': 'Lucas Barbosa, back to top',
    'nav.menu': 'Open menu',
    'nav.menuClose': 'Close menu',
    'nav.about': 'About',
    'nav.projects': 'Projects',
    'nav.ai': 'AI',
    'nav.ads': 'Paid media',
    'nav.skills': 'Skills',
    'nav.timeline': 'Experience',
    'nav.contact': 'Contact',

    'lang.label': 'Language',
    'lang.pt': 'Português',
    'lang.en': 'English',

    'hero.hello': 'Hi, I’m',
    'hero.role': 'Java Back-end Developer · Co-founder & CTO at ASCEN',
    'hero.tagline': 'I build systems that bring technology and business growth together.',
    'hero.cta.projects': 'See my work',
    'hero.cta.contact': 'Get in touch',

    'about.title': 'About',
    'about.p1': 'I’m a back-end developer focused on Java and Spring Boot, based in Recife, Brazil. I started out with two years as an IT support intern at the Pernambuco State Department of Education, handling everyday tickets: networking and IP, printers, and maintaining staff computers. That’s where I decided to move into software development.',
    'about.p2': 'I’m currently studying Systems Analysis and Development at UniFBV (graduating in 2027), and I’m the co-founder and CTO of ASCEN, a growth agency in Recife, where I lead everything on the technology side.',

    'projects.title': 'Projects',
    'projects.highlights': 'Highlights',
    'projects.highlight': 'Highlight',
    'projects.stack': 'Tech stack',
    'projects.tags': 'Topics',

    'p1.title': 'ASCEN Painel — Multi-client CRM',
    'p1.badge': 'Private repository',
    'p1.desc': 'A CRM I’m building for ASCEN. Each client has its own account, and the agency follows all of them from a single dashboard.',
    'p1.h1': 'WhatsApp and Instagram messaging inside the dashboard, built on Meta’s official APIs (WhatsApp Cloud API and Instagram API)',
    'p1.h2': 'Comments on posts automatically become leads',
    'p1.h3': 'Customer service automations',
    'p1.h4': 'Meta Conversions API, sending CRM sales back to Meta to optimize campaigns',
    'p1.h5': 'Deployed on an Oracle Cloud VM, with backups in Object Storage',

    'p2.title': 'Sovarais — ERP',
    'p2.desc': 'An ERP for a company that sells and installs clotheslines: customers, products, services, orders and users. A three-person project built as microservices with hexagonal architecture. I own the back-end in the BFF (Backend for Frontend) layer, which translates what the screens need into what the services expect.',
    'p2.h1': 'Before writing code, I draft the API contract in Markdown and validate it with whoever implements the domain. That’s how I caught a mismatch between the CPF (Brazilian tax ID) stored unmasked in the database and the screen sending it masked — a bug that would have broken every sign-up in production.',

    'p3.title': 'Veri+ — 1st place at Hackathon Inova.aê 2026',
    'p3.badge': '1st place',
    'p3.desc': 'An app that fights misinformation for visually impaired people in Pernambuco, built as a team at Hackathon Inova.aê 2026 (Recife, November 2026), where we took 1st place. I built the MVP and took part in the usability test with a blind screen reader user (TalkBack).',
    'p3.tag1': 'Accessibility',
    'p3.link': 'View MVP',

    'ai.title': 'AI-assisted development',
    'ai.intro': 'I use AI agents every day, while keeping control on my side:',
    'ai.i1': 'I write the project rules (architecture, standards, what’s allowed and what isn’t) in an instructions file the agent follows',
    'ai.i2': 'Work is split into stages: one branch and one pull request per stage',
    'ai.i3': 'I read the report for each stage, review the code, and only then merge',
    'ai.i4': 'I write complete, specific prompts, with context and a clear definition of done',
    'ai.security': 'I’m also starting to study AI security: the flaws that emerge once systems come to depend on language models.',

    'ads.title': 'Paid media',
    'ads.intro': 'Beyond code, I manage paid media on Meta Ads (Facebook and Instagram), with tests on TikTok Ads, for businesses in Brazil and Portugal: premium-product e-commerce, real estate investment and local services.',
    'ads.i1': 'Messaging campaigns to Instagram Direct and WhatsApp, targeted by city',
    'ads.i2': 'Manual control of audience and budget, without relying on Advantage+ automations',
    'ads.i3': 'Ads connected to the CRM, to measure sales and not just clicks',
    'ads.closing': 'That bridge between marketing and technology is what I bring to ASCEN Painel.',

    'skills.title': 'Skills',
    'skills.backend': 'Back-end',
    'skills.frontend': 'Front-end',
    'skills.data': 'Data & infrastructure',
    'skills.integrations': 'Integrations',
    'skills.marketing': 'Marketing',
    'skills.rest': 'REST APIs',
    'skills.hexagonal': 'Hexagonal architecture',
    'skills.microservices': 'Microservices',
    'skills.capi': 'Meta Conversions API',
    'skills.strategy': 'Paid media strategy',

    'timeline.title': 'Education & experience',
    'timeline.t1.title': 'Systems Analysis and Development',
    'timeline.t1.period': 'graduating in 2027',
    'timeline.t2.title': 'Co-founder & CTO',
    'timeline.t2.period': 'present',
    'timeline.t3.title': 'IT Support Intern',
    'timeline.t3.place': 'Pernambuco State Department of Education',
    'timeline.t3.period': '2 years',

    'contact.title': 'Contact',
    'contact.email': 'Email',

    'footer.copy': '© 2026 Lucas Barbosa · Recife, Brazil',
    'footer.email': 'Email Lucas Barbosa',
    'footer.linkedin': 'Lucas Barbosa on LinkedIn (opens in a new tab)',
    'footer.github': 'Lucas Barbosa on GitHub (opens in a new tab)'
  }
};
