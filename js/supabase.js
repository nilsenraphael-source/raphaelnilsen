/**
 * SISTEMA FINANCEIRO RAPHAEL NILSEN
 * Integração com o Supabase (Cofre de Dados na Nuvem)
 */

class SupabaseService {
  constructor() {
    this.client = null;
    this.init();
  }

  init() {
    const config = typeof store !== 'undefined' ? store.data.settings.supabase : null;
    if (config && config.url && config.anonKey) {
      if (typeof window.supabase !== 'undefined' && window.supabase.createClient) {
        try {
          this.client = window.supabase.createClient(config.url, config.anonKey);
          console.log('[Cofre Supabase] Conectado com sucesso à nuvem.');
        } catch (e) {
          console.warn('[Cofre Supabase] Erro ao instanciar cliente:', e);
        }
      }
    }
  }

  isConfigured() {
    const config = typeof store !== 'undefined' ? store.data?.settings?.supabase : null;
    return !!(config && config.url && config.anonKey && !config.url.includes('seu-projeto'));
  }

  saveConfig(url, anonKey) {
    store.data.settings.supabase = {
      url: url.trim(),
      anonKey: anonKey.trim()
    };
    store.save(true);
    this.init();
  }

  // Sincronização Segura do Estado Completo do Sistema
  async syncToCloud(silent = false) {
    if (!this.client) this.init();
    if (!this.isConfigured() || !this.client) {
      return { success: false, reason: 'Cofre Supabase não configurado. Dados salvos com segurança no navegador!' };
    }

    try {
      const nowIso = new Date().toISOString();
      const payload = {
        user_email: (store.data.settings.userEmail || 'raphael_nilsen@hotmail.com').trim().toLowerCase(),
        data_json: store.data,
        updated_at: nowIso
      };

      const { data, error } = await this.client
        .from('financial_vault')
        .upsert(payload, { onConflict: 'user_email' });

      if (error) throw error;

      // Sincroniza também as tabelas relacionais individuais no Supabase
      await this.syncToRelationalTables(store.data);

      store.data.settings.lastSync = nowIso;
      store._hasPendingCloudSync = false;
      try { localStorage.removeItem('rf_pending_cloud_sync'); } catch (_) {}
      store.save(true); // salva lastSync sem disparar novo loop
      this.lastError = null;
      if (!silent) console.log('[Cofre Supabase] Sincronização concluída com sucesso às ' + nowIso);
      return { success: true, message: 'Dados salvos com sucesso no Cofre Supabase!', timestamp: nowIso };
    } catch (e) {
      console.error('[Cofre Supabase] Erro ao sincronizar:', e);
      this.lastError = e.message || 'Erro ao sincronizar com o Supabase';
      return { success: false, error: this.lastError };
    }
  }

