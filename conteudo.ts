// Todo o texto do site fica aqui. Para trocar um texto, um case ou um contato,
// edite só este arquivo.

export const PERFIL = {
  marca: 'Anderson Projetos',
  nome: 'Anderson Sousa',
  cidade: 'Limoeiro do Norte – CE',
  regiao: 'Limoeiro do Norte e região do Vale do Jaguaribe',
  whatsapp: '5588994607524',
  // Preencha quando quiser mostrar no site (deixe vazio para esconder)
  instagram: 'https://www.instagram.com/anderson_johnnys/',
  email: 'contato@andersonprojetos.com.br',
  site: 'https://andersonprojetos.com.br',
};

// ID do Pixel da Meta (Gerenciador de Eventos). Vazio = Pixel desligado.
export const META_PIXEL_ID = '2408761562936117';

export const MENSAGEM_WHATSAPP = 'Olá, Anderson! Vi seu site e quero conversar sobre um projeto para a minha empresa.';

export function linkWhatsApp(mensagem = MENSAGEM_WHATSAPP): string {
  return `https://wa.me/${PERFIL.whatsapp}?text=${encodeURIComponent(mensagem)}`;
}

export const SERVICOS = [
  {
    id: 'sites',
    titulo: 'Sites profissionais',
    texto: 'Site rápido, bonito no celular e pronto para aparecer no Google, com botão de WhatsApp para o cliente chamar na hora.',
    exemplos: ['Site institucional', 'Página de vendas para anúncios', 'Catálogo de serviços'],
  },
  {
    id: 'sistemas',
    titulo: 'Sistemas sob medida',
    texto: 'Sistemas web feitos para o jeito que a sua empresa trabalha: agendamentos, cadastros, controle de pedidos, área do cliente e mais.',
    exemplos: ['Agenda e atendimento', 'Controle interno', 'Área do cliente com login'],
  },
  {
    id: 'appsheet',
    titulo: 'Apps para a equipe (AppSheet)',
    texto: 'Transformo suas planilhas em um app no celular da equipe: registrar visitas, vendas, estoque ou checklists sem papel.',
    exemplos: ['Registro de visitas', 'Checklist de serviço', 'Controle de estoque'],
  },
  {
    id: 'automacoes',
    titulo: 'Automações (Apps Script e WhatsApp)',
    texto: 'Tarefas repetitivas rodando sozinhas: planilhas que se atualizam, relatórios por e-mail e mensagens automáticas no WhatsApp.',
    exemplos: ['Relatórios automáticos', 'Lembretes no WhatsApp', 'Integração entre planilhas'],
  },
  {
    id: 'powerbi',
    titulo: 'Dashboards no Power BI',
    texto: 'Os números da empresa em um painel claro: vendas, financeiro, metas e indicadores atualizados para decidir com segurança.',
    exemplos: ['Painel de vendas', 'Financeiro', 'Indicadores da equipe'],
  },
];

export type Case = {
  id: string;
  publicar: boolean;      // false = não aparece no site
  nome: string;
  tipo: string;
  resumo: string;
  problema: string;
  solucao: string;
  resultados: string[];
  ferramentas: string[];
  imagem?: string;        // arquivo em /public/cases
  telas?: Tela[];         // várias telas: vira um carrossel no lugar da imagem
  link?: string;
};

// Uma tela do carrossel: imagem 1200x750 em /public/cases e uma legenda curta.
export type Tela = { src: string; legenda: string };

