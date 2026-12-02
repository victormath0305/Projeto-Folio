import type { EditorialGuideData } from './editorialGuides';

type AdditionalGuideSlug =
  | 'objetivo-profissional-curriculo'
  | 'curriculo-jovem-aprendiz'
  | 'curriculo-para-estagio'
  | 'curriculo-ats'
  | 'erros-no-curriculo'
  | 'como-enviar-curriculo-email-whatsapp';

export const ADDITIONAL_EDITORIAL_GUIDES: Record<
  AdditionalGuideSlug,
  EditorialGuideData
> = {
  'objetivo-profissional-curriculo': {
    slug: 'objetivo-profissional-curriculo',
    issueNumber: 'CADERNO EDITORIAL N° 05 · REDAÇÃO DE OBJETIVO',
    kicker: 'GUIA PRÁTICO · 30 EXEMPLOS PRONTOS POR ÁREA',
    h1Title: 'Objetivo profissional no currículo:',
    h1Highlight: 'exemplos prontos por área.',
    lead: 'O objetivo profissional ocupa as primeiras linhas do seu currículo e define, em segundos, para qual vaga o recrutador deve encaminhar seu perfil. Veja a fórmula exata para escrever um objetivo direto e consulte modelos prontos para adaptar à sua realidade.',
    recommendedTemplateId: 'essencial',
    ctaLabel: 'Preencher meu objetivo no editor grátis',
    sections: [
      {
        index: '§ 01',
        heading: 'A fórmula de 2 frases que funciona em qualquer processo seletivo',
        paragraphs: [
          'Esqueça parágrafos longos cheios de adjetivos genéricos como “sou dinâmico, proativo e busco crescer junto com a empresa”. Recrutadores leem dezenas de currículos por hora e precisam identificar rapidamente três coisas: cargo ou área desejada, nível de experiência e principal entrega que você oferece.',
          'A estrutura mais eficiente combina: [Cargo/Área pretendida] + [Principal habilidade, ferramenta ou formação] + [Tipo de resultado ou apoio que você entrega à equipe]. Quando você escreve dessa forma, seu currículo passa a conversar diretamente com o título da vaga.',
        ],
        callout: {
          title: 'Regra Prática de Adaptação',
          text: 'Sempre que se candidatar a uma vaga específica, ajuste o nome do cargo no seu objetivo para corresponder exatamente à nomenclatura usada no anúncio (por exemplo, “Auxiliar Administrativo” em vez de “Área Geral”).',
        },
      },
      {
        index: '§ 02',
        heading: 'Exemplos para Administrativo, Atendimento, Vendas e Logística',
        paragraphs: [
          'Nas áreas operacionais e comerciais, clareza sobre rotinas dominadas, sistemas utilizados e foco no cliente faz toda a diferença na triagem inicial.',
        ],
        bullets: [
          {
            label: 'Auxiliar Administrativo',
            detail:
              '“Atuar como Auxiliar Administrativo, contribuindo com controle de planilhas em Excel, organização de documentos fiscais, atendimento a fornecedores e apoio às rotinas financeiras.”',
          },
          {
            label: 'Atendimento ao Cliente / Recepção',
            detail:
              '“Atuar como Recepcionista ou Assistente de Atendimento, oferecendo acolhimento ágil presencial e telefônico, agendamento em sistema e resolução organizada de demandas.”',
          },
          {
            label: 'Consultor de Vendas / Comercial',
            detail:
              '“Atuar na área Comercial como Consultor de Vendas, aplicando técnicas de prospecção consultiva, negociação e gestão de carteira em CRM para ampliar a conversão de clientes.”',
          },
          {
            label: 'Auxiliar de Logística / Estoque',
            detail:
              '“Atuar como Auxiliar de Logística, apoiando conferência de mercadorias, controle de inventário, emissão de notas fiscais e organização de expedição com foco em acuracidade.”',
          },
        ],
      },
      {
        index: '§ 03',
        heading: 'Exemplos para Tecnologia, Saúde, Financeiro e Liderança',
        paragraphs: [
          'Para funções técnicas, analíticas ou de gestão, cite tecnologias, certificações ou indicadores concretos que comprovem aderência imediata.',
        ],
        bullets: [
          {
            label: 'Desenvolvedor / Suporte de TI',
            detail:
              '“Atuar como Desenvolvedor Frontend Júnior, construindo interfaces responsivas em React e TypeScript com foco em performance, acessibilidade e código limpo.”',
          },
          {
            label: 'Analista Financeiro / Contábil',
            detail:
              '“Atuar como Analista Financeiro Pleno, conduzindo conciliação bancária, fluxo de caixa, contas a pagar/receber e relatórios gerenciais em ERP e Power BI.”',
          },
          {
            label: 'Técnico de Enfermagem / Saúde',
            detail:
              '“Atuar como Técnico de Enfermagem em ambiente hospitalar ou ambulatorial, assegurando assistência humanizada, administração segura de medicamentos e registro rigoroso em prontuário.”',
          },
          {
            label: 'Coordenação / Supervisão de Equipes',
            detail:
              '“Atuar como Coordenador de Operações, liderando equipes multidisciplinares na melhoria de processos, redução de retrabalho e acompanhamento de metas de SLA.”',
          },
        ],
      },
    ],
    comparisonTable: {
      caption: 'COMPARATIVO · OBJETIVO GENÉRICO VS. OBJETIVO ESPECÍFICO',
      leftHeader: 'Evite no Objetivo Profissional',
      rightHeader: 'Prefira no Objetivo Profissional',
      rows: [
        {
          left: '“À disposição da empresa para qualquer cargo disponível.”',
          right: '“Atuar como Auxiliar de Logística com foco em conferência e controle de estoque.”',
        },
        {
          left: '“Crescer profissionalmente e aprender coisas novas.”',
          right: '“Contribuir com atendimento ágil ao cliente, domínio de Excel e organização de rotinas.”',
        },
        {
          left: 'Um parágrafo de 8 linhas repetindo toda a vida escolar.',
          right: 'Duas frases objetivas (25 a 45 palavras) alinhadas ao cargo anunciado.',
        },
      ],
    },
    faqItems: [
      {
        question: 'Posso usar o mesmo objetivo profissional para todas as vagas?',
        answer:
          'Se as vagas forem para o mesmo cargo, sim. Mas se você se candidata a áreas diferentes (por exemplo, administrativo e vendas), crie duas versões rápidas do PDF ajustando apenas o objetivo antes de baixar.',
      },
      {
        question: 'Qual a diferença entre Objetivo Profissional e Resumo Profissional?',
        answer:
          'O Objetivo diz em 1 ou 2 frases para qual cargo você está se candidatando. O Resumo apresenta, em 3 a 4 linhas, sua trajetória, competências e resultados já alcançados.',
      },
    ],
  },

  'curriculo-jovem-aprendiz': {
    slug: 'curriculo-jovem-aprendiz',
    issueNumber: 'CADERNO EDITORIAL N° 06 · PROGRAMA DE APRENDIZAGEM',
    kicker: 'GUIA COMPLETO · JOVEM APRENDIZ (14 A 24 ANOS)',
    h1Title: 'Currículo para Jovem Aprendiz:',
    h1Highlight: 'estrutura ideal e exemplos.',
    lead: 'A Lei da Aprendizagem permite ingressar em grandes empresas com carteira assinada mesmo sem experiência anterior. Descubra exatamente o que colocar no currículo de Jovem Aprendiz para se destacar nas triagens de CIEE, Nube, Espro e portais corporativos.',
    recommendedTemplateId: 'essencial',
    recommendedFirstJobMode: true,
    ctaLabel: 'Montar currículo Jovem Aprendiz grátis',
    sections: [
      {
        index: '§ 01',
        heading: 'Informações indispensáveis no currículo de Jovem Aprendiz',
        paragraphs: [
          'Diferente de vagas sêniores, processos de aprendizagem têm requisitos legais claros: faixa etária (14 a 24 anos, sem limite máximo para pessoas com deficiência), vínculo escolar ou ensino médio concluído e compatibilidade de turno entre escola/faculdade e trabalho.',
          'Deixar o seu turno de estudo visível na seção de Formação (por exemplo: “Ensino Médio — 2º ano · Turno da Noite · Disponibilidade para trabalhar de manhã ou à tarde”) economiza tempo do recrutador e aumenta muito as chances de convocação para entrevista.',
        ],
        callout: {
          title: 'Dica para menores de 18 anos',
          text: 'Não é necessário colocar número de CPF, RG ou nome dos pais no currículo. Esses documentos só são solicitados pela empresa na etapa de contratação formal após a aprovação.',
        },
      },
      {
        index: '§ 02',
        heading: 'O que destacar quando você nunca trabalhou com carteira assinada',
        paragraphs: [
          'Programas de aprendizagem buscam comprometimento, facilidade de aprendizado e domínio básico de computador e comunicação. Organize seu currículo em uma única página A4 destacando:',
        ],
        bullets: [
          {
            label: 'Escolaridade e Desempenho Acadêmico',
            detail:
              'Informe o nome da escola ou instituição técnica, ano/série atual, turno e previsão de conclusão. Se participou de grêmio estudantil, olimpíadas de matemática ou feiras de ciências, vale mencionar em uma linha.',
          },
          {
            label: 'Cursos Livres e Informática Básica',
            detail:
              'Cursos gratuitos de Excel, Word, PowerPoint, digitação, atendimento ao público ou inglês básico (como os oferecidos por Fundação Bradesco, Senai, Sebrae ou Senac) têm grande peso para Jovem Aprendiz.',
          },
          {
            label: 'Habilidades Práticas e Voluntariado',
            detail:
              'Organização de eventos escolares, ajuda em comércio da família, projetos comunitários ou facilidade com ferramentas digitais demonstram responsabilidade real.',
          },
        ],
      },
      {
        index: '§ 03',
        heading: 'Erros que mais eliminam candidatos a Jovem Aprendiz',
        paragraphs: [
          'Os erros mais frequentes são usar e-mails informais (com apelidos), enviar foto de perfil de rede social com filtro, deixar telefone desatualizado ou entregar um documento com erros de português.',
          'Antes de enviar seu PDF, crie um e-mail simples com seu nome e sobrenome, confira se o número do WhatsApp tem DDD correto e peça para um amigo ou familiar revisar a ortografia.',
        ],
      },
    ],
    comparisonTable: {
      caption: 'ESTRUTURA RECOMENDADA · CURRÍCULO JOVEM APRENDIZ',
      leftHeader: 'O que evitar',
      rightHeader: 'O que incluir na folha A4',
      rows: [
        {
          left: 'Colocar CPF, RG, endereço completo com número da casa ou estado civil.',
          right: 'Nome completo, bairro/cidade, telefone com WhatsApp e e-mail profissional.',
        },
        {
          left: 'Deixar a seção de experiência em branco ou escrever “nunca trabalhei”.',
          right: 'Usar o Modo Primeiro Emprego do FOLIO e destacar Formação, Cursos e Habilidades.',
        },
        {
          left: 'Esquecer de informar o horário das aulas.',
          right: 'Indicar claramente o turno escolar e a disponibilidade para o programa de aprendizagem.',
        },
      ],
    },
    faqItems: [
      {
        question: 'Preciso colocar foto no currículo de Jovem Aprendiz?',
        answer:
          'Não é obrigatório e muitas empresas preferem currículos sem foto para evitar vieses. Só inclua fotografia se a vaga pedir explicitamente — e, nesse caso, use uma foto nítida, bem iluminada e com fundo neutro.',
      },
      {
        question: 'Quantas páginas deve ter um currículo de Jovem Aprendiz?',
        answer:
          'Sempre 1 única página A4. Um currículo conciso, bem diagramado e sem espaços vazios demonstra organização e foco.',
      },
    ],
  },

  'curriculo-para-estagio': {
    slug: 'curriculo-para-estagio',
    issueNumber: 'CADERNO EDITORIAL N° 07 · ESTÁGIO UNIVERSITÁRIO & TÉCNICO',
    kicker: 'GUIA PRÁTICO · ESTUDANTES DE GRADUAÇÃO E ENSINO TÉCNICO',
    h1Title: 'Currículo para estágio:',
    h1Highlight: 'como destacar faculdade e projetos.',
    lead: 'Conseguir um bom estágio depende de transformar sua vida acadêmica em evidência prática de competência. Veja como ordenar formação, semestre atual, iniciação científica, empresa júnior, projetos de disciplina e ferramentas técnicas em formato A4.',
    recommendedTemplateId: 'editorial',
    recommendedFirstJobMode: true,
    ctaLabel: 'Criar currículo de estágio grátis',
    sections: [
      {
        index: '§ 01',
        heading: 'Formação Acadêmica no topo: o detalhe que define a aprovação',
        paragraphs: [
          'Em processos de estágio, a primeira verificação do RH é se o estudante atende ao período mínimo e máximo exigido pela vaga (por exemplo, previsão de formatura entre 1 e 2 anos). Por isso, a Formação Acadêmica deve aparecer logo abaixo do Objetivo/Resumo.',
          'Inclua sempre: nome do curso, instituição, semestre/período atual, turno (matutino, noturno ou EAD) e mês/ano previsto para a conclusão.',
        ],
      },
      {
        index: '§ 02',
        heading: 'Como apresentar projetos acadêmicos, monitoria e empresa júnior',
        paragraphs: [
          'Mesmo sem um estágio anterior, você provavelmente já entregou trabalhos relevantes na faculdade ou curso técnico. O segredo é descrevê-los com foco em método e entrega, não apenas citando o nome da disciplina.',
        ],
        bullets: [
          {
            label: 'Projetos Práticos e Portfólio',
            detail:
              'Descreva o problema resolvido, as ferramentas utilizadas e o resultado (ex.: “Desenvolvimento de sistema web de controle de biblioteca em React e SQLite para disciplina de Engenharia de Software”).',
          },
          {
            label: 'Iniciação Científica, Monitoria e Extensão',
            detail:
              'Atividades de monitoria mostram domínio teórico e didática; iniciação científica evidencia pesquisa, leitura técnica e escrita estruturada.',
          },
          {
            label: 'Empresa Júnior, Atlética e Centros Acadêmicos',
            detail:
              'Experiência em gestão de projetos, finanças, eventos ou atendimento a clientes reais dentro da universidade conta pontos valiosos em entrevistas.',
          },
        ],
        callout: {
          title: 'Dica de Modelo no FOLIO',
          text: 'Para estágios em áreas criativas, administração, marketing ou produto, o modelo M·02 Editorial destaca muito bem projetos e habilidades. Para engenharia, TI e dados, experimente o M·05 Técnico.',
        },
      },
      {
        index: '§ 03',
        heading: 'Ferramentas, idiomas e disponibilidade de carga horária',
        paragraphs: [
          'Liste apenas ferramentas que você realmente consegue utilizar em um teste prático (Excel intermediário, Canva, AutoCAD, Python, SQL, Pacote Office, Figma). Evite barras de porcentagem arbitrárias como “Excel 80%” — prefira níveis objetivos como Básico, Intermediário ou Avançado.',
        ],
      },
    ],
    comparisonTable: {
      caption: 'COMO APRESENTAR EXPERIÊNCIA ACADÊMICA NO ESTÁGIO',
      leftHeader: 'Descrição vaga',
      rightHeader: 'Descrição orientada a valor',
      rows: [
        {
          left: '“Fiz trabalho de finanças na faculdade.”',
          right: '“Modelagem de fluxo de caixa e análise de viabilidade em Excel para estudo de caso de PME.”',
        },
        {
          left: '“Estudante de Engenharia.”',
          right: '“Bacharelado em Engenharia Civil · 6º semestre (Noturno) · Previsão: Dez/2028.”',
        },
        {
          left: '“Inglês 60%.”',
          right: '“Inglês — Intermediário (leitura de documentação técnica e comunicação escrita).”',
        },
      ],
    },
    faqItems: [
      {
        question: 'Devo colocar o Ensino Médio no currículo de estágio da faculdade?',
        answer:
          'Se você já está cursando ensino superior, o Ensino Médio só precisa aparecer caso tenha sido um curso Técnico integrado relevante para a vaga (como Técnico em Informática, Mecânica ou Administração).',
      },
      {
        question: 'Posso incluir link do LinkedIn ou GitHub no currículo de estágio?',
        answer:
          'Sim! Um perfil atualizado no LinkedIn ou repositórios organizados no GitHub/Behance funcionam como extensão imediata do seu currículo de 1 página.',
      },
    ],
  },

  'curriculo-ats': {
    slug: 'curriculo-ats',
    issueNumber: 'CADERNO EDITORIAL N° 08 · SISTEMAS DE TRIAGEM (ATS)',
    kicker: 'GUIA TÉCNICO · COMPATIBILIDADE COM GUPY, GREENHOUSE & WORKDAY',
    h1Title: 'Currículo compatível com ATS:',
    h1Highlight: 'como passar na triagem automática.',
    lead: 'Grandes empresas recebem centenas de candidaturas por vaga e utilizam sistemas ATS (Applicant Tracking Systems) para ler, indexar e organizar currículos. Entenda como esses sistemas leem o seu PDF e evite armadilhas visuais que tornam seu documento ilegível para o robô.',
    recommendedTemplateId: 'essencial',
    ctaLabel: 'Usar modelo M·01 Essencial (foco ATS)',
    sections: [
      {
        index: '§ 01',
        heading: 'O que é um sistema ATS e o que ele realmente faz',
        paragraphs: [
          'Um ATS (como Gupy, Kenoby, Greenhouse, Lever ou Workday) não “reprova sozinho por capricho”: ele extrai o texto do seu arquivo PDF para preencher a ficha do candidato e permitir que o recrutador filtre perfis por palavras-chave, cargo, cidade e competências.',
          'O problema acontece quando o candidato envia um currículo exportado como imagem (foto ou print), cheio de caixas de texto sobrepostas, ícones no lugar de palavras ou fontes decorativas ilegíveis. Nesses casos, o extrator de texto do ATS lê informações fora de ordem ou deixa campos em branco.',
        ],
        callout: {
          title: 'Teste Rápido de 5 Segundos',
          text: 'Abra seu PDF baixado, pressione Ctrl + A e Ctrl + C e cole em um bloco de notas. Se todo o texto aparecer legível, completo e na ordem correta — exatamente como nos PDFs vetoriais gerados pelo FOLIO — seu documento é amigável para sistemas ATS.',
        },
      },
      {
        index: '§ 02',
        heading: 'As 5 regras de ouro para máxima leitura em sistemas ATS',
        paragraphs: [
          'Seguir boas práticas de estrutura beneficia tanto a leitura automatizada quanto a leitura humana pelo recrutador logo na etapa seguinte:',
        ],
        bullets: [
          {
            label: '1. PDF com texto selecionável (nunca imagem achatada)',
            detail:
              'Todos os modelos do FOLIO exportam texto vetorial real em formato A4, sem transformar o currículo em foto.',
          },
          {
            label: '2. Títulos de seção convencionais',
            detail:
              'Use nomes padronizados que qualquer sistema reconhece: Experiência Profissional, Formação Acadêmica, Habilidades, Cursos e Idiomas — evitando títulos criativos demais como “Minha Jornada”.',
          },
          {
            label: '3. Palavras-chave reais da descrição da vaga',
            detail:
              'Leia os requisitos da vaga e utilize os termos exatos que correspondem à sua experiência real (por exemplo, escrever “Excel Avançado (PROCV e Tabela Dinâmica)” em vez de apenas “planilhas”).',
          },
          {
            label: '4. Layout limpo em coluna linear quando a triagem for rigorosa',
            detail:
              'Para portais corporativos mais antigos, o modelo M·01 Essencial do FOLIO oferece leitura linear de cima para baixo com altíssima previsibilidade.',
          },
          {
            label: '5. Datas claras e padronizadas',
            detail:
              'Use formatos consistentes como “Mar 2023 — Atual” ou “2021 — 2024” para que o sistema calcule corretamente seu tempo de experiência.',
          },
        ],
      },
    ],
    comparisonTable: {
      caption: 'DIAGNÓSTICO ATS · O QUE AJUDA VS. O QUE ATRAPALHA',
      leftHeader: 'Atrapalha a leitura por ATS',
      rightHeader: 'Favorece a leitura por ATS',
      rows: [
        {
          left: 'Currículo salvo como imagem JPG/PNG ou print de tela.',
          right: 'PDF vetorial A4 com texto 100% selecionável e pesquisável.',
        },
        {
          left: 'Gráficos de barras, estrelas ou porcentagens para habilidades.',
          right: 'Lista textual clara de competências e ferramentas reais.',
        },
        {
          left: 'Repetir palavras-chave escondidas em texto branco (prática penalizada).',
          right: 'Incluir termos técnicos reais naturalmente nas experiências e habilidades.',
        },
      ],
    },
    faqItems: [
      {
        question: 'PDF ou Word (.docx): qual é melhor para ATS?',
        answer:
          'Hoje praticamente todos os sistemas ATS modernos leem PDFs com texto selecionável perfeitamente — e o PDF tem a vantagem decisiva de preservar 100% da diagramação em qualquer computador ou celular do recrutador.',
      },
      {
        question: 'Qual modelo do FOLIO é mais indicado para sistemas ATS?',
        answer:
          'Todos os 5 modelos geram PDF vetorial selecionável, mas o M·01 Essencial (coluna linear única) é o mais recomendado para processos seletivos com triagem automatizada rigorosa.',
      },
    ],
  },

  'erros-no-curriculo': {
    slug: 'erros-no-curriculo',
    issueNumber: 'CADERNO EDITORIAL N° 09 · CHECKLIST DE REVISÃO',
    kicker: 'GUIA PRÁTICO · REVISÃO FINAL ANTES DE ENVIAR',
    h1Title: 'O que não colocar no currículo:',
    h1Highlight: 'erros que eliminam candidatos.',
    lead: 'Muitos bons profissionais perdem entrevistas por detalhes simples de formatação, excesso de dados pessoais ou falta de revisão. Use este checklist prático antes de baixar e enviar seu currículo em PDF.',
    recommendedTemplateId: 'classico',
    ctaLabel: 'Revisar e montar meu currículo limpo',
    sections: [
      {
        index: '§ 01',
        heading: 'Dados pessoais que você NÃO deve incluir (e por quê)',
        paragraphs: [
          'Por questões de privacidade (LGPD) e objetividade profissional, o cabeçalho do currículo deve conter apenas informações necessárias para contato e localização geral.',
          'Não inclua número de CPF, RG, título de eleitor, CNH (a menos que a vaga exija direção), estado civil, nome de filhos, religião ou endereço residencial completo com número de apartamento. Cidade e estado — ou bairro e cidade — são suficientes.',
        ],
      },
      {
        index: '§ 02',
        heading: 'Os 6 erros mais comuns de conteúdo e apresentação',
        paragraphs: [
          'Revise cada um dos pontos abaixo antes de anexar seu PDF em uma candidatura:',
        ],
        bullets: [
          {
            label: '1. Título “Curriculum Vitae” gigante no topo',
            detail:
              'O documento já é visualmente um currículo. O maior destaque no topo da folha deve ser sempre o seu Nome Completo.',
          },
          {
            label: '2. Erros de português e digitação',
            detail:
              'Leia o PDF pronto em voz alta. Pequenos deslizes como concordância ou nomes de empresas escritos errado passam impressão de desatenção.',
          },
          {
            label: '3. Parágrafos intermináveis sem marcadores',
            detail:
              'Blocos de texto de 10 linhas cansam a leitura rápida. Prefira frases curtas e diretas em tópicos, destacando ações e resultados.',
          },
          {
            label: '4. Pretensão salarial não solicitada',
            detail:
              'Só informe pretensão salarial se o anúncio pedir expressamente; caso contrário, guarde esse assunto para a etapa de entrevista.',
          },
          {
            label: '5. Nome de arquivo bagunçado',
            detail:
              'Nunca envie arquivos chamados “curriculo_final_v3_novo.pdf”. O FOLIO já nomeia automaticamente o download com seu nome sanitizado (ex.: curriculo-seu-nome.pdf).',
          },
          {
            label: '6. Informações falsas sobre idiomas ou ferramentas',
            detail:
              'Colocar “Inglês Fluente” quando o nível é intermediário costuma ser descoberto ainda na primeira ligação do recrutador.',
          },
        ],
      },
    ],
    comparisonTable: {
      caption: 'CHECKLIST RÁPIDO · ANTES DE ENVIAR O CURRÍCULO',
      leftHeader: 'Sinal de alerta',
      rightHeader: 'Padrão profissional',
      rows: [
        {
          left: 'Foto recortada de festa, selfie no espelho ou com baixa resolução.',
          right: 'Sem foto (padrão seguro) ou retrato profissional nítido com fundo neutro.',
        },
        {
          left: '3 páginas para quem tem menos de 5 anos de experiência.',
          right: '1 página para início/pleno e no máximo 2 páginas para carreiras extensas.',
        },
        {
          left: 'Contatos desatualizados ou e-mail com apelido informal.',
          right: 'Telefone ativo com WhatsApp, e-mail profissional e link do LinkedIn conferido.',
        },
      ],
    },
    faqItems: [
      {
        question: 'Devo colocar motivo da saída dos empregos anteriores no currículo?',
        answer:
          'Não. O currículo foca em responsabilidades e resultados. O motivo de saída de empregos anteriores deve ser explicado de forma breve e profissional apenas se perguntado durante a entrevista.',
      },
      {
        question: 'Preciso assinar e datar o final do currículo?',
        answer:
          'Não é mais necessário. Essa prática antiga ocupa espaço útil da folha A4 sem agregar valor ao processo seletivo.',
      },
    ],
  },

  'como-enviar-curriculo-email-whatsapp': {
    slug: 'como-enviar-curriculo-email-whatsapp',
    issueNumber: 'CADERNO EDITORIAL N° 10 · ENVIO & APRESENTAÇÃO',
    kicker: 'GUIA PRÁTICO · MODELOS DE E-MAIL E MENSAGEM NO WHATSAPP',
    h1Title: 'Como enviar currículo por e-mail',
    h1Highlight: 'e WhatsApp profissionalmente.',
    lead: 'Um ótimo currículo pode passar despercebido se for enviado em um e-mail sem assunto ou em uma mensagem solta no WhatsApp. Veja modelos prontos de apresentação para aumentar suas chances de resposta.',
    recommendedTemplateId: 'executivo',
    ctaLabel: 'Gerar meu currículo em PDF pronto para envio',
    sections: [
      {
        index: '§ 01',
        heading: 'Como enviar currículo por e-mail: assunto e corpo perfeitos',
        paragraphs: [
          'Muitos recrutadores filtram a caixa de entrada pelo campo Assunto. Deixe claro o nome da vaga e o seu nome completo — por exemplo: “Candidatura — Auxiliar Administrativo — Marina Costa”.',
          'No corpo do e-mail, escreva uma apresentação curta de 4 a 6 linhas: cumprimente de forma cordial, cite onde viu a vaga, destaque em 1 frase seu principal diferencial e informe que o currículo segue em anexo em PDF.',
        ],
        callout: {
          title: 'Modelo Pronto de E-mail',
          text: 'Assunto: Candidatura — [Nome da Vaga] — [Seu Nome]\n\nOlá, equipe de recrutamento,\n\nVenho me candidatar à vaga de [Nome da Vaga] divulgada em [Local]. Tenho experiência/formação em [Área ou Habilidade Principal] e acredito que posso contribuir diretamente com [Tipo de Entrega].\n\nSegue meu currículo em anexo em formato PDF. Fico à disposição para uma conversa.\n\nAtenciosamente,\n[Seu Nome] · [Seu Telefone/WhatsApp]',
        },
      },
      {
        index: '§ 02',
        heading: 'Como enviar currículo pelo WhatsApp sem parecer informal demais',
        paragraphs: [
          'Cada vez mais empresas e comércios recebem currículos diretamente pelo WhatsApp. Mesmo sendo um aplicativo rápido, mantenha educação, clareza e envie tudo em uma única mensagem organizada seguida do arquivo PDF:',
        ],
        bullets: [
          {
            label: 'Envie o arquivo em PDF (nunca foto do currículo)',
            detail:
              'Anexe o documento PDF baixado no FOLIO. Enviar print de tela ou foto torta do papel dificulta a leitura no celular do recrutador.',
          },
          {
            label: 'Respeite o horário comercial',
            detail:
              'Sempre que possível, envie a mensagem entre 8h e 18h em dias úteis, evitando mensagens de madrugada.',
          },
          {
            label: 'Modelo Pronto para WhatsApp',
            detail:
              '“Olá, bom dia! Vi a divulgação da vaga de [Nome da Vaga] e tenho grande interesse em participar do processo seletivo. Meu nome é [Seu Nome], atuo/estudo na área de [Área] e envio meu currículo em PDF logo abaixo. Muito obrigado pela atenção!”',
          },
        ],
      },
    ],
    comparisonTable: {
      caption: 'BOAS PRÁTICAS NO ENVIO DIGITAL DO CURRÍCULO',
      leftHeader: 'Evite ao enviar',
      rightHeader: 'Faça sempre',
      rows: [
        {
          left: 'Enviar e-mail em branco só com o anexo e sem assunto.',
          right: 'Preencher assunto com vaga + nome e breve apresentação no corpo.',
        },
        {
          left: 'Enviar vários áudios longos no WhatsApp da empresa.',
          right: 'Uma mensagem de texto curta, educada e o currículo em PDF.',
        },
        {
          left: 'Mandar currículo em cópia aberta (CC) para 20 empresas ao mesmo tempo.',
          right: 'Enviar um e-mail individual para cada empresa/vaga.',
        },
      ],
    },
    faqItems: [
      {
        question: 'Quanto tempo devo esperar antes de fazer um acompanhamento (follow-up)?',
        answer:
          'Se não houver prazo informado no anúncio, aguarde de 5 a 7 dias úteis antes de enviar uma mensagem curta e educada perguntando sobre o andamento do processo.',
      },
      {
        question: 'O PDF gerado no FOLIO funciona bem para enviar pelo WhatsApp?',
        answer:
          'Sim. O arquivo é leve (normalmente abaixo de 100 KB sem foto), abre instantaneamente em qualquer celular e preserva exatamente o layout A4 para leitura e impressão.',
      },
    ],
  },
};