  // Sincronização Individual para cada Tabela Relacional
  async syncToRelationalTables(data) {
    if (!this.client) this.init();
    if (!this.client || !this.isConfigured()) return;
    const email = (data.settings?.userEmail || 'raphael_nilsen@hotmail.com').trim().toLowerCase();
    const nowIso = new Date().toISOString();

    try {
      // 1. Contas Bancárias
      if (Array.isArray(data.accounts) && data.accounts.length > 0) {
        const rows = data.accounts.map(a => ({
          id: String(a.id),
          user_email: email,
          nome: a.name || '',
          tipo: a.type || '',
          saldo: Number(a.balance) || 0,
          cor: a.color || '',
          updated_at: nowIso
        }));
        await this.client.from('contas_bancarias').upsert(rows);
      }

      // 2. Receitas (todos os anos e meses)
      const revenues = [];
      const yearsObj = data.years || { [store?.activeYear || new Date().getFullYear()]: data.months };
      for (const [yStr, mObj] of Object.entries(yearsObj)) {
        const y = parseInt(yStr, 10);
        if (!mObj || typeof mObj !== 'object') continue;
        for (let m = 1; m <= 12; m++) {
          if (mObj[m] && Array.isArray(mObj[m].revenues)) {
            mObj[m].revenues.forEach(r => {
              revenues.push({
                id: String(r.id),
                user_email: email,
                ano: y,
                mes: m,
                descricao: r.source || r.description || 'Rendimento',
                valor: Number(r.value) || 0,
                data: r.date || '',
                status: r.status || 'Pendente',
                banco: r.bank || '',
                tipo: r.type || 'mensal',
                updated_at: nowIso
              });
            });
          }
        }
      }
      if (revenues.length > 0) {
        await this.client.from('receitas').upsert(revenues);
      }

      // 3. Despesas Fixas
      const fixedExpenses = [];
      for (const [yStr, mObj] of Object.entries(yearsObj)) {
        const y = parseInt(yStr, 10);
        if (!mObj || typeof mObj !== 'object') continue;
        for (let m = 1; m <= 12; m++) {
          if (mObj[m] && Array.isArray(mObj[m].fixedExpenses)) {
            mObj[m].fixedExpenses.forEach(f => {
              fixedExpenses.push({
                id: String(f.id),
                user_email: email,
                ano: y,
                mes: m,
                descricao: f.name || f.description || '',
                valor_previsto: Number(f.valueExpected) || 0,
                valor_pago: Number(f.valuePaid) || 0,
                data_vencimento: f.dueDay ? String(f.dueDay) : (f.dueDate || ''),
                status: f.status || 'Pendente',
                banco: f.bank || '',
                updated_at: nowIso
              });
            });
          }
        }
      }
      if (fixedExpenses.length > 0) {
        await this.client.from('despesas_fixas').upsert(fixedExpenses);
      }

      // 4. Despesas Variáveis
      const variableExpenses = [];
      for (const [yStr, mObj] of Object.entries(yearsObj)) {
        const y = parseInt(yStr, 10);
        if (!mObj || typeof mObj !== 'object') continue;
        for (let m = 1; m <= 12; m++) {
          if (mObj[m] && Array.isArray(mObj[m].variableExpenses)) {
            mObj[m].variableExpenses.forEach(v => {
              variableExpenses.push({
                id: String(v.id),
                user_email: email,
                ano: y,
                mes: m,
                descricao: v.description || v.name || '',
                valor: Number(v.value) || 0,
                data: v.date || '',
                categoria: v.category || '',
                banco: v.bank || '',
                updated_at: nowIso
              });
            });
          }
        }
      }
      if (variableExpenses.length > 0) {
        await this.client.from('despesas_variaveis').upsert(variableExpenses);
      }

      // 5. Compras no Cartão
      if (Array.isArray(data.cardPurchases) && data.cardPurchases.length > 0) {
        const cardRows = data.cardPurchases.map(cp => ({
          id: String(cp.id),
          user_email: email,
          descricao: cp.description || '',
          estabelecimento: cp.place || '',
          cartao: cp.card || '',
          data_compra: cp.date || '',
          valor_total: Number(cp.totalAmount) || 0,
          parcelas: parseInt(cp.installments, 10) || 1,
          ano_inicio: parseInt(cp.startYear, 10) || new Date().getFullYear(),
          mes_inicio: parseInt(cp.startMonth, 10) || 1,
          updated_at: nowIso
        }));
        await this.client.from('compras_cartao').upsert(cardRows);
      }

      // 6. Investimentos Bolsa
      if (data.investments && Array.isArray(data.investments.stocks) && data.investments.stocks.length > 0) {
        const stockRows = data.investments.stocks.map(s => ({
          id: String(s.id),
          user_email: email,
          ticker: s.ticker || s.name || '',
          tipo: s.type || 'Ação',
          quantidade: Number(s.shares || s.quantity) || 0,
          preco_medio: Number(s.pricePerShare || s.averagePrice) || 0,
          total_aplicado: Number(s.total || s.totalInvested || (Number(s.shares) * Number(s.pricePerShare))) || 0,
          data_compra: s.date || '',
          updated_at: nowIso
        }));
        await this.client.from('investimentos_bolsa').upsert(stockRows);
      }

      // 6.1 Rendimentos Bolsa
      if (data.investments && Array.isArray(data.investments.stockEarnings) && data.investments.stockEarnings.length > 0) {
        const earnRows = data.investments.stockEarnings.map(e => ({
          id: String(e.id),
          user_email: email,
          ticker: e.ticker || '',
          tipo: e.type || 'Dividendo',
          data: e.date || '',
          valor: Number(e.amount) || 0,
          banco: e.bank || '',
          notas: e.notes || '',
          updated_at: nowIso
        }));
        await this.client.from('investimentos_rendimentos_bolsa').upsert(earnRows);
      }

      // 7. Investimentos Caixinhas
      if (data.investments && Array.isArray(data.investments.nubankBoxes) && data.investments.nubankBoxes.length > 0) {
        const boxRows = data.investments.nubankBoxes.map(b => ({
          id: String(b.id),
          user_email: email,
          nome: b.name || '',
          valor: Number(b.amount) || 0,
          status: b.status || 'Ativa',
          data_aplicacao: b.date || '',
          updated_at: nowIso
        }));
        await this.client.from('investimentos_caixinhas').upsert(boxRows);
      }

      // 8. Troco Jotur
      if (data.jotur && Array.isArray(data.jotur.history) && data.jotur.history.length > 0) {
        const joturRows = data.jotur.history.map(j => ({
          id: String(j.id || ('jt_' + new Date(j.timestamp || Date.now()).getTime())),
          user_email: email,
          data_hora: j.date || j.timestamp || nowIso,
          troco_base: Number(j.baseAmount || data.jotur.baseAmount) || 200,
          total_contado: Number(j.totalCounted) || 0,
          resultado: j.diffText || j.status || '',
          updated_at: nowIso
        }));
        await this.client.from('troco_jotur').upsert(joturRows);
      }

      // 8.1 Troco Mastes (R$ 400,00)
      if (data.trocoMastes && Array.isArray(data.trocoMastes.history) && data.trocoMastes.history.length > 0) {
        const mastesRows = data.trocoMastes.history.map(m => ({
          id: String(m.id || ('ms_' + new Date(m.date || Date.now()).getTime())),
          user_email: email,
          data_hora: m.date || nowIso,
          troco_base: Number(m.baseAmount || data.trocoMastes.baseAmount) || 400,
          total_contado: Number(m.totalCounted) || 0,
          resultado: m.diffText || m.status || '',
          updated_at: nowIso
        }));
        await this.client.from('troco_mastes').upsert(mastesRows).catch(() => {});
      }

      // 9. Cofre de Senhas
      if (Array.isArray(data.passwords) && data.passwords.length > 0) {
        const pwdRows = data.passwords.map(p => ({
          id: String(p.id),
          user_email: email,
          servico: p.banco || p.service || p.servico || 'Credencial',
          categoria: p.tabela || p.category || p.categoria || 'bancos_cartoes',
          usuario: p.login || p.username || p.tipo_conta || '',
          senha: p.senha_principal || p.password || p.senha || '',
          url: p.pix || p.url || '',
          notas: p.notes || p.observacoes || (typeof p === 'object' ? JSON.stringify(p) : ''),
          updated_at: nowIso
        }));
        await this.client.from('cofre_senhas').upsert(pwdRows).catch(err => {
          console.warn('[Supabase] Aviso ao sincronizar cofre_senhas:', err);
        });
      }

      // 10. Sonhos e Metas
      if (Array.isArray(data.dreams) && data.dreams.length > 0) {
        const dreamRows = data.dreams.map(d => ({
          id: String(d.id),
          user_email: email,
          titulo: d.title || '',
          valor_alvo: Number(d.targetAmount) || 0,
          valor_atual: Number(d.currentAmount) || 0,
          data_alvo: d.deadline || '',
          categoria: d.category || '',
          updated_at: nowIso
        }));
        await this.client.from('sonhos_metas').upsert(dreamRows);
      }

      // 11. Bombeiro
      if (Array.isArray(data.firefighterRecords) && data.firefighterRecords.length > 0) {
        const ffRows = data.firefighterRecords.map(f => ({
          id: String(f.id),
          user_email: email,
          mes_referencia: f.month || '',
          data_solicitada: f.requestDate || '',
          data_pagamento: f.paymentDate || '',
          valor: Number(f.amount) || 0,
          status: f.status || 'Pendente',
          updated_at: nowIso
        }));
        await this.client.from('bombeiro_ressarcimento').upsert(ffRows);
      }
    } catch (e) {
      console.warn('[Cofre Supabase] Aviso na sincronização relacional:', e);
    }
  }

