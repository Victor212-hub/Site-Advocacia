(() => {
  "use strict";

  const WHATSAPP_NUMBER = "5571983171235";
  const DEFAULT_WHATSAPP_MESSAGE =
    "Olá! Acessei o site e gostaria de obter informações sobre atendimento jurídico.";

  const serviceContent = {
    aposentadorias: {
      category: "Direito Previdenciário",
      title: "Aposentadorias",
      intro: "Entenda modalidades e aspectos normalmente considerados na análise.",
      what:
        "São benefícios previdenciários cujos requisitos variam conforme idade, histórico contributivo, atividade exercida e regras aplicáveis em cada período.",
      documents: [
        "Extrato do CNIS e histórico de contribuições",
        "Carteira de trabalho e guias de contribuição",
        "PPP e documentos de atividade especial, quando pertinentes",
        "Documentos de atividade rural, quando aplicáveis",
        "Cartas e decisões anteriores do INSS"
      ],
      when:
        "Ao planejar o pedido, identificar períodos ausentes ou divergentes ou receber uma decisão do INSS que precise ser compreendida."
    },
    "acoes-previdenciarias": {
      category: "Direito Previdenciário",
      title: "Ações previdenciárias",
      intro: "Conheça situações que podem exigir análise administrativa ou judicial.",
      what:
        "São medidas relacionadas a pedidos, indeferimentos, suspensões ou outros atos envolvendo benefícios previdenciários. A via adequada depende do histórico de cada situação.",
      documents: [
        "Requerimento e protocolo de atendimento",
        "Processo administrativo e decisão do INSS",
        "Extrato do CNIS",
        "Documentos relacionados ao benefício",
        "Comunicações e registros de eventuais recursos"
      ],
      when:
        "Diante de negativa, suspensão, cessação, demora ou divergência que precise ser avaliada. A possibilidade de medida judicial depende da análise do caso."
    },
    "contratos-bancarios": {
      category: "Direito Bancário",
      title: "Revisão de contratos bancários",
      intro: "Saiba quais elementos de um contrato bancário podem ser examinados.",
      what:
        "É a análise das cláusulas, encargos, custo efetivo e evolução de contratos como empréstimos, financiamentos ou renegociações.",
      documents: [
        "Contrato completo e eventuais aditivos",
        "Planilha ou demonstrativo da evolução da dívida",
        "Extratos, faturas e histórico de pagamentos",
        "Comprovantes de renegociações",
        "Comunicações mantidas com a instituição"
      ],
      when:
        "Quando houver dúvidas sobre cobranças, encargos, evolução da dívida ou condições apresentadas. A existência de irregularidade depende da análise do contrato e do contexto."
    },
    consumidor: {
      category: "Direito do Consumidor",
      title: "Direito do Consumidor",
      intro: "Entenda situações envolvendo produtos, serviços e cobranças.",
      what:
        "Abrange questões decorrentes das relações entre consumidores e fornecedores de produtos ou serviços.",
      documents: [
        "Contratos, pedidos e ofertas",
        "Notas fiscais, recibos e comprovantes",
        "Faturas e registros de cobrança",
        "Protocolos, mensagens e e-mails",
        "Fotos ou outros registros do ocorrido, quando pertinentes"
      ],
      when:
        "Quando uma cobrança, falha, defeito, suspeita de fraude ou problema de atendimento não tiver sido esclarecido ou solucionado."
    },
    civil: {
      category: "Direito Civil",
      title: "Direito Civil",
      intro: "Informações sobre contratos, obrigações e responsabilidade civil.",
      what:
        "É a área que abrange relações privadas, contratos, obrigações, responsabilidade civil e questões patrimoniais.",
      documents: [
        "Contratos e eventuais aditivos",
        "Notificações e documentos processuais existentes",
        "Comprovantes e recibos",
        "Comunicações entre as partes",
        "Registros cronológicos dos fatos"
      ],
      when:
        "Antes de assinar um documento relevante ou diante de conflito, notificação, descumprimento ou prazo que precise ser avaliado."
    },
    "incapacidade-temporaria": {
      category: "Direito Previdenciário",
      title: "Benefício por incapacidade temporária (auxílio-doença)",
      intro:
        "Entenda os aspectos previdenciários normalmente examinados em casos de incapacidade temporária.",
      what:
        "É um benefício relacionado à incapacidade temporária para o trabalho ou atividade habitual, sujeito a critérios previdenciários e avaliação própria.",
      documents: [
        "Atestados, laudos e relatórios médicos",
        "Exames e receitas relacionados à condição de saúde",
        "Descrição da atividade profissional",
        "Extrato do CNIS e comprovantes de contribuição",
        "Decisões anteriores e comunicações do INSS"
      ],
      when:
        "Quando a condição de saúde afetar o trabalho ou houver indeferimento, cessação, convocação ou dúvida sobre a documentação."
    },
    "pensao-por-morte": {
      category: "Direito Previdenciário",
      title: "Pensão por morte",
      intro: "Conheça os principais elementos considerados na análise do benefício.",
      what:
        "É um benefício previdenciário destinado a dependentes, observados os requisitos aplicáveis ao segurado falecido e à relação de dependência.",
      documents: [
        "Certidão de óbito",
        "Documentos pessoais do requerente e da pessoa falecida",
        "Registros do vínculo ou da dependência",
        "Documentos previdenciários",
        "Decisão do INSS, quando já houver pedido"
      ],
      when:
        "Após o falecimento, diante de dúvidas sobre dependência, documentação, prazo, divisão ou negativa. Os critérios precisam ser verificados individualmente."
    },
    "bpc-loas": {
      category: "Direito Previdenciário e Assistencial",
      title: "BPC / LOAS",
      intro: "Entenda os critérios gerais do benefício assistencial.",
      what:
        "É um benefício assistencial voltado à pessoa idosa ou com deficiência que atenda aos critérios legais e socioeconômicos. Não depende de contribuição previdenciária, mas exige avaliação específica.",
      documents: [
        "Cadastro Único (CadÚnico) atualizado",
        "Documentos pessoais e comprovante de residência",
        "Informações sobre a composição familiar",
        "Comprovantes de renda e despesas relevantes",
        "Documentação médica e social, conforme a situação"
      ],
      when:
        "Antes do pedido ou diante de indeferimento, suspensão, convocação ou dúvida sobre cadastro e documentação."
    },
    "revisao-beneficios": {
      category: "Direito Previdenciário",
      title: "Revisão de benefícios",
      intro: "Saiba o que pode ser examinado no cálculo ou histórico de um benefício.",
      what:
        "É a reavaliação de dados, períodos, salários ou critérios considerados na concessão. Uma revisão não implica necessariamente aumento do benefício.",
      documents: [
        "Carta de concessão e memória de cálculo",
        "Extrato do CNIS",
        "Cópia do processo administrativo",
        "Carteira de trabalho e comprovantes de contribuição",
        "Documentos que indiquem dados ou períodos divergentes"
      ],
      when:
        "Quando houver períodos ausentes, dados divergentes ou dúvida sobre o cálculo. A existência de prazos deve ser avaliada individualmente."
    },
    "juros-abusivos": {
      category: "Direito Bancário",
      title: "Juros abusivos",
      intro: "Entenda como juros e encargos contratuais podem ser analisados.",
      what:
        "É a avaliação das taxas, encargos, custo efetivo e condições de um contrato bancário. Uma taxa isolada não determina automaticamente abusividade.",
      documents: [
        "Contrato e demonstrativo do custo efetivo total (CET)",
        "Extratos, faturas e planilhas da dívida",
        "Comprovantes de pagamentos",
        "Histórico de renegociações",
        "Comunicações da instituição financeira"
      ],
      when:
        "Quando parcelas, encargos ou crescimento da dívida não estiverem claros ou parecerem diferentes do que foi contratado."
    },
    trabalhista: {
      category: "Direito Trabalhista",
      title: "Direito Trabalhista",
      intro: "Questões relacionadas ao vínculo, remuneração, jornada e rescisão.",
      what:
        "Abrange questões relacionadas ao vínculo de trabalho, remuneração, jornada, rescisão e condições laborais.",
      documents: [
        "Carteira de trabalho e contrato",
        "Holerites e comprovantes de pagamento",
        "Controles ou registros de jornada",
        "Documentos de rescisão",
        "Mensagens e comunicações relevantes"
      ],
      when:
        "Diante de rescisão, valores não compreendidos, condições de trabalho ou comunicação formal que precise ser avaliada."
    },
    empresarial: {
      category: "Direito Empresarial",
      title: "Direito Empresarial",
      intro: "Questões ligadas à organização e às relações contratuais de empresas.",
      what:
        "Abrange questões jurídicas relacionadas à constituição, organização, relações contratuais e, quando aplicável, recuperação empresarial.",
      documents: [
        "Contrato social e alterações",
        "Acordos entre sócios",
        "Contratos comerciais",
        "Notificações e comunicações",
        "Documentos financeiros pertinentes à questão"
      ],
      when:
        "Antes de constituir ou reorganizar empresa, assinar contrato relevante ou diante de conflito societário ou contratual."
    },
    familia: {
      category: "Direito de Família",
      title: "Direito de Família",
      intro: "Informações sobre relações familiares e efeitos pessoais e patrimoniais.",
      what:
        "Abrange questões envolvendo relações familiares e seus efeitos pessoais e patrimoniais.",
      documents: [
        "Certidões e documentos pessoais",
        "Comprovantes de renda",
        "Documentos de bens e obrigações",
        "Decisões ou acordos já existentes",
        "Registros pertinentes à situação familiar"
      ],
      when:
        "Em situações de separação, guarda, alimentos, união, partilha ou inventário que exijam compreensão das alternativas jurídicas."
    }
  };

  const documentTopics = {
    aposentadoria: {
      title: "Aposentadoria",
      items: [
        "Extrato do CNIS (Meu INSS)",
        "Carteira de trabalho física ou digital",
        "Carnês e guias de contribuição (GPS)",
        "PPP e documentos de atividade especial",
        "Documentos de trabalho rural, quando pertinentes",
        "Cartas e decisões anteriores do INSS"
      ]
    },
    bpc: {
      title: "BPC / LOAS",
      items: [
        "Documentos pessoais e comprovante de residência",
        "Cadastro Único (CadÚnico) atualizado",
        "Informações sobre a composição familiar",
        "Comprovantes de renda e despesas relevantes",
        "Documentos médicos, quando relacionados à situação",
        "Comunicações ou decisões anteriores, se existentes"
      ]
    },
    incapacidade: {
      title: "Auxílio / incapacidade",
      items: [
        "Atestados, laudos e relatórios médicos",
        "Exames e receitas relacionados à condição",
        "Extrato do CNIS",
        "Carteira de trabalho",
        "Descrição da atividade profissional",
        "Decisões ou comunicações do INSS"
      ]
    },
    pensao: {
      title: "Pensão por morte",
      items: [
        "Certidão de óbito",
        "Documentos pessoais das pessoas envolvidas",
        "Registros do vínculo ou da dependência",
        "Documentos previdenciários da pessoa falecida",
        "Comprovantes pertinentes à situação familiar",
        "Decisão do INSS, quando já houver pedido"
      ]
    },
    bancario: {
      title: "Contratos bancários",
      items: [
        "Contrato integral e eventuais aditivos",
        "Demonstrativo do custo efetivo total (CET)",
        "Extratos, faturas ou planilhas da dívida",
        "Comprovantes de pagamentos",
        "Documentos de renegociações",
        "Comunicações com a instituição financeira"
      ]
    }
  };

  const normalizeText = (value = "") =>
    value
      .toLocaleLowerCase("pt-BR")
      .normalize("NFD")
      .replace(/[\u0300-\u036f]/g, "")
      .replace(/\s+/g, " ")
      .trim();

  const buildWhatsAppUrl = (area = "") => {
    const message = area
      ? "Olá! Acessei o site e gostaria de obter informações sobre " + area + "."
      : DEFAULT_WHATSAPP_MESSAGE;

    return "https://wa.me/" + WHATSAPP_NUMBER + "?text=" + encodeURIComponent(message);
  };

  document.querySelectorAll("[data-whatsapp]").forEach((link) => {
    link.href = buildWhatsAppUrl(link.dataset.whatsappArea);
  });

  document.querySelectorAll("[data-current-year]").forEach((element) => {
    element.textContent = new Date().getFullYear().toString();
  });

  const body = document.body;
  const header = document.querySelector("[data-header]");
  const whatsappFloat = document.querySelector(".whatsapp-float");
  const menuToggle = document.querySelector("[data-menu-toggle]");
  const navigation = document.querySelector("#navegacao-principal");
  const navBackdrop = document.querySelector("[data-nav-backdrop]");
  const navLinks = navigation
    ? Array.from(navigation.querySelectorAll("[data-nav-link]"))
    : [];
  let menuHasOpened = false;

  const getMenuFocusables = () => {
    if (!menuToggle || !navigation) {
      return [];
    }

    return [
      menuToggle,
      ...navigation.querySelectorAll(
        'a[href], button:not([disabled]), [tabindex]:not([tabindex="-1"])'
      )
    ].filter((element) => !element.hidden);
  };

  const setMenuState = (open, restoreFocus = true) => {
    if (!menuToggle || !navigation) {
      return;
    }

    body.classList.toggle("nav-open", open);
    menuToggle.setAttribute("aria-expanded", String(open));
    menuToggle.setAttribute("aria-label", open ? "Fechar menu" : "Abrir menu");

    if (open) {
      menuHasOpened = true;
      window.requestAnimationFrame(() => {
        navigation.querySelector("a[href]")?.focus();
      });
    } else if (restoreFocus && menuHasOpened) {
      menuToggle.focus();
    }
  };

  menuToggle?.addEventListener("click", () => {
    setMenuState(!body.classList.contains("nav-open"));
  });

  navBackdrop?.addEventListener("click", () => setMenuState(false));

  navLinks.forEach((link) => {
    link.addEventListener("click", () => {
      if (body.classList.contains("nav-open")) {
        setMenuState(false, false);
      }
    });
  });

  document.addEventListener("keydown", (event) => {
    if (event.key === "Escape" && body.classList.contains("nav-open")) {
      setMenuState(false);
      return;
    }

    if (event.key !== "Tab" || !body.classList.contains("nav-open")) {
      return;
    }

    const focusable = getMenuFocusables();
    const first = focusable[0];
    const last = focusable.at(-1);

    if (event.shiftKey && document.activeElement === first) {
      event.preventDefault();
      last?.focus();
    } else if (!event.shiftKey && document.activeElement === last) {
      event.preventDefault();
      first?.focus();
    }
  });

  const desktopNavigation = window.matchMedia("(min-width: 1040px)");
  desktopNavigation.addEventListener("change", (event) => {
    if (event.matches && body.classList.contains("nav-open")) {
      setMenuState(false, false);
    }
  });

  const sectionLinks = new Map(
    Array.from(document.querySelectorAll("[data-section-link]")).map((link) => [
      link.getAttribute("href")?.slice(1),
      link
    ])
  );
  const navSections = Array.from(document.querySelectorAll("[data-nav-section]"));
  let pageStateQueued = false;

  const updatePageState = () => {
    pageStateQueued = false;
    header?.classList.toggle("is-scrolled", window.scrollY > 12);
    whatsappFloat?.classList.toggle(
      "is-visible",
      window.scrollY > Math.min(window.innerHeight * 0.55, 480)
    );

    if (!navSections.length || !sectionLinks.size) {
      return;
    }

    const marker = window.scrollY + (header?.offsetHeight || 0) + window.innerHeight * 0.3;
    let currentSection = navSections[0];

    navSections.forEach((section) => {
      if (section.offsetTop <= marker) {
        currentSection = section;
      }
    });

    sectionLinks.forEach((link, id) => {
      const active = id === currentSection.id;
      link.classList.toggle("is-active", active);
      if (active) {
        link.setAttribute("aria-current", "location");
      } else {
        link.removeAttribute("aria-current");
      }
    });
  };

  const queuePageStateUpdate = () => {
    if (pageStateQueued) {
      return;
    }

    pageStateQueued = true;
    window.requestAnimationFrame(updatePageState);
  };

  updatePageState();
  window.addEventListener("scroll", queuePageStateUpdate, { passive: true });
  window.addEventListener("resize", queuePageStateUpdate);

  const searchInput = document.querySelector("[data-service-search]");
  const searchClear = document.querySelector("[data-search-clear]");
  const serviceItems = Array.from(document.querySelectorAll("[data-service-item]"));
  const serviceFilters = Array.from(document.querySelectorAll("[data-service-filter]"));
  const resultsStatus = document.querySelector("[data-results-status]");
  const emptyState = document.querySelector("[data-empty-state]");
  const resetSearchButton = document.querySelector("[data-reset-search]");
  let activeServiceFilter = "all";

  const applyServiceFilters = () => {
    if (!serviceItems.length) {
      return;
    }

    const query = normalizeText(searchInput?.value);
    let visibleCount = 0;

    serviceItems.forEach((item) => {
      const searchableText = normalizeText(
        (item.dataset.search || "") + " " + (item.textContent || "")
      );
      const matchesQuery = !query || searchableText.includes(query);
      const matchesCategory =
        activeServiceFilter === "all" ||
        item.dataset.category === activeServiceFilter;
      const visible = matchesQuery && matchesCategory;

      item.hidden = !visible;
      if (visible) {
        visibleCount += 1;
      }
    });

    if (resultsStatus) {
      resultsStatus.textContent =
        visibleCount === 1
          ? "1 área encontrada."
          : String(visibleCount) + " áreas encontradas.";
    }

    if (emptyState) {
      emptyState.hidden = visibleCount !== 0;
    }

    if (searchClear) {
      searchClear.hidden = !searchInput?.value;
    }
  };

  const resetServiceFinder = (focusInput = false) => {
    activeServiceFilter = "all";

    if (searchInput) {
      searchInput.value = "";
    }

    serviceFilters.forEach((button) => {
      const active = button.dataset.serviceFilter === "all";
      button.classList.toggle("is-active", active);
      button.setAttribute("aria-pressed", String(active));
    });

    applyServiceFilters();

    if (focusInput) {
      searchInput?.focus();
    }
  };

  ["input", "search"].forEach((eventName) => {
    searchInput?.addEventListener(eventName, applyServiceFilters);
  });

  searchClear?.addEventListener("click", () => {
    if (searchInput) {
      searchInput.value = "";
      searchInput.focus();
    }
    applyServiceFilters();
  });

  serviceFilters.forEach((button) => {
    button.addEventListener("click", () => {
      activeServiceFilter = button.dataset.serviceFilter || "all";
      serviceFilters.forEach((filterButton) => {
        const active = filterButton === button;
        filterButton.classList.toggle("is-active", active);
        filterButton.setAttribute("aria-pressed", String(active));
      });
      applyServiceFilters();
    });
  });

  resetSearchButton?.addEventListener("click", () => resetServiceFinder(true));

  const dialog = document.querySelector("#service-dialog");
  const dialogTitle = dialog?.querySelector("[data-dialog-title]");
  const dialogCategory = dialog?.querySelector("[data-dialog-category]");
  const dialogIntro = dialog?.querySelector("[data-dialog-intro]");
  const dialogWhat = dialog?.querySelector("[data-dialog-what]");
  const dialogDocuments = dialog?.querySelector("[data-dialog-documents]");
  const dialogWhen = dialog?.querySelector("[data-dialog-when]");
  const dialogWhatsApp = dialog?.querySelector("[data-dialog-whatsapp]");
  const dialogCloseButton = dialog?.querySelector(".dialog-close");
  let dialogTrigger = null;

  const openServiceDialog = (serviceKey, trigger) => {
    const content = serviceContent[serviceKey];

    if (!dialog || !content) {
      return;
    }

    dialogTrigger = trigger;
    dialogTitle.textContent = content.title;
    dialogCategory.textContent = content.category;
    dialogIntro.textContent = content.intro;
    dialogWhat.textContent = content.what;
    dialogWhen.textContent = content.when;

    dialogDocuments.replaceChildren(
      ...content.documents.map((documentName) => {
        const item = document.createElement("li");
        item.textContent = documentName;
        return item;
      })
    );

    if (dialogWhatsApp) {
      dialogWhatsApp.href = buildWhatsAppUrl(content.title);
    }

    body.classList.add("dialog-open");

    if (typeof dialog.showModal === "function") {
      dialog.showModal();
    } else {
      dialog.setAttribute("open", "");
    }

    window.requestAnimationFrame(() => dialogCloseButton?.focus());
  };

  const closeServiceDialog = () => {
    if (!dialog?.hasAttribute("open")) {
      return;
    }

    if (typeof dialog.close === "function") {
      dialog.close();
    } else {
      dialog.removeAttribute("open");
      body.classList.remove("dialog-open");
      dialogTrigger?.focus();
    }
  };

  document.querySelectorAll("[data-service]").forEach((button) => {
    button.setAttribute("aria-haspopup", "dialog");
    button.setAttribute("aria-controls", "service-dialog");
    button.addEventListener("click", () => {
      openServiceDialog(button.dataset.service, button);
    });
  });

  dialog?.querySelectorAll("[data-dialog-close]").forEach((button) => {
    button.addEventListener("click", closeServiceDialog);
  });

  dialog?.addEventListener("click", (event) => {
    if (event.target === dialog) {
      closeServiceDialog();
    }
  });

  dialog?.addEventListener("close", () => {
    body.classList.remove("dialog-open");
    dialogTrigger?.focus();
    dialogTrigger = null;
  });

  const documentButtons = Array.from(document.querySelectorAll("[data-document-filter]"));
  const documentTopic = document.querySelector("[data-document-topic]");
  const documentList = document.querySelector("[data-document-list]");

  const renderDocumentTopic = (topicKey) => {
    const topic = documentTopics[topicKey];

    if (!topic || !documentTopic || !documentList) {
      return;
    }

    documentTopic.textContent = topic.title;
    documentList.replaceChildren(
      ...topic.items.map((documentName) => {
        const item = document.createElement("li");
        const check = document.createElement("span");
        check.setAttribute("aria-hidden", "true");
        check.textContent = "✓";
        item.append(check, document.createTextNode(documentName));
        return item;
      })
    );
  };

  documentButtons.forEach((button) => {
    button.addEventListener("click", () => {
      documentButtons.forEach((topicButton) => {
        const active = topicButton === button;
        topicButton.classList.toggle("is-active", active);
        topicButton.setAttribute("aria-pressed", String(active));
      });

      renderDocumentTopic(button.dataset.documentFilter);
    });
  });

  const faqItems = Array.from(document.querySelectorAll(".faq-item"));
  faqItems.forEach((item) => {
    item.addEventListener("toggle", () => {
      if (!item.open) {
        return;
      }

      faqItems.forEach((otherItem) => {
        if (otherItem !== item) {
          otherItem.open = false;
        }
      });
    });
  });

  const revealElements = Array.from(document.querySelectorAll("[data-reveal]"));
  if (revealElements.length) {
    document.documentElement.classList.add("reveal-ready");

    if ("IntersectionObserver" in window) {
      const revealObserver = new IntersectionObserver(
        (entries, observer) => {
          entries.forEach((entry) => {
            if (!entry.isIntersecting) {
              return;
            }

            entry.target.classList.add("is-visible");
            observer.unobserve(entry.target);
          });
        },
        {
          rootMargin: "0px 0px -8% 0px",
          threshold: 0.08
        }
      );

      revealElements.forEach((element) => revealObserver.observe(element));
    } else {
      revealElements.forEach((element) => element.classList.add("is-visible"));
    }
  }
})();
