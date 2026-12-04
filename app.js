/**
 * EqSol - Equilíbrio Solidário
 * Protótipo de Alta Fidelidade (HTML/CSS/JS)
 * 100% espelhado nas telas do Figma (Untitled.pdf) e componentes React
 */

const STORAGE_KEY = 'eqsol_final_state_v6';

const DEFAULT_STATE = {
  activeScreen: 'home',
  homeFilter: 'Todas',
  homeSearch: '',
  loginRole: 'ong', // 'ong' | 'donor'
  registerKind: 'donor', // 'donor' | 'org'
  pixAmount: '20',
  customPix: '',
  pixMode: 'suggested', // 'suggested' | 'custom'
  pixGenerated: false,
  copiedPix: false,
  fromOrgPanel: false,
  pendingDeliveryItem: null,
  openDropdownIndex: null,
  historyFilter: 'Todas',
  stock: [
    {
      name: 'Sabão em pó (pacote 1kg)',
      category: 'Higiene e Limpeza',
      criterion: 'Meta da ONG: 15 pacotes/mês (restam apenas 2)',
      adminCriterion: 'mínimo 15 pacotes/mês',
      currentQty: 2,
      targetQty: 15,
      unit: 'pacotes',
      state: 'lack',
      updated: 'Atualizado hoje às 09h30'
    },
    {
      name: 'Leite em pó integral (lata 400g)',
      category: 'Alimentação Infantil',
      criterion: 'Meta da ONG: 24 latas/mês para 35 crianças',
      adminCriterion: 'mínimo 24 latas/mês',
      currentQty: 6,
      targetQty: 24,
      unit: 'latas',
      state: 'lack',
      updated: 'Atualizado hoje às 09h30'
    },
    {
      name: 'Arroz tipo 1 (pacote 5kg)',
      category: 'Despensa Básica',
      criterion: 'Meta da ONG: 10 pacotes/mês (estoque atual atende o mês)',
      adminCriterion: '10 pacotes/mês',
      currentQty: 10,
      targetQty: 10,
      unit: 'pacotes',
      state: 'ok',
      updated: 'Atualizado ontem às 17h15'
    },
    {
      name: 'Feijão carioca (pacote 1kg)',
      category: 'Despensa Básica',
      criterion: 'Acima da capacidade de armazenamento deste mês',
      adminCriterion: 'máximo 25 pacotes/mês',
      currentQty: 28,
      targetQty: 25,
      unit: 'pacotes',
      state: 'excess',
      updated: 'Atualizado ontem às 17h15'
    }
  ],
  receipts: [
    {
      key: 'Sabão',
      name: 'Sabão em pó (pacote 1kg)',
      detail: 'Doador: Lucas Mendes • PIX vinculado (R$ 20,00) • Protocolo #EQ-2026-8492',
      sub: 'Enviado hoje às 14h20 • Escolha abaixo se o item continua em falta ou já atingiu o suficiente:',
      targetState: 'Suficiente',
      confirmed: false
    },
    {
      key: 'Leite',
      name: 'Leite em pó integral (lata 400g)',
      detail: 'Doadora: Mariana Costa • Entrega presencial agendada (3 latas) • Protocolo #EQ-2026-8410',
      sub: 'Agendado hoje às 11h10 • Meta mensal: 24 latas (continuará Em falta após esta entrega)',
      targetState: 'Em falta',
      confirmed: false
    },
    {
      key: 'Arroz',
      name: 'Arroz tipo 1 (pacote 5kg)',
      detail: 'Doador: Carlos Eduardo • Entrega na portaria (4 pacotes) • Baixa realizada ontem às 17h15',
      sub: '',
      targetState: 'Suficiente',
      confirmed: true
    }
  ],
  histories: [
    {
      title: 'Sabão em pó (pacote 1kg) - PIX (R$ 20,00)',
      place: 'Lar Infantil Girassol • Hoje, 14h20',
      protocol: '#EQ-2026-8492',
      status: 'Em conferência pela ONG',
      kind: 'PIX',
      tone: 'warning'
    },
    {
      title: 'Leite em pó integral (400g) - PIX (R$ 20,00)',
      place: 'Lar Infantil Girassol • 02/11/2026',
      protocol: '#EQ-2026-7910',
      status: 'Aplicado na despensa',
      kind: 'PIX',
      tone: 'ok'
    },
    {
      title: 'Cobertores térmicos - Entrega presencial (2 un.)',
      place: 'Abrigo São Francisco • 25/10/2026',
      protocol: '#EQ-2026-7402',
      status: 'Recebido na portaria',
      kind: 'Presencial',
      tone: 'ok'
    },
    {
      title: 'Kits de higiene bucal - Entrega presencial (5 kits)',
      place: 'Casa de Apoio Esperança • 14/10/2026',
      protocol: '#EQ-2026-6815',
      status: 'Recebido na portaria',
      kind: 'Presencial',
      tone: 'ok'
    }
  ],
  orgs: [
    {
      name: 'Lar Infantil Girassol',
      tag: 'Crianças',
      address: 'Rua das Acácias, 240 - Vila Mariana',
      status: '2 em falta: Sabão em pó, Leite',
      note: 'Atualizado hoje, 09h30 • 1 item em excesso',
      tone: 'lack'
    },
    {
      name: 'Abrigo São Francisco',
      tag: 'Idosos',
      address: 'Av. Dom Pedro I, 890 - Centro',
      status: '3 em falta: Fralda G, Óleo, Café',
      note: 'Atualizado hoje, 08h15 • Sem excessos',
      tone: 'lack'
    },
    {
      name: 'Casa de Apoio Esperança',
      tag: 'Acolhimento',
      address: 'Rua Sete de Setembro, 112 - Bela Vista',
      status: '1 em falta: Kits de higiene bucal',
      note: 'Atualizado ontem, 18h10 • Agasalhos em excesso',
      tone: 'lack'
    },
    {
      name: 'Cozinha Comunitária São José',
      tag: 'Alimentação',
      address: 'Rua XV de Novembro, 1520 - Jd. São Carlos',
      status: '2 em falta: Leite UHT, Molho',
      note: 'Atualizado hoje, 07h45 • Fubá em excesso',
      tone: 'lack'
    },
    {
      name: 'Creche Comunitária Luz',
      tag: 'Crianças',
      address: 'Rua das Palmeiras, 65 - Santa Felícia',
      status: '1 em falta: Fralda infantil M',
      note: '⚠ Painel desatualizado há 12 dias',
      tone: 'warning'
    },
    {
      name: 'Associação Bairro Solidário',
      tag: 'Alimentação',
      address: 'Travessa da Paz, 44 - Vila Nova',
      status: 'Despensa abastecida hoje',
      note: 'Atualizado hoje, 10h20 • Arroz e Feijão suficientes',
      tone: 'ok'
    }
  ]
};

function getSavedState() {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (raw) return { ...DEFAULT_STATE, ...JSON.parse(raw) };
  } catch (e) {}
  return JSON.parse(JSON.stringify(DEFAULT_STATE));
}

function persistState() {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(appState));
  } catch (e) {}
}

const appState = getSavedState();

function showToast(msg) {
  const old = document.querySelector('.toast-msg');
  if (old) old.remove();
  const t = document.createElement('div');
  t.className = 'toast-msg';
  t.setAttribute('role', 'status');
  t.setAttribute('aria-live', 'polite');
  t.textContent = msg;
  document.body.appendChild(t);
  setTimeout(() => { if (t.parentNode) t.remove(); }, 3200);
}

function Brand() {
  return `
    <div class="brand">
      <span class="brand-mark" aria-hidden="true">
        <span>●</span>⌁
      </span>
      <span>
        <b>EqSol</b>
        <small>Equilíbrio Solidário</small>
      </span>
    </div>
  `;
}

function StatusBadge(state, label) {
  const icon = state === 'lack' ? '△' : (state === 'excess' ? '−' : (state === 'warning' ? '◷' : '✓'));
  const text = label || (state === 'lack' ? 'Em falta' : (state === 'ok' ? 'Suficiente' : (state === 'excess' ? 'Em excesso' : 'Aguardando')));
  return `
    <span class="status status-${state}">
      <b>${icon}</b> ${text}
    </span>
  `;
}

function PublicHeader() {
  return `
    <header class="public-header">
      <a href="index.html" style="text-decoration:none">${Brand()}</a>
      <div class="header-actions">
        <a class="btn btn-outline" href="cadastro-ong.html">Sou gestor de ONG</a>
        <a class="btn btn-primary" href="login.html">Entrar</a>
      </div>
    </header>
  `;
}

function InternalHeader(backUrl, backLabel, title, subtitle, actionsHtml = '', useH1 = false) {
  return `
    <header class="internal-header">
      <a class="btn btn-outline" href="${backUrl}">← ${backLabel}</a>
      ${(title || subtitle) ? `
        <div class="header-copy">
          ${title ? (useH1 ? `<h1 class="header-title">${title}</h1>` : `<p class="header-title">${title}</p>`) : ''}
          ${subtitle ? `<p>${subtitle}</p>` : ''}
        </div>
      ` : ''}
      ${actionsHtml ? `<div class="header-actions">${actionsHtml}</div>` : ''}
    </header>
  `;
}

