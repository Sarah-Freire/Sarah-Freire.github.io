// Todo o conteúdo do site fica aqui, em português (pt) e inglês (en).
// index.html e main.js não precisam ser alterados para trocar textos ou casos.
// Campos vazios ("") não aparecem no site. Use *asteriscos* para destacar uma palavra.

window.PORTFOLIO = {
  // Dados que não mudam com o idioma.
  comum: {
    nome: "Sarah Freire",
    nomeCompleto: "Sarah Peixoto Rodrigues Freire",
    foto: "foto-sarah.jpg",
    links: {
      linkedin: "https://www.linkedin.com/in/sarah-freiree/",
      github: "https://github.com/Sarah-Freire",
      email: "", // ex.: "voce@exemplo.com" (fica visível publicamente)
      cv: "", // ex.: "cv-sarah-freire.pdf" (coloque o PDF na mesma pasta)
    },
    credenciais: ["MIT", "Hospital Israelita Albert Einstein", "ISARIC · Oxford", "IESE Business School", "CNPEM", "ICN2 · Barcelona"],
    // Projetos com código aberto no GitHub (seção "Projetos"). Textos em pt e en.
    // Etiquetas podem ser um texto único ou ["português", "inglês"].
    projetos: [
      {
        repo: "csbl-br/pefes", ano: "2026",
        tags: ["LLM", ["Engenharia de prompts", "Prompt engineering"], ["Avaliação de LLMs", "LLM evaluation"], "SINAN", "SIVEP"],
        pt: { titulo: "PEFES: LLMs restritos aos dados do SUS", texto: "Framework em JSON que transforma perguntas em linguagem natural em scripts de análise das bases SINAN e SIVEP, limitando o LLM ao dicionário de dados oficial. Publicado na Public Health (Elsevier).", autoria: "2ª autora · metodologia e validação" },
        en: { titulo: "PEFES: LLMs grounded in Brazilian public health data", texto: "A JSON framework that turns natural language questions into analysis scripts for the SINAN and SIVEP databases, restricting the LLM to the official data dictionary. Published in Public Health (Elsevier).", autoria: "Second author · methodology and validation" },
      },
      {
        repo: "Sarah-Freire/GP-comparative-analysis", ano: "2024",
        tags: ["Python", "GPyTorch", "Pyro", "Optuna", "SHAP", "CodeCarbon"],
        pt: { titulo: "IA para cardiopatia com pegada de carbono", texto: "Pipeline em seis etapas: análise exploratória, três implementações de Processos Gaussianos, otimização com Optuna, 16 modelos alternativos, SHAP e medição de emissões.", autoria: "Líder do projeto, com Alice V. K. Ferreira" },
        en: { titulo: "Heart disease AI with a carbon footprint", texto: "Six-stage pipeline: exploratory analysis, three Gaussian Process implementations, Optuna tuning, 16 alternative models, SHAP and emissions tracking.", autoria: "Project lead, with Alice V. K. Ferreira" },
      },
      {
        repo: "Sarah-Freire/NLP_perovskites", ano: "2024",
        tags: ["NLP", "spaCy", "NLTK", "pandas"],
        pt: { titulo: "NLP para mapear a síntese de perovskitas", texto: "Extração de compostos químicos de resumos de artigos de 2023 com spaCy e NLTK, seguida de análise estatística dos compostos mais usados na síntese de perovskitas.", autoria: "Equipe de 4 pessoas" },
        en: { titulo: "NLP to map perovskite synthesis", texto: "Extracted chemical compounds from 2023 paper abstracts with spaCy and NLTK, then analyzed which compounds are most used in perovskite synthesis.", autoria: "Team of 4" },
      },
      {
        repo: "Sarah-Freire/Trabalho-RNAG", ano: "2023",
        tags: [["Algoritmos genéticos", "Genetic algorithms"], ["Otimização", "Optimization"], "pandas"],
        pt: { titulo: "Nutrella: dietas por algoritmo genético", texto: "Monta dietas com alimentos brasileiros, maximizando o valor nutricional dentro do limite calórico calculado pela equação de Harris-Benedict.", autoria: "Equipe de 4 pessoas" },
        en: { titulo: "Nutrella: diets by genetic algorithm", texto: "Builds diets from Brazilian foods, maximizing nutritional value within the calorie limit given by the Harris-Benedict equation.", autoria: "Team of 4" },
      },
      {
        repo: "Sarah-Freire/Estudo-do-diabetes", ano: "2022",
        tags: ["scikit-learn", ["Regressão", "Regression"], "Clustering", "PCA"],
        pt: { titulo: "Diabetes na América do Sul", texto: "Regressão, PCA e clustering para estudar a prevalência de diabetes no Brasil, no Chile e na Argentina com dados do Banco Mundial e da FAO.", autoria: "Equipe de 4 pessoas" },
        en: { titulo: "Diabetes in South America", texto: "Regression, PCA and clustering to study diabetes prevalence in Brazil, Chile and Argentina using World Bank and FAO data.", autoria: "Team of 4" },
      },
      {
        repo: "Sarah-Freire/Redes-Neurais-e-Algoritmos-Geneticos", ano: "2023",
        tags: ["Python", ["Redes neurais", "Neural networks"], "DEAP"],
        pt: { titulo: "Redes neurais do zero", texto: "Rede neural com grafo computacional e retropropagação implementados à mão, e experimentos com algoritmos genéticos, como o problema do caixeiro viajante.", autoria: "Individual" },
        en: { titulo: "Neural networks from scratch", texto: "A neural network with a hand-built computational graph and backpropagation, plus genetic algorithm experiments such as the traveling salesman problem.", autoria: "Individual" },
      },
    ],
    // Dados reais do TCC (execuções em CPU, medidas com CodeCarbon).
    // [nome em português, nome em inglês, grupo, acurácia, gramas de CO₂eq]
    grafico: {
      repo: "https://github.com/Sarah-Freire/GP-comparative-analysis",
      destaques: [3, 9], // índices dos pontos com rótulo fixo
      pontos: [
        ["Processo Gaussiano (scikit-learn)", "Gaussian Process (scikit-learn)", "gp", 0.852, 0.08469],
        ["Processo Gaussiano (GPyTorch)", "Gaussian Process (GPyTorch)", "gp", 0.842, 0.02604],
        ["Processo Gaussiano (Pyro)", "Gaussian Process (Pyro)", "gp", 0.731, 0.04994],
        ["Processo Gaussiano otimizado", "Tuned Gaussian Process", "gp", 0.852, 32.415],
        ["Processo Gaussiano otimizado (GPyTorch)", "Tuned Gaussian Process (GPyTorch)", "gp", 0.849, 5.1184],
        ["k-NN", "k-NN", "alt", 0.805, 0.001367],
        ["k-NN otimizado", "Tuned k-NN", "alt", 0.828, 0.02453],
        ["Radius Neighbors", "Radius Neighbors", "alt", 0.552, 0.001045],
        ["Radius Neighbors otimizado", "Tuned Radius Neighbors", "alt", 0.808, 0.04775],
        ["Regressão logística", "Logistic regression", "alt", 0.845, 0.001272],
        ["Regressão logística otimizada", "Tuned logistic regression", "alt", 0.841, 0.2060],
        ["Árvore de decisão", "Decision tree", "alt", 0.747, 0.001141],
        ["Árvore de decisão otimizada", "Tuned decision tree", "alt", 0.798, 0.1997],
        ["Floresta aleatória", "Random forest", "alt", 0.808, 0.009021],
        ["Floresta aleatória otimizada", "Tuned random forest", "alt", 0.815, 1.7566],
        ["SVM (SVC)", "SVM (SVC)", "alt", 0.831, 0.001759],
        ["SVM (SVC) otimizado", "Tuned SVM (SVC)", "alt", 0.838, 0.1923],
        ["SVM (NuSVC)", "SVM (NuSVC)", "alt", 0.828, 0.001613],
        ["SVM (NuSVC) otimizado", "Tuned SVM (NuSVC)", "alt", 0.848, 0.1647],
        ["SVM linear", "Linear SVM", "alt", 0.845, 0.001017],
        ["SVM linear otimizado", "Tuned linear SVM", "alt", 0.851, 0.3173],
      ],
    },
  },

  pt: {
    locale: "pt-BR",
    titulo: "Sarah Freire | Cientista de Dados · Machine Learning, IA Generativa e Dados de Saúde",
    descricao: "Sarah Freire é cientista de dados em machine learning, IA generativa e avaliação de LLMs, com foco em dados de saúde. Mestranda em Ciência de Dados no Einstein / INOVA USP, coautora na Public Health (Elsevier). Python, estatística e modelos preditivos.",
    cargo: "Cientista de Dados · Machine Learning · IA Generativa e Avaliação de LLMs · Dados de Saúde",
    trocar: ["EN", "View in English"],
    nav: [["#trago", "O que eu trago"], ["#casos", "Casos"], ["#projetos", "Projetos"], ["#sobre", "Sobre"], ["#contato", "Contato"]],
    tese: "Construo e avalio *IA* que funciona com dados reais.",
    lede:
      "Cientista de dados e mestranda em Ciência de Dados no Hospital Israelita Albert Einstein / INOVA USP. " +
      "Desenvolvo modelos de machine learning com dados clínicos reais e aplicações com LLMs avaliadas com " +
      "grupo controle, sem perder de vista o problema de negócio.",
    verCasos: "Ver casos",
    legendaFoto: "São Paulo, Brasil",
    credLabel: "Experiências com",

    trago: {
      eyebrow: "O que eu trago",
      titulo: "Quatro competências que raramente aparecem juntas",
      itens: [
        ["Machine learning com rigor", "Modelos preditivos, análise de sobrevivência e comparação controlada de modelos em Python, com validação, SHAP e custo computacional na conta.", "Ferramenta open-source de modelagem preditiva no ISARIC (Oxford)"],
        ["IA generativa avaliada", "Aplicações com LLMs que respeitam regras e dados oficiais, testadas com grupo controle e reprodutibilidade, e não só com bons exemplos.", "Coautora de artigo na Public Health (Elsevier, 2026)"],
        ["Dados de saúde", "Experiência com bases clínicas e epidemiológicas como MIMIC-IV, SINAN e SIVEP, entendendo contexto clínico e privacidade dos dados.", "2º lugar no MIT-Einstein Datathon · 3º em GenAI no MIT Hacking Medicine"],
        ["Ponte com negócio", "Estruturo problemas ambíguos, chego a uma recomendação e a apresento a executivos, em português, inglês e francês.", "3 de 5 desafios corporativos vencidos (Accenture, Microsoft, Swee)"],
      ],
    },

    casos: {
      eyebrow: "Casos",
      titulo: "Três problemas, três formas de gerar valor com IA e dados",
      rotulos: { desafio: "Desafio", fiz: "O que fiz", resultado: "Resultado", porque: "O que isso mostra" },
      lista: [
        {
          titulo: "Como confiar em um LLM para analisar dados de saúde pública?",
          meta: ["Artigo · Public Health (Elsevier)", "2026"],
          premio: "Publicado",
          desafio: "LLMs podem facilitar o acesso a bases do SUS, mas podem inventar campos e variar entre execuções. Sem regras e sem avaliação, a resposta não é confiável.",
          fiz: "Como segunda autora, contribuí na metodologia e na validação do PEFES, um framework que transforma perguntas em linguagem natural em scripts de análise do SINAN e do SIVEP, restringindo o LLM ao dicionário de dados oficial. Avaliamos Claude e Gemini em 44 consultas, metade delas de controle.",
          resultado: "O controle de escopo acertou 22 de 22 consultas, os valores foram idênticos em 14 de 22 e os 72 pares sessão e campo foram declarados.",
          porque: "Sei aplicar IA generativa com guardrails e medir se ela funciona, em vez de confiar em exemplos isolados.",
          visual: "numero",
          numero: "22/22",
          numeroTexto: "acertos no controle de escopo",
          numeroItens: ["Claude e Gemini", "SINAN e SIVEP", "Código aberto em csbl-br/pefes"],
        },
        {
          titulo: "Quanto custa um ponto de acurácia?",
          meta: ["TCC · Ilum Escola de Ciência", "2024"],
          premio: "Menção Honrosa, Prêmio Paulo Gontijo",
          desafio: "Modelos de IA para diagnóstico são comparados pela acurácia, mas cada um tem um custo de energia e carbono. Qual deles realmente vale a pena?",
          fiz: "Liderei, com Alice Vitti Kageyama Ferreira, a comparação de 21 configurações de modelos para classificar doença arterial coronariana, medindo acurácia e emissões e explicando as previsões com SHAP.",
          resultado: "A regressão logística ficou a 0,7 ponto percentual do melhor modelo emitindo cerca de 25 mil vezes menos CO₂.",
          porque: "Sei avaliar custo e benefício com dados, em vez de escolher automaticamente a opção mais sofisticada.",
          link: "Ver código e análise",
          visual: "grafico",
        },
        {
          titulo: "Recomendações para empresas reais, com prazo curto",
          meta: ["AESE e ISE Business School (rede IESE)", "2025 e 2026"],
          premio: "3 de 5 desafios vencidos",
          desafio: "Empresas como Microsoft e Accenture propuseram desafios reais de negócio a equipes internacionais, com pouco tempo para análise.",
          fiz: "Construí recomendações com colegas de Portugal, Itália e Brasil. Na Women in Business Case Competition, desenvolvi análise de mercado, viabilidade financeira e plano de go-to-market, com pitch para executivos seniores.",
          resultado: "Equipe vencedora de 3 dos 5 desafios corporativos da AESE. Em 2026, fui selecionada para mentorar duas equipes da competição.",
          porque: "Estruturo problemas ambíguos e chego a uma recomendação que a liderança consegue aprovar.",
          visual: "numero",
          numero: "3/5",
          numeroTexto: "desafios corporativos vencidos",
          numeroItens: ["Microsoft · Accenture · Swee", "Equipe de três países", "Mentora de 8 participantes em 2026"],
        },
      ],
    },

    outros: {
      titulo: "Outros destaques",
      itens: [
        ["Premiada em competições de saúde ligadas ao MIT", "2º lugar no MIT-Einstein Datathon (anonimização de dados, 2025) e 3º na trilha GenAI do MIT Hacking Medicine (2025)"],
        ["Grande Prêmio iGEM Design League", "Como líder de Human Practices da equipe do CNPEM, 2023"],
        ["Pesquisa em Barcelona", "Machine learning para detectar metais pesados na água, no ICN2, 2024"],
        ["Rede com mais de 200 alunos", "Criei o canal de oportunidades entre estudantes e ex-alunos da Ilum"],
      ],
    },

    projetos: {
      eyebrow: "Projetos",
      titulo: "Código aberto que você pode explorar",
      abrir: "Ver no GitHub",
      todos: "Ver todos os repositórios no GitHub",
    },

    sobre: {
      eyebrow: "Sobre",
      texto: [
        "Sou cientista de dados e trabalho com machine learning desde 2022, de redes neurais implementadas do " +
          "zero a modelos preditivos com dados clínicos reais e aplicações com LLMs. Hoje faço mestrado em " +
          "Ciência de Dados no Einstein / INOVA USP, com análise de sobrevivência e machine learning em dados de UTI.",
        "Três marcas definem meu trabalho. Avalio IA generativa com regras e grupo controle, como no artigo " +
          "publicado na Public Health. Escrevo código para times, como no ISARIC (Universidade de Oxford), onde " +
          "co-desenvolvi uma ferramenta open-source em Python com code review e documentação. E conecto a análise " +
          "ao negócio, como nos desafios corporativos que minha equipe venceu na rede IESE.",
        "Agora quero levar essa combinação para uma empresa que aplica IA em escala, construindo soluções " +
          "com rigor e impacto real, especialmente em saúde.",
      ],
      fatos: [
        ["Hoje", "Mestrado em Ciências da Saúde (Ciência de Dados), Einstein / INOVA USP · Bolsista CAPES · conclusão em dez/2026"],
        ["Experiência", "Estagiária em Ciência de Dados, ISARIC (Universidade de Oxford / PUC-Rio), 2025 a 2026"],
        ["Formação", "Bacharelado em Ciência e Tecnologia, Ilum / CNPEM · média 9,21"],
        ["Stack", "Python, Pandas, Scikit-learn, XGBoost, PyTorch, Statsmodels, Lifelines, SQL, Git, Linux"],
        ["Idiomas", "Português, inglês fluente (TOEFL iBT 105), francês avançado"],
      ],
    },

    penso: {
      eyebrow: "Como eu trabalho",
      titulo: "Toda previsão vem com incerteza. Decidir bem é saber o tamanho dela.",
      legenda: "Clique para adicionar dados e veja a incerteza encolher.",
      recomecar: "Recomeçar",
      canvas: "previsão ± 2σ · {n} observações",
      aria: "Regressão por Processo Gaussiano: a linha é a previsão e a faixa sombreada mostra a incerteza. Clique para adicionar observações.",
      principios: [
        ["Estruturo antes de calcular", "Divido o problema em perguntas que os dados conseguem responder, como nos casos da rede IESE."],
        ["Comparo com controle", "Todo modelo enfrenta uma linha de base, um grupo controle e o próprio custo, como no TCC e no artigo da Public Health."],
        ["Termino com uma recomendação", "Uma análise só está pronta quando vira uma decisão que alguém pode aprovar."],
      ],
    },

    pesquisa: {
      eyebrow: "Pesquisa atual",
      status: "Em preparação para publicação",
      titulo: "Machine learning e análise de sobrevivência em pacientes de UTI",
      onde: "Mestrado · CSBL, Hospital Israelita Albert Einstein / INOVA USP · orientação Prof. Dr. Helder Nakaya",
      texto: "Na dissertação, investigo o paradoxo da obesidade em pacientes de terapia intensiva com modelos de sobrevivência, regressão e machine learning na base MIMIC-IV. Qualificação aprovada em agosto de 2026. Os resultados serão compartilhados aqui depois da publicação.",
    },

    contato: {
      eyebrow: "Contato",
      titulo: "Vamos conversar?",
      texto: "Busco uma posição como cientista de dados em machine learning e IA generativa, em São Paulo ou remoto. Se o seu time constrói soluções de IA e precisa de alguém que una rigor técnico, dados de saúde e visão de negócio, vou gostar de conversar.",
    },

    grafico: {
      titulo: "Acurácia × carbono emitido em 21 configurações",
      legenda: ["Processos Gaussianos", "Outros modelos"],
      eixoX: "CO₂ por execução (escala log) →",
      eixoY: "Acurácia ↑",
      tabela: "Ver os dados em tabela",
      colunas: ["Modelo", "Acurácia", "CO₂"],
      curtos: ["PG otimizado", "Reg. logística"],
      fonte: "Fonte: repositório GP-comparative-analysis. Uma execução por configuração, em CPU, medida com CodeCarbon.",
    },
  },

  en: {
    locale: "en-US",
    titulo: "Sarah Freire | Data Scientist · Machine Learning, Generative AI and Healthcare Data",
    descricao: "Sarah Freire is a data scientist working on machine learning, generative AI and LLM evaluation, with a focus on healthcare data. Master's student in Data Science at Einstein / INOVA USP, co-author in Public Health (Elsevier). Python, statistics and predictive modeling.",
    cargo: "Data Scientist · Machine Learning · Generative AI and LLM Evaluation · Healthcare Data",
    trocar: ["PT", "Ver em português"],
    nav: [["#trago", "What I bring"], ["#casos", "Cases"], ["#projetos", "Projects"], ["#sobre", "About"], ["#contato", "Contact"]],
    tese: "I build and evaluate *AI* that works on real data.",
    lede:
      "Data scientist and master's student in Data Science at Hospital Israelita Albert Einstein / INOVA USP. " +
      "I build machine learning models on real clinical data and LLM applications evaluated against control " +
      "groups, while keeping the business problem in view.",
    verCasos: "See cases",
    legendaFoto: "São Paulo, Brazil",
    credLabel: "Experience with",

    trago: {
      eyebrow: "What I bring",
      titulo: "Four skills that rarely come together",
      itens: [
        ["Rigorous machine learning", "Predictive models, survival analysis and controlled model comparisons in Python, with validation, SHAP and compute cost in the equation.", "Open-source predictive modeling tool at ISARIC (Oxford)"],
        ["Evaluated generative AI", "LLM applications that follow rules and official data, tested with control groups and reproducibility checks, not just good examples.", "Co-author, Public Health (Elsevier, 2026)"],
        ["Healthcare data", "Hands-on work with clinical and epidemiological data such as MIMIC-IV, SINAN and SIVEP, with an understanding of clinical context and data privacy.", "2nd, MIT-Einstein Datathon · 3rd in GenAI, MIT Hacking Medicine"],
        ["Bridge to business", "I structure ambiguous problems, reach a recommendation and present it to executives, in Portuguese, English and French.", "Won 3 of 5 corporate challenges (Accenture, Microsoft, Swee)"],
      ],
    },

    casos: {
      eyebrow: "Cases",
      titulo: "Three problems, three ways to create value with AI and data",
      rotulos: { desafio: "Challenge", fiz: "What I did", resultado: "Result", porque: "What it shows" },
      lista: [
        {
          titulo: "How can you trust an LLM to analyze public health data?",
          meta: ["Paper · Public Health (Elsevier)", "2026"],
          premio: "Published",
          desafio: "LLMs can open up Brazil's public health databases, but they may invent fields and vary between runs. Without rules and evaluation, the answer cannot be trusted.",
          fiz: "As second author, I contributed to the methodology and validation of PEFES, a framework that turns natural language questions into analysis scripts for SINAN and SIVEP, restricting the LLM to the official data dictionary. We evaluated Claude and Gemini on 44 queries, half of them controls.",
          resultado: "Scope control was correct on 22 of 22 queries, values were identical in 14 of 22, and all 72 session and field pairs were declared.",
          porque: "I apply generative AI with guardrails and measure whether it works, instead of trusting isolated examples.",
          visual: "numero",
          numero: "22/22",
          numeroTexto: "correct scope control decisions",
          numeroItens: ["Claude and Gemini", "SINAN and SIVEP", "Open source at csbl-br/pefes"],
        },
        {
          titulo: "What does one point of accuracy cost?",
          meta: ["Bachelor's thesis · Ilum School of Science", "2024"],
          premio: "Honorable Mention, Paulo Gontijo Award",
          desafio: "AI models for diagnosis are compared by accuracy, but each one carries an energy and carbon cost. Which one is actually worth it?",
          fiz: "Together with Alice Vitti Kageyama Ferreira, I led a comparison of 21 model configurations for classifying coronary artery disease, measuring accuracy and emissions and explaining predictions with SHAP.",
          resultado: "Logistic regression came within 0.7 percentage points of the best model while emitting about 25,000 times less CO₂.",
          porque: "I weigh costs and benefits with data instead of defaulting to the most sophisticated option.",
          link: "See code and analysis",
          visual: "grafico",
        },
        {
          titulo: "Recommendations for real companies, on a short deadline",
          meta: ["AESE and ISE Business School (IESE network)", "2025 and 2026"],
          premio: "Won 3 of 5 challenges",
          desafio: "Companies such as Microsoft and Accenture set real business challenges for international teams, with little time for analysis.",
          fiz: "I built recommendations with peers from Portugal, Italy and Brazil. At the Women in Business Case Competition, I developed market analysis, financial feasibility and a go-to-market plan, pitched to senior executives.",
          resultado: "Our team won 3 of the 5 corporate challenges at AESE. In 2026, I was selected to mentor two teams in the competition.",
          porque: "I structure ambiguous problems and reach a recommendation that leadership can approve.",
          visual: "numero",
          numero: "3/5",
          numeroTexto: "corporate challenges won",
          numeroItens: ["Microsoft · Accenture · Swee", "Team from three countries", "Mentor to 8 participants in 2026"],
        },
      ],
    },

    outros: {
      titulo: "Other highlights",
      itens: [
        ["Awarded in MIT-linked healthcare competitions", "2nd place at the MIT-Einstein Datathon (data anonymization, 2025) and 3rd in the GenAI track at MIT Hacking Medicine (2025)"],
        ["iGEM Design League Grand Prize", "As Human Practices lead for the CNPEM team, 2023"],
        ["Research in Barcelona", "Machine learning to detect heavy metals in water, at ICN2, 2024"],
        ["Network of 200+ students", "Created an opportunity channel for Ilum students and alumni"],
      ],
    },

    projetos: {
      eyebrow: "Projects",
      titulo: "Open-source work you can explore",
      abrir: "View on GitHub",
      todos: "See all repositories on GitHub",
    },

    sobre: {
      eyebrow: "About",
      texto: [
        "I am a data scientist and have worked with machine learning since 2022, from neural networks built " +
          "from scratch to predictive models on real clinical data and LLM applications. I am finishing a " +
          "master's in Data Science at Einstein / INOVA USP, applying survival analysis and machine learning to ICU data.",
        "Three things define my work. I evaluate generative AI with rules and control groups, as in the paper " +
          "published in Public Health. I write code for teams, as at ISARIC (University of Oxford), where I " +
          "co-developed an open-source Python tool with code review and documentation. And I connect analysis " +
          "to business, as in the corporate challenges my team won in the IESE network.",
        "Now I want to bring this combination to a company applying AI at scale, building solutions with " +
          "rigor and real-world impact, especially in healthcare.",
      ],
      fatos: [
        ["Now", "Master's in Health Sciences (Data Science), Einstein / INOVA USP · CAPES scholar · expected Dec 2026"],
        ["Experience", "Data Science Intern, ISARIC (University of Oxford / PUC-Rio), 2025 to 2026"],
        ["Education", "B.Sc. Science and Technology, Ilum / CNPEM · GPA 9.21/10"],
        ["Stack", "Python, Pandas, Scikit-learn, XGBoost, PyTorch, Statsmodels, Lifelines, SQL, Git, Linux"],
        ["Languages", "Portuguese (native), English (fluent, TOEFL iBT 105), French (advanced)"],
      ],
    },

    penso: {
      eyebrow: "How I work",
      titulo: "Every prediction comes with uncertainty. Deciding well means knowing how much.",
      legenda: "Click to add data and watch the uncertainty shrink.",
      recomecar: "Reset",
      canvas: "prediction ± 2σ · {n} observations",
      aria: "Gaussian Process regression: the line is the prediction and the shaded band shows uncertainty. Click to add observations.",
      principios: [
        ["Structure before calculating", "I break the problem into questions data can answer, as in the IESE case competitions."],
        ["Compare against a control", "Every model faces a baseline, a control group and its own cost, as in my thesis and the Public Health paper."],
        ["End with a recommendation", "An analysis is finished only when it becomes a decision someone can approve."],
      ],
    },

    pesquisa: {
      eyebrow: "Current research",
      status: "Manuscript in preparation",
      titulo: "Machine learning and survival analysis in ICU patients",
      onde: "Master's · CSBL, Hospital Israelita Albert Einstein / INOVA USP · advisor Prof. Helder Nakaya",
      texto: "My dissertation investigates the obesity paradox in intensive care patients using survival models, regression and machine learning on the MIMIC-IV database. Qualifying exam passed in August 2026. Results will be shared here after publication.",
    },

    contato: {
      eyebrow: "Contact",
      titulo: "Let's talk.",
      texto: "I'm looking for a data scientist role in machine learning and generative AI, in São Paulo or remote. If your team builds AI solutions and needs someone who combines technical rigor, healthcare data and business sense, I'd love to talk.",
    },

    grafico: {
      titulo: "Accuracy × carbon emitted across 21 configurations",
      legenda: ["Gaussian Processes", "Other models"],
      eixoX: "CO₂ per run (log scale) →",
      eixoY: "Accuracy ↑",
      tabela: "View data as a table",
      colunas: ["Model", "Accuracy", "CO₂"],
      curtos: ["Tuned GP", "Logistic reg."],
      fonte: "Source: GP-comparative-analysis repository. One run per configuration, on CPU, measured with CodeCarbon.",
    },
  },
};