export const CASES: Case[] = [
  {
    id: 'tivla',
    publicar: true,
    nome: 'Tivla',
    tipo: 'Sistema para clínicas de estética (SaaS)',
    resumo: 'Sistema completo de agenda e gestão, criado do zero e em uso por clínicas da região.',
    problema: 'Clínicas perdiam tempo confirmando horários um por um no WhatsApp, sofriam com faltas e guardavam fichas em papel.',
    solucao: 'Um sistema web com agenda da equipe, confirmação automática pelo WhatsApp (a cliente responde 1 ou 2), lembretes, ficha de anamnese online, prontuário com mapa facial, financeiro e estoque.',
    resultados: ['Confirmação de horários automática', 'Prontuário digital, sem papel', 'Lembretes e pesquisa de satisfação pelo WhatsApp'],
    ferramentas: ['Next.js', 'Supabase', 'Vercel', 'WhatsApp'],
    imagem: '/cases/tivla.webp',
    link: 'https://tivla.com.br',
  },
  {
    id: 'ramos',
    publicar: true,
    nome: 'Ramos Renováveis',
    tipo: 'Sistema de gestão de manutenção eólica',
    resumo: 'Plataforma web feita do zero para uma empresa que faz manutenção de cubículos para parques eólicos em vários estados.',
    problema: 'Não havia controle nenhum, nem planilha. Saber onde estava cada equipamento, em que etapa do serviço e o que já tinha sido feito dependia da memória da equipe.',
    solucao: 'Um sistema para todo o ciclo de manutenção: recebimento com fotos da coleta, prontuário de cada equipamento com código MR, ordens de serviço, checklists por etapa definidos pela própria empresa, etiquetas com QR Code, relatórios e laudos automáticos e acessos diferentes para gestores, técnicos e motoristas. Os clientes da Ramos acompanham tudo por um portal exclusivo, com etapa de cada equipamento, indicadores, fotos, histórico e laudos para baixar.',
    resultados: ['Operação 100% digital e rastreável', 'Gestão vê o andamento de tudo em tempo real', 'Clientes se informam sozinhos pelo portal'],
    ferramentas: ['Next.js', 'React', 'TypeScript', 'Supabase', 'Tailwind CSS'],
  },
  {
    id: 'sigmq',
    publicar: true,
    nome: 'SIGMQ',
    tipo: 'Site para consultoria em gestão da qualidade',
    resumo: 'Site para uma consultoria do Vale do Jaguaribe que prepara empresas e serviços de saúde para certificações como ONA e ISO 9001.',
    problema: 'Explicar um serviço técnico, cheio de siglas (ONA, ISO, PDCA, indicadores), para donos de empresas e gestores de saúde, e passar confiança para a pessoa pedir um diagnóstico.',
    solucao: 'Um site que mostra o antes e depois da consultoria, as soluções em três pilares, a metodologia em 5 etapas, o plano de trabalho com prazos e entregas, as certificações explicadas em linguagem simples, a equipe e um formulário que envia o pedido de diagnóstico direto pelo WhatsApp. Acompanha um cartão digital com QR Code.',
    resultados: ['Serviço técnico explicado de forma clara', 'Pedido de diagnóstico direto pelo WhatsApp', 'Cartão digital com QR Code'],
    ferramentas: ['HTML', 'CSS', 'JavaScript', 'Vercel', 'WhatsApp'],
    telas: [
      { src: '/cases/sigmq-1.webp', legenda: 'Página inicial' },
      { src: '/cases/sigmq-2.webp', legenda: 'O antes e depois da consultoria' },
      { src: '/cases/sigmq-3.webp', legenda: 'Soluções em três pilares' },
      { src: '/cases/sigmq-4.webp', legenda: 'Metodologia em 5 etapas' },
      { src: '/cases/sigmq-5.webp', legenda: 'Certificações explicadas' },
      { src: '/cases/sigmq-6.webp', legenda: 'Contato e pedido de diagnóstico pelo WhatsApp' },
    ],
    link: 'https://site-sigmq.vercel.app',
  },
  {
    id: 'fono',
    publicar: true,
    nome: 'Fátima Pessoa',
    tipo: 'Site profissional para fonoaudióloga',
    resumo: 'Site para uma fonoaudióloga especialista em Fonoaudiologia Neurofuncional, com atendimento em Fortaleza e Limoeiro do Norte.',
    problema: 'Apresentar uma especialidade técnica, que vai do atraso de fala na infância à cirurgia com o paciente acordado, de um jeito que pais, familiares e pacientes entendam e se sintam seguros para agendar.',
    solucao: 'Site com as áreas de atendimento para crianças e adultos explicadas em linguagem simples, um guia de sinais para saber quando procurar uma fonoaudióloga, uma seção sobre cirurgia com o paciente acordado, formação, cursos, dúvidas frequentes e agendamento direto pelo WhatsApp.',
    resultados: ['Especialidade explicada em linguagem simples', 'Guia de sinais para crianças e adultos', 'Agendamento direto pelo WhatsApp'],
    ferramentas: ['Astro', 'Netlify', 'WhatsApp'],
    telas: [
      { src: '/cases/fono-1.webp', legenda: 'Página inicial' },
      { src: '/cases/fono-2.webp', legenda: 'Áreas de atendimento para crianças e adultos' },
      { src: '/cases/fono-3.webp', legenda: 'Guia de sinais: quando procurar uma fono' },
      { src: '/cases/fono-4.webp', legenda: 'Cirurgia com o paciente acordado' },
      { src: '/cases/fono-5.webp', legenda: 'Formação e experiência' },
      { src: '/cases/fono-6.webp', legenda: 'Cursos e mentoria para profissionais' },
    ],
    link: 'https://fonofatimapessoa.com.br',
  },
];