/* ==========================================================================
   RENDER SCREENS
   ========================================================================== */

function renderHome() {
  const searchLower = (appState.homeSearch || '').toLowerCase();
  const filter = appState.homeFilter || 'Todas';

  const visible = appState.orgs.filter(o => {
    const matchFilter = (filter === 'Todas' || o.tag === filter);
    const matchSearch = `${o.name} ${o.address} ${o.status}`.toLowerCase().includes(searchLower);
    return matchFilter && matchSearch;
  });

  return `
    <main>
      ${PublicHeader()}
      <div class="home-top page-pad">
        <section class="hero">
          <p class="eyebrow">DOAÇÃO DIRETA E SEM DESPERDÍCIO</p>
          <h1>Doar o que a ONG precisa, quando ela precisa.</h1>
          <p>Consulte o que está faltando nas despensas comunitárias antes de sair de casa ou apoie via PIX.</p>
          <div class="row">
            <button class="btn btn-accent" onclick="document.getElementById('ongs')?.scrollIntoView({behavior:'smooth'})">Ver itens urgentes hoje</button>
            <a class="btn btn-outline" href="cadastro-ong.html">Cadastrar minha ONG</a>
          </div>
        </section>
        <aside class="stats">
          <p><strong>6</strong> instituições na plataforma</p>
          <p><strong>5</strong> com item sinalizado como “Em falta”</p>
          <small>Nota: 1 possui o Painel Desatualizado, última atualização há 12 dias</small>
        </aside>
      </div>

      <section id="ongs" class="page-pad">
        <div class="searchbar">
          <label for="home-search-input" class="sr-only">Buscar por ONG, bairro ou item</label>
          <input 
            id="home-search-input" 
            aria-label="Buscar por ONG, bairro ou item"
            value="${appState.homeSearch || ''}" 
            placeholder="Buscar por ONG, bairro ou item (ex.: Sabão, Leite, Fralda)..."
            oninput="handleHomeSearch(this.value)"
          />
          ${['Todas', 'Crianças', 'Idosos', 'Alimentação', 'Acolhimento'].map(cat => `
            <button type="button" class="${filter === cat ? 'active' : ''}" aria-pressed="${filter === cat}" onclick="handleHomeFilter('${cat}')">
              ${cat}${cat === 'Todas' ? ` (${appState.orgs.length})` : ''}
            </button>
          `).join('')}
        </div>

        ${visible.length === 0 ? `
          <div class="panel" style="padding: 32px; text-align: center; margin-top: 16px;">
            <h2 style="margin-bottom: 8px; font-size: 18px;">Nenhuma instituição encontrada</h2>
            <p style="margin-bottom: 16px;">Não encontramos ONGs para a busca ou categoria selecionada.</p>
            <button type="button" class="btn btn-outline" onclick="handleClearHomeFilters()">Limpar busca e filtros</button>
          </div>
        ` : `
          <div class="org-grid">
            ${visible.map(org => `
              <article class="org-card top-${org.tone}">
                <div class="card-title">
                  <h2>${org.name}</h2>
                  <span class="tag">${org.tag}</span>
                </div>
                <p>${org.address}</p>
                ${StatusBadge(org.tone === 'ok' ? 'ok' : (org.tone === 'warning' ? 'warning' : 'lack'), org.status)}
                <small>${org.note}</small>
                <a class="card-link" href="${org.name === 'Lar Infantil Girassol' ? 'painel-doador.html' : `painel-doador.html?org=${encodeURIComponent(org.name)}`}">
                  Ver lista da despensa <b>→</b>
                </a>
              </article>
            `).join('')}
          </div>
        `}
      </section>
    </main>
  `;
}

function renderLogin(forcedRole) {
  const role = forcedRole || appState.loginRole || 'ong';
  const isOrg = role === 'ong';

  return `
    <main>
      ${InternalHeader('index.html', 'Início')}
      <section class="center-wrap">
        <form class="panel login-card" novalidate onsubmit="handleLoginSubmit(event, '${role}')">
          ${Brand()}
          <h1>${isOrg ? 'Acesse sua conta' : 'Entrar como doador'}</h1>
          <p>${isOrg ? 'Escolha seu perfil de acesso para continuar:' : 'Acompanhe o destino das suas doações presenciais e via PIX:'}</p>
          
          <div class="tabs" role="tablist">
            <button type="button" role="tab" aria-selected="${isOrg}" class="${isOrg ? 'active' : ''}" onclick="handleLoginRoleChange('ong')">
              Sou Gestor de ONG
            </button>
            <button type="button" role="tab" aria-selected="${!isOrg}" class="${!isOrg ? (forcedRole ? 'active accent-active' : 'active') : ''}" onclick="handleLoginRoleChange('donor')">
              Sou Doador
            </button>
          </div>

          <label class="field">
            <span>${isOrg ? 'E-mail' : 'Seu e-mail cadastrado'}</span>
            <input id="login-email" class="input" type="email" placeholder="${isOrg ? 'contato@largirassol.org.br' : 'lucas.mendes@usp.br'}" value="${isOrg ? 'contato@largirassol.org.br' : 'lucas.mendes@usp.br'}" oninput="validateAuthField(this, 'email')" required />
            <small id="login-email-hint" class="input-hint ok">✓ E-mail válido</small>
          </label>

          <div class="password-label">
            <label for="login-password">Senha</label>
            <a href="#" onclick="showToast('Link de recuperação enviado ao e-mail cadastrado.')">Esqueci a senha</a>
          </div>
          <input id="login-password" class="input" type="password" placeholder="Digite sua senha" value="eqsol2026demo" oninput="validateAuthField(this, 'password')" required />
          <small id="login-password-hint" class="input-hint ok" style="margin-top:-14px;margin-bottom:14px;">✓ Senha preenchida</small>

          ${!isOrg ? `
            <label class="check" style="margin-bottom: 20px;">
              <input type="checkbox" checked /> Manter minha sessão ativa neste dispositivo
            </label>
          ` : ''}

          <button type="submit" class="btn ${isOrg ? 'btn-primary' : 'btn-accent'} full">
            Entrar
          </button>

          <div class="form-footer">
            Ainda não tem conta no EqSol? <a href="${isOrg ? 'cadastro-ong.html' : 'cadastro.html'}">Criar cadastro →</a>
          </div>
        </form>
      </section>
    </main>
  `;
}