  // Deletar linha específica de qualquer tabela
  async deleteRowFromTable(tableName, id) {
    if (!this.client) this.init();
    if (!this.client || !this.isConfigured()) return;
    try {
      await this.client.from(tableName).delete().eq('id', String(id));
    } catch (e) {
      console.warn(`[Cofre Supabase] Erro ao deletar de ${tableName}:`, e);
    }
  }

  // Testar Conexão em Tempo Real
  async testConnection() {
    if (!this.client) this.init();
    if (!this.isConfigured() || !this.client) {
      return { ok: false, error: 'Cofre Supabase não configurado.' };
    }
    try {
      const startTime = performance.now();
      const { data, error } = await this.client
        .from('financial_vault')
        .select('updated_at')
        .limit(1);
      const latency = Math.round(performance.now() - startTime);
      if (error) throw error;
      this.lastError = null;
      return { ok: true, latency };
    } catch (e) {
      this.lastError = e.message || 'Falha na resposta do servidor Supabase';
      return { ok: false, error: this.lastError };
    }
  }

  // Carregar dados da Nuvem
  async loadFromCloud(silent = false) {
    if (!this.client) this.init();
    if (!this.isConfigured() || !this.client) {
      return { success: false, reason: 'Cofre Supabase não configurado' };
    }

    const email = (store.data.settings?.userEmail || 'raphael_nilsen@hotmail.com').trim().toLowerCase();

    try {
      const { data, error } = await this.client
        .from('financial_vault')
        .select('data_json, updated_at')
        .eq('user_email', email)
        .single();

      if (error && error.code !== 'PGRST116') { // PGRST116 = zero rows found
        throw error;
      }

      if (data && data.data_json && data.data_json.accounts && Array.isArray(data.data_json.accounts)) {
        const localBefore = store.data || {};
        let pendingLocalTs = 0;
        try { pendingLocalTs = Number(localStorage.getItem('rf_pending_cloud_sync') || 0); } catch (_) {}
        const hasPersistedPendingSync = pendingLocalTs > 0 && (Date.now() - pendingLocalTs < 5 * 60 * 1000);
        const hasPendingLocalMutation = hasPersistedPendingSync || store._hasPendingCloudSync || (store._lastLocalMutationAt && (Date.now() - store._lastLocalMutationAt < 10000));

        const cloudInv = data.data_json.investments || {};
        const localInv = localBefore.investments || {};

        store.data = { ...INITIAL_DATABASE, ...data.data_json };
        if (!store.data.settings) store.data.settings = {};
        store.data.settings = { ...INITIAL_DATABASE.settings, ...store.data.settings };
        if (!store.data.settings.userEmail) store.data.settings.userEmail = 'raphael_nilsen@hotmail.com';
        if (!store.data.settings.userPasswordHash) store.data.settings.userPasswordHash = '12345';
        store.data.settings.lastSync = data.updated_at;

        // Preserva alterações locais pendentes ou configurações locais que ainda não haviam subido para a nuvem
        if (hasPendingLocalMutation) {
          if (Array.isArray(localBefore.accounts)) store.data.accounts = localBefore.accounts;
          if (Array.isArray(localBefore.creditCards)) store.data.creditCards = localBefore.creditCards;
          if (localBefore.systemGroups) store.data.systemGroups = localBefore.systemGroups;
        } else {
          if (!data.data_json.systemGroups && localBefore.systemGroups) {
            store.data.systemGroups = localBefore.systemGroups;
          }
          if (!Array.isArray(data.data_json.creditCards) && Array.isArray(localBefore.creditCards)) {
            store.data.creditCards = localBefore.creditCards;
          }
        }
        if (typeof normalizeSystemGroupsData === 'function') {
          normalizeSystemGroupsData(store.data);
        }

        // Usa a nuvem como fonte da verdade para refletir edições e exclusões em todos os dispositivos,
        // preservando alterações locais apenas se o usuário acabou de editar antes da sincronização concluir.
        const pickInvList = (cloudArr, localArr, fallbackArr) => {
          if (hasPendingLocalMutation && Array.isArray(localArr)) return localArr;
          if (Array.isArray(cloudArr) && cloudArr.length > 0) return cloudArr;
          if (Array.isArray(localArr) && localArr.length > 0) return localArr;
          return JSON.parse(JSON.stringify(fallbackArr || []));
        };

        store.data.investments = {
          stocks: pickInvList(cloudInv.stocks, localInv.stocks, INITIAL_DATABASE.investments.stocks),
          stockEarnings: pickInvList(cloudInv.stockEarnings, localInv.stockEarnings, INITIAL_DATABASE.investments.stockEarnings),
          nubankBoxes: pickInvList(cloudInv.nubankBoxes, localInv.nubankBoxes, INITIAL_DATABASE.investments.nubankBoxes),
          nubankEarnings: pickInvList(cloudInv.nubankEarnings, localInv.nubankEarnings, INITIAL_DATABASE.investments.nubankEarnings)
        };

        // Garante vínculo correto entre years e months ativo após restaurar da nuvem
        const currYear = new Date().getFullYear();
        if (!store.data.years || typeof store.data.years !== 'object') {
          store.data.years = {};
        }
        if (!store.data.years[currYear]) {
          store.data.years[currYear] = store.data.months || createEmptyMonths();
        }
        store.activeYear = Number(store.data.activeYear) || currYear;
        if (!store.data.years[store.activeYear]) {
          store.data.years[store.activeYear] = createEmptyMonths();
        }
        store.data.months = store.data.years[store.activeYear];

        // IMPORTANTE: Carrega todas as compras reais da tabela compras_cartao
        try {
          const { data: cardRows, error: cardErr } = await this.client
            .from('compras_cartao')
            .select('*')
            .eq('user_email', email);

          if (!cardErr && Array.isArray(cardRows) && cardRows.length > 0) {
            store.data.cardPurchases = cardRows.map(r => ({
              id: r.id,
              description: r.descricao,
              place: r.estabelecimento,
              card: r.cartao,
              date: r.data_compra,
              totalAmount: Number(r.valor_total) || 0,
              installments: Number(r.parcelas) || 1,
              startMonth: Number(r.mes_inicio) || 1,
              startYear: Number(r.ano_inicio) || new Date().getFullYear()
            }));
          }
        } catch (cardErr) {
          console.warn('[Supabase] Erro ao carregar compras_cartao:', cardErr);
        }

        store.save(true);
        if (hasPendingLocalMutation) {
          this.syncToCloud(true);
        }
        this.lastError = null;
        if (!silent) console.log('[Cofre Supabase] Dados carregados da nuvem com sucesso.');
        return { success: true, message: 'Dados restaurados com sucesso da nuvem!' };
      } else {
        // Se a nuvem tem apenas um registro parcial/teste, verifica compras_cartao antes
        try {
          const { data: cardRows } = await this.client
            .from('compras_cartao')
            .select('*')
            .eq('user_email', email);

          if (Array.isArray(cardRows) && cardRows.length > 0) {
            store.data.cardPurchases = cardRows.map(r => ({
              id: r.id,
              description: r.descricao,
              place: r.estabelecimento,
              card: r.cartao,
              date: r.data_compra,
              totalAmount: Number(r.valor_total) || 0,
              installments: Number(r.parcelas) || 1,
              startMonth: Number(r.mes_inicio) || 1,
              startYear: Number(r.ano_inicio) || new Date().getFullYear()
            }));
            store.save(true);
          }
        } catch (_) {}

        this.syncToCloud(true);
        return { success: false, reason: 'Nenhum backup completo na nuvem. Dados locais enviados com sucesso.' };
      }
    } catch (e) {
      console.error('[Cofre Supabase] Erro ao carregar:', e);
      this.lastError = e.message;
      return { success: false, error: e.message };
    }
  }
}

const supabaseService = new SupabaseService();
window.supabaseService = supabaseService;