// Sites de demonstração: exemplos por segmento, com profissional e contatos fictícios.
// Ficam separados dos projetos reais (CASES). Para incluir outro, copie um bloco da lista.
export type SiteDemonstracao = {
  id: string;
  publicar: boolean;      // false = não aparece no site
  segmento: string;
  resumo: string;
  recursos: string[];
  telas: Tela[];
  link: string;
};

export const SITES_DEMONSTRACAO: SiteDemonstracao[] = [
  {
    id: 'odontologia-estetica',
    publicar: true,
    segmento: 'Odontologia Estética',
    resumo: 'Um site que começa pela dúvida do paciente, explica cada tratamento em linguagem simples e mostra como funciona o atendimento, até o agendamento pelo WhatsApp.',
    recursos: [
      'O paciente escolhe a dúvida e vê a explicação',
      'Página própria para cada tratamento',
      'Comparador entre resina e cerâmica',
      'Etapas do atendimento e fotos do consultório',
      'Página de links para a bio do Instagram',
      'Cartão digital com QR Code',
    ],
    telas: [
      { src: '/cases/demo-odontologia-1.webp', legenda: 'Página inicial' },
      { src: '/cases/demo-odontologia-2.webp', legenda: 'O paciente começa pela dúvida' },
      { src: '/cases/demo-odontologia-3.webp', legenda: 'Tratamentos em linguagem simples' },
      { src: '/cases/demo-odontologia-4.webp', legenda: 'Resina e cerâmica, lado a lado' },
      { src: '/cases/demo-odontologia-5.webp', legenda: 'Cada etapa antes de decidir' },
      { src: '/cases/demo-odontologia-6.webp', legenda: 'Fotos do consultório' },
    ],
    link: 'https://template-padrao-ouro.vercel.app/previa-odontologia-estetica',
  },
];

export const FERRAMENTAS = ['Next.js', 'React', 'Supabase', 'Vercel', 'Netlify', 'Power BI', 'AppSheet', 'Google Apps Script', 'Make', 'WhatsApp'];

export const PASSOS = [
  { titulo: 'Conversa', texto: 'Você me conta o que precisa. Eu entendo a rotina da empresa e onde está o problema.' },
  { titulo: 'Proposta', texto: 'Mando por escrito o que vou fazer, o prazo e o valor. Sem surpresa depois.' },
  { titulo: 'Desenvolvimento', texto: 'Você acompanha o projeto com prévias e pede ajustes no caminho.' },
  { titulo: 'Entrega e suporte', texto: 'Publico, ensino a usar e continuo por perto para ajustes e melhorias.' },
];

export const SOBRE = {
  paragrafos: [
    'Sou o Anderson Sousa, formado em Física pela Universidade Estadual do Ceará (UECE) e técnico em Meio Ambiente.',
    'Trabalho no Hospital Regional do Vale do Jaguaribe (HRVJ/ISGH). Comecei como auxiliar administrativo e hoje sou assistente administrativo do Núcleo de Qualidade e Segurança do Paciente (NUGESP), uma área em que processo bem feito, registro organizado e indicador confiável fazem diferença todos os dias.',
    'Também iniciei a graduação tecnológica em Ciência de Dados. Uno essa base analítica ao desenvolvimento web e à automação para criar sistemas que resolvem problemas reais, como o Tivla, usado por clínicas da região, e a plataforma de manutenção da Ramos Renováveis.',
    'Atendo presencialmente em Limoeiro do Norte e região, e a distância em todo o Brasil.',
  ],
  foto: '/anderson.webp',
};