function renderRegister(kind) {
  const isDonor = kind === 'donor';
  const donorFields = [
    ['Nome completo', 'Lucas Mendes', false, 'text', 'reg-name'],
    ['CPF (protegido no perfil)', '384.290.518-00', true, 'text', 'reg-cpf'],
    ['E-mail para acompanhamento', 'lucas.mendes@usp.br', false, 'email', 'reg-email'],
    ['Bairro ou região próxima', 'Vila Mariana - SP', false, 'text', 'reg-region'],
    ['Crie uma senha (mín. 8 caracteres)', 'eqsol2026demo', false, 'password', 'reg-password'],
    ['Confirme a senha', 'eqsol2026demo', false, 'password', 'reg-password-confirm']
  ];

  const orgFields = [
    ['Nome da instituição', 'Centro Comunitário Santa Clara', false, 'text', 'reg-org-name'],
    ['CNPJ ativo', '48.920.114/0001-32', true, 'text', 'reg-org-cnpj'],
    ['Área de atuação principal', 'Alimentação e Despensa', false, 'select', 'reg-org-area'],
    ['Responsável pela despensa', 'Helena Oliveira (Coordenadora)', false, 'text', 'reg-org-owner'],
    ['Endereço para entregas presenciais', 'Rua Domingos de Morais, 810 - Vila Mariana', false, 'text', 'reg-org-addr'],
    ['Horário de portaria', 'Seg a Sex, 08h30 às 17h30', false, 'text', 'reg-org-hours'],
    ['Chave PIX institucional (vinculada ao CNPJ)', 'santaclara@eqsol.org.br', true, 'text', 'reg-org-pix'],
    ['E-mail institucional de login', 'contato@santaclara.org.br', false, 'email', 'reg-email'],
    ['Senha de acesso ao painel (mín. 8 caracteres)', 'eqsol2026demo', false, 'password', 'reg-password']
  ];

  const fields = isDonor ? donorFields : orgFields;

  return `
    <main>
      ${InternalHeader(
        isDonor ? 'login-doador.html' : 'login.html',
        'Voltar ao Login',
        isDonor ? 'Criar Conta no EqSol' : 'Cadastrar Conta no EqSol',
        isDonor ? 'Cadastro gratuito para doadores e instituições parceiras' : 'Cadastro gratuito para ONGs, abrigos e despensas comunitárias'
      )}

      <div class="register-layout page-pad">
        <form class="panel register-form" novalidate onsubmit="handleRegisterSubmit(event, '${kind}')">
          <h1>${isDonor ? 'Crie seu cadastro' : 'Cadastre sua instituição'}</h1>
          <p>${isDonor ? 'Selecione como deseja participar e preencha seus dados básicos:' : 'Publique as necessidades da sua despensa e receba doações sem desperdício:'}</p>

          <div class="tabs" role="tablist">
            <button type="button" role="tab" aria-selected="${isDonor}" class="${isDonor ? 'active accent-active' : ''}" onclick="window.location.href='cadastro.html'">
              Quero ser Doador
            </button>
            <button type="button" role="tab" aria-selected="${!isDonor}" class="${!isDonor ? 'active' : ''}" onclick="window.location.href='cadastro-ong.html'">
              Represento uma ONG
            </button>
          </div>

          <div class="form-grid">
            ${fields.map(([label, val, mono, type, id]) => `
              <label class="field">
                <span>${label}</span>
                ${type === 'select' ? `
                  <select id="${id}">
                    <option selected>Alimentação e Despensa</option>
                    <option>Crianças e Creches</option>
                    <option>Acolhimento e Abrigo de Idosos</option>
                    <option>Higiene e Saúde</option>
                  </select>
                ` : `
                  <input id="${id}" class="${mono ? 'mono' : ''}" type="${type}" value="${val}" ${type === 'email' ? `oninput="validateAuthField(this, 'email')"` : (id === 'reg-password' ? `oninput="validateAuthField(this, 'register-password')"` : (id === 'reg-password-confirm' ? `oninput="validateAuthField(this, 'password-confirm')"` : `oninput="validateAuthField(this, 'required')"`))} required />
                  ${type === 'email' ? `<small id="${id}-hint" class="input-hint ok">✓ E-mail válido</small>` : (id === 'reg-password' ? `<small id="${id}-hint" class="input-hint ok">✓ Senha preenchida (mín. 8 caracteres)</small>` : (id === 'reg-password-confirm' ? `<small id="${id}-hint" class="input-hint ok">✓ Senhas conferem</small>` : `<small id="${id}-hint" class="input-hint"></small>`))}
                `}
              </label>
            `).join('')}
          </div>

          <label class="check">
            <input id="reg-terms" type="checkbox" checked onchange="validateTermsCheckbox(this)" required /> Aceito os Termos de Uso
          </label>
          <small id="reg-terms-hint" class="input-hint" style="margin-top:-10px;margin-bottom:12px;"></small>

          <button type="submit" class="btn ${isDonor ? 'btn-accent' : 'btn-primary'} full">
            ${isDonor ? 'Criar conta de doador' : 'Cadastrar instituição e abrir despensa →'}
          </button>

          <div class="form-footer">
            ${isDonor ? 'Já possui cadastro no EqSol?' : 'Sua ONG já possui conta?'} 
            <a href="${isDonor ? 'login-doador.html' : 'login.html'}">${isDonor ? 'Fazer login →' : 'Acessar painel →'}</a>
          </div>
        </form>

        <aside class="panel info-panel">
          ${Brand()}
          <h2>${isDonor ? 'Vai cadastrar seu perfil de doador?' : 'Vai cadastrar uma instituição?'}</h2>
          <p>${isDonor ? 'Preencha seus dados para encontrar necessidades e acompanhar suas contribuições.' : 'Ao selecionar a aba "Represento uma ONG", tenha em mãos as informações públicas da sua despensa comunitária:'}</p>
          
          ${isDonor ? `
            <div class="info-step">
              <b>1. SEUS DADOS</b>
              <p>Informe nome, CPF e e-mail para criar seu perfil.</p>
            </div>
            <div class="info-step">
              <b>2. REGIÃO E ACESSO</b>
              <p>Indique seu bairro ou região e crie uma senha para entrar no EqSol.</p>
            </div>
            <div class="info-step">
              <b>3. ACEITE OS TERMOS</b>
              <p>Leia os Termos de Uso e marque a caixa para continuar.</p>
            </div>
            <div class="info-callout">
              <b>Por que pedimos o CPF do doador?</b>
              <p>Ele ajuda a vincular avisos de entrega e recibos à sua conta. No perfil, aparece mascarado.</p>
            </div>
          ` : `
            <div class="info-step">
              <b>1. IDENTIFICAÇÃO E CNPJ</b>
              <p>Nome da instituição, CNPJ ativo e nome do gestor.</p>
            </div>
            <div class="info-step">
              <b>2. ENDEREÇO E HORÁRIO DE PORTARIA</b>
              <p>Local e dias de atendimento para entregas presenciais.</p>
            </div>
            <div class="info-step">
              <b>3. CHAVE PIX INSTITUCIONAL</b>
              <p>Conta vinculada ao CNPJ para doações diretas.</p>
            </div>
            <div class="info-step">
              <b>4. FINALIZE O CADASTRO</b>
              <p>Clique em "Cadastrar instituição e abrir despensa". Depois, cadastre os itens prioritários e informe o estado de cada um.</p>
            </div>
          `}
        </aside>
      </div>
    </main>
  `;
}

const ORG_STOCKS = {
  'Abrigo São Francisco': [
    { name: 'Fralda geriátrica G (pacote 20 un.)', category: 'Higiene e Cuidado', criterion: 'Meta da ONG: 30 pacotes/mês (restam 4)', state: 'lack', updated: 'Atualizado hoje às 08h15' },
    { name: 'Óleo de soja (garrafa 900ml)', category: 'Despensa Básica', criterion: 'Meta da ONG: 24 garrafas/mês (restam 3)', state: 'lack', updated: 'Atualizado hoje às 08h15' },
    { name: 'Café torrado e moído (pacote 500g)', category: 'Despensa Básica', criterion: 'Meta da ONG: 16 pacotes/mês (restam 2)', state: 'lack', updated: 'Atualizado hoje às 08h15' },
    { name: 'Arroz tipo 1 (pacote 5kg)', category: 'Despensa Básica', criterion: 'Meta da ONG: 12 pacotes/mês (estoque atende o mês)', state: 'ok', updated: 'Atualizado ontem às 16h40' }
  ],
  'Casa de Apoio Esperança': [
    { name: 'Kits de higiene bucal (escova + creme)', category: 'Higiene e Limpeza', criterion: 'Meta da ONG: 40 kits/mês (restam 6)', state: 'lack', updated: 'Atualizado ontem às 18h10' },
    { name: 'Sabonete em barra (unidade)', category: 'Higiene e Limpeza', criterion: 'Meta da ONG: 60 un./mês (estoque suficiente)', state: 'ok', updated: 'Atualizado ontem às 18h10' },
    { name: 'Agasalhos adultos (peças)', category: 'Vestuário', criterion: 'Acima da capacidade de armazenamento deste mês', state: 'excess', updated: 'Atualizado ontem às 18h10' }
  ],
  'Cozinha Comunitária São José': [
    { name: 'Leite UHT integral (caixa 1L)', category: 'Alimentação', criterion: 'Meta da ONG: 60 litros/mês (restam 8)', state: 'lack', updated: 'Atualizado hoje às 07h45' },
    { name: 'Molho de tomate (sachê 340g)', category: 'Alimentação', criterion: 'Meta da ONG: 50 sachês/mês (restam 10)', state: 'lack', updated: 'Atualizado hoje às 07h45' },
    { name: 'Fubá mimoso (pacote 500g)', category: 'Despensa Básica', criterion: 'Acima da capacidade de armazenamento deste mês', state: 'excess', updated: 'Atualizado hoje às 07h45' }
  ],
  'Creche Comunitária Luz': [
    { name: 'Fralda infantil M (pacote 36 un.)', category: 'Higiene Infantil', criterion: 'Meta da ONG: 20 pacotes/mês (restam 3)', state: 'lack', updated: 'Atualizado há 12 dias' },
    { name: 'Achocolatado em pó (lata 400g)', category: 'Alimentação Infantil', criterion: 'Meta da ONG: 12 latas/mês (estoque suficiente)', state: 'ok', updated: 'Atualizado há 12 dias' }
  ],
  'Associação Bairro Solidário': [
    { name: 'Arroz tipo 1 (pacote 5kg)', category: 'Despensa Básica', criterion: 'Meta da ONG: 15 pacotes/mês (estoque suficiente)', state: 'ok', updated: 'Atualizado hoje às 10h20' },
    { name: 'Feijão carioca (pacote 1kg)', category: 'Despensa Básica', criterion: 'Meta da ONG: 20 pacotes/mês (estoque suficiente)', state: 'ok', updated: 'Atualizado hoje às 10h20' }
  ]
};

