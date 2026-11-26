(() => {
  "use strict";

  const DEFAULT_LANG = "pt";

  const TRANSLATIONS = {
    pt: {
      meta: {
        lang: "pt-BR",
        title: "Caique Monteiro Matheus — Compras, Suprimentos e Gestão Administrativa",
        description:
          "Portfólio profissional de Caique Monteiro Matheus. Compras, suprimentos, gestão de fornecedores e rotinas administrativas.",
      },
      a11y: {
        skipToContent: "Ir para o conteúdo",
        langToggle: "Selecionar idioma",
        primaryNav: "Navegação principal",
        metricsSection: "Números em destaque",
        toolsList: "Ferramentas",
        languagesList: "Idiomas",
      },
      nav: {
        projects: "Projetos",
        experience: "Experiência",
        contact: "Contato",
      },
      hero: {
        eyebrow: "Compras · Suprimentos · Gestão Administrativa",
        title: "Organização de compras, fornecedores e operações com foco em eficiência.",
        subtitle:
          "Graduando em Gastronomia pela UFRJ (CR 8,3) com atuação prática em cotações, gestão de orçamentos, articulação de fornecedores e coordenação operacional de projetos e eventos.",
        ctaPrimary: "Ver projetos",
        ctaSecondary: "Falar no WhatsApp",
      },
      metrics: {
        m1: "Restaurantes acompanhados simultaneamente (Maricá)",
        m2: "Visitantes no 1º Festival de Gastronomia Sustentável da UFRJ",
        m3: "Empreendimentos de A&B coordenados em operação de evento",
        m4: "Feiras mapeadas na Zona Norte do RJ (JCC)",
      },
      projects: {
        eyebrow: "Projetos",
        title: "Estudos de Caso",
        labels: {
          context: "Contexto",
          action: "Ação",
          result: "Resultado",
        },
        c1: {
          tag: "Compras e Administrativo · Fundação COPPETEC / UFRJ",
          title: "Projeto Origem: Gestão de Fornecedores e Orçamentos",
          context:
            "Atuação como bolsista de iniciação científica via Fundação COPPETEC em projeto estruturado de pesquisa e extensão em sistemas alimentares na UFRJ.",
          action:
            "Condução de pesquisas de mercado, levantamento de fornecedores, elaboração e acompanhamento de orçamentos, controle documental e suporte administrativo-operacional às entregas do projeto.",
          result:
            "Estruturação de processos de compras e cotações com previsibilidade orçamentária, garantindo a viabilidade operacional das ações e eventos vinculados ao Projeto Origem.",
        },
        c2: {
          tag: "Operações e Logística · Organizado pelo Projeto Origem (UFRJ)",
          title: "1º Festival de Gastronomia Sustentável da UFRJ",
          context:
            "Co-organização de evento de grande porte realizado no Parque Tecnológico da UFRJ sob coordenação do Projeto Origem.",
          action:
            "Planejamento logístico, interface direta com expositores, alinhamento de demandas de suprimentos, cronogramas operacionais e organização da estrutura de atendimento.",
          result:
            "Operação executada com <strong>600 visitantes</strong> e <strong>15 empreendimentos de alimentos e bebidas</strong> organizados e integrados durante o festival.",
        },
        c3: {
          tag: "Cadeia de Suprimentos · Ecossistema Cooperativo Territorial",
          title: "Circuito Gastronômico Colheita de Sabores (ECT Maricá)",
          context:
            "Projeto de integração entre produtores locais e estabelecimentos gastronômicos em Maricá voltado à cadeia produtiva e à cooperação territorial.",
          action:
            "Acompanhamento operacional de estabelecimentos participantes, mediação de demandas entre restaurantes e fornecedores agrícolas, apoio a oficinas técnicas e condução de entrevistas de avaliação (Retorno de Experiência).",
          result:
            "<strong>11 restaurantes acompanhados simultaneamente</strong>, fortalecendo o fluxo de abastecimento local e consolidando diagnósticos operacionais para o circuito.",
        },
        c4: {
          tag: "Levantamento de Dados e Processos · Programa JCC (Rio de Janeiro)",
          title: "Mapeamento de Feiras e Hortas (Jovens Cientistas Cariocas)",
          context:
            "Pesquisa de campo voltada à identificação e catalogação de pontos de abastecimento e agricultura urbana na Zona Norte do Rio de Janeiro.",
          action:
            "Levantamento presencial de dados, padronização de cadastros, consolidação em bases organizadas e desenvolvimento de mapas e materiais de consulta.",
          result:
            "<strong>8 feiras mapeadas</strong> e entregas físicas apresentadas na Mostra JCC no Museu de Arte do Rio (MAR).",
        },
      },
      experience: {
        eyebrow: "Experiência",
        title: "Formação, Competências e Ferramentas",
        education: {
          heading: "Formação Acadêmica",
          ufrj: {
            degree: "Bacharelado em Gastronomia",
            institution: "Universidade Federal do Rio de Janeiro (UFRJ)",
            meta: "Conclusão prevista: dez/2026 · CR: 8,3",
          },
          fgv: {
            degree: "Formação Complementar em Gestão e Negócios",
            institution: "5 cursos concluídos pela Fundação Getulio Vargas (FGV)",
          },
        },
        skills: {
          heading: "Competências-chave",
          s1: "Cotações e negociação com fornecedores",
          s2: "Controle orçamentário e rotinas administrativas",
          s3: "Gestão de cadastros, planilhas e documentação",
          s4: "Logística operacional e acompanhamento de prazos",
        },
        tools: {
          heading: "Ferramentas e Idiomas",
          t1: "Google Workspace (Sheets, Docs, Forms, Drive, Calendar)",
          t2: "Excel",
          t3: "Controle de processos e indicadores",
          l1: "Português (Nativo)",
          l2: "Inglês",
        },
      },
      contact: {
        eyebrow: "Contato",
        title: "Vamos conversar?",
        subtitle:
          "Disponível para oportunidades em Compras, Suprimentos e Gestão Administrativa.",
        ctaWhatsapp: "Chamar no WhatsApp",
        ctaEmail: "Enviar e-mail",
      },
    },
    en: {
      meta: {
        lang: "en",
        title: "Caique Monteiro Matheus — Procurement, Supply Chain & Administrative Operations",
        description:
          "Professional portfolio of Caique Monteiro Matheus. Procurement, supply chain, supplier coordination, and administrative operations.",
      },
      a11y: {
        skipToContent: "Skip to content",
        langToggle: "Select language",
        primaryNav: "Primary navigation",
        metricsSection: "Key metrics",
        toolsList: "Tools",
        languagesList: "Languages",
      },
      nav: {
        projects: "Projects",
        experience: "Experience",
        contact: "Contact",
      },
      hero: {
        eyebrow: "Procurement · Supply Chain · Administrative Operations",
        title: "Streamlining purchasing, supplier management, and operations with focus on efficiency.",
        subtitle:
          "Gastronomy senior at UFRJ (GPA 8.3/10) with hands-on experience in vendor sourcing, budgeting, supplier coordination, and operational execution across multi-stakeholder projects.",
        ctaPrimary: "View projects",
        ctaSecondary: "Message on WhatsApp",
      },
      metrics: {
        m1: "Restaurants managed simultaneously (Maricá circuit)",
        m2: "Attendees at UFRJ's 1st Sustainable Gastronomy Festival",
        m3: "Food & beverage businesses coordinated on-site",
        m4: "Local markets mapped across Rio's North Zone (JCC)",
      },
      projects: {
        eyebrow: "Projects",
        title: "Case Studies",
        labels: {
          context: "Context",
          action: "Action",
          result: "Result",
        },
        c1: {
          tag: "Procurement & Admin · COPPETEC Foundation / UFRJ",
          title: "Projeto Origem: Supplier Sourcing & Budgeting",
          context:
            "Undergraduate research fellow funded via COPPETEC Foundation supporting a structured food systems research and extension initiative at UFRJ.",
          action:
            "Conducted market sourcing, supplier mapping, budget planning and tracking, documentation management, and day-to-day administrative operations.",
          result:
            "Established structured quotation and budget control routines that enabled the operational execution of Projeto Origem's initiatives and flagship events.",
        },
        c2: {
          tag: "Operations & Logistics · Organized by Projeto Origem (UFRJ)",
          title: "1st UFRJ Sustainable Gastronomy Festival",
          context:
            "Co-organization of a large-scale institutional event hosted at UFRJ Technology Park under Projeto Origem.",
          action:
            "Managed operational timelines, vendor onboarding, supply coordination, exhibitor communication, and on-site logistics.",
          result:
            "Delivered a smooth operation serving <strong>600 visitors</strong> and coordinating <strong>15 food and beverage businesses</strong>.",
        },
        c3: {
          tag: "Local Supply Chain · Territorial Cooperative Ecosystem",
          title: "Colheita de Sabores Gastronomic Circuit (ECT Maricá)",
          context:
            "Supply chain and territorial cooperation initiative connecting local agricultural producers with restaurants in Maricá, RJ.",
          action:
            "Oversaw participating venues, aligned supply needs between restaurants and local producers, supported technical workshops, and led post-project feedback interviews.",
          result:
            "<strong>11 restaurants monitored simultaneously</strong>, improving local sourcing workflows and generating structured operational insights.",
        },
        c4: {
          tag: "Data Collection & Processes · JCC Program (Rio de Janeiro)",
          title: "Urban Markets & Gardens Mapping (Jovens Cientistas Cariocas)",
          context:
            "Field research initiative cataloging local food markets and urban gardens across Rio de Janeiro's North Zone.",
          action:
            "Executed field audits, standardized supplier/market records, consolidated datasets, and developed reference maps and printed guides.",
          result:
            "<strong>8 markets mapped</strong>, with physical prototypes exhibited at the JCC Showcase at Museu de Arte do Rio (MAR).",
        },
      },
      experience: {
        eyebrow: "Experience",
        title: "Education, Skills & Tools",
        education: {
          heading: "Education",
          ufrj: {
            degree: "B.A. in Gastronomy",
            institution: "Federal University of Rio de Janeiro (UFRJ)",
            meta: "Expected graduation: Dec 2026 · GPA: 8.3/10",
          },
          fgv: {
            degree: "Business & Management Continuing Education",
            institution: "5 completed courses at Fundação Getulio Vargas (FGV)",
          },
        },
        skills: {
          heading: "Core Skills",
          s1: "Vendor sourcing, quoting, and supplier coordination",
          s2: "Budget tracking and administrative routines",
          s3: "Database standardization, spreadsheets, and documentation",
          s4: "Operational logistics and deadline management",
        },
        tools: {
          heading: "Tools & Languages",
          t1: "Google Workspace (Sheets, Docs, Forms, Drive, Calendar)",
          t2: "Excel",
          t3: "Process tracking & KPIs",
          l1: "Portuguese (Native)",
          l2: "English",
        },
      },
      contact: {
        eyebrow: "Contact",
        title: "Let's talk",
        subtitle:
          "Open to opportunities in Purchasing, Procurement, Supply Chain, and Administrative Operations.",
        ctaWhatsapp: "Message on WhatsApp",
        ctaEmail: "Send an email",
      },
    },
  };

  function getNestedValue(obj, path) {
    return path.split(".").reduce((acc, key) => (acc && acc[key] !== undefined ? acc[key] : null), obj);
  }

  function applyLanguage(lang) {
    const dictionary = TRANSLATIONS[lang] || TRANSLATIONS[DEFAULT_LANG];
    const resolvedLang = TRANSLATIONS[lang] ? lang : DEFAULT_LANG;

    document.documentElement.lang = dictionary.meta.lang;
    document.title = dictionary.meta.title;

    const metaDescription = document.querySelector('meta[name="description"]');
    if (metaDescription) {
      metaDescription.setAttribute("content", dictionary.meta.description);
    }

    document.querySelectorAll("[data-i18n]").forEach((el) => {
      const value = getNestedValue(dictionary, el.dataset.i18n);
      if (value !== null) {
        el.textContent = value;
      }
    });

    document.querySelectorAll("[data-i18n-html]").forEach((el) => {
      const value = getNestedValue(dictionary, el.dataset.i18nHtml);
      if (value !== null) {
        el.innerHTML = value;
      }
    });

    document.querySelectorAll("[data-i18n-aria]").forEach((el) => {
      const value = getNestedValue(dictionary, el.dataset.i18nAria);
      if (value !== null) {
        el.setAttribute("aria-label", value);
      }
    });

    document.querySelectorAll(".lang-btn[data-lang]").forEach((btn) => {
      const isActive = btn.dataset.lang === resolvedLang;
      btn.classList.toggle("is-active", isActive);
      btn.setAttribute("aria-pressed", String(isActive));
    });
  }

  function initHeaderScrollState() {
    const header = document.getElementById("site-header");
    if (!header) return;

    const updateState = () => {
      header.classList.toggle("is-scrolled", window.scrollY > 8);
    };

    updateState();
    window.addEventListener("scroll", updateState, { passive: true });
  }

  function init() {
    document.querySelectorAll(".lang-btn[data-lang]").forEach((btn) => {
      btn.addEventListener("click", () => {
        applyLanguage(btn.dataset.lang);
      });
    });

    applyLanguage(DEFAULT_LANG);
    initHeaderScrollState();
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", init);
  } else {
    init();
  }
})();