export const DUVIDAS = [
  { p: 'Você atende só em Limoeiro do Norte?', r: 'Atendo presencialmente em Limoeiro do Norte e região, e a distância em qualquer cidade. As conversas e as entregas podem ser todas on-line.' },
  { p: 'Quanto custa um projeto?', r: 'O site completo tem preço único: R$ 600 de criação + R$ 60 por mês. Veja tudo o que inclui em andersonprojetos.com.br/planos. Sistemas e automações dependem do que a empresa precisa: depois de uma conversa rápida, mando uma proposta por escrito com o valor fechado, sem compromisso.' },
  { p: 'Quanto tempo leva?', r: 'Um site fica pronto em até 10 dias úteis; com animação sob medida, o prazo vem na proposta. Sistemas e automações dependem do tamanho, e o prazo vem na proposta.' },
  { p: 'Depois de pronto, quem cuida?', r: 'Eu continuo dando suporte. Ajustes, melhorias e hospedagem podem ser combinados em um plano mensal.' },
  { p: 'Preciso entender de tecnologia?', r: 'Não. Eu explico tudo de forma simples e ensino sua equipe a usar.' },
];

// Faixa de impacto depois da primeira tela: frases que aparecem ao rolar (com os cartões das ferramentas) e números.
export const MANIFESTO = {
  // Cada item é uma linha que aparece ao rolar; o que está entre *asteriscos* fica em destaque.
  linhas: ['Seu cliente decide em poucos segundos', 'se *confia* na sua empresa.', 'Um site bonito, rápido e organizado', 'faz essa decisão *a seu favor*.'],
  numeros: [
    { valor: CASES.filter((c) => c.publicar).length, sufixo: '', texto: 'projetos reais em uso' },
    { valor: 10, sufixo: '', texto: 'dias úteis para o site ficar pronto' },
    { valor: 6, sufixo: 'x', texto: 'para pagar no Pix' },
  ],
};

// Oferta "Da planilha ao sistema": seção na página inicial e assunto do atendente virtual.
export const PLANILHA_SISTEMA = {
  titulo: 'Sua empresa vive de planilha? Eu transformo em um sistema.',
  texto: 'Você continua com a sua planilha do Google, mas ganha um sistema organizado por cima dela: tudo o que é salvo no sistema aparece na planilha. Roda na sua própria conta Google, sem mensalidade de servidor.',
  vantagens: ['Painel com os números do dia', 'Cadastro por formulário, sem bagunça', 'Busca e filtros em segundos', 'Aviso ao cliente pelo WhatsApp', 'Funciona no computador e no celular', 'Os dados continuam no seu Google Drive'],
  exemplos: 'ordens de serviço, vendas e estoque, clientes e fiado, agenda, controles internos e indicadores',
  excel: 'Usa Excel? Eu passo a sua planilha para o Google Planilhas.',
  mensagem: 'Olá, Anderson! Vi no site o serviço de transformar planilha em sistema e quero organizar a minha.',
  telas: [
    { src: '/cases/planilha-1.webp', legenda: 'Antes: a planilha de sempre, cada um anota de um jeito' },
    { src: '/cases/planilha-2.webp', legenda: 'Depois: painel com os números do dia' },
    { src: '/cases/planilha-3.webp', legenda: 'Ordens com busca e filtros' },
    { src: '/cases/planilha-4.webp', legenda: 'Cada ordem: situação, pagamento e aviso no WhatsApp' },
    { src: '/cases/planilha-5.webp', legenda: 'Nova ordem num formulário simples' },
    { src: '/cases/planilha-6.webp', legenda: 'E a planilha continua lá, organizada' },
  ] as Tela[],
};

// Demonstração ao vivo do sistema de ordens de serviço (Google Apps Script), em /demonstracao.
export const DEMONSTRACAO = {
  url: 'https://script.google.com/macros/s/AKfycbxEZZY2D3KUdqa-iDOCo2GPeSSLZ5Y5B8tQQYTGG3m0_KekA27XKDlrh1AjuO5ExpEL/exec',
  titulo: 'Sistema de ordens de serviço',
  mensagem: 'Olá, Anderson! Testei a demonstração do sistema de ordens de serviço e quero um sistema assim para a minha empresa.',
};

// Atendente virtual (chat com IA no canto do site). Ele responde usando as listas acima
// (serviços, projetos, passos e dúvidas) e o que estiver aqui.
export const ATENDENTE = {
  ligado: true,
  // Modelo do Claude: 'claude-opus-5-5' (o mais capaz) ou 'claude-haiku-5-5' (bem mais barato).
  modelo: 'claude-opus-5-5',
  // Sites: o atendente apresenta o site completo (SITE_COMPLETO, mais abaixo). Aqui só a forma de pagamento.
  pagamento: 'A criação do site pode ser parcelada em até 6x no Pix; por enquanto não aceito cartão.',
  saudacao: 'Olá! Sou o atendente virtual da Anderson Projetos. Posso tirar suas dúvidas sobre sites, sistemas e automações. Como posso ajudar?',
  sugestoes: ['Quanto custa um site?', 'Quais projetos você já fez?', 'Como funciona o processo?'],
};