function renderOrgPublic() {
  const params = new URLSearchParams(window.location.search);
  const orgParam = params.get('org');
  const selectedOrg = appState.orgs.find(o => o.name === orgParam) || appState.orgs[0];
  const isDemoOtherOrg = selectedOrg && selectedOrg.name !== 'Lar Infantil Girassol';
  const displayStock = isDemoOtherOrg && ORG_STOCKS[selectedOrg.name]
    ? ORG_STOCKS[selectedOrg.name]
    : appState.stock;

  const counts = {
    lack: displayStock.filter(x => x.state === 'lack').length,
    ok: displayStock.filter(x => x.state === 'ok').length,
    excess: displayStock.filter(x => x.state === 'excess').length
  };
  const plural = (n, singular, pluralText) => `${n} ${n === 1 ? singular : pluralText}`;

  const pendingItem = appState.pendingDeliveryItem;

  return `
    <main>
      ${InternalHeader(
        'index.html',
        'Ver ONGs',
        selectedOrg ? selectedOrg.name : 'Lar Infantil Girassol',
        `${selectedOrg ? selectedOrg.address : 'Rua das Acácias, 240 - Vila Mariana'} • Recebimento presencial: Seg a Sáb, 08h às 17h`,
        appState.fromOrgPanel
          ? `<a class="btn btn-primary" href="painel-ong.html" onclick="handleReturnToOrgPanel()">← Voltar ao painel da ONG</a>`
          : '',
        true
      )}

      <section class="page-pad">
        <div class="summary">
          <div>
            ${StatusBadge('lack')}
            <span>
              PRECISA DE DOAÇÃO AGORA
              <strong>${plural(counts.lack, 'item em falta', 'itens em falta')}</strong>
            </span>
          </div>
          <div>
            ${StatusBadge('ok')}
            <span>
              ABASTECIMENTO REGULAR
              <strong>${plural(counts.ok, 'item suficiente', 'itens suficientes')}</strong>
            </span>
          </div>
          <div>
            ${StatusBadge('excess')}
            <span>
              ESTOQUE CHEIO (NÃO DOAR)
              <strong>${plural(counts.excess, 'item em excesso', 'itens em excesso')}</strong>
            </span>
          </div>
        </div>

        <div class="stock-list">
          ${displayStock.map(item => `
            <article class="stock-row tone-${item.state}">
              <div class="stock-copy">
                <div>
                  ${StatusBadge(item.state)}
                  <h2>${item.name}</h2>
                </div>
                <p>${item.category} • ${item.criterion}</p>
                <small>${item.updated}</small>
              </div>

              <div class="stock-actions">
                ${item.state === 'lack' ? `
                  <button type="button" class="btn btn-outline" onclick="openDeliveryConfirmModal('${item.name.replace(/'/g, "\\'")}')">Avisar que vou entregar</button>
                  <a class="btn btn-accent" href="doacao-pix.html?item=${encodeURIComponent(item.name)}">Doar via PIX →</a>
                ` : ''}
                ${item.state === 'ok' ? `
                  <p>Priorize itens em falta. Se tiver sobra, avise a ONG.</p>
                  <button type="button" class="btn btn-outline" onclick="openDeliveryConfirmModal('${item.name.replace(/'/g, "\\'")}')">Avisar que vou entregar</button>
                ` : ''}
                ${item.state === 'excess' ? `
                  <p>Item em excesso, por favor priorize outro item!</p>
                ` : ''}
              </div>
            </article>
          `).join('')}
        </div>
      </section>

      ${pendingItem ? `
        <div class="modal-backdrop" role="dialog" aria-modal="true" aria-labelledby="modal-delivery-title" onclick="if (event.target === this) closeDeliveryConfirmModal()">
          <div class="modal-card">
            <span class="modal-badge">CONFIRMAÇÃO DE ENTREGA PRESENCIAL</span>
            <h2 id="modal-delivery-title">Confirmar intenção de entrega?</h2>
            <p>Ao confirmar, a instituição será avisada de que você levará este item presencialmente para a fila de recebimentos.</p>
            <div class="modal-summary">
              <strong>${pendingItem}</strong>
              <span>Lar Infantil Girassol • Rua das Acácias, 240 - Vila Mariana</span>
              <span>Recebimento presencial: Seg a Sáb, 08h às 17h</span>
            </div>
            <div class="modal-actions">
              <button type="button" class="btn btn-outline" onclick="closeDeliveryConfirmModal()">Cancelar</button>
              <button type="button" class="btn btn-accent" onclick="confirmDeliveryIntent()">Confirmar entrega →</button>
            </div>
          </div>
        </div>
      ` : ''}
    </main>
  `;
}

function parsePixValue(raw) {
  if (!raw || typeof raw !== 'string') return { valid: false, num: null, formatted: null };
  const trimmed = raw.trim();
  if (!/^\d+([,.]\d{1,2})?$/.test(trimmed)) {
    return { valid: false, num: null, formatted: null };
  }
  const num = parseFloat(trimmed.replace(',', '.'));
  if (!Number.isFinite(num) || num < 5) {
    return { valid: false, num, formatted: null };
  }
  return { valid: true, num, formatted: num.toFixed(2).replace('.', ',') };
}

function renderPix() {
  const params = new URLSearchParams(window.location.search);
  const selectedItemName = params.get('item') || 'Sabão em pó (pacote 1kg)';
  const matchedStockItem = appState.stock.find(s => s.name === selectedItemName);
  const selectedItemState = matchedStockItem ? matchedStockItem.state : 'lack';

  const isCustom = appState.pixMode === 'custom' && (appState.customPix || '').trim().length > 0;
  const customParsed = isCustom ? parsePixValue(appState.customPix) : null;
  const hasError = isCustom && !customParsed.valid;
  const activeSuggested = !isCustom ? (appState.pixAmount || '20') : '';
  const displayAmount = isCustom
    ? (customParsed.valid ? customParsed.formatted : '0,00')
    : `${activeSuggested},00`;
  const qrGenerated = appState.pixGenerated && !hasError;

  return `
    <main>
      ${InternalHeader(
        'painel-doador.html',
        'Voltar',
        'Lar Infantil Girassol',
        'Doação via PIX vinculada a item prioritário',
        '',
        true
      )}

      <div class="pix-layout page-pad">
        <section class="panel pix-config">
          <div class="selected-item">
            <div>
              <span>ITEM ESCOLHIDO PARA APOIO</span>
              <h2>${selectedItemName}</h2>
            </div>
            ${StatusBadge(selectedItemState)}
          </div>

          <p class="pix-section-label">Contribuir com valor sugerido</p>
          <div class="amounts">
            <button type="button" class="${activeSuggested === '10' ? 'active' : ''}" onclick="handlePixAmount('10')">
              R$ 10,00
            </button>
            <button type="button" class="${activeSuggested === '20' ? 'active' : ''}" onclick="handlePixAmount('20')">
              R$ 20,00
            </button>
          </div>

          <label class="field">
            <span>Ou digite outro valor (R$)</span>
            <input 
              id="custom-pix-input"
              type="text"
              inputmode="decimal"
              class="${hasError ? 'input-error' : ''}"
              placeholder="Ex.: 35,00 (somente valores válidos)" 
              value="${appState.customPix || ''}"
              oninput="handleCustomPix(this.value)"
            />
            ${hasError ? `
              <small class="input-hint error">⚠ Insira um valor monetário válido (apenas números, mínimo R$ 5,00).</small>
            ` : isCustom ? `
              <small class="input-hint ok">✓ Valor monetário válido (R$ ${customParsed.formatted}) • Valor sugerido desmarcado.</small>
            ` : `
              <small class="input-hint">Aceita apenas valores monetários (mín. R$ 5,00). Ao digitar, desmarca o valor sugerido.</small>
            `}
          </label>

          <div class="row">
            <button type="button" class="btn btn-primary" ${hasError ? 'disabled' : ''} onclick="handleGeneratePix()">Gerar QR Code</button>
            <button type="button" class="btn btn-outline" onclick="handleCopyPix()">
              ${appState.copiedPix ? 'Chave copiada ✓' : 'Copiar chave PIX'}
            </button>
          </div>
        </section>

        <section class="panel qr-card">
          ${!qrGenerated ? `
            <div style="padding: 40px 10px; text-align: left;">
              <h2 style="font-size: 26px; line-height: 1.25; margin-bottom: 12px;">QR Code ainda não gerado</h2>
              <p style="font-size: 14px; line-height: 1.4; color: #1e293b;">
                ${hasError
                  ? 'Corrija o valor digitado (apenas números, mínimo R$ 5,00) para gerar o QR Code.'
                  : 'Escolha um valor válido e clique em <b>“Gerar QR Code”</b> para exibir o código.'}
              </p>
            </div>
          ` : `
            <h2>QR Code PIX pronto para leitura</h2>
            <p>Escaneie no aplicativo do seu banco ou use o código Copia e Cola:</p>
            <img src="assets/9029f.svg" alt="QR Code PIX" />
            <h3>R$ ${displayAmount} • ${selectedItemName}</h3>
            <small>Favorecido: Lar Infantil Girassol (CNPJ 12.345.678/0001-90)</small>

            <p class="pix-section-label">Chave PIX Copia e Cola</p>
            <code>00020126580014BR.GOV.BCB.PIX0136lar.girassol@eqsol.org.br</code>

            <button type="button" class="btn btn-accent full" onclick="handleConfirmPixNotify('${selectedItemName.replace(/'/g, "\\'")}', '${displayAmount.replace(/'/g, "\\'")}')">
              Já fiz o PIX - avisar a ONG →
            </button>
          `}
        </section>
      </div>
    </main>
  `;
}

function renderConfirmation() {
  const params = new URLSearchParams(window.location.search);
  const itemName = params.get('item') || 'Sabão em pó (pacote 1kg)';
  const valor = params.get('valor') || 'R$ 20,00';
  const tipo = params.get('tipo') || 'PIX Vinculado';
  const protocol = params.get('protocol') || '#EQ-2026-8492';

  return `
    <main>
      ${InternalHeader(
        'index.html',
        'Início',
        'Registro de Contribuição',
        'Lar Infantil Girassol • Vila Mariana'
      )}

      <section class="panel receipt-card">
        <div class="receipt-top">
          ${StatusBadge('ok', 'Aviso de doação enviado')}
          <code>Protocolo ${protocol}</code>
        </div>

        <h1>Obrigado pela sua contribuição, Lucas!</h1>
        <p>Registramos o seu aviso de apoio para o item abaixo na fila de conferência da instituição.</p>

        <div class="receipt-summary">
          <div>
            <small>INSTITUIÇÃO BENEFICIADA</small>
            <strong>Lar Infantil Girassol</strong>
          </div>
          <div>
            <small>INSUMO VINCULADO</small>
            <strong>${itemName}</strong>
          </div>
          <div>
            <small>MODALIDADE INFORMADA</small>
            <strong>${tipo} • ${valor}</strong>
          </div>
          <div>
            <small>ENDEREÇO E ATENDIMENTO</small>
            <strong>Rua das Acácias, 240 • Seg a Sáb, 8h às 17h</strong>
          </div>
        </div>

        <div class="next-step">
          <b>Próxima Etapa:</b>
          <p>
            ${tipo.toLowerCase().includes('presencial')
              ? 'Compareça à portaria da instituição dentro do horário de atendimento informado (não é necessário agendar dia específico).<br />Ao entregar o item, a equipe da ONG dará baixa no recebimento e o status no seu perfil mudará para “Recebido na portaria”.'
              : 'A coordenação confere o recebimento bancário e registra a compra do insumo.<br />Quando isso acontecer, o status no seu perfil mudará para “Aplicado na despensa”.'}
          </p>
        </div>

        <div class="row">
          <a class="btn btn-outline" href="painel-doador.html">← Voltar à página da ONG</a>
          <a class="btn btn-primary" href="perfil.html">Acompanhar no meu histórico →</a>
        </div>
      </section>
    </main>
  `;
}

function renderAdmin() {
  const openIdx = appState.openDropdownIndex;
  const pendingReceiptsCount = appState.receipts.filter(r => !r.confirmed).length;

  return `
    <main>
      <header class="internal-header">
        <a class="btn btn-outline" href="painel-doador.html" onclick="handleGoToPublicFromOrg()">← Página pública</a>
        <div class="header-copy">
          <strong>Gestão da Despensa - Lar Infantil Girassol</strong>
        </div>
        <div class="header-actions">
          <a class="btn btn-primary" href="recebimentos-ong.html">Recebimentos da Portaria (${pendingReceiptsCount})</a>
          <a class="btn btn-outline" href="index.html">Sair</a>
        </div>
      </header>

      <section class="profile-bar page-pad panel">
        <div>
          <h2>Perfil da Instituição: Lar Infantil Girassol (CNPJ 12.345.678/0001-90)</h2>
          <p>Responsável: ${appState.orgProfile?.manager || 'Maria Clara'} • Endereço: ${appState.orgProfile?.address || 'Rua das Acácias, 240 (Vila Mariana)'} • PIX: ${appState.orgProfile?.pix || 'lar.girassol@eqsol.org.br'}</p>
        </div>
        <button type="button" class="btn btn-outline" onclick="openEditOrgModal()">Editar dados da ONG</button>
      </section>

      <section class="panel admin-card">
        <div class="section-heading">
          <div>
            <h1>Itens e critérios da despensa</h1>
            <p>O estado é atualizado automaticamente pelas entradas e saídas na plataforma (ajuste manual disponível para doações externas).</p>
          </div>
          <button type="button" class="btn btn-primary" onclick="openAddItemModal()">+ Cadastrar item</button>
        </div>

        <div class="admin-list">
          ${appState.stock.map((item, i) => `
            <article class="admin-row tone-${item.state}">
              <div class="admin-copy">
                <div>
                  ${StatusBadge(item.state)}
                  <h2>${item.name}</h2>
                </div>
                <p>Estoque: <strong>${item.currentQty ?? 0}/${item.targetQty ?? 15} ${item.unit || 'un.'}</strong> • ${item.manualOverride ? 'Ajuste manual (doação externa)' : 'Cálculo automático'} • Critério: ${item.adminCriterion} • ${item.updated}</p>
              </div>

              <div class="admin-actions-inline">
                <button type="button" class="btn-mini" onclick="handleStockDelta(${i}, -1)" title="Registrar saída">− Saída</button>
                <button type="button" class="btn-mini" onclick="handleStockDelta(${i}, 1)" title="Registrar entrada">+ Entrada</button>
                <div class="dropdown">
                  <button type="button" onclick="handleToggleDropdown(${i})">
                    ${StatusBadge(item.state, `Ajuste manual: ${item.state === 'lack' ? 'Em falta' : (item.state === 'ok' ? 'Suficiente' : 'Em excesso')}`)}
                    <b>${openIdx === i ? '▴' : '▾'}</b>
                  </button>

                  ${openIdx === i ? `
                    <div class="dropdown-menu">
                      <button type="button" onclick="handleChangeStockState(${i}, 'lack')">
                        ${StatusBadge('lack')}
                        ${item.state === 'lack' ? '<b>✓</b>' : ''}
                      </button>
                      <button type="button" onclick="handleChangeStockState(${i}, 'ok')">
                        ${StatusBadge('ok')}
                        ${item.state === 'ok' ? '<b>✓</b>' : ''}
                      </button>
                      <button type="button" onclick="handleChangeStockState(${i}, 'excess')">
                        ${StatusBadge('excess')}
                        ${item.state === 'excess' ? '<b>✓</b>' : ''}
                      </button>
                    </div>
                  ` : ''}
                </div>
              </div>
            </article>
          `).join('')}
        </div>
      </section>

      ${appState.showAddItemModal ? `
        <div class="modal-backdrop" role="dialog" aria-modal="true" aria-labelledby="modal-add-item-title" onclick="if (event.target === this) closeAddItemModal()">
          <form class="modal-card" novalidate onsubmit="handleNewItemSubmit(event)">
            <span class="modal-badge ong">GESTÃO DA DESPENSA • NOVO INSUMO</span>
            <h2 id="modal-add-item-title">Cadastrar novo item na despensa</h2>
            <p>Defina o insumo, a meta mensal e o estoque atual para cálculo automático do estado.</p>

            <div class="modal-form">
              <label class="field">
                <span>Nome do item e embalagem *</span>
                <input id="new-item-name" type="text" placeholder="Ex.: Óleo de soja (garrafa 900ml)" required />
                <small id="new-item-name-hint" class="input-hint"></small>
              </label>

              <div class="modal-form-row">
                <label class="field">
                  <span>Categoria</span>
                  <select id="new-item-category">
                    <option value="Despensa Básica">Despensa Básica</option>
                    <option value="Alimentação Infantil">Alimentação Infantil</option>
                    <option value="Higiene e Limpeza">Higiene e Limpeza</option>
                    <option value="Vestuário e Acolhimento">Vestuário e Acolhimento</option>
                  </select>
                </label>

                <label class="field">
                  <span>Unidade</span>
                  <select id="new-item-unit">
                    <option value="un.">un.</option>
                    <option value="pacotes">pacotes</option>
                    <option value="latas">latas</option>
                    <option value="litros">litros</option>
                    <option value="kits">kits</option>
                  </select>
                </label>
              </div>

              <div class="modal-form-row">
                <label class="field">
                  <span>Meta mensal (mínimo) *</span>
                  <input id="new-item-target" type="number" min="1" placeholder="Ex.: 20" required />
                </label>

                <label class="field">
                  <span>Quantidade atual em estoque *</span>
                  <input id="new-item-qty" type="number" min="0" placeholder="Ex.: 4" required />
                </label>
              </div>
            </div>

            <div class="modal-actions" style="margin-top: 18px;">
              <button type="button" class="btn btn-outline" onclick="closeAddItemModal()">Cancelar</button>
              <button type="submit" class="btn btn-primary">+ Cadastrar item</button>
            </div>
          </form>
        </div>
      ` : ''}

      ${appState.showEditOrgModal ? `
        <div class="modal-backdrop" role="dialog" aria-modal="true" aria-labelledby="modal-edit-org-title">
          <form class="modal-card" novalidate onsubmit="handleEditOrgSubmit(event)">
            <span class="modal-badge ong">PERFIL DA INSTITUIÇÃO</span>
            <h2 id="modal-edit-org-title">Editar dados da ONG</h2>
            <p>Atualize as informações exibidas na página pública e nos comprovantes.</p>
            <div class="modal-form">
              <label class="field">
                <span>Responsável pela despensa</span>
                <input id="edit-org-manager" type="text" value="${appState.orgProfile?.manager || 'Maria Clara'}" required />
              </label>
              <label class="field">
                <span>Endereço para entregas presenciais</span>
                <input id="edit-org-address" type="text" value="${appState.orgProfile?.address || 'Rua das Acácias, 240 (Vila Mariana)'}" required />
              </label>
              <label class="field">
                <span>Chave PIX institucional</span>
                <input id="edit-org-pix" type="text" value="${appState.orgProfile?.pix || 'lar.girassol@eqsol.org.br'}" required />
              </label>
            </div>
            <div class="modal-actions" style="margin-top: 18px;">
              <button type="button" class="btn btn-outline" onclick="closeEditOrgModal()">Cancelar</button>
              <button type="submit" class="btn btn-primary">Salvar alterações</button>
            </div>
          </form>
        </div>
      ` : ''}
    </main>
  `;
}