// Site completo, preço único (página /planos). O mesmo preço fica na plataforma de sites
// (template-padrao-ouro: PRECO_UNICO em src/lib/planos.ts); mude lá e aqui juntos.
export const SITE_COMPLETO = {
  construcao: 'R$ 600',
  mensal: 'R$ 60',
  resumo: 'Um modelo só, com tudo incluso. Eu monto com você o que faz sentido para o seu negócio, pelo mesmo preço.',
  mensagem: 'Olá, Anderson! Vi a página de preço e quero o site completo.',
  exemplo: 'https://template-padrao-ouro.vercel.app/sites/modelo-solar-avancado',
  destaques: [
    'Domínio próprio incluso na mensalidade, registrado no seu nome',
    'Hospedagem, cadeado de segurança (HTTPS) e atualizações',
    'Até 6 páginas, com quantas seções precisar',
    'Funciona no celular, no tablet e no computador',
    'WhatsApp com mensagem pronta em todos os botões',
    'Cartão digital com QR Code',
    'Preparado para o Google',
    'Até 3 ajustes por mês',
  ],
};

// Tudo o que o site completo pode ter, por grupo.
export const SITE_RECURSOS: { grupo: string; itens: string[] }[] = [
  {
    grupo: 'Visual',
    itens: [
      '6 estilos: Clássico, Acolhedor, Elegante, Moderno, Editorial e Técnico',
      'Paleta de cores pronta, as cores da sua logo ou criadas para a sua marca',
      'Fundo claro ou escuro, escolha da fonte e do formato dos cantos',
    ],
  },
  {
    grupo: 'Efeitos e movimento',
    itens: [
      'Seções que aparecem suavemente ao rolar',
      'Títulos palavra por palavra e fotos que se abrem',
      'Fotos passando no topo, vídeo com botão ▶ ou vídeo de fundo',
      'Foto em tela cheia com profundidade',
      'Faixa de texto correndo',
      'Animação que conta a história conforme a rolagem',
      'Objeto em movimento e painéis que se empilham',
    ],
  },
  {
    grupo: 'Seções',
    itens: [
      'Sobre, serviços, como funciona e dúvidas',
      'Galeria de fotos, em grade ou mosaico',
      'Depoimentos em movimento e nota do Google',
      'Antes e depois de arrastar',
      'Números em destaque, selo de garantia e lista "você se identifica?"',
      'Tabela de preços, vitrine de produtos ou cardápio',
    ],
  },
  {
    grupo: 'Funções',
    itens: [
      'Botão flutuante do WhatsApp e mapa',
      'Formulário com contato salvo e aviso por e-mail',
      'Selo "Aberto agora" e barra fixa de botões no celular',
      'Barra no topo com aviso, telefone, endereço e horário',
      'Simulador ou calculadora',
      'Pedido pelo WhatsApp com carrinho e planos de assinatura',
      'Pixel da Meta, Google Analytics, Google Ads e Tag Manager',
      'Vídeo do site rolando para Reels e Status',
    ],
  },
];

// Página para o cliente escolher cores, fonte e cantos (fica na plataforma de sites).
export const PALETAS_URL = 'https://template-padrao-ouro.vercel.app/paletas';

export const SITE_DUVIDAS = [
  { p: 'O preço muda conforme o meu negócio?', r: 'Não. São R$ 600 de criação + R$ 60 por mês para qualquer segmento.' },
  { p: 'Meu site vai ter tudo isso?', r: 'Vai ter o que ajuda o seu cliente a entender e chamar você. Eu indico os recursos que fazem sentido para o seu negócio, e o preço não muda.' },
  { p: 'Quanto tempo leva?', r: 'Até 10 dias úteis. Se o site tiver animação sob medida, o prazo vem na proposta.' },
  { p: 'Como é o pagamento?', r: 'A criação pode ser parcelada no Pix. A mensalidade cobre domínio, hospedagem, segurança e os ajustes do mês.' },
  { p: 'Eu escolho as cores e a fonte?', r: 'Sim. Pode usar uma combinação pronta, as cores da sua logo ou uma paleta criada para a sua marca.' },
  { p: 'Se eu cancelar, perco o domínio?', r: 'Não. O domínio é registrado no seu nome: ele continua seu e eu passo o acesso.' },
];