function renderReceipts() {
  return `
    <main>
      ${InternalHeader(
        'painel-ong.html',
        'Despensa',
        'Recebimentos da Despensa - Lar Infantil Girassol',
        'Confirme entregas presenciais ou compras feitas com PIX recebido'
      )}

      <section class="panel receipts-card">
        <h1>Registrar entrada de doações</h1>
        <p>Registre doações recebidas na portaria ou dê baixa nos avisos enviados pelos doadores.</p>

        <form class="walkin-form" onsubmit="handleWalkinSubmit(event)">
          <label class="field">
            <span>Insumo recebido na portaria</span>
            <select id="walkin-item" required>
              ${appState.stock.map(s => `<option value="${s.name}">${s.name}</option>`).join('')}
            </select>
          </label>
          <label class="field">
            <span>Observação da entrega</span>
            <input id="walkin-obs" value="Ex.: 4 pacotes entregues na recepção" required />
          </label>
          <label class="field">
            <span>Estado da despensa após entrada</span>
            <select id="walkin-state" required>
              <option value="lack">Em falta</option>
              <option value="ok" selected>Suficiente</option>
              <option value="excess">Em excesso</option>
            </select>
          </label>
          <button type="submit" class="btn btn-primary">Registrar entrada</button>
        </form>

        <h2>Avisos de doação enviados por doadores</h2>
        <div class="receipt-list">
          ${appState.receipts.map((row, idx) => `
            <article class="receipt-row tone-${row.confirmed ? 'ok' : 'lack'}">
              <div>
                <div class="inline-title">
                  ${StatusBadge(row.confirmed ? 'ok' : 'lack', row.confirmed ? 'Entrada confirmada' : 'Aguardando baixa')}
                  <h3>${row.name}</h3>
                </div>
                <p>${row.detail}</p>
                ${row.sub ? `<small>${row.sub}</small>` : ''}
              </div>

              ${row.confirmed ? `
                <strong class="confirmed">Estoque marcado ${row.confirmedStateLabel || row.targetState || 'Suficiente'} ✓</strong>
              ` : `
                <div class="row">
                  <select id="receipt-sel-${idx}" aria-label="Novo estado da despensa para ${row.name}">
                    <option ${row.targetState === 'Suficiente' ? 'selected' : ''}>Mudar p/ Suficiente</option>
                    <option ${row.targetState === 'Em falta' ? 'selected' : ''}>Manter Em falta</option>
                    <option>Marcar Em excesso</option>
                  </select>
                  <button type="button" class="btn btn-primary" onclick="handleConfirmReceipt(${idx})">
                    Confirmar entrada
                  </button>
                </div>
              `}
            </article>
          `).join('')}
        </div>
      </section>
    </main>
  `;
}

function renderProfile() {
  const filter = appState.historyFilter || 'Todas';
  const filteredHistories = appState.histories.filter(h => filter === 'Todas' || h.kind === filter);
  const totalCount = appState.histories.length;
  const pixCount = appState.histories.filter(h => h.kind === 'PIX').length;
  const presCount = appState.histories.filter(h => h.kind === 'Presencial').length;
  const uniqueOrgsCount = new Set(appState.histories.map(h => (h.place || '').split('•')[0].trim()).filter(Boolean)).size || 1;

  return `
    <main>
      <header class="public-header">
        <div class="brand-static">${Brand()}</div>
        <div class="header-actions">
          <a class="btn btn-outline" href="index.html">← Ver ONGs</a>
          <a class="btn btn-outline" href="login.html">Sair</a>
        </div>
      </header>

      <div class="profile-layout page-pad">
        <aside class="panel donor-card">
          <img src="assets/05051.svg" alt="Avatar de Lucas Mendes" />
          <h2>Lucas Mendes</h2>
          <p>Doador comunitário desde out/2026</p>

          <div class="donor-info">
            <small>E-MAIL CADASTRADO</small>
            <strong>lucas.mendes@usp.br</strong>
          </div>
          <div class="donor-info">
            <small>CPF (PROTEGIDO)</small>
            <strong>***.290.518-**</strong>
          </div>
          <div class="donor-info">
            <small>REGIÃO DE PREFERÊNCIA</small>
            <strong>Vila Mariana / Centro - São Paulo</strong>
          </div>
          <div class="donor-info highlight">
            <small>CONTRIBUIÇÕES REGISTRADAS</small>
            <strong>${totalCount} ${totalCount === 1 ? 'contribuição' : 'contribuições'} em ${uniqueOrgsCount} ${uniqueOrgsCount === 1 ? 'instituição' : 'instituições'}</strong>
          </div>

          <button class="btn btn-outline full" onclick="showToast('Edição dos dados do perfil aberta.')">
            Editar dados cadastrais
          </button>
        </aside>

        <section class="panel history">
          <div class="section-heading">
            <div>
              <h1>Histórico de contribuições</h1>
              <p>Acompanhe o status de confirmação de cada doação realizada.</p>
            </div>
            <div class="pills">
              ${['Todas', 'PIX', 'Presencial'].map(x => {
                const count = x === 'Todas' ? totalCount : (x === 'PIX' ? pixCount : presCount);
                return `
                  <button type="button" class="${filter === x ? 'active' : ''}" aria-pressed="${filter === x}" onclick="handleHistoryFilter('${x}')">
                    ${x} (${count})
                  </button>
                `;
              }).join('')}
            </div>
          </div>

          ${filteredHistories.map(h => `
            <article class="history-row tone-${h.tone}">
              <div>
                <h2>${h.title}</h2>
                <p>${h.place}</p>
                <code>Protocolo ${h.protocol}</code>
              </div>
              ${StatusBadge(h.tone === 'ok' ? 'ok' : 'warning', h.status)}
            </article>
          `).join('')}
        </section>
      </div>
    </main>
  `;
}

/* ==========================================================================
   HANDLERS & DISPATCHERS
   ========================================================================== */

window.handleHomeSearch = function(val) {
  appState.homeSearch = val;
  persistState();
  const root = document.getElementById('app-root');
  if (root) root.innerHTML = renderHome();
};

window.handleHomeFilter = function(filter) {
  appState.homeFilter = filter;
  persistState();
  const root = document.getElementById('app-root');
  if (root) root.innerHTML = renderHome();
};

window.handleClearHomeFilters = function() {
  appState.homeSearch = '';
  appState.homeFilter = 'Todas';
  persistState();
  const root = document.getElementById('app-root');
  if (root) root.innerHTML = renderHome();
};

window.handleLoginRoleChange = function(role) {
  appState.loginRole = role;
  persistState();
  if (role === 'donor') {
    window.location.href = 'login-doador.html';
  } else {
    window.location.href = 'login.html';
  }
};

window.validateAuthField = function(inputEl, mode) {
  if (!inputEl) return false;
  const val = (inputEl.value || '').trim();
  const hintEl = document.getElementById(`${inputEl.id}-hint`);
  let valid = true;
  let msg = '';

  if (mode === 'email') {
    if (!val) {
      valid = false;
      msg = '⚠ Digite um e-mail para continuar.';
    } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(val)) {
      valid = false;
      msg = '⚠ E-mail inválido (ex.: nome@dominio.com).';
    } else {
      msg = '✓ E-mail válido';
    }
  } else if (mode === 'password') {
    if (!val) {
      valid = false;
      msg = '⚠ A senha deve estar preenchida.';
    } else {
      msg = '✓ Senha preenchida';
    }
  } else if (mode === 'register-password') {
    if (!val) {
      valid = false;
      msg = '⚠ Crie uma senha para continuar.';
    } else if (val.length < 8) {
      valid = false;
      msg = '⚠ A senha precisa ter no mínimo 8 caracteres.';
    } else {
      msg = '✓ Senha preenchida (mín. 8 caracteres)';
    }
    const confirmEl = document.getElementById('reg-password-confirm');
    if (confirmEl) validateAuthField(confirmEl, 'password-confirm');
  } else if (mode === 'password-confirm') {
    const passEl = document.getElementById('reg-password');
    const passVal = passEl ? (passEl.value || '').trim() : '';
    if (!val) {
      valid = false;
      msg = '⚠ Confirme sua senha.';
    } else if (val !== passVal) {
      valid = false;
      msg = '⚠ As senhas não coincidem.';
    } else {
      msg = '✓ Senhas conferem';
    }
  } else if (mode === 'required') {
    if (!val) {
      valid = false;
      msg = '⚠ Campo obrigatório.';
    } else {
      msg = '';
    }
  }

  inputEl.classList.toggle('input-error', !valid);
  if (hintEl) {
    hintEl.textContent = msg;
    hintEl.classList.remove('ok', 'error');
    if (msg) hintEl.classList.add(valid ? 'ok' : 'error');
  }
  return valid;
};

window.validateTermsCheckbox = function(checkboxEl) {
  if (!checkboxEl) return false;
  const checked = !!checkboxEl.checked;
  const hintEl = document.getElementById('reg-terms-hint');
  if (hintEl) {
    hintEl.textContent = checked ? '' : '⚠ Você precisa aceitar os Termos de Uso para continuar.';
    hintEl.classList.remove('ok', 'error');
    if (!checked) hintEl.classList.add('error');
  }
  return checked;
};

window.handleLoginSubmit = function(e, role) {
  e.preventDefault();
  const emailOk = validateAuthField(document.getElementById('login-email'), 'email');
  const passOk = validateAuthField(document.getElementById('login-password'), 'password');
  if (!emailOk || !passOk) {
    showToast('Preencha um e-mail válido e a senha para entrar.');
    return;
  }
  if (role === 'donor') {
    window.location.href = 'perfil.html';
  } else {
    window.location.href = 'painel-ong.html';
  }
};

window.handleRegisterSubmit = function(e, kind) {
  e.preventDefault();
  const form = e.target;
  const requiredInputs = form ? Array.from(form.querySelectorAll('input[required]')) : [];
  let allRequiredOk = true;

  requiredInputs.forEach(input => {
    if (input.type === 'checkbox') {
      if (!validateTermsCheckbox(input)) allRequiredOk = false;
    } else if (input.id === 'reg-email') {
      if (!validateAuthField(input, 'email')) allRequiredOk = false;
    } else if (input.id === 'reg-password') {
      if (!validateAuthField(input, 'register-password')) allRequiredOk = false;
    } else if (input.id === 'reg-password-confirm') {
      if (!validateAuthField(input, 'password-confirm')) allRequiredOk = false;
    } else {
      if (!validateAuthField(input, 'required')) allRequiredOk = false;
    }
  });

  if (!allRequiredOk) {
    showToast('Preencha todos os campos obrigatórios e aceite os Termos de Uso.');
    return;
  }
  if (kind === 'donor') {
    window.location.href = 'perfil.html';
  } else {
    window.location.href = 'painel-ong.html';
  }
};

window.handlePixAmount = function(amt) {
  appState.pixAmount = amt;
  appState.customPix = '';
  appState.pixMode = 'suggested';
  persistState();
  renderApp();
};

window.handleCustomPix = function(val) {
  const inputEl = document.getElementById('custom-pix-input');
  const selStart = inputEl ? inputEl.selectionStart : null;
  appState.customPix = val;
  if (val.trim().length > 0) {
    appState.pixMode = 'custom';
    appState.pixAmount = '';
  } else {
    appState.pixMode = 'suggested';
    appState.pixAmount = '20';
  }
  persistState();
  renderApp();
  const newInput = document.getElementById('custom-pix-input');
  if (newInput) {
    newInput.focus();
    if (selStart !== null) {
      newInput.setSelectionRange(selStart, selStart);
    }
  }
};

window.handleGeneratePix = function() {
  if (appState.pixMode === 'custom') {
    const parsed = parsePixValue(appState.customPix);
    if (!parsed.valid) {
      showToast('Insira um valor monetário válido (mínimo R$ 5,00).');
      return;
    }
  }
  appState.pixGenerated = true;
  persistState();
  renderApp();
  showToast('QR Code PIX gerado com sucesso!');
};

function generateProtocol() {
  return `#EQ-2026-${Math.floor(1000 + Math.random() * 9000)}`;
}

window.handleConfirmPixNotify = function(itemName, displayAmount) {
  const protocol = generateProtocol();
  appState.histories.unshift({
    title: `${itemName} - PIX (R$ ${displayAmount})`,
    place: 'Lar Infantil Girassol • Agora',
    protocol,
    status: 'Em conferência pela ONG',
    kind: 'PIX',
    tone: 'warning'
  });
  appState.receipts.unshift({
    key: itemName.split(' ')[0],
    name: itemName,
    detail: `Doador: Lucas Mendes • PIX vinculado (R$ ${displayAmount}) • Protocolo ${protocol}`,
    sub: 'Enviado agora • Escolha abaixo se o item continua em falta ou já atingiu o suficiente:',
    targetState: 'Suficiente',
    confirmed: false
  });
  appState.pixGenerated = false;
  persistState();
  window.location.href = `confirmacao.html?item=${encodeURIComponent(itemName)}&valor=${encodeURIComponent('R$ ' + displayAmount)}&tipo=PIX&protocol=${encodeURIComponent(protocol)}`;
};

window.handleGoToPublicFromOrg = function() {
  appState.fromOrgPanel = true;
  persistState();
};

window.handleReturnToOrgPanel = function() {
  appState.fromOrgPanel = false;
  persistState();
};

window.openDeliveryConfirmModal = function(itemName) {
  appState.pendingDeliveryItem = itemName;
  persistState();
  renderApp();
};

window.closeDeliveryConfirmModal = function() {
  appState.pendingDeliveryItem = null;
  persistState();
  renderApp();
};

window.confirmDeliveryIntent = function() {
  const itemName = appState.pendingDeliveryItem || 'Sabão em pó (pacote 1kg)';
  const protocol = generateProtocol();
  appState.histories.unshift({
    title: `${itemName} - Entrega presencial`,
    place: 'Lar Infantil Girassol • Agora',
    protocol,
    status: 'Aguardando entrega na portaria',
    kind: 'Presencial',
    tone: 'warning'
  });
  appState.receipts.unshift({
    key: itemName.split(' ')[0],
    name: itemName,
    detail: `Doador: Lucas Mendes • Entrega presencial agendada • Protocolo ${protocol}`,
    sub: 'Agendado agora • Escolha abaixo o estado do item após o recebimento:',
    targetState: 'Suficiente',
    confirmed: false
  });
  appState.pendingDeliveryItem = null;
  persistState();
  window.location.href = `confirmacao.html?item=${encodeURIComponent(itemName)}&tipo=Presencial&valor=Entrega%20Presencial&protocol=${encodeURIComponent(protocol)}`;
};

function computeAutoState(item) {
  const qty = Number(item.currentQty ?? 0);
  const target = Number(item.targetQty ?? 15);
  if (qty < target * 0.6) return 'lack';
  if (qty <= target) return 'ok';
  return 'excess';
}

window.handleStockDelta = function(idx, delta) {
  const item = appState.stock[idx];
  if (!item) return;
  item.currentQty = Math.max(0, Number(item.currentQty ?? 0) + delta);
  item.manualOverride = false;
  item.state = computeAutoState(item);
  item.updated = 'Atualizado agora (automático)';
  persistState();
  renderApp();
  showToast(`Estoque de "${item.name}" atualizado automaticamente (${item.currentQty}/${item.targetQty}).`);
};

window.handleCopyPix = function() {
  const code = '00020126580014BR.GOV.BCB.PIX0136lar.girassol@eqsol.org.br';
  if (navigator.clipboard) {
    navigator.clipboard.writeText(code).catch(() => {});
  }
  appState.copiedPix = true;
  persistState();
  renderApp();
  showToast('Chave PIX copiada para a área de transferência!');
};

window.handleToggleDropdown = function(idx) {
  appState.openDropdownIndex = appState.openDropdownIndex === idx ? null : idx;
  persistState();
  renderApp();
};

window.handleChangeStockState = function(idx, newState) {
  appState.stock[idx].state = newState;
  appState.stock[idx].manualOverride = true;
  appState.stock[idx].updated = 'Ajustado manualmente agora';
  appState.openDropdownIndex = null;
  persistState();
  renderApp();
  showToast(`Estado de "${appState.stock[idx].name}" ajustado manualmente!`);
};

window.openEditOrgModal = function() {
  appState.showEditOrgModal = true;
  persistState();
  renderApp();
};

window.closeEditOrgModal = function() {
  appState.showEditOrgModal = false;
  persistState();
  renderApp();
};

window.handleEditOrgSubmit = function(e) {
  e.preventDefault();
  const manager = (document.getElementById('edit-org-manager')?.value || '').trim() || 'Maria Clara';
  const address = (document.getElementById('edit-org-address')?.value || '').trim() || 'Rua das Acácias, 240 (Vila Mariana)';
  const pix = (document.getElementById('edit-org-pix')?.value || '').trim() || 'lar.girassol@eqsol.org.br';
  appState.orgProfile = { manager, address, pix };
  appState.showEditOrgModal = false;
  persistState();
  renderApp();
  showToast('Dados da instituição atualizados com sucesso!');
};

window.openAddItemModal = function() {
  appState.showAddItemModal = true;
  persistState();
  renderApp();
  const input = document.getElementById('new-item-name');
  if (input) input.focus();
};

window.closeAddItemModal = function() {
  appState.showAddItemModal = false;
  persistState();
  renderApp();
};

window.handleNewItemSubmit = function(e) {
  e.preventDefault();
  const nameEl = document.getElementById('new-item-name');
  const hintEl = document.getElementById('new-item-name-hint');
  const catEl = document.getElementById('new-item-category');
  const unitEl = document.getElementById('new-item-unit');
  const targetEl = document.getElementById('new-item-target');
  const qtyEl = document.getElementById('new-item-qty');

  const name = nameEl ? nameEl.value.trim() : '';
  if (!name) {
    if (nameEl) nameEl.classList.add('input-error');
    if (hintEl) {
      hintEl.textContent = '⚠ Informe o nome do item para cadastrar.';
      hintEl.className = 'input-hint error';
    }
    showToast('Informe o nome do item.');
    return;
  }

  const normalized = name.toLowerCase().replace(/\s+/g, ' ');
  const isDuplicate = appState.stock.some(item => {
    const existing = item.name.toLowerCase().replace(/\s+/g, ' ');
    return existing === normalized || existing.startsWith(normalized + ' (') || normalized.startsWith(existing.split(' (')[0]);
  });
  if (isDuplicate) {
    if (nameEl) nameEl.classList.add('input-error');
    if (hintEl) {
      hintEl.textContent = '⚠ Este item já está cadastrado na despensa.';
      hintEl.className = 'input-hint error';
    }
    showToast('Item duplicado! Este insumo já existe na despensa.');
    return;
  }

  const targetRaw = targetEl ? targetEl.value.trim() : '';
  const qtyRaw = qtyEl ? qtyEl.value.trim() : '';
  const parsedTarget = parseInt(targetRaw, 10);
  const parsedQty = parseInt(qtyRaw, 10);

  if (!targetRaw || Number.isNaN(parsedTarget) || parsedTarget < 1) {
    if (targetEl) targetEl.classList.add('input-error');
    showToast('Informe uma meta mensal válida (mínimo 1).');
    return;
  }
  if (targetEl) targetEl.classList.remove('input-error');

  if (qtyRaw === '' || Number.isNaN(parsedQty) || parsedQty < 0) {
    if (qtyEl) qtyEl.classList.add('input-error');
    showToast('Informe a quantidade atual em estoque (0 ou maior).');
    return;
  }
  if (qtyEl) qtyEl.classList.remove('input-error');

  const category = catEl ? catEl.value : 'Despensa Básica';
  const unit = unitEl ? unitEl.value : 'un.';
  const targetQty = parsedTarget;
  const currentQty = parsedQty;

  const newItem = {
    name,
    category,
    criterion: `Meta da ONG: ${targetQty} ${unit}/mês`,
    adminCriterion: `mínimo ${targetQty} ${unit}/mês`,
    currentQty,
    targetQty,
    unit,
    state: 'lack',
    updated: 'Atualizado agora (automático)'
  };
  newItem.state = computeAutoState(newItem);

  appState.stock.push(newItem);
  appState.showAddItemModal = false;
  persistState();
  renderApp();
  showToast(`Item "${name}" cadastrado na despensa!`);
};

window.handleWalkinSubmit = function(e) {
  e.preventDefault();
  const itemInput = document.getElementById('walkin-item');
  const obsInput = document.getElementById('walkin-obs');
  const stateInput = document.getElementById('walkin-state');

  const itemName = itemInput ? itemInput.value : 'Insumo presencial';
  const obs = obsInput ? obsInput.value : 'Entregue na portaria';
  const newState = stateInput ? stateInput.value : 'ok';

  // Update in stock if found
  const match = appState.stock.find(s => s.name.toLowerCase().includes(itemName.toLowerCase()));
  if (match) {
    match.state = newState;
    match.manualOverride = true;
    match.currentQty = Number(match.currentQty ?? 0) + 1;
    match.updated = 'Atualizado agora (portaria)';
  }

  const stateLabel = newState === 'lack' ? 'Em falta' : (newState === 'excess' ? 'Em excesso' : 'Suficiente');
  appState.receipts.unshift({
    key: itemName.split(' ')[0],
    name: itemName,
    detail: `Entrada na portaria • ${obs} • Baixa realizada agora`,
    sub: '',
    targetState: stateLabel,
    confirmedStateLabel: stateLabel,
    confirmed: true
  });

  persistState();
  showToast(`Entrada de "${itemName}" registrada na lista!`);
  renderApp();
};

window.handleConfirmReceipt = function(idx) {
  const row = appState.receipts[idx];
  const selEl = document.getElementById(`receipt-sel-${idx}`);
  const selectedText = selEl ? selEl.value : 'Mudar p/ Suficiente';

  let newState = 'ok';
  let label = 'Suficiente';
  if (selectedText.includes('Em falta')) {
    newState = 'lack';
    label = 'Em falta';
  } else if (selectedText.includes('Em excesso')) {
    newState = 'excess';
    label = 'Em excesso';
  }

  row.confirmed = true;
  row.confirmedStateLabel = label;

  // Match and update stock
  const match = appState.stock.find(s => s.name.includes(row.key));
  if (match) {
    match.state = newState;
    match.updated = 'Atualizado agora (recebimentos)';
  }

  persistState();
  renderApp();
  showToast(`Entrada confirmada! Estoque marcado como ${label}.`);
};

window.handleHistoryFilter = function(filter) {
  appState.historyFilter = filter;
  persistState();
  renderApp();
};

/* ==========================================================================
   APP BOOTSTRAP BY PATHNAME
   ========================================================================== */

function getCurrentRoute() {
  const path = window.location.pathname.toLowerCase();
  if (path.endsWith('login-doador.html')) return 'login-doador';
  if (path.endsWith('login.html')) return 'login';
  if (path.endsWith('cadastro-ong.html')) return 'register-org';
  if (path.endsWith('cadastro.html')) return 'register-donor';
  if (path.endsWith('painel-doador.html')) return 'org-public';
  if (path.endsWith('doacao-pix.html')) return 'pix';
  if (path.endsWith('confirmacao.html')) return 'confirmation';
  if (path.endsWith('painel-ong.html')) return 'admin';
  if (path.endsWith('recebimentos-ong.html')) return 'receipts';
  if (path.endsWith('perfil.html')) return 'profile';
  return 'home';
}

function renderApp() {
  const route = getCurrentRoute();
  const root = document.getElementById('app-root') || document.body;

  let html = '';
  switch (route) {
    case 'login-doador':
      html = renderLogin('donor');
      break;
    case 'login':
      html = renderLogin('ong');
      break;
    case 'register-donor':
      html = renderRegister('donor');
      break;
    case 'register-org':
      html = renderRegister('org');
      break;
    case 'org-public':
      html = renderOrgPublic();
      break;
    case 'pix':
      html = renderPix();
      break;
    case 'confirmation':
      html = renderConfirmation();
      break;
    case 'admin':
      html = renderAdmin();
      break;
    case 'receipts':
      html = renderReceipts();
      break;
    case 'profile':
      html = renderProfile();
      break;
    default:
      html = renderHome();
      break;
  }

  root.innerHTML = html;
}

document.addEventListener('keydown', function(e) {
  if (e.key === 'Escape') {
    if (appState.pendingDeliveryItem) {
      closeDeliveryConfirmModal();
    } else if (appState.showAddItemModal) {
      closeAddItemModal();
    } else if (appState.showEditOrgModal) {
      closeEditOrgModal();
    } else if (appState.openDropdownIndex !== null) {
      appState.openDropdownIndex = null;
      persistState();
      renderApp();
    }
    return;
  }

  if (e.key === 'Tab') {
    const dialog = document.querySelector('.modal-backdrop[role="dialog"]');
    if (!dialog) return;
    const focusables = dialog.querySelectorAll('a[href], button:not([disabled]), input:not([disabled]), select:not([disabled]), textarea:not([disabled]), [tabindex]:not([tabindex="-1"])');
    if (!focusables.length) return;
    const first = focusables[0];
    const last = focusables[focusables.length - 1];
    if (e.shiftKey && document.activeElement === first) {
      e.preventDefault();
      last.focus();
    } else if (!e.shiftKey && document.activeElement === last) {
      e.preventDefault();
      first.focus();
    }
  }
});

document.addEventListener('click', function(e) {
  if (appState.openDropdownIndex !== null && !e.target.closest('.dropdown')) {
    appState.openDropdownIndex = null;
    persistState();
    renderApp();
  }
});

document.addEventListener('DOMContentLoaded', renderApp);
