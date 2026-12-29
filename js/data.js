/**
 * SISTEMA FINANCEIRO RAPHAEL NILSEN
 * Módulo de Dados, Persistência Local e Regras de Negócio
 */

const STORAGE_KEY = 'sf_raphael_nilsen_data_v1';
const SESSION_KEY = 'sf_raphael_nilsen_session';

// Estrutura inicial padrão de alta fidelidade
// Estrutura inicial padrão de alta fidelidade
function createEmptyMonths() {
  return {
    1: { name: 'Janeiro', revenues: [], fixedExpenses: [], variableExpenses: [], transfers: [] },
    2: { name: 'Fevereiro', revenues: [], fixedExpenses: [], variableExpenses: [], transfers: [] },
    3: { name: 'Março', revenues: [], fixedExpenses: [], variableExpenses: [], transfers: [] },
    4: { name: 'Abril', revenues: [], fixedExpenses: [], variableExpenses: [], transfers: [] },
    5: { name: 'Maio', revenues: [], fixedExpenses: [], variableExpenses: [], transfers: [] },
    6: { name: 'Junho', revenues: [], fixedExpenses: [], variableExpenses: [], transfers: [] },
    7: { name: 'Julho', revenues: [], fixedExpenses: [], variableExpenses: [], transfers: [] },
    8: { name: 'Agosto', revenues: [], fixedExpenses: [], variableExpenses: [], transfers: [] },
    9: { name: 'Setembro', revenues: [], fixedExpenses: [], variableExpenses: [], transfers: [] },
    10: { name: 'Outubro', revenues: [], fixedExpenses: [], variableExpenses: [], transfers: [] },
    11: { name: 'Novembro', revenues: [], fixedExpenses: [], variableExpenses: [], transfers: [] },
    12: { name: 'Dezembro', revenues: [], fixedExpenses: [], variableExpenses: [], transfers: [] }
  };
}

const INITIAL_DATABASE = {
  // 1. Contas Bancárias / Saldos
  accounts: [
    { id: 'bradesco', name: 'Bradesco', type: 'Conta Corrente', balance: 0.00, color: '#dc2626' },
    { id: 'nubank', name: 'Nubank (Nu)', type: 'Conta Digital', balance: 0.00, color: '#8b5cf6' },
    { id: 'bb', name: 'Banco do Brasil (BB)', type: 'Conta Corrente', balance: 0.00, color: '#eab308' },
    { id: 'caixa-p', name: 'Caixa Econômica (Poupança)', type: 'Poupança', balance: 0.00, color: '#0284c7' },
    { id: 'caixa-cp', name: 'Caixa Econômica (Caixa CP)', type: 'Conta Pagamento', balance: 0.00, color: '#0ea5e9' },
    { id: 'seven', name: 'Seven', type: 'Conta / Cartão', balance: 0.00, color: '#475569' },
    { id: 'carteira', name: 'Carteira (Dinheiro Físico)', type: 'Dinheiro', balance: 0.00, color: '#10b981' }
  ],

  // 2. Gestão Mensal (Janeiro a Dezembro)
  // Estrutura de cada mês: { revenues: [], fixedExpenses: [], variableExpenses: [] }
  months: createEmptyMonths(),

  // Suporte a Múltiplos Anos
  years: {},

  // 3. Cartões de Crédito
  creditCards: [
    { id: 'master', name: 'Mastercard', limit: 0, closingDay: 1, dueDay: 10, color: '#f59e0b' },
    { id: 'nubank_card', name: 'Nubank (Nu)', limit: 0, closingDay: 5, dueDay: 15, color: '#8b5cf6' }
  ],
  // Compras no Cartão
  cardPurchases: [],

  // 4. Sonhos / Compras Futuras
  dreams: [],

  // 5. Bombeiro Comunitário
  firefighterRecords: [],

  // 6. Controle de Troco Jotur (Base R$ 200,00)
  jotur: {
    baseAmount: 200.00,
    history: [],
    annualAccumulated: []
  },

  // 6.1 Controle de Troco Mastes (Base R$ 400,00)
  trocoMastes: {
    baseAmount: 400.00,
    history: [],
    annualAccumulated: []
  },

  // 7. Investimentos (257 registros - INVESTIMENTOS 2026 - Dados.pdf)
  investments: {
    stocks: [
      {"id":"stk_2026_001","ticker":"BTCI11","type":"FII","date":"2026-10-14","shares":33,"pricePerShare":9,"total":297},
      {"id":"stk_2026_002","ticker":"MXRF11","type":"FII","date":"2026-09-08","shares":31,"pricePerShare":9.18,"total":284.58},
      {"id":"stk_2026_003","ticker":"RURA11","type":"FII","date":"2026-08-11","shares":35,"pricePerShare":8.04,"total":281.4},
      {"id":"stk_2026_004","ticker":"RURA11","type":"FII","date":"2026-07-08","shares":32,"pricePerShare":8.14,"total":260.48},
      {"id":"stk_2026_005","ticker":"MXRF11","type":"FII","date":"2026-06-09","shares":25,"pricePerShare":9.73,"total":243.25},
      {"id":"stk_2026_006","ticker":"BTCI11","type":"FII","date":"2026-05-27","shares":6,"pricePerShare":9.22,"total":55.32},
      {"id":"stk_2026_007","ticker":"KISU11","type":"FII","date":"2026-05-11","shares":35,"pricePerShare":6.63,"total":232.05},
      {"id":"stk_2026_008","ticker":"KISU11","type":"FII","date":"2026-04-15","shares":42,"pricePerShare":7.03,"total":295.26},
      {"id":"stk_2026_009","ticker":"BTCI11","type":"FII","date":"2026-03-10","shares":34,"pricePerShare":9.28,"total":315.52},
      {"id":"stk_2026_010","ticker":"BBAS3","type":"AÃ§Ã£o","date":"2026-01-26","shares":1,"pricePerShare":24.09,"total":24.09},
      {"id":"stk_2026_011","ticker":"TAEE3","type":"AÃ§Ã£o","date":"2026-01-28","shares":14,"pricePerShare":14.4,"total":201.6},
      {"id":"stk_2026_012","ticker":"TAEE3","type":"AÃ§Ã£o","date":"2026-01-28","shares":14,"pricePerShare":14.39,"total":201.46},
      {"id":"stk_2026_013","ticker":"KISU11","type":"FII","date":"2025-12-16","shares":39,"pricePerShare":6.74,"total":262.86},
      {"id":"stk_2026_014","ticker":"KISU11","type":"FII","date":"2025-11-24","shares":38,"pricePerShare":6.77,"total":257.26},
      {"id":"stk_2026_015","ticker":"RURA11","type":"FII","date":"2025-10-17","shares":31,"pricePerShare":8.2,"total":254.2},
      {"id":"stk_2026_016","ticker":"KISU11","type":"FII","date":"2025-09-30","shares":25,"pricePerShare":6.83,"total":170.75},
      {"id":"stk_2026_017","ticker":"MXRF11","type":"FII","date":"2025-09-30","shares":8,"pricePerShare":9.78,"total":78.24},
      {"id":"stk_2026_018","ticker":"BBAS3","type":"AÃ§Ã£o","date":"2025-08-13","shares":13,"pricePerShare":19.3,"total":250.9},
      {"id":"stk_2026_019","ticker":"KISU11","type":"FII","date":"2025-07-14","shares":36,"pricePerShare":6.89,"total":248.04},
      {"id":"stk_2026_020","ticker":"BBAS3","type":"AÃ§Ã£o","date":"2025-06-13","shares":14,"pricePerShare":21.61,"total":302.54},
      {"id":"stk_2026_021","ticker":"KISU11","type":"FII","date":"2025-06-13","shares":2,"pricePerShare":6.85,"total":13.7},
      {"id":"stk_2026_022","ticker":"RURA11","type":"FII","date":"2025-04-28","shares":43,"pricePerShare":7.88,"total":338.84},
      {"id":"stk_2026_023","ticker":"BTCI11","type":"FII","date":"2025-04-28","shares":15,"pricePerShare":8.99,"total":134.85},
      {"id":"stk_2026_024","ticker":"KISU11","type":"FII","date":"2025-04-28","shares":34,"pricePerShare":7.2,"total":244.8},
      {"id":"stk_2026_025","ticker":"XPML11","type":"FII","date":"2025-02-21","shares":2,"pricePerShare":97.23,"total":194.46},
      {"id":"stk_2026_026","ticker":"RURA11","type":"FII","date":"2025-02-21","shares":5,"pricePerShare":7.27,"total":36.35},
      {"id":"stk_2026_027","ticker":"XPML11","type":"FII","date":"2025-01-20","shares":2,"pricePerShare":95.06,"total":190.12},
      {"id":"stk_2026_028","ticker":"KISU11","type":"FII","date":"2025-01-20","shares":5,"pricePerShare":6.89,"total":34.45},
      {"id":"stk_2026_029","ticker":"BBAS3","type":"AÃ§Ã£o","date":"2024-12-27","shares":40,"pricePerShare":24.01,"total":960.4},
      {"id":"stk_2026_030","ticker":"RURA11","type":"FII","date":"2024-10-23","shares":31,"pricePerShare":8.19,"total":253.89},
      {"id":"stk_2026_031","ticker":"BBAS3","type":"AÃ§Ã£o","date":"2024-09-13","shares":11,"pricePerShare":28.38,"total":312.18},
      {"id":"stk_2026_032","ticker":"KISU11","type":"FII","date":"2024-09-13","shares":30,"pricePerShare":8.08,"total":242.4},
      {"id":"stk_2026_033","ticker":"KISU11","type":"FII","date":"2024-07-12","shares":32,"pricePerShare":8.3,"total":265.6},
      {"id":"stk_2026_034","ticker":"RURA11","type":"FII","date":"2024-07-12","shares":28,"pricePerShare":9.39,"total":262.92},
      {"id":"stk_2026_035","ticker":"BBAS3","type":"AÃ§Ã£o","date":"2024-05-20","shares":36,"pricePerShare":27.94,"total":1005.84},
      {"id":"stk_2026_036","ticker":"RURA11","type":"FII","date":"2024-05-15","shares":20,"pricePerShare":9.57,"total":191.4},
      {"id":"stk_2026_037","ticker":"RURA11","type":"FII","date":"2024-05-15","shares":23,"pricePerShare":9.59,"total":220.57},
      {"id":"stk_2026_038","ticker":"KISU11","type":"FII","date":"2024-04-23","shares":26,"pricePerShare":8.35,"total":217.1},
      {"id":"stk_2026_039","ticker":"KISU11","type":"FII","date":"2024-03-27","shares":12,"pricePerShare":8.31,"total":99.72},
      {"id":"stk_2026_040","ticker":"XPML11","type":"FII","date":"2024-03-27","shares":1,"pricePerShare":116.1,"total":116.1},
      {"id":"stk_2026_041","ticker":"RURA11","type":"FII","date":"2024-02-23","shares":21,"pricePerShare":10.03,"total":210.63},
      {"id":"stk_2026_042","ticker":"KISU11","type":"FII","date":"2024-01-15","shares":1,"pricePerShare":8.68,"total":8.68},
      {"id":"stk_2026_043","ticker":"RURA11","type":"FII","date":"2024-01-15","shares":19,"pricePerShare":10.65,"total":202.35},
      {"id":"stk_2026_044","ticker":"KISU11","type":"FII","date":"2023-12-29","shares":13,"pricePerShare":8.68,"total":112.84},
      {"id":"stk_2026_045","ticker":"KISU11","type":"FII","date":"2023-11-21","shares":13,"pricePerShare":8.26,"total":107.38},
      {"id":"stk_2026_046","ticker":"BTCI11","type":"FII","date":"2023-10-17","shares":17,"pricePerShare":9.77,"total":166.09},
      {"id":"stk_2026_047","ticker":"KISU11","type":"FII","date":"2023-08-19","shares":12,"pricePerShare":8.65,"total":103.8},
      {"id":"stk_2026_048","ticker":"RURA11","type":"FII","date":"2023-07-20","shares":10,"pricePerShare":10.32,"total":103.2},
      {"id":"stk_2026_049","ticker":"XPML11","type":"FII","date":"2023-07-20","shares":2,"pricePerShare":103.64,"total":207.28},
      {"id":"stk_2026_050","ticker":"KISU11","type":"FII","date":"2023-07-20","shares":20,"pricePerShare":8.66,"total":173.2},
      {"id":"stk_2026_051","ticker":"BTCI11","type":"FII","date":"2023-07-20","shares":7,"pricePerShare":9.44,"total":66.08},
      {"id":"stk_2026_052","ticker":"BTCI11","type":"FII","date":"2023-06-21","shares":6,"pricePerShare":9.15,"total":54.9},
      {"id":"stk_2026_053","ticker":"KISU11","type":"FII","date":"2023-05-11","shares":1,"pricePerShare":7.9,"total":7.9},
      {"id":"stk_2026_054","ticker":"BTCI11","type":"FII","date":"2023-05-11","shares":1,"pricePerShare":9.14,"total":9.14},
      {"id":"stk_2026_055","ticker":"KISU11","type":"FII","date":"2023-05-11","shares":3,"pricePerShare":9.12,"total":27.36}
    ],
    stockEarnings: [
      {"id":"stk_earn_2026_001","ticker":"XPML11","type":"Rendimento FII","date":"2026-09-25","amount":6.44,"bank":"Nubank (Nu)","notes":"Rendimento XPML11"},
      {"id":"stk_earn_2026_002","ticker":"KISU11","type":"Rendimento FII","date":"2026-09-25","amount":29.12,"bank":"Nubank (Nu)","notes":"Rendimento KISU11"},
      {"id":"stk_earn_2026_003","ticker":"BBAS3","type":"Dividendo","date":"2026-09-22","amount":0.02,"bank":"Nubank (Nu)","notes":"Rendimento BBAS3"},
      {"id":"stk_earn_2026_004","ticker":"MXRF11","type":"Rendimento FII","date":"2026-09-15","amount":3.3,"bank":"Nubank (Nu)","notes":"Rendimento MXRF11"},
      {"id":"stk_earn_2026_005","ticker":"BTCI11","type":"Rendimento FII","date":"2026-09-15","amount":8.98,"bank":"Nubank (Nu)","notes":"Rendimento BTCI11"},
      {"id":"stk_earn_2026_006","ticker":"BBAS3","type":"Dividendo","date":"2026-09-11","amount":13.24,"bank":"Nubank (Nu)","notes":"Rendimento BBAS3"},
      {"id":"stk_earn_2026_007","ticker":"RURA11","type":"Rendimento FII","date":"2026-09-08","amount":31.29,"bank":"Nubank (Nu)","notes":"Rendimento RURA11"},
      {"id":"stk_earn_2026_008","ticker":"TAEE3","type":"Dividendo","date":"2026-08-26","amount":4.77,"bank":"Nubank (Nu)","notes":"Rendimento TAEE3"},
      {"id":"stk_earn_2026_009","ticker":"XPML11","type":"Rendimento FII","date":"2026-08-25","amount":6.44,"bank":"Nubank (Nu)","notes":"Rendimento XPML11"},
      {"id":"stk_earn_2026_010","ticker":"KISU11","type":"Rendimento FII","date":"2026-08-25","amount":29.12,"bank":"Nubank (Nu)","notes":"Rendimento KISU11"},
      {"id":"stk_earn_2026_011","ticker":"MXRF11","type":"Rendimento FII","date":"2026-08-14","amount":3.3,"bank":"Nubank (Nu)","notes":"Rendimento MXRF11"},
      {"id":"stk_earn_2026_012","ticker":"BTCI11","type":"Rendimento FII","date":"2026-08-14","amount":9.16,"bank":"Nubank (Nu)","notes":"Rendimento BTCI11"},
      {"id":"stk_earn_2026_013","ticker":"RURA11","type":"Rendimento FII","date":"2026-08-07","amount":28.93,"bank":"Nubank (Nu)","notes":"Rendimento RURA11"},
      {"id":"stk_earn_2026_014","ticker":"KISU11","type":"Rendimento FII","date":"2026-07-27","amount":29.12,"bank":"Nubank (Nu)","notes":"Rendimento KISU11"},
      {"id":"stk_earn_2026_015","ticker":"XPML11","type":"Rendimento FII","date":"2026-07-24","amount":6.44,"bank":"Nubank (Nu)","notes":"Rendimento XPML11"},
      {"id":"stk_earn_2026_016","ticker":"MXRF11","type":"Rendimento FII","date":"2026-07-14","amount":3.3,"bank":"Nubank (Nu)","notes":"Rendimento MXRF11"},
      {"id":"stk_earn_2026_017","ticker":"BTCI11","type":"Rendimento FII","date":"2026-07-14","amount":9.34,"bank":"Nubank (Nu)","notes":"Rendimento BTCI11"},
      {"id":"stk_earn_2026_018","ticker":"RURA11","type":"Rendimento FII","date":"2026-07-07","amount":25.41,"bank":"Nubank (Nu)","notes":"Rendimento RURA11"},
      {"id":"stk_earn_2026_019","ticker":"XPML11","type":"Rendimento FII","date":"2026-06-25","amount":6.44,"bank":"Nubank (Nu)","notes":"Rendimento XPML11"},
      {"id":"stk_earn_2026_020","ticker":"KISU11","type":"Rendimento FII","date":"2026-06-25","amount":29.12,"bank":"Nubank (Nu)","notes":"Rendimento KISU11"},
      {"id":"stk_earn_2026_021","ticker":"MXRF11","type":"Rendimento FII","date":"2026-06-15","amount":0.8,"bank":"Nubank (Nu)","notes":"Rendimento MXRF11"},
      {"id":"stk_earn_2026_022","ticker":"BTCI11","type":"Rendimento FII","date":"2026-06-15","amount":9.34,"bank":"Nubank (Nu)","notes":"Rendimento BTCI11"},
      {"id":"stk_earn_2026_023","ticker":"BBAS3","type":"Dividendo","date":"2026-06-11","amount":5.66,"bank":"Nubank (Nu)","notes":"Rendimento BBAS3"},
      {"id":"stk_earn_2026_024","ticker":"BBAS3","type":"Dividendo","date":"2026-06-11","amount":7.74,"bank":"Nubank (Nu)","notes":"Rendimento BBAS3"},
      {"id":"stk_earn_2026_025","ticker":"RURA11","type":"Rendimento FII","date":"2026-06-08","amount":25.41,"bank":"Nubank (Nu)","notes":"Rendimento RURA11"},
      {"id":"stk_earn_2026_026","ticker":"TAEE3","type":"Dividendo","date":"2026-05-27","amount":7.8,"bank":"Nubank (Nu)","notes":"Rendimento TAEE3"},
      {"id":"stk_earn_2026_027","ticker":"TAEE3","type":"Dividendo","date":"2026-05-27","amount":1.58,"bank":"Nubank (Nu)","notes":"Rendimento TAEE3"},
      {"id":"stk_earn_2026_028","ticker":"XPML11","type":"Rendimento FII","date":"2026-05-25","amount":6.44,"bank":"Nubank (Nu)","notes":"Rendimento XPML11"},
      {"id":"stk_earn_2026_029","ticker":"MXRF11","type":"Rendimento FII","date":"2026-05-15","amount":0.8,"bank":"Nubank (Nu)","notes":"Rendimento MXRF11"},
      {"id":"stk_earn_2026_030","ticker":"KISU11","type":"Rendimento FII","date":"2026-05-15","amount":26.67,"bank":"Nubank (Nu)","notes":"Rendimento KISU11"},
      {"id":"stk_earn_2026_031","ticker":"BTCI11","type":"Rendimento FII","date":"2026-05-15","amount":7.88,"bank":"Nubank (Nu)","notes":"Rendimento BTCI11"},
      {"id":"stk_earn_2026_032","ticker":"RURA11","type":"Rendimento FII","date":"2026-05-08","amount":26.1,"bank":"Nubank (Nu)","notes":"Rendimento RURA11"},
      {"id":"stk_earn_2026_033","ticker":"XPML11","type":"Rendimento FII","date":"2026-04-24","amount":6.44,"bank":"Nubank (Nu)","notes":"Rendimento XPML11"},
      {"id":"stk_earn_2026_034","ticker":"MXRF11","type":"Rendimento FII","date":"2026-04-15","amount":0.76,"bank":"Nubank (Nu)","notes":"Rendimento MXRF11"},
      {"id":"stk_earn_2026_035","ticker":"KISU11","type":"Rendimento FII","date":"2026-04-15","amount":23.73,"bank":"Nubank (Nu)","notes":"Rendimento KISU11"},
      {"id":"stk_earn_2026_036","ticker":"BTCI11","type":"Rendimento FII","date":"2026-04-15","amount":7.71,"bank":"Nubank (Nu)","notes":"Rendimento BTCI11"},
      {"id":"stk_earn_2026_037","ticker":"RURA11","type":"Rendimento FII","date":"2026-04-08","amount":27.72,"bank":"Nubank (Nu)","notes":"Rendimento RURA11"},
      {"id":"stk_earn_2026_038","ticker":"XPML11","type":"Rendimento FII","date":"2026-03-25","amount":6.44,"bank":"Nubank (Nu)","notes":"Rendimento XPML11"},
      {"id":"stk_earn_2026_039","ticker":"KISU11","type":"Rendimento FII","date":"2026-03-16","amount":23.73,"bank":"Nubank (Nu)","notes":"Rendimento KISU11"},
      {"id":"stk_earn_2026_040","ticker":"BTCI11","type":"Rendimento FII","date":"2026-03-13","amount":4.55,"bank":"Nubank (Nu)","notes":"Rendimento BTCI11"},
      {"id":"stk_earn_2026_041","ticker":"MXRF11","type":"Rendimento FII","date":"2026-03-13","amount":0.8,"bank":"Nubank (Nu)","notes":"Rendimento MXRF11"},
      {"id":"stk_earn_2026_042","ticker":"BBAS3","type":"Dividendo","date":"2026-03-11","amount":6.65,"bank":"Nubank (Nu)","notes":"Rendimento BBAS3"},
      {"id":"stk_earn_2026_043","ticker":"RURA11","type":"Rendimento FII","date":"2026-03-06","amount":27.72,"bank":"Nubank (Nu)","notes":"Rendimento RURA11"},
      {"id":"stk_earn_2026_044","ticker":"BBAS3","type":"Dividendo","date":"2026-03-05","amount":20.98,"bank":"Nubank (Nu)","notes":"Rendimento BBAS3"},
      {"id":"stk_earn_2026_045","ticker":"XPML11","type":"Rendimento FII","date":"2026-02-25","amount":6.44,"bank":"Nubank (Nu)","notes":"Rendimento XPML11"},
      {"id":"stk_earn_2026_046","ticker":"BTCI11","type":"Rendimento FII","date":"2026-02-13","amount":4.55,"bank":"Nubank (Nu)","notes":"Rendimento BTCI11"},
      {"id":"stk_earn_2026_047","ticker":"KISU11","type":"Rendimento FII","date":"2026-02-13","amount":23.73,"bank":"Nubank (Nu)","notes":"Rendimento KISU11"},
      {"id":"stk_earn_2026_048","ticker":"MXRF11","type":"Rendimento FII","date":"2026-02-13","amount":0.8,"bank":"Nubank (Nu)","notes":"Rendimento MXRF11"},
      {"id":"stk_earn_2026_049","ticker":"RURA11","type":"Rendimento FII","date":"2026-02-06","amount":27.72,"bank":"Nubank (Nu)","notes":"Rendimento RURA11"},
      {"id":"stk_earn_2026_050","ticker":"XPML11","type":"Rendimento FII","date":"2026-01-23","amount":6.44,"bank":"Nubank (Nu)","notes":"Rendimento XPML11"},
      {"id":"stk_earn_2026_051","ticker":"BTCI11","type":"Rendimento FII","date":"2026-01-15","amount":4.75,"bank":"Nubank (Nu)","notes":"Rendimento BTCI11"},
      {"id":"stk_earn_2026_052","ticker":"KISU11","type":"Rendimento FII","date":"2026-01-15","amount":23.73,"bank":"Nubank (Nu)","notes":"Rendimento KISU11"},
      {"id":"stk_earn_2026_053","ticker":"MXRF11","type":"Rendimento FII","date":"2026-01-15","amount":0.8,"bank":"Nubank (Nu)","notes":"Rendimento MXRF11"},
      {"id":"stk_earn_2026_054","ticker":"RURA11","type":"Rendimento FII","date":"2026-01-08","amount":25.41,"bank":"Nubank (Nu)","notes":"Rendimento RURA11"},
      {"id":"stk_earn_2026_055","ticker":"XPML11","type":"Rendimento FII","date":"2025-12-23","amount":6.44,"bank":"Nubank (Nu)","notes":"Rendimento XPML11"},
      {"id":"stk_earn_2026_056","ticker":"BTCI11","type":"Rendimento FII","date":"2025-12-12","amount":4.7,"bank":"Nubank (Nu)","notes":"Rendimento BTCI11"},
      {"id":"stk_earn_2026_057","ticker":"MXRF11","type":"Rendimento FII","date":"2025-12-12","amount":0.8,"bank":"Nubank (Nu)","notes":"Rendimento MXRF11"},
      {"id":"stk_earn_2026_058","ticker":"KISU11","type":"Rendimento FII","date":"2025-12-12","amount":21,"bank":"Nubank (Nu)","notes":"Rendimento KISU11"},
      {"id":"stk_earn_2026_059","ticker":"BBAS3","type":"Dividendo","date":"2025-12-11","amount":6.97,"bank":"Nubank (Nu)","notes":"Rendimento BBAS3"},
      {"id":"stk_earn_2026_060","ticker":"RURA11","type":"Rendimento FII","date":"2025-12-05","amount":25.41,"bank":"Nubank (Nu)","notes":"Rendimento RURA11"},
      {"id":"stk_earn_2026_061","ticker":"XPML11","type":"Rendimento FII","date":"2025-11-25","amount":6.44,"bank":"Nubank (Nu)","notes":"Rendimento XPML11"},
      {"id":"stk_earn_2026_062","ticker":"BTCI11","type":"Rendimento FII","date":"2025-11-14","amount":4.65,"bank":"Nubank (Nu)","notes":"Rendimento BTCI11"},
      {"id":"stk_earn_2026_063","ticker":"KISU11","type":"Rendimento FII","date":"2025-11-14","amount":18.34,"bank":"Nubank (Nu)","notes":"Rendimento KISU11"},
      {"id":"stk_earn_2026_064","ticker":"MXRF11","type":"Rendimento FII","date":"2025-11-14","amount":0.8,"bank":"Nubank (Nu)","notes":"Rendimento MXRF11"},
      {"id":"stk_earn_2026_065","ticker":"RURA11","type":"Rendimento FII","date":"2025-11-07","amount":25.41,"bank":"Nubank (Nu)","notes":"Rendimento RURA11"},
      {"id":"stk_earn_2026_066","ticker":"XPML11","type":"Rendimento FII","date":"2025-10-24","amount":6.44,"bank":"Nubank (Nu)","notes":"Rendimento XPML11"},
      {"id":"stk_earn_2026_067","ticker":"MXRF11","type":"Rendimento FII","date":"2025-10-14","amount":0.8,"bank":"Nubank (Nu)","notes":"Rendimento MXRF11"},
      {"id":"stk_earn_2026_068","ticker":"KISU11","type":"Rendimento FII","date":"2025-10-14","amount":18.34,"bank":"Nubank (Nu)","notes":"Rendimento KISU11"},
      {"id":"stk_earn_2026_069","ticker":"BTCI11","type":"Rendimento FII","date":"2025-10-14","amount":4.9,"bank":"Nubank (Nu)","notes":"Rendimento BTCI11"},
      {"id":"stk_earn_2026_070","ticker":"RURA11","type":"Rendimento FII","date":"2025-10-07","amount":22,"bank":"Nubank (Nu)","notes":"Rendimento RURA11"},
      {"id":"stk_earn_2026_071","ticker":"XPML11","type":"Rendimento FII","date":"2025-09-25","amount":6.44,"bank":"Nubank (Nu)","notes":"Rendimento XPML11"},
      {"id":"stk_earn_2026_072","ticker":"BTCI11","type":"Rendimento FII","date":"2025-09-12","amount":4.9,"bank":"Nubank (Nu)","notes":"Rendimento BTCI11"},
      {"id":"stk_earn_2026_073","ticker":"KISU11","type":"Rendimento FII","date":"2025-09-12","amount":16.59,"bank":"Nubank (Nu)","notes":"Rendimento KISU11"},
      {"id":"stk_earn_2026_074","ticker":"RURA11","type":"Rendimento FII","date":"2025-09-05","amount":21,"bank":"Nubank (Nu)","notes":"Rendimento RURA11"},
      {"id":"stk_earn_2026_075","ticker":"XPML11","type":"Rendimento FII","date":"2025-08-25","amount":6.44,"bank":"Nubank (Nu)","notes":"Rendimento XPML11"},
      {"id":"stk_earn_2026_076","ticker":"KISU11","type":"Rendimento FII","date":"2025-08-14","amount":16.59,"bank":"Nubank (Nu)","notes":"Rendimento KISU11"},
      {"id":"stk_earn_2026_077","ticker":"BTCI11","type":"Rendimento FII","date":"2025-08-14","amount":4.9,"bank":"Nubank (Nu)","notes":"Rendimento BTCI11"},
      {"id":"stk_earn_2026_078","ticker":"RURA11","type":"Rendimento FII","date":"2025-08-07","amount":21,"bank":"Nubank (Nu)","notes":"Rendimento RURA11"},
      {"id":"stk_earn_2026_079","ticker":"XPML11","type":"Rendimento FII","date":"2025-07-25","amount":6.44,"bank":"Nubank (Nu)","notes":"Rendimento XPML11"},
      {"id":"stk_earn_2026_080","ticker":"BTCI11","type":"Rendimento FII","date":"2025-07-14","amount":4.9,"bank":"Nubank (Nu)","notes":"Rendimento BTCI11"},
      {"id":"stk_earn_2026_081","ticker":"KISU11","type":"Rendimento FII","date":"2025-07-14","amount":14.07,"bank":"Nubank (Nu)","notes":"Rendimento KISU11"},
      {"id":"stk_earn_2026_082","ticker":"RURA11","type":"Rendimento FII","date":"2025-07-07","amount":21,"bank":"Nubank (Nu)","notes":"Rendimento RURA11"},
      {"id":"stk_earn_2026_083","ticker":"XPML11","type":"Rendimento FII","date":"2025-06-25","amount":6.44,"bank":"Nubank (Nu)","notes":"Rendimento XPML11"},
      {"id":"stk_earn_2026_084","ticker":"BTCI11","type":"Rendimento FII","date":"2025-06-13","amount":4.8,"bank":"Nubank (Nu)","notes":"Rendimento BTCI11"},
      {"id":"stk_earn_2026_085","ticker":"KISU11","type":"Rendimento FII","date":"2025-06-13","amount":13.93,"bank":"Nubank (Nu)","notes":"Rendimento KISU11"},
      {"id":"stk_earn_2026_086","ticker":"BBAS3","type":"Dividendo","date":"2025-06-12","amount":6.69,"bank":"Nubank (Nu)","notes":"Rendimento BBAS3"},
      {"id":"stk_earn_2026_087","ticker":"BBAS3","type":"Dividendo","date":"2025-06-12","amount":24.72,"bank":"Nubank (Nu)","notes":"Rendimento BBAS3"},
      {"id":"stk_earn_2026_088","ticker":"RURA11","type":"Rendimento FII","date":"2025-06-06","amount":20,"bank":"Nubank (Nu)","notes":"Rendimento RURA11"},
      {"id":"stk_earn_2026_089","ticker":"XPML11","type":"Rendimento FII","date":"2025-05-23","amount":6.44,"bank":"Nubank (Nu)","notes":"Rendimento XPML11"},
      {"id":"stk_earn_2026_090","ticker":"BTCI11","type":"Rendimento FII","date":"2025-05-15","amount":13.93,"bank":"Nubank (Nu)","notes":"Rendimento BTCI11"},
      {"id":"stk_earn_2026_091","ticker":"KISU11","type":"Rendimento FII","date":"2025-05-15","amount":4.7,"bank":"Nubank (Nu)","notes":"Rendimento KISU11"},
      {"id":"stk_earn_2026_092","ticker":"RURA11","type":"Rendimento FII","date":"2025-05-08","amount":20,"bank":"Nubank (Nu)","notes":"Rendimento RURA11"},
      {"id":"stk_earn_2026_093","ticker":"XPML11","type":"Rendimento FII","date":"2025-04-25","amount":6.44,"bank":"Nubank (Nu)","notes":"Rendimento XPML11"},
      {"id":"stk_earn_2026_094","ticker":"BTCI11","type":"Rendimento FII","date":"2025-04-14","amount":3.19,"bank":"Nubank (Nu)","notes":"Rendimento BTCI11"},
      {"id":"stk_earn_2026_095","ticker":"KISU11","type":"Rendimento FII","date":"2025-04-14","amount":11.55,"bank":"Nubank (Nu)","notes":"Rendimento KISU11"},
      {"id":"stk_earn_2026_096","ticker":"RURA11","type":"Rendimento FII","date":"2025-04-07","amount":13.34,"bank":"Nubank (Nu)","notes":"Rendimento RURA11"},
      {"id":"stk_earn_2026_097","ticker":"XPML11","type":"Rendimento FII","date":"2025-03-25","amount":6.44,"bank":"Nubank (Nu)","notes":"Rendimento XPML11"},
      {"id":"stk_earn_2026_098","ticker":"BBAS3","type":"Dividendo","date":"2025-03-20","amount":11.05,"bank":"Nubank (Nu)","notes":"Rendimento BBAS3"},
      {"id":"stk_earn_2026_099","ticker":"BBAS3","type":"Dividendo","date":"2025-03-20","amount":25.33,"bank":"Nubank (Nu)","notes":"Rendimento BBAS3"},
      {"id":"stk_earn_2026_100","ticker":"BBAS3","type":"Dividendo","date":"2025-03-20","amount":11.83,"bank":"Nubank (Nu)","notes":"Rendimento BBAS3"},
      {"id":"stk_earn_2026_101","ticker":"BBAS3","type":"Dividendo","date":"2025-03-20","amount":0.24,"bank":"Nubank (Nu)","notes":"Rendimento BBAS3"},
      {"id":"stk_earn_2026_102","ticker":"BBAS3","type":"Dividendo","date":"2025-03-20","amount":0.6,"bank":"Nubank (Nu)","notes":"Rendimento BBAS3"},
      {"id":"stk_earn_2026_103","ticker":"KISU11","type":"Rendimento FII","date":"2025-03-18","amount":11.55,"bank":"Nubank (Nu)","notes":"Rendimento KISU11"},
      {"id":"stk_earn_2026_104","ticker":"BTCI11","type":"Rendimento FII","date":"2025-03-18","amount":3.16,"bank":"Nubank (Nu)","notes":"Rendimento BTCI11"},
      {"id":"stk_earn_2026_105","ticker":"RURA11","type":"Rendimento FII","date":"2025-03-11","amount":13.34,"bank":"Nubank (Nu)","notes":"Rendimento RURA11"},
      {"id":"stk_earn_2026_106","ticker":"XPML11","type":"Rendimento FII","date":"2025-02-25","amount":4.6,"bank":"Nubank (Nu)","notes":"Rendimento XPML11"},
      {"id":"stk_earn_2026_107","ticker":"BTCI11","type":"Rendimento FII","date":"2025-02-14","amount":3.12,"bank":"Nubank (Nu)","notes":"Rendimento BTCI11"},
      {"id":"stk_earn_2026_108","ticker":"KISU11","type":"Rendimento FII","date":"2025-02-14","amount":11.55,"bank":"Nubank (Nu)","notes":"Rendimento KISU11"},
      {"id":"stk_earn_2026_109","ticker":"RURA11","type":"Rendimento FII","date":"2025-02-07","amount":10.64,"bank":"Nubank (Nu)","notes":"Rendimento RURA11"},
      {"id":"stk_earn_2026_110","ticker":"XPML11","type":"Rendimento FII","date":"2025-01-24","amount":2.76,"bank":"Nubank (Nu)","notes":"Rendimento XPML11"},
      {"id":"stk_earn_2026_111","ticker":"BTCI11","type":"Rendimento FII","date":"2025-01-15","amount":3.12,"bank":"Nubank (Nu)","notes":"Rendimento BTCI11"},
      {"id":"stk_earn_2026_112","ticker":"KISU11","type":"Rendimento FII","date":"2025-01-15","amount":10.72,"bank":"Nubank (Nu)","notes":"Rendimento KISU11"},
      {"id":"stk_earn_2026_113","ticker":"RURA11","type":"Rendimento FII","date":"2025-01-08","amount":9.12,"bank":"Nubank (Nu)","notes":"Rendimento RURA11"},
      {"id":"stk_earn_2026_114","ticker":"BBAS3","type":"Dividendo","date":"2024-12-27","amount":7.05,"bank":"Nubank (Nu)","notes":"Rendimento BBAS3"},
      {"id":"stk_earn_2026_115","ticker":"XPML11","type":"Rendimento FII","date":"2024-12-23","amount":2.76,"bank":"Nubank (Nu)","notes":"Rendimento XPML11"},
      {"id":"stk_earn_2026_116","ticker":"BTCI11","type":"Rendimento FII","date":"2024-12-13","amount":3.09,"bank":"Nubank (Nu)","notes":"Rendimento BTCI11"},
      {"id":"stk_earn_2026_117","ticker":"KISU11","type":"Rendimento FII","date":"2024-12-13","amount":10.72,"bank":"Nubank (Nu)","notes":"Rendimento KISU11"},
      {"id":"stk_earn_2026_118","ticker":"BBAS3","type":"Dividendo","date":"2024-12-06","amount":19.31,"bank":"Nubank (Nu)","notes":"Rendimento BBAS3"},
      {"id":"stk_earn_2026_119","ticker":"RURA11","type":"Rendimento FII","date":"2024-12-06","amount":9.12,"bank":"Nubank (Nu)","notes":"Rendimento RURA11"},
      {"id":"stk_earn_2026_120","ticker":"XPML11","type":"Rendimento FII","date":"2024-11-25","amount":2.76,"bank":"Nubank (Nu)","notes":"Rendimento XPML11"},
      {"id":"stk_earn_2026_121","ticker":"BTCI11","type":"Rendimento FII","date":"2024-11-14","amount":3.09,"bank":"Nubank (Nu)","notes":"Rendimento BTCI11"},
      {"id":"stk_earn_2026_122","ticker":"KISU11","type":"Rendimento FII","date":"2024-11-14","amount":10.56,"bank":"Nubank (Nu)","notes":"Rendimento KISU11"},
      {"id":"stk_earn_2026_123","ticker":"RURA11","type":"Rendimento FII","date":"2024-11-07","amount":9.12,"bank":"Nubank (Nu)","notes":"Rendimento RURA11"},
      {"id":"stk_earn_2026_124","ticker":"XPML11","type":"Rendimento FII","date":"2024-10-25","amount":2.76,"bank":"Nubank (Nu)","notes":"Rendimento XPML11"},
      {"id":"stk_earn_2026_125","ticker":"BTCI11","type":"Rendimento FII","date":"2024-10-14","amount":3.06,"bank":"Nubank (Nu)","notes":"Rendimento BTCI11"},
      {"id":"stk_earn_2026_126","ticker":"KISU11","type":"Rendimento FII","date":"2024-10-14","amount":10.88,"bank":"Nubank (Nu)","notes":"Rendimento KISU11"},
      {"id":"stk_earn_2026_127","ticker":"RURA11","type":"Rendimento FII","date":"2024-10-07","amount":12.1,"bank":"Nubank (Nu)","notes":"Rendimento RURA11"},
      {"id":"stk_earn_2026_128","ticker":"BBAS3","type":"Dividendo","date":"2024-09-27","amount":5.71,"bank":"Nubank (Nu)","notes":"Rendimento BBAS3"},
      {"id":"stk_earn_2026_129","ticker":"XPML11","type":"Rendimento FII","date":"2024-09-25","amount":2.76,"bank":"Nubank (Nu)","notes":"Rendimento XPML11"},
      {"id":"stk_earn_2026_130","ticker":"BTCI11","type":"Rendimento FII","date":"2024-09-13","amount":3.12,"bank":"Nubank (Nu)","notes":"Rendimento BTCI11"},
      {"id":"stk_earn_2026_131","ticker":"KISU11","type":"Rendimento FII","date":"2024-09-13","amount":9.1,"bank":"Nubank (Nu)","notes":"Rendimento KISU11"},
      {"id":"stk_earn_2026_132","ticker":"RURA11","type":"Rendimento FII","date":"2024-09-06","amount":12.1,"bank":"Nubank (Nu)","notes":"Rendimento RURA11"},
      {"id":"stk_earn_2026_133","ticker":"BBAS3","type":"Dividendo","date":"2024-08-30","amount":9.63,"bank":"Nubank (Nu)","notes":"Rendimento BBAS3"},
      {"id":"stk_earn_2026_134","ticker":"BBAS3","type":"Dividendo","date":"2024-08-30","amount":0.07,"bank":"Nubank (Nu)","notes":"Rendimento BBAS3"},
      {"id":"stk_earn_2026_135","ticker":"BBAS3","type":"Dividendo","date":"2024-08-30","amount":0.16,"bank":"Nubank (Nu)","notes":"Rendimento BBAS3"},
      {"id":"stk_earn_2026_136","ticker":"BBAS3","type":"Dividendo","date":"2024-08-30","amount":5.46,"bank":"Nubank (Nu)","notes":"Rendimento BBAS3"},
      {"id":"stk_earn_2026_137","ticker":"XPML11","type":"Rendimento FII","date":"2024-08-23","amount":2.76,"bank":"Nubank (Nu)","notes":"Rendimento XPML11"},
      {"id":"stk_earn_2026_138","ticker":"KISU11","type":"Rendimento FII","date":"2024-08-14","amount":9.1,"bank":"Nubank (Nu)","notes":"Rendimento KISU11"},
      {"id":"stk_earn_2026_139","ticker":"BTCI11","type":"Rendimento FII","date":"2024-08-14","amount":3.19,"bank":"Nubank (Nu)","notes":"Rendimento BTCI11"},
      {"id":"stk_earn_2026_140","ticker":"RURA11","type":"Rendimento FII","date":"2024-08-07","amount":12.7,"bank":"Nubank (Nu)","notes":"Rendimento RURA11"},
      {"id":"stk_earn_2026_141","ticker":"XPML11","type":"Rendimento FII","date":"2024-07-25","amount":2.76,"bank":"Nubank (Nu)","notes":"Rendimento XPML11"},
      {"id":"stk_earn_2026_142","ticker":"KISU11","type":"Rendimento FII","date":"2024-07-12","amount":7.35,"bank":"Nubank (Nu)","notes":"Rendimento KISU11"},
      {"id":"stk_earn_2026_143","ticker":"BTCI11","type":"Rendimento FII","date":"2024-07-12","amount":3.19,"bank":"Nubank (Nu)","notes":"Rendimento BTCI11"},
      {"id":"stk_earn_2026_144","ticker":"RURA11","type":"Rendimento FII","date":"2024-07-05","amount":8.55,"bank":"Nubank (Nu)","notes":"Rendimento RURA11"},
      {"id":"stk_earn_2026_145","ticker":"BBAS3","type":"Dividendo","date":"2024-06-21","amount":8.97,"bank":"Nubank (Nu)","notes":"Rendimento BBAS3"},
      {"id":"stk_earn_2026_146","ticker":"BBAS3","type":"Dividendo","date":"2024-06-21","amount":5.93,"bank":"Nubank (Nu)","notes":"Rendimento BBAS3"},
      {"id":"stk_earn_2026_147","ticker":"KISU11","type":"Rendimento FII","date":"2024-06-14","amount":7.35,"bank":"Nubank (Nu)","notes":"Rendimento KISU11"},
      {"id":"stk_earn_2026_148","ticker":"BTCI11","type":"Rendimento FII","date":"2024-06-14","amount":3.16,"bank":"Nubank (Nu)","notes":"Rendimento BTCI11"},
      {"id":"stk_earn_2026_149","ticker":"RURA11","type":"Rendimento FII","date":"2024-06-07","amount":10.23,"bank":"Nubank (Nu)","notes":"Rendimento RURA11"},
      {"id":"stk_earn_2026_150","ticker":"XPML11","type":"Rendimento FII","date":"2024-05-24","amount":2.76,"bank":"Nubank (Nu)","notes":"Rendimento XPML11"},
      {"id":"stk_earn_2026_151","ticker":"KISU11","type":"Rendimento FII","date":"2024-05-15","amount":7.35,"bank":"Nubank (Nu)","notes":"Rendimento KISU11"},
      {"id":"stk_earn_2026_152","ticker":"BTCI11","type":"Rendimento FII","date":"2024-05-15","amount":3.12,"bank":"Nubank (Nu)","notes":"Rendimento BTCI11"},
      {"id":"stk_earn_2026_153","ticker":"RURA11","type":"Rendimento FII","date":"2024-05-08","amount":6.15,"bank":"Nubank (Nu)","notes":"Rendimento RURA11"},
      {"id":"stk_earn_2026_154","ticker":"XPML11","type":"Rendimento FII","date":"2024-04-25","amount":2.73,"bank":"Nubank (Nu)","notes":"Rendimento XPML11"},
      {"id":"stk_earn_2026_155","ticker":"KISU11","type":"Rendimento FII","date":"2024-04-12","amount":5.4,"bank":"Nubank (Nu)","notes":"Rendimento KISU11"},
      {"id":"stk_earn_2026_156","ticker":"BTCI11","type":"Rendimento FII","date":"2024-04-12","amount":3.12,"bank":"Nubank (Nu)","notes":"Rendimento BTCI11"},
      {"id":"stk_earn_2026_157","ticker":"RURA11","type":"Rendimento FII","date":"2024-04-05","amount":5.15,"bank":"Nubank (Nu)","notes":"Rendimento RURA11"},
      {"id":"stk_earn_2026_158","ticker":"XPML11","type":"Rendimento FII","date":"2024-03-25","amount":1.8,"bank":"Nubank (Nu)","notes":"Rendimento XPML11"},
      {"id":"stk_earn_2026_159","ticker":"KISU11","type":"Rendimento FII","date":"2024-03-14","amount":4.5,"bank":"Nubank (Nu)","notes":"Rendimento KISU11"},
      {"id":"stk_earn_2026_160","ticker":"BTCI11","type":"Rendimento FII","date":"2024-03-14","amount":3.12,"bank":"Nubank (Nu)","notes":"Rendimento BTCI11"},
      {"id":"stk_earn_2026_161","ticker":"RURA11","type":"Rendimento FII","date":"2024-03-07","amount":5.15,"bank":"Nubank (Nu)","notes":"Rendimento RURA11"},
      {"id":"stk_earn_2026_162","ticker":"XPML11","type":"Rendimento FII","date":"2024-02-23","amount":1.8,"bank":"Nubank (Nu)","notes":"Rendimento XPML11"},
      {"id":"stk_earn_2026_163","ticker":"BTCI11","type":"Rendimento FII","date":"2024-02-16","amount":3.12,"bank":"Nubank (Nu)","notes":"Rendimento BTCI11"},
      {"id":"stk_earn_2026_164","ticker":"KISU11","type":"Rendimento FII","date":"2024-02-16","amount":4.5,"bank":"Nubank (Nu)","notes":"Rendimento KISU11"},
      {"id":"stk_earn_2026_165","ticker":"RURA11","type":"Rendimento FII","date":"2024-02-07","amount":3.19,"bank":"Nubank (Nu)","notes":"Rendimento RURA11"},
      {"id":"stk_earn_2026_166","ticker":"XPML11","type":"Rendimento FII","date":"2024-01-25","amount":1.84,"bank":"Nubank (Nu)","notes":"Rendimento XPML11"},
      {"id":"stk_earn_2026_167","ticker":"BTCI11","type":"Rendimento FII","date":"2024-01-15","amount":3.19,"bank":"Nubank (Nu)","notes":"Rendimento BTCI11"},
      {"id":"stk_earn_2026_168","ticker":"KISU11","type":"Rendimento FII","date":"2024-01-15","amount":4.72,"bank":"Nubank (Nu)","notes":"Rendimento KISU11"},
      {"id":"stk_earn_2026_169","ticker":"RURA11","type":"Rendimento FII","date":"2024-01-08","amount":1,"bank":"Nubank (Nu)","notes":"Rendimento RURA11"},
      {"id":"stk_earn_2026_170","ticker":"XPML11","type":"Rendimento FII","date":"2023-12-22","amount":1.8,"bank":"Nubank (Nu)","notes":"Rendimento XPML11"},
      {"id":"stk_earn_2026_171","ticker":"KISU11","type":"Rendimento FII","date":"2023-12-14","amount":3.45,"bank":"Nubank (Nu)","notes":"Rendimento KISU11"},
      {"id":"stk_earn_2026_172","ticker":"BTCI11","type":"Rendimento FII","date":"2023-12-14","amount":3.29,"bank":"Nubank (Nu)","notes":"Rendimento BTCI11"},
      {"id":"stk_earn_2026_173","ticker":"RURA11","type":"Rendimento FII","date":"2023-12-07","amount":1,"bank":"Nubank (Nu)","notes":"Rendimento RURA11"},
      {"id":"stk_earn_2026_174","ticker":"XPML11","type":"Rendimento FII","date":"2023-11-24","amount":1.7,"bank":"Nubank (Nu)","notes":"Rendimento XPML11"},
      {"id":"stk_earn_2026_175","ticker":"KISU11","type":"Rendimento FII","date":"2023-11-16","amount":2.47,"bank":"Nubank (Nu)","notes":"Rendimento KISU11"},
      {"id":"stk_earn_2026_176","ticker":"BTCI11","type":"Rendimento FII","date":"2023-11-16","amount":3.29,"bank":"Nubank (Nu)","notes":"Rendimento BTCI11"},
      {"id":"stk_earn_2026_177","ticker":"RURA11","type":"Rendimento FII","date":"2023-11-08","amount":1.2,"bank":"Nubank (Nu)","notes":"Rendimento RURA11"},
      {"id":"stk_earn_2026_178","ticker":"XPML11","type":"Rendimento FII","date":"2023-10-25","amount":1.7,"bank":"Nubank (Nu)","notes":"Rendimento XPML11"},
      {"id":"stk_earn_2026_179","ticker":"KISU11","type":"Rendimento FII","date":"2023-10-16","amount":2.47,"bank":"Nubank (Nu)","notes":"Rendimento KISU11"},
      {"id":"stk_earn_2026_180","ticker":"BTCI11","type":"Rendimento FII","date":"2023-10-16","amount":1.71,"bank":"Nubank (Nu)","notes":"Rendimento BTCI11"},
      {"id":"stk_earn_2026_181","ticker":"RURA11","type":"Rendimento FII","date":"2023-10-06","amount":1.2,"bank":"Nubank (Nu)","notes":"Rendimento RURA11"},
      {"id":"stk_earn_2026_182","ticker":"XPML11","type":"Rendimento FII","date":"2023-09-25","amount":1.7,"bank":"Nubank (Nu)","notes":"Rendimento XPML11"},
      {"id":"stk_earn_2026_183","ticker":"KISU11","type":"Rendimento FII","date":"2023-09-15","amount":2.31,"bank":"Nubank (Nu)","notes":"Rendimento KISU11"},
      {"id":"stk_earn_2026_184","ticker":"BTCI11","type":"Rendimento FII","date":"2023-09-15","amount":1.71,"bank":"Nubank (Nu)","notes":"Rendimento BTCI11"},
      {"id":"stk_earn_2026_185","ticker":"RURA11","type":"Rendimento FII","date":"2023-09-08","amount":1.2,"bank":"Nubank (Nu)","notes":"Rendimento RURA11"},
      {"id":"stk_earn_2026_186","ticker":"XPML11","type":"Rendimento FII","date":"2023-08-25","amount":1.68,"bank":"Nubank (Nu)","notes":"Rendimento XPML11"},
      {"id":"stk_earn_2026_187","ticker":"KISU11","type":"Rendimento FII","date":"2023-08-14","amount":1.71,"bank":"Nubank (Nu)","notes":"Rendimento KISU11"},
      {"id":"stk_earn_2026_188","ticker":"BTCI11","type":"Rendimento FII","date":"2023-08-14","amount":1.47,"bank":"Nubank (Nu)","notes":"Rendimento BTCI11"},
      {"id":"stk_earn_2026_189","ticker":"RURA11","type":"Rendimento FII","date":"2023-08-07","amount":1.3,"bank":"Nubank (Nu)","notes":"Rendimento RURA11"},
      {"id":"stk_earn_2026_190","ticker":"KISU11","type":"Rendimento FII","date":"2023-07-14","amount":0.08,"bank":"Nubank (Nu)","notes":"Rendimento KISU11"},
      {"id":"stk_earn_2026_191","ticker":"BTCI11","type":"Rendimento FII","date":"2023-07-14","amount":1.01,"bank":"Nubank (Nu)","notes":"Rendimento BTCI11"},
      {"id":"stk_earn_2026_192","ticker":"BTCI11","type":"Rendimento FII","date":"2023-06-15","amount":0.42,"bank":"Nubank (Nu)","notes":"Rendimento BTCI11"},
      {"id":"stk_earn_2026_193","ticker":"KISU11","type":"Rendimento FII","date":"2023-06-15","amount":0.07,"bank":"Nubank (Nu)","notes":"Rendimento KISU11"}
    ],
    nubankBoxes: [
      {"id":"box_2026_001","name":"Nubank Investimento","category":"Caixinha","date":"2026-03-08","amount":450,"status":"Ativo"},
      {"id":"box_2026_002","name":"Nubank Investimento","category":"Caixinha","date":"2026-07-08","amount":550,"status":"Ativo"},
      {"id":"box_2026_003","name":"Nubank Investimento","category":"Caixinha","date":"2026-06-01","amount":1000,"status":"Ativo"},
      {"id":"box_2026_004","name":"Nubank Investimento","category":"Caixinha","date":"2026-05-01","amount":13811.54,"status":"Ativo"},
      {"id":"box_1793399151673","name":"Nubank","category":"Caixinha","date":"2026-10-30","amount":2724.09,"status":"Ativo"}
    ],
    nubankEarnings: [
      {"id":"box_earn_2026_001","boxName":"Nubank Investimento","date":"2026-10-01","amount":160.5,"notes":"Nubank Rendimento"},
      {"id":"box_earn_2026_002","boxName":"Nubank Investimento","date":"2026-09-01","amount":151.85,"notes":"Nubank Rendimento"},
      {"id":"box_earn_2026_003","boxName":"Nubank Investimento","date":"2026-08-01","amount":158.33,"notes":"Nubank Rendimento"},
      {"id":"box_earn_2026_004","boxName":"Nubank Investimento","date":"2026-07-01","amount":136.61,"notes":"Nubank Rendimento"},
      {"id":"box_earn_2026_005","boxName":"Nubank Investimento","date":"2026-06-01","amount":116.17,"notes":"Nubank Rendimento"}
    ]
  },

  // 8. Cofre de Senhas
  passwords: [
    { id: 'pwd_bc_01', tabela: 'bancos_cartoes', banco: 'Banco do Brasil', tipo_conta: 'Corrente', senha_principal: '498679', letra_auxiliar: '3X-9C-P', login: '', senha: '84253164 / 498679', senha_auxiliar: '', pix: '05202665954', observacoes: '' },
    { id: 'pwd_bc_02', tabela: 'bancos_cartoes', banco: 'Caixa Econômica', tipo_conta: 'Poupança', senha_principal: '4184', letra_auxiliar: 'WA-KU-RA', login: 'raphael3257', senha: 'visual32 / 409601', senha_auxiliar: '', pix: '', observacoes: '' },
    { id: 'pwd_bc_03', tabela: 'bancos_cartoes', banco: 'Caixa Econômica', tipo_conta: 'Corrente', senha_principal: '4986', letra_auxiliar: 'JÁ-FO-XE', login: 'raphael3257', senha: 'A253188a / 409601', senha_auxiliar: '', pix: 'Aleatorio', observacoes: '' },
    { id: 'pwd_bc_04', tabela: 'bancos_cartoes', banco: 'Bradesco', tipo_conta: 'Corrente', senha_principal: '498679', letra_auxiliar: '', login: '', senha: '1027 / 4986', senha_auxiliar: '', pix: '48984041027', observacoes: '' },
    { id: 'pwd_bc_05', tabela: 'bancos_cartoes', banco: 'Nu Bank', tipo_conta: 'Corrente', senha_principal: '4986', letra_auxiliar: 'J602202a!', login: '', senha: '', senha_auxiliar: '', pix: 'raphael_nilsen@hotmail.com', observacoes: '' },
    { id: 'pwd_bc_06', tabela: 'bancos_cartoes', banco: 'Clear Corretora', tipo_conta: 'Investimentos', senha_principal: '498679', letra_auxiliar: 'XMJ7454', login: '', senha: '30571142', senha_auxiliar: '', pix: '', observacoes: '' },
    { id: 'pwd_bc_07', tabela: 'bancos_cartoes', banco: 'Master Card', tipo_conta: 'Cartao Credito', senha_principal: '5031', letra_auxiliar: 'natayan96', login: '', senha: '', senha_auxiliar: '', pix: '', observacoes: '' },
    { id: 'pwd_bc_08', tabela: 'bancos_cartoes', banco: 'Cassol', tipo_conta: 'Cartao Credito', senha_principal: '4986', letra_auxiliar: '', login: '', senha: '', senha_auxiliar: '', pix: '', observacoes: '' },
    { id: 'pwd_bc_09', tabela: 'bancos_cartoes', banco: 'Havan', tipo_conta: 'Cartao Credito', senha_principal: '4184', letra_auxiliar: '', login: '', senha: '', senha_auxiliar: '', pix: '', observacoes: '' },
    { id: 'pwd_bc_10', tabela: 'bancos_cartoes', banco: 'Trio Card', tipo_conta: 'Cartao Credito', senha_principal: '0520', letra_auxiliar: '', login: '05202665954', senha: '602202', senha_auxiliar: '', pix: '', observacoes: '' },
    { id: 'pwd_bc_11', tabela: 'bancos_cartoes', banco: 'trio card ELO', tipo_conta: 'Cartao Credito', senha_principal: '0520', letra_auxiliar: '', login: '', senha: '', senha_auxiliar: '', pix: '', observacoes: '' },
    { id: 'pwd_bc_12', tabela: 'bancos_cartoes', banco: 'Iphone', tipo_conta: 'Celular', senha_principal: '409601', letra_auxiliar: '', login: '', senha: '', senha_auxiliar: '', pix: '', observacoes: '' },
    { id: 'pwd_bc_13', tabela: 'bancos_cartoes', banco: 'B3 Investimentos', tipo_conta: 'Investimentos', senha_principal: 'A253188a!', letra_auxiliar: '', login: '05202665954', senha: '', senha_auxiliar: '', pix: '', observacoes: '' },
    { id: 'pwd_bc_14', tabela: 'bancos_cartoes', banco: 'Cartão Cidadão', tipo_conta: 'Outros', senha_principal: '424184', letra_auxiliar: '', login: '', senha: '', senha_auxiliar: '', pix: '', observacoes: '' },
    { id: 'pwd_em_01', tabela: 'emails', servico: 'Gmail', login: 'nilsenraphael@gmail.com', senha: 'CJ274790a.', senha_auxiliar: 'A253188a!', categoria: 'E-mail', status: 'ativo', observacoes: '' },
    { id: 'pwd_em_02', tabela: 'emails', servico: 'Hotmail', login: 'raphael_nilsen@hotmail.com', senha: 'visual32', senha_auxiliar: 'J602202a!', categoria: 'E-mail', status: 'ativo', observacoes: '' },
    { id: 'pwd_em_03', tabela: 'emails', servico: 'Outlook', login: 'raphael_nilsen@outlook.com', senha: 'CJ904727a.', senha_auxiliar: 'A253188a!', categoria: 'E-mail', status: 'ativo', observacoes: '' },
    { id: 'pwd_em_04', tabela: 'emails', servico: 'Gmail', login: 'cbcsaojose2025@gmail.com', senha: 'CJ274790a.', senha_auxiliar: '', categoria: 'E-mail', status: 'ativo', observacoes: '' },
    { id: 'pwd_em_05', tabela: 'emails', servico: 'Gmail', login: 'rosangelarib1511@gmail.com', senha: 'J602202a!', senha_auxiliar: '', categoria: 'E-mail', status: 'ativo', observacoes: '' },
    { id: 'pwd_em_06', tabela: 'emails', servico: 'Gmail', login: 'KamilahinkelKamila@gmail.com', senha: 'J602202a!', senha_auxiliar: '', categoria: 'E-mail', status: 'ativo', observacoes: '' },
    { id: 'pwd_dt_01', tabela: 'dona_tania', servico: 'Gov.br', login: '41776291972', senha: 'CJ274790a.', senha_auxiliar: '', categoria: 'D. Tânia', status: 'ativo', observacoes: '' },
    { id: 'pwd_dt_02', tabela: 'dona_tania', servico: 'Celular', login: '', senha: '3162', senha_auxiliar: '', categoria: 'D. Tânia', status: 'ativo', observacoes: '' },
    { id: 'pwd_dt_03', tabela: 'dona_tania', servico: 'Gmail', login: 'taniamariasilvano@gmail.com', senha: 'J602202a!', senha_auxiliar: '', categoria: 'D. Tânia', status: 'ativo', observacoes: '' },
    { id: 'pwd_dt_04', tabela: 'dona_tania', servico: 'Caixa Economica', login: 'taniamaria3162', senha: 'tania96', senha_auxiliar: '', categoria: 'D. Tânia', status: 'ativo', observacoes: '' },
    { id: 'pwd_dt_05', tabela: 'dona_tania', servico: 'Santander', login: '41776291972', senha: '842531', senha_auxiliar: '', categoria: 'D. Tânia', status: 'ativo', observacoes: '' },
    { id: 'pwd_dt_06', tabela: 'dona_tania', servico: 'Santander Cartao', login: '6875', senha: 'DGC', senha_auxiliar: '', categoria: 'D. Tânia', status: 'ativo', observacoes: '' },
    { id: 'pwd_dt_07', tabela: 'dona_tania', servico: 'Tim', login: '48996286777', senha: '3917', senha_auxiliar: '', categoria: 'D. Tânia', status: 'ativo', observacoes: '' },
    { id: 'pwd_dt_08', tabela: 'dona_tania', servico: 'Itau', login: '842531', senha: '1996', senha_auxiliar: '', categoria: 'D. Tânia', status: 'ativo', observacoes: '' },
    { id: 'pwd_dt_09', tabela: 'dona_tania', servico: 'Personal Card', login: 'J602202a!', senha: '4177', senha_auxiliar: '', categoria: 'D. Tânia', status: 'ativo', observacoes: '' },
    { id: 'pwd_dt_10', tabela: 'dona_tania', servico: 'Vero', login: '41776291972', senha: '253188', senha_auxiliar: '', categoria: 'D. Tânia', status: 'ativo', observacoes: '' },
    { id: 'pwd_dt_11', tabela: 'dona_tania', servico: 'Mercado Brasil Atacadista', login: '41776291972', senha: 'CJ274790a', senha_auxiliar: '', categoria: 'D. Tânia', status: 'ativo', observacoes: '' },
    { id: 'pwd_dt_12', tabela: 'dona_tania', servico: 'Mercado KOCH', login: '41776291972', senha: 'CJ274790a.', senha_auxiliar: '', categoria: 'D. Tânia', status: 'ativo', observacoes: '' },
    { id: 'pwd_dt_13', tabela: 'dona_tania', servico: 'Nubank', login: '3162', senha: '88131760', senha_auxiliar: '', categoria: 'D. Tânia', status: 'ativo', observacoes: '' },
    { id: 'pwd_dt_14', tabela: 'dona_tania', servico: 'Celesc', login: '41776291972', senha: 'J602202a!', senha_auxiliar: '', categoria: 'D. Tânia', status: 'ativo', observacoes: '' },
    { id: 'pwd_ls_01', tabela: 'logins_sites', servico: 'Mercado Livre', login: 'raphael_nilsen@hotmail.com', senha: 'CJ274790a.', senha_auxiliar: '', categoria: 'Site / APP', status: 'ativo', observacoes: '' },
    { id: 'pwd_ls_02', tabela: 'logins_sites', servico: 'Atual Card', login: 'raphael_nilsen@hotmail.com', senha: 'CJ274790a.', senha_auxiliar: '', categoria: 'Site / APP', status: 'ativo', observacoes: '' },
    { id: 'pwd_ls_03', tabela: 'logins_sites', servico: 'Facebook', login: 'raphael_nilsen@hotmail.com', senha: 'A253188a!', senha_auxiliar: '', categoria: 'Site / APP', status: 'ativo', observacoes: '' },
    { id: 'pwd_ls_04', tabela: 'logins_sites', servico: 'Instagran', login: 'raphaelnilsen', senha: 'CJ274790a.', senha_auxiliar: 'A253188a!', categoria: 'Site / APP', status: 'ativo', observacoes: '' },
    { id: 'pwd_ls_05', tabela: 'logins_sites', servico: 'Icloud', login: 'raphael_nilsen@hotmail.com', senha: 'CJ274790a.', senha_auxiliar: 'A253188a!', categoria: 'Site / APP', status: 'ativo', observacoes: '' },
    { id: 'pwd_ls_06', tabela: 'logins_sites', servico: 'Tim', login: '48984041027', senha: '1027', senha_auxiliar: '', categoria: 'Site / APP', status: 'ativo', observacoes: '' },
    { id: 'pwd_ls_07', tabela: 'logins_sites', servico: 'CNH digital', login: 'raphael_nilsen@hotmail.com', senha: '1027', senha_auxiliar: '', categoria: 'Site / APP', status: 'ativo', observacoes: '' },
    { id: 'pwd_ls_08', tabela: 'logins_sites', servico: 'Pro Sindico', login: '01454207306', senha: '139763', senha_auxiliar: '', categoria: 'Site / APP', status: 'ativo', observacoes: '' },
    { id: 'pwd_ls_09', tabela: 'logins_sites', servico: 'Winker', login: 'raphael_nilsen@hotmail.com', senha: 'J602202a!', senha_auxiliar: '', categoria: 'Site / APP', status: 'ativo', observacoes: '' },
    { id: 'pwd_ls_10', tabela: 'logins_sites', servico: 'WIFI Casa', login: 'Raphael', senha: 'J602202a', senha_auxiliar: '', categoria: 'Site / APP', status: 'ativo', observacoes: '' },
    { id: 'pwd_ls_11', tabela: 'logins_sites', servico: 'Trello', login: 'raphael_nilsen@hotmail.com', senha: 'A253188a!', senha_auxiliar: '', categoria: 'Site / APP', status: 'ativo', observacoes: '' },
    { id: 'pwd_ls_12', tabela: 'logins_sites', servico: 'Vero', login: '41776291972', senha: 'A253188a!', senha_auxiliar: '', categoria: 'Site / APP', status: 'ativo', observacoes: '' },
    { id: 'pwd_ls_13', tabela: 'logins_sites', servico: 'Gov.br', login: '05202665954', senha: 'CJ472790a.', senha_auxiliar: '', categoria: 'Site / APP', status: 'ativo', observacoes: '' },
    { id: 'pwd_ls_14', tabela: 'logins_sites', servico: 'SCI (jotur)', login: 'raphael_nilsen@hotmail.com', senha: 'A253188a!', senha_auxiliar: '', categoria: 'Site / APP', status: 'ativo', observacoes: '' },
    { id: 'pwd_ls_15', tabela: 'logins_sites', servico: 'Netflix', login: 'nilsenraphael@gmail.com', senha: 'A253188a!', senha_auxiliar: '', categoria: 'Site / APP', status: 'ativo', observacoes: '' },
    { id: 'pwd_ls_16', tabela: 'logins_sites', servico: 'Sinesp', login: '05202665954', senha: 'CJ274790a.', senha_auxiliar: '', categoria: 'Site / APP', status: 'ativo', observacoes: '' },
    { id: 'pwd_ls_17', tabela: 'logins_sites', servico: 'ChatGPT', login: 'raphael_nilsen@hotmail.com', senha: 'J602202a!', senha_auxiliar: '', categoria: 'Site / APP', status: 'ativo', observacoes: '' },
    { id: 'pwd_ls_18', tabela: 'logins_sites', servico: 'Bradesco Financiamentos', login: '05202665954', senha: 'A253188a!', senha_auxiliar: '', categoria: 'Site / APP', status: 'ativo', observacoes: '' },
    { id: 'pwd_ls_19', tabela: 'logins_sites', servico: 'Banco Yamaha', login: '05202665954', senha: 'A253188a!', senha_auxiliar: '', categoria: 'Site / APP', status: 'ativo', observacoes: '' },
    { id: 'pwd_ls_20', tabela: 'logins_sites', servico: 'OLX', login: 'raphael_nilsen@hotmail.com', senha: 'A253188a!', senha_auxiliar: '', categoria: 'Site / APP', status: 'ativo', observacoes: '' },
    { id: 'pwd_ls_21', tabela: 'logins_sites', servico: 'Vero', login: '05202665954', senha: '253188', senha_auxiliar: '', categoria: 'Site / APP', status: 'ativo', observacoes: '' },
    { id: 'pwd_ls_22', tabela: 'logins_sites', servico: 'Hemosc', login: '05202665954', senha: 'Hemosc052', senha_auxiliar: '', categoria: 'Site / APP', status: 'ativo', observacoes: '' },
    { id: 'pwd_ls_23', tabela: 'logins_sites', servico: 'Whatsapp', login: '', senha: '498679', senha_auxiliar: '', categoria: 'Site / APP', status: 'ativo', observacoes: '' },
    { id: 'pwd_ls_24', tabela: 'logins_sites', servico: 'Freepik', login: 'contato@reckdesigner.com.br', senha: 'Uhtred&Brida2025', senha_auxiliar: '', categoria: 'Site / APP', status: 'ativo', observacoes: '' },
    { id: 'pwd_ls_25', tabela: 'logins_sites', servico: 'Celesc CASA', login: 'raphael_nilsen@hotmail.com', senha: 'A253188a!', senha_auxiliar: 'J602202a!', categoria: 'Site / APP', status: 'ativo', observacoes: '' },
    { id: 'pwd_ls_26', tabela: 'logins_sites', servico: 'CELESC AP', login: 'nilsenraphael@gmail.com', senha: 'CJ274790a.CJ274790a.', senha_auxiliar: '', categoria: 'Site / APP', status: 'ativo', observacoes: '' },
    { id: 'pwd_ls_27', tabela: 'logins_sites', servico: 'Alianz', login: '05202665954', senha: 'A253188a', senha_auxiliar: '', categoria: 'Site / APP', status: 'ativo', observacoes: '' },
    { id: 'pwd_ls_28', tabela: 'logins_sites', servico: 'Iphone', login: '', senha: '409601', senha_auxiliar: '', categoria: 'Site / APP', status: 'ativo', observacoes: '' },
    { id: 'pwd_ls_29', tabela: 'logins_sites', servico: 'Amazon', login: 'raphael_nilsen@hotmail.com', senha: '', senha_auxiliar: '', categoria: 'Site / APP', status: 'ativo', observacoes: '' },
    { id: 'pwd_ls_30', tabela: 'logins_sites', servico: 'Ultragas', login: '05202665954', senha: 'CJ274790a.', senha_auxiliar: '', categoria: 'Site / APP', status: 'ativo', observacoes: '' },
    { id: 'pwd_ls_31', tabela: 'logins_sites', servico: 'Notion', login: 'nilsenraphael@gmail.com', senha: 'CJ274790a.', senha_auxiliar: '', categoria: 'Site / APP', status: 'ativo', observacoes: '' },
    { id: 'pwd_ls_32', tabela: 'logins_sites', servico: 'Giassi', login: 'raphael_nilsen@hotmail.com', senha: 'CJ274790a.', senha_auxiliar: '', categoria: 'Site / APP', status: 'ativo', observacoes: '' },
    { id: 'pwd_ls_33', tabela: 'logins_sites', servico: 'infinite pay', login: 'raphael_nilsen@hotmail.com', senha: '498679', senha_auxiliar: '', categoria: 'Site / APP', status: 'ativo', observacoes: '' },
    { id: 'pwd_ls_34', tabela: 'logins_sites', servico: 'Ton', login: 'raphael_nilsen@hotmail.com', senha: 'J602202a!', senha_auxiliar: '498679', categoria: 'Site / APP', status: 'ativo', observacoes: '' },
    { id: 'pwd_ls_35', tabela: 'logins_sites', servico: 'Portal acbcsj', login: 'nilsenraphael@gmail.com', senha: 'CJ274790a.acbcsj', senha_auxiliar: 'todos logins pelo gmail', categoria: 'Site / APP', status: 'ativo', observacoes: '' },
    { id: 'pwd_ls_36', tabela: 'logins_sites', servico: 'BTGpactual', login: '05202665954', senha: 'CJ274790a.', senha_auxiliar: '', categoria: 'Site / APP', status: 'ativo', observacoes: '' },
    { id: 'pwd_ls_37', tabela: 'logins_sites', servico: 'Sest Senat', login: '05202665954', senha: 'CJ274790a.!', senha_auxiliar: '', categoria: 'Site / APP', status: 'ativo', observacoes: '' }
  ],

  // 9. Mapeando B3 (Radar Online de Dividendos & Oportunidades de Compra)
  mapeandoB3: {
    lastUpdated: null,
    assets: [
      { id: 'b3_1', ticker: 'MXRF11', name: 'Maxi Renda FII', type: 'FII', price: 9.48, change: 0.42, lastDiv: 0.10, div12m: 1.19, dy: 12.60, lastDivDate: '2024-10-15' },
      { id: 'b3_2', ticker: 'KISU11', name: 'Kilima FIC de FII', type: 'FII', price: 6.20, change: -0.80, lastDiv: 0.07, div12m: 0.83, dy: 13.37, lastDivDate: '2024-10-15' },
      { id: 'b3_3', ticker: 'BTCI11', name: 'BTG Pactual Crédito Imob.', type: 'FII', price: 9.07, change: -0.55, lastDiv: 0.10, div12m: 1.17, dy: 12.91, lastDivDate: '2024-10-15' },
      { id: 'b3_4', ticker: 'XPML11', name: 'XP Malls FII', type: 'FII', price: 104.70, change: -0.22, lastDiv: 0.92, div12m: 11.07, dy: 10.57, lastDivDate: '2024-10-25' },
      { id: 'b3_5', ticker: 'BBAS3', name: 'Banco do Brasil ON', type: 'Ação', price: 23.92, change: -0.75, lastDiv: 0.22, div12m: 2.65, dy: 11.08, lastDivDate: '2024-09-27' },
      { id: 'b3_6', ticker: 'TAEE3', name: 'Taesa ON', type: 'Ação', price: 14.81, change: -0.60, lastDiv: 0.25, div12m: 1.00, dy: 6.77, lastDivDate: '2024-10-15' }
    ]
  },

  // 9.1 Tarefas & Pendências (por categoria, prazo e encerramento)
  tasks: [],

  // 9.2 Gestão de Contratos (por tópico, prazo/vitalício, contatos e anexos)
  contracts: [],

  // 9.3 Arquivo de Certificados de Cursos
  certificates: [],

  // 9.4 Arquivo de Notas Fiscais (Produto + Anexo)
  invoices: [],

  // 10. Grupos e Opções Personalizáveis do Sistema
  systemGroups: {
    taskCategories: [
      'Computador',
      'Inteligência Artificial',
      'Apartamento',
      'Casa Tânia',
      'Veículos',
      'Seven'
    ],
    contractTopics: [
      'Imóvel / Aluguel',
      'Veículos / Seguros',
      'Serviços / Internet',
      'Seven / Comercial',
      'Financeiro / Bancos',
      'Saúde / Planos',
      'Outros'
    ],
    accountTypes: [
      'Conta Corrente',
      'Conta Digital',
      'Poupança',
      'Conta Pagamento',
      'Conta / Cartão',
      'Dinheiro',
      'Investimentos'
    ],
    revenueSources: [
      'Salário',
      'Jotur',
      'Bombeiro Comunitário',
      'Rendimentos / Dividendos',
      'Aluguel',
      'Extra'
    ],
    expenseCategories: [
      'Moradia / Aluguel',
      'Energia / Água',
      'Internet / Telefone',
      'Mercado / Alimentação',
      'Combustível / Transporte',
      'Saúde / Farmácia',
      'Seguros / Impostos',
      'Lazer / Assinaturas',
      'Educação',
      'Outros'
    ],
    investmentTypes: [
      'FII',
      'Ação',
      'Fiagro',
      'ETF',
      'BDR',
      'Renda Fixa',
      'Outro'
    ],
    earningTypes: [
      'Rendimento FII',
      'Dividendo',
      'JCP',
      'Bonificação',
      'Amortização',
      'Rendimento Renda Fixa',
      'Outro'
    ],
    nubankCategories: [
      'Caixinha',
      'Dinheiro Separado'
    ],
    nubankBoxNames: [
      'Nubank Investimento',
      'Reserva de Emergência',
      'Caixinha Nubank',
      'Viagem / Sonhos'
    ],
    passwordTabs: [
      { id: 'bancos_cartoes', name: 'Bancos & Cartões', icon: '🏦' },
      { id: 'logins_sites', name: 'Sites & Logins', icon: '🌐' },
      { id: 'emails', name: 'E-mails', icon: '✉️' },
      { id: 'dona_tania', name: 'D. Tânia', icon: '👵' }
    ],
    bombeiroConfig: {
      shiftValue: 125.00,
      guAzul: 'Moraes',
      guAmarela: 'Lapa',
      guVerde: 'Uitajuci',
      guVermelha: 'Búrigo'
    }
  },

  // Configurações do Sistema
  settings: {
    userName: 'Raphael Nilsen',
    userEmail: 'raphael_nilsen@hotmail.com',
    userPasswordHash: '12345',
    lastSync: null,
    supabase: {
      url: 'https://mpqovczuspebtnbdawcp.supabase.co',
      anonKey: 'sb_publishable_G9fek0q02UhIXKx6aSXkIQ_3_ovrTLZ'
    }
  }
};

function normalizeSystemGroupsData(merged) {
  if (!merged) return;

  // Garante contas bancárias válidas com cores
  if (!Array.isArray(merged.accounts) || merged.accounts.length === 0) {
    merged.accounts = JSON.parse(JSON.stringify(INITIAL_DATABASE.accounts));
  } else {
    merged.accounts.forEach(acc => {
      if (!acc.color) acc.color = '#2563eb';
      if (!acc.type) acc.type = 'Conta Corrente';
      acc.balance = Number(acc.balance) || 0;
    });
  }

  // Garante cartões de crédito válidos com cores e dias de fechamento/vencimento
  if (!Array.isArray(merged.creditCards) || merged.creditCards.length === 0) {
    merged.creditCards = JSON.parse(JSON.stringify(INITIAL_DATABASE.creditCards));
  } else {
    merged.creditCards.forEach(card => {
      if (!card.color) {
        const nm = String(card.name || '').toLowerCase();
        card.color = nm.includes('nu') ? '#8b5cf6' : (nm.includes('master') ? '#f59e0b' : '#0ea5e9');
      }
      card.closingDay = Number(card.closingDay) || 1;
      card.dueDay = Number(card.dueDay) || 10;
      card.limit = Number(card.limit) || 0;
    });
  }

  // Garante systemGroups completo preservando customizações do usuário
  const defaultGroups = JSON.parse(JSON.stringify(INITIAL_DATABASE.systemGroups));
  const savedGroups = (merged.systemGroups && typeof merged.systemGroups === 'object')
    ? merged.systemGroups
    : (merged.settings && merged.settings.systemGroups ? merged.settings.systemGroups : null);

  if (!savedGroups) {
    merged.systemGroups = defaultGroups;
  } else {
    const isOldDefaultTaskCats = Array.isArray(savedGroups.taskCategories) &&
      savedGroups.taskCategories.length === 5 &&
      savedGroups.taskCategories[0] === 'Geral' &&
      savedGroups.taskCategories[1] === 'Pessoal' &&
      savedGroups.taskCategories[4] === 'Casa';
    merged.systemGroups = {
      taskCategories: (Array.isArray(savedGroups.taskCategories) && savedGroups.taskCategories.length > 0 && !isOldDefaultTaskCats)
        ? savedGroups.taskCategories
        : defaultGroups.taskCategories,
      contractTopics: (Array.isArray(savedGroups.contractTopics) && savedGroups.contractTopics.length > 0)
        ? savedGroups.contractTopics
        : defaultGroups.contractTopics,
      accountTypes: Array.isArray(savedGroups.accountTypes) && savedGroups.accountTypes.length > 0 ? savedGroups.accountTypes : defaultGroups.accountTypes,
      revenueSources: Array.isArray(savedGroups.revenueSources) && savedGroups.revenueSources.length > 0 ? savedGroups.revenueSources : defaultGroups.revenueSources,
      expenseCategories: Array.isArray(savedGroups.expenseCategories) && savedGroups.expenseCategories.length > 0 ? savedGroups.expenseCategories : defaultGroups.expenseCategories,
      investmentTypes: Array.isArray(savedGroups.investmentTypes) && savedGroups.investmentTypes.length > 0 ? savedGroups.investmentTypes : defaultGroups.investmentTypes,
      earningTypes: Array.isArray(savedGroups.earningTypes) && savedGroups.earningTypes.length > 0 ? savedGroups.earningTypes : defaultGroups.earningTypes,
      nubankCategories: Array.isArray(savedGroups.nubankCategories) && savedGroups.nubankCategories.length > 0 ? savedGroups.nubankCategories : defaultGroups.nubankCategories,
      nubankBoxNames: Array.isArray(savedGroups.nubankBoxNames) && savedGroups.nubankBoxNames.length > 0 ? savedGroups.nubankBoxNames : defaultGroups.nubankBoxNames,
      passwordTabs: Array.isArray(savedGroups.passwordTabs) && savedGroups.passwordTabs.length > 0 ? savedGroups.passwordTabs : defaultGroups.passwordTabs,
      bombeiroConfig: (savedGroups.bombeiroConfig && typeof savedGroups.bombeiroConfig === 'object')
        ? { ...defaultGroups.bombeiroConfig, ...savedGroups.bombeiroConfig }
        : defaultGroups.bombeiroConfig
    };
  }
  if (merged.settings) {
    merged.settings.systemGroups = merged.systemGroups;
  }

  // Garante array de tarefas, contratos e certificados
  if (!Array.isArray(merged.tasks)) {
    merged.tasks = [];
  }
  if (!Array.isArray(merged.contracts)) {
    merged.contracts = [];
  }
  if (!Array.isArray(merged.certificates)) {
    merged.certificates = [];
  }
  if (!Array.isArray(merged.invoices)) {
    merged.invoices = [];
  }

  // Garante que todas as despesas fixas em todos os meses/anos tenham IDs únicos como string e status válido
  const sanitizeMonthsFixed = (monthsObj) => {
    if (!monthsObj || typeof monthsObj !== 'object') return;
    for (let m = 1; m <= 12; m++) {
      if (monthsObj[m] && Array.isArray(monthsObj[m].fixedExpenses)) {
        monthsObj[m].fixedExpenses.forEach((fe, idx) => {
          if (!fe.id) {
            fe.id = 'fix_' + Date.now() + '_' + m + '_' + idx + '_' + Math.random().toString(36).substr(2, 4);
          } else {
            fe.id = String(fe.id);
          }
          if (!fe.description && fe.name) fe.description = fe.name;
          if (!fe.status) fe.status = 'Pendente';
          if (fe.valueExpected !== undefined) fe.valueExpected = Number(fe.valueExpected) || 0;
          if (fe.valuePaid !== undefined && fe.valuePaid !== null && fe.valuePaid !== '') {
            fe.valuePaid = Number(fe.valuePaid) || 0;
          }
          if (fe.paymentDate === undefined || fe.paymentDate === null) {
            fe.paymentDate = '';
          }
        });
      }
    }
  };
  sanitizeMonthsFixed(merged.months);
  if (merged.years && typeof merged.years === 'object') {
    Object.values(merged.years).forEach(yMonths => sanitizeMonthsFixed(yMonths));
  }

  // Garante que as senhas reais de Bancos e Cartões (14), E-mails (6), D. Tânia (14) e Logins/Sites (37) estejam presentes e substitui registros fictícios antigos
  if (!Array.isArray(merged.passwords) || merged.passwords.length === 0) {
    merged.passwords = JSON.parse(JSON.stringify(INITIAL_DATABASE.passwords));
  } else {
    const hasOldDemoBancos = merged.passwords.some(p =>
      (p.id === 'pwd_banco_1' && p.senha_principal === '1234') ||
      (p.id === 'pwd_banco_2' && p.senha_principal === 'Nu@2026')
    );
    const hasRealBancos = merged.passwords.some(p => p.id === 'pwd_bc_01' || (p.banco === 'Banco do Brasil' && p.senha_principal === '498679'));
    const hasOldDemoEmails = merged.passwords.some(p =>
      p.id === 'pwd_email_1' || p.id === 'pwd_email_2'
    );
    const hasRealEmails = merged.passwords.some(p => p.id === 'pwd_em_01' || p.login === 'nilsenraphael@gmail.com');
    const hasOldDemoTania = merged.passwords.some(p => p.id === 'pwd_tania_1');
    const hasRealTania = merged.passwords.some(p => p.id === 'pwd_dt_01' || (p.tabela === 'dona_tania' && p.servico === 'Gov.br'));
    const hasOldDemoSites = merged.passwords.some(p => p.id === 'pwd_site_1' || p.id === 'pwd_site_2');
    const hasRealSites = merged.passwords.some(p => p.id === 'pwd_ls_01' || (p.tabela === 'logins_sites' && p.servico === 'Sest Senat'));

    if (hasOldDemoBancos || !hasRealBancos || hasOldDemoEmails || !hasRealEmails || hasOldDemoTania || !hasRealTania || hasOldDemoSites || !hasRealSites) {
      const customPasswords = merged.passwords.filter(p => {
        const isOldDemo = ['pwd_banco_1', 'pwd_banco_2', 'pwd_banco_3', 'pwd_banco_4', 'pwd_email_1', 'pwd_email_2', 'pwd_tania_1', 'pwd_site_1', 'pwd_site_2'].includes(p.id);
        return !isOldDemo &&
          !String(p.id || '').startsWith('pwd_bc_') &&
          !String(p.id || '').startsWith('pwd_em_') &&
          !String(p.id || '').startsWith('pwd_dt_') &&
          !String(p.id || '').startsWith('pwd_ls_');
      });
      merged.passwords = [
        ...JSON.parse(JSON.stringify(INITIAL_DATABASE.passwords)),
        ...customPasswords
      ];
    }
  }
}

class DataStore {
  constructor() {
    this._syncTimeout = null;
    this.activeYear = new Date().getFullYear();
    this.data = this.load();
  }

  load() {
    try {
      const stored = localStorage.getItem(STORAGE_KEY);
      const currYear = new Date().getFullYear();
      if (stored) {
        const parsed = JSON.parse(stored);
        const merged = { ...INITIAL_DATABASE, ...parsed };
        if (!merged.settings) {
          merged.settings = { ...INITIAL_DATABASE.settings };
        } else {
          merged.settings = { ...INITIAL_DATABASE.settings, ...merged.settings };
        }
        if (!merged.settings.userEmail) merged.settings.userEmail = 'raphael_nilsen@hotmail.com';
        if (!merged.settings.userPasswordHash) merged.settings.userPasswordHash = '12345';
        if (!merged.settings.supabase || 
            !merged.settings.supabase.url || 
            merged.settings.supabase.url.includes('seu-projeto') ||
            !merged.settings.supabase.anonKey ||
            merged.settings.supabase.anonKey.includes('sua-chave')) {
          merged.settings.supabase = { ...INITIAL_DATABASE.settings.supabase };
        }

        normalizeSystemGroupsData(merged);

        // Garante estruturas de investimentos e rendimentos
        if (!merged.investments || typeof merged.investments !== 'object') {
          merged.investments = JSON.parse(JSON.stringify(INITIAL_DATABASE.investments));
        } else {
          if (!Array.isArray(merged.investments.stocks)) merged.investments.stocks = [];
          if (!Array.isArray(merged.investments.stockEarnings)) merged.investments.stockEarnings = [];
          if (!Array.isArray(merged.investments.nubankBoxes)) merged.investments.nubankBoxes = [];
          if (!Array.isArray(merged.investments.nubankEarnings)) merged.investments.nubankEarnings = [];
          if (merged.investments.stocks.length === 0 &&
              merged.investments.stockEarnings.length === 0 &&
              merged.investments.nubankBoxes.length === 0 &&
              merged.investments.nubankEarnings.length === 0) {
            merged.investments = JSON.parse(JSON.stringify(INITIAL_DATABASE.investments));
          }
        }
        // Normaliza modalidade (Caixinha vs Dinheiro Separado) nos guardados do Nubank
        if (merged.investments && Array.isArray(merged.investments.nubankBoxes)) {
          merged.investments.nubankBoxes.forEach(b => {
            if (!b.category) {
              const nm = String(b.name || '').toLowerCase();
              b.category = (nm.includes('separado') || nm.includes('saldo separado')) ? 'Dinheiro Separado' : 'Caixinha';
            }
          });
        }
        if (merged.investments && Array.isArray(merged.investments.nubankEarnings)) {
          merged.investments.nubankEarnings.forEach(e => {
            if (!e.category) {
              const nm = String(e.boxName || '').toLowerCase();
              e.category = (nm.includes('separado') || nm.includes('saldo separado')) ? 'Dinheiro Separado' : 'Caixinha';
            }
          });
        }

        // Garante estruturas de troco (Jotur e Mastes) e acumulados anuais
        if (!merged.jotur || typeof merged.jotur !== 'object') {
          merged.jotur = { baseAmount: 200.00, history: [], annualAccumulated: [] };
        } else {
          if (!Array.isArray(merged.jotur.history)) merged.jotur.history = [];
          if (!Array.isArray(merged.jotur.annualAccumulated)) merged.jotur.annualAccumulated = [];
          if (!merged.jotur.baseAmount) merged.jotur.baseAmount = 200.00;
        }

        if (!merged.trocoMastes || typeof merged.trocoMastes !== 'object') {
          merged.trocoMastes = { baseAmount: 400.00, history: [], annualAccumulated: [] };
        } else {
          if (!Array.isArray(merged.trocoMastes.history)) merged.trocoMastes.history = [];
          if (!Array.isArray(merged.trocoMastes.annualAccumulated)) merged.trocoMastes.annualAccumulated = [];
          if (!merged.trocoMastes.baseAmount) merged.trocoMastes.baseAmount = 400.00;
        }

        if (!merged.cardPurchases) {
          merged.cardPurchases = [];
        } else {
          // Garante que apenas compras reais cadastradas pelo usuário existam
          merged.cardPurchases = merged.cardPurchases.filter(p => !/^cp_[0-9]{1,2}$/.test(p.id));

          // Sanitiza compras: garante que compras iniciem no mês da data da compra
          merged.cardPurchases.forEach(p => {
            if (p.date) {
              const parts = p.date.split('-');
              if (parts.length >= 2) {
                const dYear = parseInt(parts[0], 10);
                const dMonth = parseInt(parts[1], 10);
                const sMonth = Number(p.startMonth);
                const sYear = Number(p.startYear);
                const isSingle = (p.installments === 1 || !p.installments || p.installments === '1');
                
                // Se não preenchido ou anterior à data da compra, inicia no mês da compra
                if (!sMonth || !sYear || sYear < dYear || (sYear === dYear && sMonth < dMonth)) {
                  p.startMonth = dMonth;
                  p.startYear = dYear;
                }
              }
            }
          });
        }

        // Multi-Ano: migração e compatibilidade transparente
        if (!merged.years || typeof merged.years !== 'object') {
          merged.years = {};
        }
        if (!merged.years[currYear]) {
          merged.years[currYear] = merged.months || createEmptyMonths();
        }
        this.activeYear = Number(merged.activeYear) || currYear;
        if (!merged.years[this.activeYear]) {
          merged.years[this.activeYear] = createEmptyMonths();
        }
        merged.months = merged.years[this.activeYear];

        // Mapeando B3: garante estrutura e ativos iniciais
        if (!merged.mapeandoB3 || typeof merged.mapeandoB3 !== 'object' || !Array.isArray(merged.mapeandoB3.assets)) {
          merged.mapeandoB3 = JSON.parse(JSON.stringify(INITIAL_DATABASE.mapeandoB3));
        } else if (merged.mapeandoB3.assets.length === 0) {
          merged.mapeandoB3.assets = JSON.parse(JSON.stringify(INITIAL_DATABASE.mapeandoB3.assets));
        } else {
          // Preenche lastDivDate para ativos predefinidos caso ainda não tenham
          const defaultDates = {
            'MXRF11': '2024-10-15',
            'KISU11': '2024-10-15',
            'BTCI11': '2024-10-15',
            'XPML11': '2024-10-25',
            'BBAS3': '2024-09-27',
            'TAEE3': '2024-10-15'
          };
          merged.mapeandoB3.assets.forEach(a => {
            if (!a.lastDivDate && defaultDates[a.ticker]) {
              a.lastDivDate = defaultDates[a.ticker];
            }
          });
        }

        return merged;
      }
    } catch (e) {
      console.error('Erro ao ler localStorage', e);
    }
    const initial = JSON.parse(JSON.stringify(INITIAL_DATABASE));
    const currYear = new Date().getFullYear();
    initial.years = { [currYear]: initial.months };
    this.activeYear = currYear;
    return initial;
  }

  setYear(year) {
    const y = parseInt(year, 10);
    if (!y || isNaN(y)) return;
    this.activeYear = y;
    this.data.activeYear = y;
    if (!this.data.years) this.data.years = {};
    if (!this.data.years[y]) {
      this.data.years[y] = createEmptyMonths();
    }
    this.data.months = this.data.years[y];
    this.save();
    return this.data.months;
  }

  getAvailableYears() {
    if (!this.data.years) this.data.years = {};
    const existing = Object.keys(this.data.years).map(Number).filter(n => !isNaN(n));
    const current = new Date().getFullYear();
    const defaults = [current - 2, current - 1, current, current + 1, current + 2, current + 3];
    return Array.from(new Set([...existing, ...defaults])).sort((a, b) => a - b);
  }

  getMonthName(monthNum) {
    const names = [
      '', 'Janeiro', 'Fevereiro', 'Março', 'Abril', 'Maio', 'Junho',
      'Julho', 'Agosto', 'Setembro', 'Outubro', 'Novembro', 'Dezembro'
    ];
    const n = parseInt(monthNum, 10);
    if (!isNaN(n) && n >= 1 && n <= 12) {
      return names[n];
    }
    return this.data?.months?.[monthNum]?.name || `Mês ${monthNum}`;
  }

  copyFixedExpensesFromYear(fromYear, toYear) {
    const fY = Number(fromYear);
    const tY = Number(toYear);
    if (!this.data.years || !this.data.years[fY] || !this.data.years[tY]) return 0;
    let count = 0;
    for (let m = 1; m <= 12; m++) {
      const srcMonth = this.data.years[fY][m];
      const targetMonth = this.data.years[tY][m];
      if (srcMonth && targetMonth && srcMonth.fixedExpenses) {
        srcMonth.fixedExpenses.forEach(exp => {
          const exists = targetMonth.fixedExpenses.some(e => e.name.toLowerCase() === exp.name.toLowerCase());
          if (!exists) {
            targetMonth.fixedExpenses.push({
              ...exp,
              id: 'fix_' + Date.now() + '_' + m + '_' + Math.random().toString(36).substr(2, 4),
              status: 'Pendente'
            });
            count++;
          }
        });
      }
    }
    this.save();
    return count;
  }

  save(skipCloudSync = false) {
    try {
      if (!skipCloudSync) {
        this._lastLocalMutationAt = Date.now();
        this._hasPendingCloudSync = true;
        try { localStorage.setItem('rf_pending_cloud_sync', String(this._lastLocalMutationAt)); } catch (_) {}
      }
      try {
        localStorage.setItem(STORAGE_KEY, JSON.stringify(this.data));
      } catch (storageErr) {
        // Se localStorage atingir o limite de 5 MB (ex.: fotos/PDFs em Contratos/Notas), salva versão leve localmente
        // mantendo os anexos completos em memória e na nuvem (Supabase)
        console.warn('localStorage cheio — salvando cache leve local e mantendo anexos completos na nuvem:', storageErr);
        try {
          const stripAtts = (arr) => Array.isArray(arr) ? arr.map(item => ({
            ...item,
            attachments: Array.isArray(item.attachments) ? item.attachments.map(a => ({ ...a, dataUrl: '' })) : []
          })) : [];
          const lightCopy = {
            ...this.data,
            contracts: stripAtts(this.data.contracts),
            certificates: stripAtts(this.data.certificates),
            invoices: stripAtts(this.data.invoices)
          };
          localStorage.setItem(STORAGE_KEY, JSON.stringify(lightCopy));
        } catch (lightErr) {
          console.error('Erro ao salvar cache leve no localStorage:', lightErr);
        }
      }

      if (!skipCloudSync && typeof window !== 'undefined' && window.supabaseService && window.supabaseService.isConfigured()) {
        if (typeof app !== 'undefined' && app.setCloudSyncing) {
          app.setCloudSyncing(true);
        }
        if (this._syncTimeout) clearTimeout(this._syncTimeout);
        this._syncTimeout = setTimeout(async () => {
          const res = await window.supabaseService.syncToCloud(true);
          if (res && res.success) {
            this._hasPendingCloudSync = false;
            try { localStorage.removeItem('rf_pending_cloud_sync'); } catch (_) {}
          }
          if (typeof app !== 'undefined' && app.setCloudSyncing) {
            app.setCloudSyncing(false, res.success, res.timestamp);
          }
        }, 300);
      }
    } catch (e) {
      console.error('Erro ao salvar dados:', e);
    }
  }

  // Sessão de Login (resiliente mesmo se localStorage estiver cheio)
  getSession() {
    if (this._memorySession) return this._memorySession;
    try {
      const fromLocal = localStorage.getItem(SESSION_KEY);
      if (fromLocal) {
        this._memorySession = JSON.parse(fromLocal);
        return this._memorySession;
      }
    } catch (e) {}
    try {
      const fromSession = sessionStorage.getItem(SESSION_KEY);
      if (fromSession) {
        this._memorySession = JSON.parse(fromSession);
        return this._memorySession;
      }
    } catch (e) {}
    return null;
  }

  setSession(user) {
    this._memorySession = user;
    try {
      sessionStorage.setItem(SESSION_KEY, JSON.stringify(user));
    } catch (e) {}
    try {
      localStorage.setItem(SESSION_KEY, JSON.stringify(user));
    } catch (e) {
      console.warn('localStorage sem espaço para sessão, usando sessionStorage/memória.');
    }
  }

  clearSession() {
    this._memorySession = null;
    try { sessionStorage.removeItem(SESSION_KEY); } catch (e) {}
    try { localStorage.removeItem(SESSION_KEY); } catch (e) {}
  }

  // --- MÉTODOS DE CÁLCULO E CONSULTA ---

  // Saldo total consolidado
  getTotalBalance() {
    return this.data.accounts.reduce((acc, curr) => acc + (Number(curr.balance) || 0), 0);
  }

  // Atualiza saldo de conta
  updateAccountBalance(id, newBalance) {
    const account = this.data.accounts.find(a => a.id === id);
    if (account) {
      account.balance = Number(newBalance) || 0;
      this.save();
    }
  }

  // Transferência entre contas bancárias (neutra no saldo líquido do mês)
  addBankTransfer(monthNum, transfer) {
    const m = this.data.months && this.data.months[monthNum];
    if (!m) return null;
    if (!Array.isArray(m.transfers)) m.transfers = [];

    const fromAcc = (this.data.accounts || []).find(a => a.id === transfer.fromBankId);
    const toAcc = (this.data.accounts || []).find(a => a.id === transfer.toBankId);
    const amount = Math.abs(this._parseNum(transfer.amount));
    if (!fromAcc || !toAcc || fromAcc.id === toAcc.id || amount <= 0) return null;

    fromAcc.balance = Number(((Number(fromAcc.balance) || 0) - amount).toFixed(2));
    toAcc.balance = Number(((Number(toAcc.balance) || 0) + amount).toFixed(2));

    const entry = {
      id: 'trf_' + Date.now() + '_' + Math.random().toString(36).substr(2, 4),
      fromBankId: fromAcc.id,
      fromBankName: fromAcc.name,
      toBankId: toAcc.id,
      toBankName: toAcc.name,
      amount: Number(amount.toFixed(2)),
      date: transfer.date || new Date().toISOString().split('T')[0],
      notes: String(transfer.notes || '').trim(),
      createdAt: new Date().toISOString()
    };

    m.transfers.push(entry);
    this.save();
    return entry;
  }

  deleteBankTransfer(monthNum, transferId) {
    const m = this.data.months && this.data.months[monthNum];
    if (!m || !Array.isArray(m.transfers)) return null;
    const idx = m.transfers.findIndex(t => t.id === transferId);
    if (idx === -1) return null;
    const [removed] = m.transfers.splice(idx, 1);

    const amt = Math.abs(Number(removed.amount) || 0);
    if (amt > 0) {
      const fromAcc = (this.data.accounts || []).find(a => a.id === removed.fromBankId)
        || (this.data.accounts || []).find(a => a.name === removed.fromBankName);
      const toAcc = (this.data.accounts || []).find(a => a.id === removed.toBankId)
        || (this.data.accounts || []).find(a => a.name === removed.toBankName);
      if (fromAcc) fromAcc.balance = Number(((Number(fromAcc.balance) || 0) + amt).toFixed(2));
      if (toAcc) toAcc.balance = Number(((Number(toAcc.balance) || 0) - amt).toFixed(2));
    }

    this.save();
    return removed;
  }

  // Recalcula saldos bancários consolidados com base em todos os lançamentos pagos/realizados
  recalculateBankBalancesFromEntries() {
    const totalsByBank = {};
    (this.data.accounts || []).forEach(acc => {
      totalsByBank[acc.id] = 0;
    });

    const matchBank = (bankStr) => {
      if (!bankStr) return null;
      const clean = String(bankStr).toLowerCase().trim();
      return (this.data.accounts || []).find(a => 
        a.id.toLowerCase() === clean || 
        a.name.toLowerCase().includes(clean) || 
        clean.includes(a.name.toLowerCase())
      );
    };

    const scanMonthsObj = (monthsObj) => {
      if (!monthsObj) return;
      for (let m = 1; m <= 12; m++) {
        const month = monthsObj[m];
        if (!month) continue;

        (month.revenues || []).forEach(r => {
          if ((r.status === 'Pago' || r.status === 'Recebido') && r.bank && Number(r.value) > 0) {
            const acc = matchBank(r.bank);
            if (acc) totalsByBank[acc.id] = Number(((totalsByBank[acc.id] || 0) + Number(r.value)).toFixed(2));
          }
        });

        (month.fixedExpenses || []).forEach(e => {
          if (e.status === 'Pago' && e.bank) {
            const val = Number(e.valuePaid) || Number(e.valueExpected) || 0;
            if (val > 0) {
              const acc = matchBank(e.bank);
              if (acc) totalsByBank[acc.id] = Number(((totalsByBank[acc.id] || 0) - val).toFixed(2));
            }
          }
        });

        (month.variableExpenses || []).forEach(v => {
          if (v.bank && Number(v.value) > 0) {
            const acc = matchBank(v.bank);
            if (acc) totalsByBank[acc.id] = Number(((totalsByBank[acc.id] || 0) - Number(v.value)).toFixed(2));
          }
        });
      }
    };

    if (this.data.years && Object.keys(this.data.years).length > 0) {
      Object.values(this.data.years).forEach(yrMonths => scanMonthsObj(yrMonths));
    } else {
      scanMonthsObj(this.data.months);
    }

    if (this.data.investments && Array.isArray(this.data.investments.stockEarnings)) {
      this.data.investments.stockEarnings.forEach(se => {
        if (se.bank && Number(se.amount) > 0) {
          const acc = matchBank(se.bank);
          if (acc) totalsByBank[acc.id] = Number(((totalsByBank[acc.id] || 0) + Number(se.amount)).toFixed(2));
        }
      });
    }

    (this.data.accounts || []).forEach(acc => {
      acc.balance = Number((totalsByBank[acc.id] || 0).toFixed(2));
    });

    this.save();
    return totalsByBank;
  }

  // --- MÓDULO MESES & RECEITAS / DESPESAS ---
  addRevenue(monthNum, revenue) {
    if (!this.data.months[monthNum]) return;
    revenue.id = revenue.id || ('rev_' + Date.now() + '_' + Math.random().toString(36).substr(2, 4));
    revenue.value = Number(revenue.value) || 0;
    revenue.status = revenue.status || 'Pendente';
    revenue.type = revenue.type || 'mensal';
    if (!this.data.months[monthNum].revenues) this.data.months[monthNum].revenues = [];
    this.data.months[monthNum].revenues.push(revenue);
    this.save();
    return revenue;
  }

  addAnnualRevenue(revenueConfig) {
    const annualGroupId = 'ann_rev_' + Date.now() + '_' + Math.random().toString(36).substr(2, 4);
    const results = [];
    const day = Math.min(Math.max(parseInt(revenueConfig.day, 10) || 5, 1), 31);
    const year = parseInt(revenueConfig.year, 10) || new Date().getFullYear();
    const source = revenueConfig.source || 'Receita Anual';
    const value = Number(revenueConfig.value) || 0;
    const bank = revenueConfig.bank || 'Nubank (Nu)';
    const baseStatus = revenueConfig.status || 'Pendente';

    for (let m = 1; m <= 12; m++) {
      if (!this.data.months[m]) continue;
      if (!this.data.months[m].revenues) this.data.months[m].revenues = [];

      // Ajusta o dia para meses com menos dias (ex: Fevereiro tem 28 ou 29)
      const daysInMonth = new Date(year, m, 0).getDate();
      const actualDay = Math.min(day, daysInMonth);
      const dayStr = String(actualDay).padStart(2, '0');
      const monthStr = String(m).padStart(2, '0');
      const dateFormatted = `${year}-${monthStr}-${dayStr}`;

      const revItem = {
        id: 'rev_' + Date.now() + '_' + m + '_' + Math.random().toString(36).substr(2, 4),
        source: source,
        value: value,
        date: dateFormatted,
        status: baseStatus,
        bank: bank,
        type: 'anual',
        annualGroupId: annualGroupId
      };

      this.data.months[m].revenues.push(revItem);
      results.push(revItem);
    }

    this.save();
    return { annualGroupId, items: results };
  }

  updateRevenue(monthNum, id, updatedData, updateAllInAnnualGroup = false) {
    if (!this.data.months[monthNum]) return null;
    const index = this.data.months[monthNum].revenues.findIndex(r => r.id === id);
    if (index === -1) return null;

    const currentItem = this.data.months[monthNum].revenues[index];
    const annualGroupId = currentItem.annualGroupId;

    const reconcileItemBank = (oldItem, updated) => {
      const oldStatus = oldItem.status;
      const oldBank = oldItem.bank;
      const oldVal = Number(oldItem.value) || 0;
      const isOldPaid = (oldStatus === 'Pago' || oldStatus === 'Recebido');

      const newStatus = updated.status !== undefined ? updated.status : oldStatus;
      const newBank = updated.bank !== undefined ? updated.bank : oldBank;
      const newVal = updated.value !== undefined ? (Number(updated.value) || 0) : oldVal;
      const isNewPaid = (newStatus === 'Pago' || newStatus === 'Recebido');

      if (isOldPaid && !isNewPaid) {
        if (oldBank && oldVal > 0) this.debitFromBank(oldBank, oldVal);
      } else if (!isOldPaid && isNewPaid) {
        if (newBank && newVal > 0) this.creditToBank(newBank, newVal);
      } else if (isOldPaid && isNewPaid) {
        if (oldBank !== newBank) {
          if (oldBank && oldVal > 0) this.debitFromBank(oldBank, oldVal);
          if (newBank && newVal > 0) this.creditToBank(newBank, newVal);
        } else if (newBank && newVal !== oldVal) {
          const diff = newVal - oldVal;
          if (diff > 0) this.creditToBank(newBank, diff);
          else if (diff < 0) this.debitFromBank(newBank, Math.abs(diff));
        }
      }
    };

    if (updateAllInAnnualGroup && annualGroupId) {
      for (let m = 1; m <= 12; m++) {
        if (!this.data.months[m] || !this.data.months[m].revenues) continue;
        this.data.months[m].revenues.forEach(r => {
          if (r.annualGroupId === annualGroupId) {
            reconcileItemBank(r, updatedData);
            if (updatedData.source !== undefined) r.source = updatedData.source;
            if (updatedData.value !== undefined) r.value = Number(updatedData.value) || 0;
            if (updatedData.bank !== undefined) r.bank = updatedData.bank;
            if (updatedData.status !== undefined) r.status = updatedData.status;
            // Preserva o mês, apenas ajusta o dia se alterado
            if (updatedData.day !== undefined) {
              const currentYear = r.date ? r.date.split('-')[0] : new Date().getFullYear();
              const daysInMonth = new Date(currentYear, m, 0).getDate();
              const actualDay = Math.min(parseInt(updatedData.day, 10) || 5, daysInMonth);
              r.date = `${currentYear}-${String(m).padStart(2, '0')}-${String(actualDay).padStart(2, '0')}`;
            }
          }
        });
      }
    } else {
      reconcileItemBank(currentItem, updatedData);
      this.data.months[monthNum].revenues[index] = {
        ...currentItem,
        ...updatedData,
        value: updatedData.value !== undefined ? (Number(updatedData.value) || 0) : currentItem.value
      };
    }

    this.save();
    return this.data.months[monthNum].revenues[index];
  }

  toggleRevenueStatus(monthNum, id) {
    if (!this.data.months[monthNum]) return null;
    const item = this.data.months[monthNum].revenues.find(r => r.id === id);
    if (item) {
      item.status = (item.status === 'Pago' || item.status === 'Recebido') ? 'Pendente' : 'Pago';
      this.save();
      return item;
    }
    return null;
  }

  addRevenueToMonths(config) {
    const source = (config.source || 'Rendimento').trim();
    const months = Array.isArray(config.months) && config.months.length > 0 ? config.months : [new Date().getMonth() + 1];
    const bank = config.bank !== undefined ? config.bank : '';
    const value = config.value ? Number(config.value) : 0;
    const date = config.date || '';
    const status = config.status || 'Pendente';
    const isMultiMonth = months.length > 1;
    const groupId = isMultiMonth ? ('series_rev_' + Date.now() + '_' + Math.random().toString(36).substr(2, 4)) : null;
    const created = [];
    const year = this.activeYear || new Date().getFullYear();

    months.forEach(mNum => {
      const m = parseInt(mNum, 10);
      if (!this.data.months[m]) return;
      if (!this.data.months[m].revenues) this.data.months[m].revenues = [];

      let baseDay = new Date().getDate();
      if (date && /^\d{4}-\d{2}-\d{2}$/.test(date)) {
        baseDay = parseInt(date.split('-')[2], 10) || baseDay;
      }
      const daysInM = new Date(year, m, 0).getDate();
      const actualDay = Math.min(Math.max(1, baseDay), daysInM);
      const itemDate = (!isMultiMonth && date && /^\d{4}-\d{2}-\d{2}$/.test(date) && parseInt(date.split('-')[1], 10) === m)
        ? date
        : `${year}-${String(m).padStart(2, '0')}-${String(actualDay).padStart(2, '0')}`;

      const revItem = {
        id: 'rev_' + Date.now() + '_' + m + '_' + Math.random().toString(36).substr(2, 4),
        source: source,
        value: value,
        date: itemDate,
        status: status,
        bank: bank,
        type: isMultiMonth ? 'multi-mes' : 'mensal',
        annualGroupId: groupId
      };

      this.data.months[m].revenues.push(revItem);
      created.push(revItem);

      // Se foi inserido já como Pago e com banco e valor definidos, credita na conta
      if ((status === 'Pago' || status === 'Recebido') && bank && value > 0) {
        this.creditToBank(bank, value);
      }
    });

    this.save();
    return { groupId, items: created };
  }

  creditToBank(bankNameOrId, amount) {
    const val = Number(amount);
    if (!val || val <= 0) return null;
    const clean = (bankNameOrId || '').toLowerCase().trim();
    if (!clean) return null;
    const account = this.data.accounts.find(a => 
      a.id.toLowerCase() === clean || 
      a.name.toLowerCase().includes(clean) || 
      clean.includes(a.name.toLowerCase())
    );
    if (account) {
      account.balance = Number((account.balance + val).toFixed(2));
      this.save();
      return account;
    }
    return null;
  }

  debitFromBank(bankNameOrId, amount) {
    const val = Number(amount);
    if (!val || val <= 0) return null;
    const clean = (bankNameOrId || '').toLowerCase().trim();
    if (!clean) return null;
    const account = this.data.accounts.find(a => 
      a.id.toLowerCase() === clean || 
      a.name.toLowerCase().includes(clean) || 
      clean.includes(a.name.toLowerCase())
    );
    if (account) {
      account.balance = Number((account.balance - val).toFixed(2));
      this.save();
      return account;
    }
    return null;
  }

  deleteRevenue(monthNum, id, deleteAllAnnual = false) {
    if (!this.data.months[monthNum]) return;
    const item = this.data.months[monthNum].revenues.find(r => r.id === id);

    if (deleteAllAnnual && item && item.annualGroupId) {
      const gid = item.annualGroupId;
      for (let m = 1; m <= 12; m++) {
        if (this.data.months[m] && this.data.months[m].revenues) {
          this.data.months[m].revenues.filter(r => r.annualGroupId === gid).forEach(r => {
            if ((r.status === 'Pago' || r.status === 'Recebido') && r.bank && Number(r.value) > 0) {
              this.debitFromBank(r.bank, Number(r.value));
            }
            if (typeof window !== 'undefined' && window.supabaseService) {
              window.supabaseService.deleteRowFromTable('receitas', r.id);
            }
          });
          this.data.months[m].revenues = this.data.months[m].revenues.filter(r => r.annualGroupId !== gid);
        }
      }
    } else {
      if (item && (item.status === 'Pago' || item.status === 'Recebido') && item.bank && Number(item.value) > 0) {
        this.debitFromBank(item.bank, Number(item.value));
      }
      this.data.months[monthNum].revenues = this.data.months[monthNum].revenues.filter(r => r.id !== id);
      if (typeof window !== 'undefined' && window.supabaseService) {
        window.supabaseService.deleteRowFromTable('receitas', id);
      }
    }
    this.save();
  }

  getAllRevenuesOfYear(year = null) {
    const list = [];
    for (let m = 1; m <= 12; m++) {
      const monthObj = this.data.months[m];
      if (monthObj && monthObj.revenues) {
        monthObj.revenues.forEach(r => {
          if (!year || (r.date && r.date.startsWith(String(year)))) {
            list.push({
              ...r,
              monthNum: m,
              monthName: monthObj.name
            });
          }
        });
      }
    }
    return list;
  }

  addFixedExpense(monthNum, expense) {
    if (!this.data.months[monthNum]) return;
    expense.id = 'fix_' + Date.now() + '_' + Math.random().toString(36).substr(2, 4);
    expense.valueExpected = Number(expense.valueExpected) || 0;
    expense.valuePaid = Number(expense.valuePaid) || 0;
    this.data.months[monthNum].fixedExpenses.push(expense);
    if (expense.status === 'Pago' && expense.bank && expense.valuePaid > 0) {
      this.debitFromBank(expense.bank, expense.valuePaid);
    }
    this.save();
    return expense;
  }

  hasRecurringFixedExpense(monthNum, expense) {
    if (!expense) return false;
    if (expense.annualGroupId) return true;
    if (expense.type === 'anual' || expense.type === 'multi-mes') return true;
    const desc = (expense.description || expense.name || '').toLowerCase().trim();
    if (!desc) return false;

    // Verifica se existe despesa com o mesmo nome em outros meses do ano ativo
    for (let m = 1; m <= 12; m++) {
      if (m === monthNum) continue;
      const list = this.data.months[m]?.fixedExpenses;
      if (list && list.some(e => (e.description || e.name || '').toLowerCase().trim() === desc)) {
        return true;
      }
    }
    return false;
  }

  updateFixedExpense(monthNum, id, updatedData, cascadeMode = 'single') {
    if (!this.data.months[monthNum] || !this.data.months[monthNum].fixedExpenses) return null;
    const index = this.data.months[monthNum].fixedExpenses.findIndex(e => e && (String(e.id) === String(id) || e.id === id));
    if (index === -1) return null;

    const currentItem = this.data.months[monthNum].fixedExpenses[index];
    const gid = currentItem.annualGroupId;
    const descLower = (currentItem.description || currentItem.name || '').toLowerCase().trim();

    const oldStatus = currentItem.status;
    const oldBank = currentItem.bank;
    const oldPaid = Number(currentItem.valuePaid) || 0;

    const newExpected = updatedData.valueExpected !== undefined ? (Number(updatedData.valueExpected) || 0) : currentItem.valueExpected;
    const newPaid = updatedData.valuePaid !== undefined ? (Number(updatedData.valuePaid) || 0) : currentItem.valuePaid;
    const newStatus = updatedData.status !== undefined ? updatedData.status : currentItem.status;
    const newBank = updatedData.bank !== undefined ? updatedData.bank : currentItem.bank;

    // Reconcilia saldo bancário para a despesa atual
    if (oldStatus === 'Pago' && newStatus !== 'Pago') {
      if (oldBank && oldPaid > 0) this.creditToBank(oldBank, oldPaid);
    } else if (oldStatus !== 'Pago' && newStatus === 'Pago') {
      if (newBank && newPaid > 0) this.debitFromBank(newBank, newPaid);
    } else if (oldStatus === 'Pago' && newStatus === 'Pago') {
      if (oldBank !== newBank) {
        if (oldBank && oldPaid > 0) this.creditToBank(oldBank, oldPaid);
        if (newBank && newPaid > 0) this.debitFromBank(newBank, newPaid);
      } else if (newBank && newPaid !== oldPaid) {
        const diff = newPaid - oldPaid;
        if (diff > 0) this.debitFromBank(newBank, diff);
        else if (diff < 0) this.creditToBank(newBank, Math.abs(diff));
      }
    }

    this.data.months[monthNum].fixedExpenses[index] = {
      ...currentItem,
      ...updatedData,
      valueExpected: newExpected,
      valuePaid: newPaid,
      paymentDate: updatedData.paymentDate !== undefined ? updatedData.paymentDate : (currentItem.paymentDate || '')
    };

    // Cascata para meses seguintes ou todos os meses se solicitado
    if ((cascadeMode === 'following' || cascadeMode === 'all') && (gid || descLower)) {
      const startMonth = cascadeMode === 'following' ? monthNum : 1;
      const targetGid = gid || ('fix_grp_' + Date.now() + '_' + Math.random().toString(36).substr(2, 4));

      // Garante que o item atual possui o grupo
      this.data.months[monthNum].fixedExpenses[index].annualGroupId = targetGid;
      this.data.months[monthNum].fixedExpenses[index].type = 'multi-mes';

      const year = parseInt(this.activeYear, 10) || new Date().getFullYear();

      for (let m = 1; m <= 12; m++) {
        if (m === monthNum) continue; // Mês atual já foi alterado
        if (m < startMonth) continue; // Ignora anteriores quando cascadeMode for 'following'
        if (!this.data.months[m] || !this.data.months[m].fixedExpenses) continue;

        this.data.months[m].fixedExpenses.forEach(f => {
          const isMatch = (gid && f.annualGroupId === gid) || (!gid && descLower && (f.description || f.name || '').toLowerCase().trim() === descLower);
          if (isMatch) {
            const fOldBank = f.bank;
            const fOldPaid = Number(f.valuePaid) || 0;
            const fStatus = f.status;

            f.annualGroupId = targetGid;
            f.type = 'multi-mes';
            if (updatedData.description !== undefined) f.description = updatedData.description;
            if (updatedData.valueExpected !== undefined) f.valueExpected = Number(updatedData.valueExpected) || 0;
            if (updatedData.bank !== undefined) {
              f.bank = updatedData.bank;
              if (fStatus === 'Pago' && fOldPaid > 0 && fOldBank !== f.bank) {
                if (fOldBank) this.creditToBank(fOldBank, fOldPaid);
                if (f.bank) this.debitFromBank(f.bank, fOldPaid);
              }
            }

            // Ajuste do vencimento (ou limpa se deixado em branco)
            if (updatedData.dueDay !== undefined) {
              if (updatedData.dueDay === null || updatedData.dueDay === '') {
                f.dueDay = null;
                f.dueDate = '';
              } else {
                const dayNum = parseInt(updatedData.dueDay, 10);
                const daysInM = new Date(year, m, 0).getDate();
                const actualDay = Math.min(dayNum, daysInM);
                f.dueDay = dayNum;
                f.dueDate = `${year}-${String(m).padStart(2, '0')}-${String(actualDay).padStart(2, '0')}`;
              }
            }
          }
        });
      }
    }

    this.save();
    return this.data.months[monthNum].fixedExpenses[index];
  }

  deleteFixedExpense(monthNum, id, cascadeMode = 'single') {
    if (!this.data.months[monthNum] || !this.data.months[monthNum].fixedExpenses) return;
    const item = this.data.months[monthNum].fixedExpenses.find(e => e && (String(e.id) === String(id) || e.id === id));
    if (!item) return;

    const gid = item.annualGroupId;
    const descLower = (item.description || item.name || '').toLowerCase().trim();

    if ((cascadeMode === 'following' || cascadeMode === 'all') && (gid || descLower)) {
      const startMonth = cascadeMode === 'following' ? monthNum : 1;
      for (let m = 1; m <= 12; m++) {
        if (m < startMonth) continue;
        if (this.data.months[m] && this.data.months[m].fixedExpenses) {
          this.data.months[m].fixedExpenses.filter(e => {
            return (gid && e.annualGroupId === gid) || (!gid && descLower && (e.description || e.name || '').toLowerCase().trim() === descLower);
          }).forEach(e => {
            if (e.status === 'Pago' && e.bank && (Number(e.valuePaid) || 0) > 0) {
              this.creditToBank(e.bank, Number(e.valuePaid));
            }
            if (typeof window !== 'undefined' && window.supabaseService) {
              window.supabaseService.deleteRowFromTable('despesas_fixas', e.id);
            }
          });

          this.data.months[m].fixedExpenses = this.data.months[m].fixedExpenses.filter(e => {
            const isMatch = (gid && e.annualGroupId === gid) || (!gid && descLower && (e.description || e.name || '').toLowerCase().trim() === descLower);
            return !isMatch;
          });
        }
      }
    } else {
      if (item.status === 'Pago' && item.bank && (Number(item.valuePaid) || 0) > 0) {
        this.creditToBank(item.bank, Number(item.valuePaid));
      }
      this.data.months[monthNum].fixedExpenses = this.data.months[monthNum].fixedExpenses.filter(e => e.id !== id);
      if (typeof window !== 'undefined' && window.supabaseService) {
        window.supabaseService.deleteRowFromTable('despesas_fixas', id);
      }
    }

    this.save();
  }

  addVariableExpense(monthNum, expense) {
    if (!this.data.months[monthNum]) return;
    expense.id = 'var_' + Date.now() + '_' + Math.random().toString(36).substr(2, 4);
    expense.value = Number(expense.value) || 0;
    if (!expense.date) {
      const year = Number(this.activeYear) || new Date().getFullYear();
      const m = Number(monthNum) || (new Date().getMonth() + 1);
      const daysInM = new Date(year, m, 0).getDate();
      const actualDay = Math.min(new Date().getDate(), daysInM);
      expense.date = `${year}-${String(m).padStart(2, '0')}-${String(actualDay).padStart(2, '0')}`;
    }
    this.data.months[monthNum].variableExpenses.push(expense);
    if (expense.bank && expense.value > 0) {
      this.debitFromBank(expense.bank, expense.value);
    }
    this.save();
    return expense;
  }

  deleteVariableExpense(monthNum, id) {
    if (!this.data.months[monthNum]) return;
    const item = this.data.months[monthNum].variableExpenses.find(e => e.id === id);
    if (item && item.bank && Number(item.value) > 0) {
      this.creditToBank(item.bank, Number(item.value));
    }
    this.data.months[monthNum].variableExpenses = this.data.months[monthNum].variableExpenses.filter(e => e.id !== id);
    if (typeof window !== 'undefined' && window.supabaseService) {
      window.supabaseService.deleteRowFromTable('despesas_variaveis', id);
    }
    this.save();
  }

  // Parcelas de cartão que incidem no mês (considerando mês e ano)
  getCardInstallmentsForMonth(monthNum, year = this.activeYear) {
    const list = [];
    const targetMonth = Number(monthNum);
    const targetYear = Number(year) || this.activeYear;
    const m = (this.data.years && this.data.years[targetYear]) ? this.data.years[targetYear][targetMonth] : this.data.months[targetMonth];

    if (!this.data.cardPurchases) return list;

    this.data.cardPurchases.forEach(purchase => {
      let dateYear = this.activeYear;
      let dateMonth = 1;
      let dateDay = 1;
      if (purchase.date) {
        const parts = purchase.date.split('-');
        if (parts.length >= 2) {
          dateYear = parseInt(parts[0], 10) || dateYear;
          dateMonth = parseInt(parts[1], 10) || 1;
          if (parts.length >= 3) dateDay = parseInt(parts[2], 10) || 1;
        }
      }

      let startMonth = Number(purchase.startMonth);
      let startYear = Number(purchase.startYear);

      // Padrão de início: sempre o mês da compra se não informado ou inválido
      if (!startMonth || !startYear || startYear < dateYear || (startYear === dateYear && startMonth < dateMonth)) {
        startMonth = dateMonth;
        startYear = dateYear;
      }

      const isRecurring = (purchase.installments === 'recorrente' || purchase.isRecurring === true);
      const isSingle = !isRecurring && (Number(purchase.installments) <= 1 || !purchase.installments);
      const installmentsCount = isRecurring ? 1 : (Number(purchase.installments) || 1);
      const totalAmount = Number(purchase.totalAmount) || 0;
      const installmentValue = isRecurring ? totalAmount : (totalAmount / installmentsCount);

      if (isRecurring) {
        // Recorrente: incide em todos os meses a partir do mês de início
        const monthDiff = (targetYear - startYear) * 12 + (targetMonth - startMonth);
        if (monthDiff >= 0) {
          const key = `${purchase.id}_m${monthDiff + 1}`;
          const status = (m && m.cardInstallmentStatus && m.cardInstallmentStatus[key]) || 'Pendente';
          const valuePaidStored = (m && m.cardInstallmentPaid && m.cardInstallmentPaid[key] !== undefined && m.cardInstallmentPaid[key] !== null)
            ? Number(m.cardInstallmentPaid[key])
            : null;
          const valuePaid = valuePaidStored !== null ? valuePaidStored : (status === 'Pago' ? installmentValue : 0);

          list.push({
            key: key,
            purchaseId: purchase.id,
            description: purchase.description,
            place: purchase.place,
            card: purchase.card,
            installmentIndex: monthDiff + 1,
            installmentsTotal: 'Recorrente',
            isRecurring: true,
            value: installmentValue,
            valueExpected: installmentValue,
            valuePaid: valuePaid,
            valuePaidStored: valuePaidStored,
            date: purchase.date,
            startMonth: startMonth,
            startYear: startYear,
            dueMonth: targetMonth,
            dueYear: targetYear,
            status: status
          });
        }
      } else {
        // Compra à vista (1x) ou parcelada (2x, 3x, etc.)
        for (let i = 0; i < installmentsCount; i++) {
          const totalMonths = (startMonth - 1) + i;
          const dueYear = startYear + Math.floor(totalMonths / 12);
          const dueMonth = (totalMonths % 12) + 1;

          if (dueYear === targetYear && dueMonth === targetMonth) {
            const key = `${purchase.id}_${i + 1}`;
            const status = (m && m.cardInstallmentStatus && m.cardInstallmentStatus[key]) || 'Pendente';
            const valuePaidStored = (m && m.cardInstallmentPaid && m.cardInstallmentPaid[key] !== undefined && m.cardInstallmentPaid[key] !== null)
              ? Number(m.cardInstallmentPaid[key])
              : null;
            const valuePaid = valuePaidStored !== null ? valuePaidStored : (status === 'Pago' ? installmentValue : 0);

            list.push({
              key: key,
              purchaseId: purchase.id,
              description: purchase.description,
              place: purchase.place,
              card: purchase.card,
              installmentIndex: i + 1,
              installmentsTotal: installmentsCount,
              isRecurring: false,
              value: installmentValue,
              valueExpected: installmentValue,
              valuePaid: valuePaid,
              valuePaidStored: valuePaidStored,
              date: purchase.date,
              startMonth: startMonth,
              startYear: startYear,
              dueMonth: dueMonth,
              dueYear: dueYear,
              status: status
            });
          }
        }
      }
    });

    return list;
  }

  toggleCardInstallmentStatus(monthNum, key, year = this.activeYear) {
    const targetYear = Number(year) || this.activeYear;
    const m = (this.data.years && this.data.years[targetYear]) ? this.data.years[targetYear][monthNum] : this.data.months[monthNum];
    if (!m) return 'Pendente';
    if (!m.cardInstallmentStatus) m.cardInstallmentStatus = {};
    if (!m.cardInstallmentPaid) m.cardInstallmentPaid = {};
    const current = m.cardInstallmentStatus[key] || 'Pendente';
    const next = current === 'Pago' ? 'Pendente' : 'Pago';
    m.cardInstallmentStatus[key] = next;
    if (next === 'Pago' && (m.cardInstallmentPaid[key] === undefined || m.cardInstallmentPaid[key] === null)) {
      const installments = this.getCardInstallmentsForMonth(monthNum, targetYear);
      const inst = installments.find(c => c.key === key);
      if (inst) m.cardInstallmentPaid[key] = inst.value;
    }
    this.save();
    return next;
  }

  setCardInstallmentPaidValue(monthNum, key, valuePaid, status = null, year = this.activeYear) {
    const targetYear = Number(year) || this.activeYear;
    const m = (this.data.years && this.data.years[targetYear]) ? this.data.years[targetYear][monthNum] : this.data.months[monthNum];
    if (!m) return;
    if (!m.cardInstallmentPaid) m.cardInstallmentPaid = {};
    m.cardInstallmentPaid[key] = Number(valuePaid) || 0;
    if (status) {
      if (!m.cardInstallmentStatus) m.cardInstallmentStatus = {};
      m.cardInstallmentStatus[key] = status;
    }
    this.save();
  }

  setAllCardInstallmentsStatus(monthNum, status = 'Pago', year = this.activeYear) {
    const targetYear = Number(year) || this.activeYear;
    const m = (this.data.years && this.data.years[targetYear]) ? this.data.years[targetYear][monthNum] : this.data.months[monthNum];
    if (!m) return;
    if (!m.cardInstallmentStatus) m.cardInstallmentStatus = {};
    if (!m.cardInstallmentPaid) m.cardInstallmentPaid = {};
    const installments = this.getCardInstallmentsForMonth(monthNum, targetYear);
    installments.forEach(inst => {
      m.cardInstallmentStatus[inst.key] = status;
      if (status === 'Pago' && (m.cardInstallmentPaid[inst.key] === undefined || m.cardInstallmentPaid[inst.key] === null)) {
        m.cardInstallmentPaid[inst.key] = inst.value;
      }
    });
    this.save();
  }

  // Verifica se um lançamento pertence a um cartão configurado
  matchesCreditCard(instCardName, cardObj) {
    const cName = String(instCardName || '').trim().toLowerCase();
    const targetName = String(cardObj.name || '').trim().toLowerCase();
    const targetId = String(cardObj.id || '').trim().toLowerCase();
    const targetKey = String(cardObj.key || cardObj.id || '').trim().toLowerCase();

    if (!cName) return false;
    if (cName === targetName || cName === targetId || cName === targetKey) return true;
    if (targetKey === 'master' || targetId === 'master' || targetName.includes('master')) {
      if (cName.includes('master')) return true;
    }
    if (targetKey === 'nubank' || targetId === 'nubank_card' || targetName.includes('nubank')) {
      if (cName.includes('nubank') || cName === 'nu' || cName.includes('(nu)')) return true;
    }
    return false;
  }

  // Faturas consolidadas por cartão no mês (dinâmico conforme cartões cadastrados)
  getCardInvoicesForMonth(monthNum, year = this.activeYear) {
    const installments = this.getCardInstallmentsForMonth(monthNum, year);
    
    const configuredCards = (Array.isArray(this.data.creditCards) && this.data.creditCards.length > 0)
      ? this.data.creditCards
      : [
          { id: 'master', name: 'Mastercard', color: '#f59e0b', dueDay: 10, closingDay: 1 },
          { id: 'nubank_card', name: 'Nubank (Nu)', color: '#8b5cf6', dueDay: 15, closingDay: 5 }
        ];

    const cards = configuredCards.map(c => ({
      id: c.id,
      key: c.id === 'nubank_card' ? 'nubank' : c.id,
      name: c.name,
      color: c.color || (String(c.name || '').toLowerCase().includes('nu') ? '#8b5cf6' : '#f59e0b'),
      dueDay: Number(c.dueDay) || 10,
      closingDay: Number(c.closingDay) || 1,
      limit: Number(c.limit) || 0
    }));

    const matchedIds = new Set();

    const result = cards.map(c => {
      const matched = installments.filter(inst => {
        if (matchedIds.has(inst.key)) return false;
        const isMatch = this.matchesCreditCard(inst.card, c);
        if (isMatch) matchedIds.add(inst.key);
        return isMatch;
      });

      const totalExpected = matched.reduce((acc, inst) => acc + (Number(inst.value) || 0), 0);
      const totalPaid = matched.filter(inst => inst.status === 'Pago').reduce((acc, inst) => {
        const vp = (inst.valuePaid !== null && inst.valuePaid !== undefined) ? Number(inst.valuePaid) : (Number(inst.value) || 0);
        return acc + vp;
      }, 0);
      const count = matched.length;
      const paidCount = matched.filter(inst => inst.status === 'Pago').length;
      const isPaid = (count > 0 && (paidCount > 0 || totalPaid > 0));
      const isFullPaid = isPaid && (totalPaid >= totalExpected && totalExpected > 0);
      const isUnderPaid = isPaid && (totalPaid < totalExpected);
      const status = count === 0 ? 'Sem lançamentos' : (!isPaid ? 'Pendente' : (isFullPaid ? 'Pago' : 'Pago Abaixo'));

      return {
        id: c.id,
        key: c.key,
        name: c.name,
        color: c.color,
        dueDay: c.dueDay,
        closingDay: c.closingDay,
        limit: c.limit,
        totalExpected,
        totalPaid,
        totalPending: Math.max(0, totalExpected - totalPaid),
        count,
        paidCount,
        isPaid,
        isFullPaid,
        isUnderPaid,
        status,
        installments: matched
      };
    });

    // Se houver algum lançamento de outro cartão não previsto
    const otherMatched = installments.filter(inst => !matchedIds.has(inst.key));

    if (otherMatched.length > 0) {
      const otherExpected = otherMatched.reduce((acc, inst) => acc + (Number(inst.value) || 0), 0);
      const otherPaid = otherMatched.filter(inst => inst.status === 'Pago').reduce((acc, inst) => {
        const vp = (inst.valuePaid !== null && inst.valuePaid !== undefined) ? Number(inst.valuePaid) : (Number(inst.value) || 0);
        return acc + vp;
      }, 0);
      const otherCount = otherMatched.length;
      const otherPaidCount = otherMatched.filter(inst => inst.status === 'Pago').length;
      const isPaid = (otherCount > 0 && (otherPaidCount > 0 || otherPaid > 0));
      const isFullPaid = isPaid && (otherPaid >= otherExpected && otherExpected > 0);
      const isUnderPaid = isPaid && (otherPaid < otherExpected);
      const status = otherCount === 0 ? 'Sem lançamentos' : (!isPaid ? 'Pendente' : (isFullPaid ? 'Pago' : 'Pago Abaixo'));

      result.push({
        id: 'outros',
        key: 'outros',
        name: 'Outros Cartões',
        color: '#64748b',
        dueDay: 10,
        closingDay: 1,
        limit: 0,
        totalExpected: otherExpected,
        totalPaid: otherPaid,
        totalPending: Math.max(0, otherExpected - otherPaid),
        count: otherCount,
        paidCount: otherPaidCount,
        isPaid,
        isFullPaid,
        isUnderPaid,
        status,
        installments: otherMatched
      });
    }

    return result;
  }

  // Quitar ou definir status/valor pago de uma fatura específica de cartão
  setCardInvoiceStatus(monthNum, cardKey, status = 'Pago', customPaidValue = null, year = this.activeYear) {
    const targetYear = Number(year) || this.activeYear;
    const m = (this.data.years && this.data.years[targetYear]) ? this.data.years[targetYear][monthNum] : this.data.months[monthNum];
    if (!m) return;
    if (!m.cardInstallmentStatus) m.cardInstallmentStatus = {};
    if (!m.cardInstallmentPaid) m.cardInstallmentPaid = {};

    const invoices = this.getCardInvoicesForMonth(monthNum, targetYear);
    const targetInv = invoices.find(inv =>
      inv.key === cardKey ||
      inv.id === cardKey ||
      String(inv.name || '').toLowerCase() === String(cardKey || '').toLowerCase()
    );
    const cardInsts = targetInv ? targetInv.installments : [];

    if (cardInsts.length === 0) return;

    const totalExpected = cardInsts.reduce((acc, c) => acc + (Number(c.value) || 0), 0);
    const finalPaid = (customPaidValue !== null && customPaidValue !== undefined) 
      ? Number(customPaidValue) 
      : (status === 'Pago' ? totalExpected : 0);

    const targetStatus = (finalPaid > 0 || status === 'Pago') ? 'Pago' : 'Pendente';

    if (targetStatus === 'Pago') {
      let allocated = 0;
      cardInsts.forEach((inst, idx) => {
        m.cardInstallmentStatus[inst.key] = 'Pago';
        if (customPaidValue !== null && customPaidValue !== undefined) {
          if (idx === cardInsts.length - 1) {
            m.cardInstallmentPaid[inst.key] = Math.max(0, Math.round((finalPaid - allocated) * 100) / 100);
          } else {
            const part = totalExpected > 0 ? Math.round((finalPaid * (inst.value / totalExpected)) * 100) / 100 : 0;
            m.cardInstallmentPaid[inst.key] = part;
            allocated += part;
          }
        } else {
          m.cardInstallmentPaid[inst.key] = inst.value;
        }
      });
    } else {
      cardInsts.forEach(inst => {
        m.cardInstallmentStatus[inst.key] = 'Pendente';
        m.cardInstallmentPaid[inst.key] = 0;
      });
    }

    this.save();
  }

  setAllFixedExpensesStatus(monthNum, status = 'Pago') {
    const m = this.data.months[monthNum];
    if (!m || !m.fixedExpenses) return;
    m.fixedExpenses.forEach(e => {
      const oldStatus = e.status;
      const oldPaid = Number(e.valuePaid) || Number(e.valueExpected) || 0;
      e.status = status;
      if (status === 'Pago') {
        if (!e.valuePaid || Number(e.valuePaid) === 0) {
          e.valuePaid = e.valueExpected;
        }
        const valToDebit = Number(e.valuePaid) || 0;
        if (oldStatus !== 'Pago' && e.bank && valToDebit > 0) {
          this.debitFromBank(e.bank, valToDebit);
        }
      } else {
        if (oldStatus === 'Pago' && e.bank && oldPaid > 0) {
          this.creditToBank(e.bank, oldPaid);
        }
        e.valuePaid = 0;
      }
    });
    this.save();
  }

  // Totais do mês
  getMonthSummary(monthNum) {
    const m = this.data.months[monthNum];
    if (!m) return {
      revenues: 0, revenuesPaid: 0, revenuesPending: 0,
      fixed: 0, fixedPaid: 0, fixedPending: 0, fixedCount: 0, fixedPaidCount: 0, fixedPct: 100,
      variable: 0,
      card: 0, cardExpected: 0, cardPaid: 0, cardPending: 0, cardCount: 0, cardPaidCount: 0, cardPct: 100,
      expenses: 0, balance: 0
    };

    const totalRevenues = m.revenues.reduce((acc, r) => acc + (Number(r.value) || 0), 0);
    const totalRevenuesPaid = m.revenues.filter(r => r.status === 'Pago' || r.status === 'Recebido').reduce((acc, r) => acc + (Number(r.value) || 0), 0);
    const totalRevenuesPending = m.revenues.filter(r => r.status === 'Pendente').reduce((acc, r) => acc + (Number(r.value) || 0), 0);

    const fixedExpected = m.fixedExpenses.reduce((acc, e) => acc + (Number(e.valueExpected) || 0), 0);
    const totalFixed = m.fixedExpenses.reduce((acc, e) => {
      if (e.status === 'Pago') {
        const vp = (e.valuePaid !== undefined && e.valuePaid !== null && e.valuePaid !== '') ? Number(e.valuePaid) : (Number(e.valueExpected) || 0);
        return acc + vp;
      }
      return acc + (Number(e.valueExpected) || 0);
    }, 0);

    // Indicadores do checklist do mês atual (Competência)
    const fixedTablePaid = m.fixedExpenses.filter(e => e.status === 'Pago').reduce((acc, e) => {
      const vp = (e.valuePaid !== undefined && e.valuePaid !== null && e.valuePaid !== '') ? Number(e.valuePaid) : (Number(e.valueExpected) || 0);
      return acc + vp;
    }, 0);
    const fixedPending = m.fixedExpenses.filter(e => e.status !== 'Pago').reduce((acc, e) => acc + (Number(e.valueExpected) || 0), 0);
    const fixedCount = m.fixedExpenses.length;
    const fixedPaidCount = m.fixedExpenses.filter(e => e.status === 'Pago').length;
    const fixedPct = fixedCount === 0 ? 100 : Math.round((fixedPaidCount / fixedCount) * 100);

    // FLUXO DE CAIXA REALIZADO (Regime de Caixa por Data de Pagamento)
    // Permite que uma conta de Dezembro paga em Novembro seja descontada no saldo de Novembro!
    let fixedPaidCash = 0;
    const prepaidFromOtherMonths = [];
    const paidInOtherMonths = [];
    const targetYearNum = Number(this.activeYear) || new Date().getFullYear();
    const monthsData = (this.data.years && this.data.years[targetYearNum]) ? this.data.years[targetYearNum] : this.data.months;

    for (let mIdx = 1; mIdx <= 12; mIdx++) {
      const curM = monthsData[mIdx];
      if (!curM || !Array.isArray(curM.fixedExpenses)) continue;

      curM.fixedExpenses.forEach(e => {
        if (e.status === 'Pago') {
          const vp = (e.valuePaid !== undefined && e.valuePaid !== null && e.valuePaid !== '') ? Number(e.valuePaid) : (Number(e.valueExpected) || 0);
          
          let payMonth = mIdx;
          let payYear = targetYearNum;

          if (e.paymentDate && typeof e.paymentDate === 'string' && e.paymentDate.includes('-')) {
            const parts = e.paymentDate.split('-');
            const py = parseInt(parts[0], 10);
            const pm = parseInt(parts[1], 10);
            if (!isNaN(pm) && pm >= 1 && pm <= 12) {
              payMonth = pm;
              payYear = py || targetYearNum;
            }
          }

          if (payMonth === monthNum && payYear === targetYearNum) {
            fixedPaidCash += vp;
            if (mIdx !== monthNum) {
              prepaidFromOtherMonths.push({
                ...e,
                expense: e,
                originalMonth: mIdx,
                originalMonthName: this.getMonthName(mIdx),
                valuePaid: vp
              });
            }
          } else if (mIdx === monthNum && (payMonth !== monthNum || payYear !== targetYearNum)) {
            paidInOtherMonths.push({
              ...e,
              expense: e,
              paidMonth: payMonth,
              paidYear: payYear,
              paidMonthName: this.getMonthName(payMonth),
              valuePaid: vp
            });
          }
        }
      });
    }

    // fixedPaid: total desembolsado no mês para abater do saldo em caixa
    const fixedPaid = fixedPaidCash;

    const totalVariable = m.variableExpenses.reduce((acc, e) => acc + (Number(e.value) || 0), 0);
    
    const cardInstallments = this.getCardInstallmentsForMonth(monthNum);
    const totalCard = cardInstallments.reduce((acc, c) => acc + (Number(c.value) || 0), 0);
    const cardPaid = cardInstallments.filter(c => c.status === 'Pago').reduce((acc, c) => {
      const vp = (c.valuePaid !== undefined && c.valuePaid !== null) ? Number(c.valuePaid) : (Number(c.value) || 0);
      return acc + vp;
    }, 0);
    const cardPending = Math.max(0, totalCard - cardPaid);
    const cardCount = cardInstallments.length;
    const cardPaidCount = cardInstallments.filter(c => c.status === 'Pago').length;
    const cardPct = cardCount === 0 ? 100 : (totalCard > 0 ? Math.min(100, Math.round((cardPaid / totalCard) * 100)) : (cardPaidCount === cardCount ? 100 : 0));

    // Saldo Líquido do Mês: subtrai apenas despesas EFETIVAMENTE REALIZADAS / PAGAS
    const totalExpensesRealized = fixedPaid + totalVariable + cardPaid;
    const totalExpensesExpected = fixedExpected + totalVariable + totalCard;
    const balance = totalRevenuesPaid - totalExpensesRealized;

    return {
      revenues: totalRevenuesPaid,
      revenuesExpected: totalRevenues,
      revenuesPaid: totalRevenuesPaid,
      revenuesPending: totalRevenuesPending,
      fixed: totalFixed,
      fixedExpected: fixedExpected,
      fixedPaid: fixedTablePaid, // Total pago estritamente das contas deste mês
      fixedPending: fixedPending,
      fixedCount: fixedCount,
      fixedPaidCount: fixedPaidCount,
      fixedPct: fixedPct,
      fixedCashOutflow: fixedPaidCash, // Saída de caixa de despesas fixas (com adiantamentos para cálculo do saldo)
      variable: totalVariable,
      card: totalCard,
      cardExpected: totalCard,
      cardPaid: cardPaid,
      cardPending: cardPending,
      cardCount: cardCount,
      cardPaidCount: cardPaidCount,
      cardPct: cardPct,
      expenses: totalExpensesRealized,
      expensesExpected: totalExpensesExpected,
      balance: balance,
      prepaidFromOtherMonths: prepaidFromOtherMonths,
      paidInOtherMonths: paidInOtherMonths,
      prepaidTotal: prepaidFromOtherMonths.reduce((acc, p) => acc + p.valuePaid, 0),
      paidInOtherMonthsTotal: paidInOtherMonths.reduce((acc, p) => acc + p.valuePaid, 0)
    };
  }

  // --- CARTÃO DE CRÉDITO ---
  addCardPurchase(purchase) {
    purchase.id = 'cp_' + Date.now() + '_' + Math.random().toString(36).substr(2, 4);
    purchase.totalAmount = Number(purchase.totalAmount) || 0;
    purchase.installments = Number(purchase.installments) || 1;
    
    let dateYear = this.activeYear;
    let dateMonth = 1;
    let dateDay = 1;
    if (purchase.date) {
      const parts = purchase.date.split('-');
      if (parts.length >= 2) {
        dateYear = parseInt(parts[0], 10) || dateYear;
        dateMonth = parseInt(parts[1], 10) || 1;
        if (parts.length >= 3) dateDay = parseInt(parts[2], 10) || 1;
      }
    }

    let sMonth = Number(purchase.startMonth);
    let sYear = Number(purchase.startYear);

    // Validação: a 1ª parcela inicia por padrão no mês da compra
    if (!sMonth || !sYear || sYear < dateYear || (sYear === dateYear && sMonth < dateMonth)) {
      sMonth = dateMonth;
      sYear = dateYear;
    }

    purchase.startMonth = sMonth;
    purchase.startYear = sYear;
    if (!this.data.cardPurchases) this.data.cardPurchases = [];
    this.data.cardPurchases.push(purchase);
    this.save();
    return purchase;
  }

  updateCardPurchase(id, updatedData) {
    if (!this.data.cardPurchases) return null;
    const index = this.data.cardPurchases.findIndex(p => p.id === id);
    if (index === -1) return null;

    const currentItem = this.data.cardPurchases[index];

    let totalAmount = updatedData.totalAmount !== undefined ? (Number(updatedData.totalAmount) || 0) : currentItem.totalAmount;
    let installments = updatedData.installments !== undefined ? (Number(updatedData.installments) || 1) : currentItem.installments;
    let date = updatedData.date !== undefined ? updatedData.date : currentItem.date;
    let startMonth = updatedData.startMonth !== undefined ? Number(updatedData.startMonth) : currentItem.startMonth;
    let startYear = updatedData.startYear !== undefined ? Number(updatedData.startYear) : currentItem.startYear;

    let dateYear = this.activeYear;
    let dateMonth = 1;
    let dateDay = 1;
    if (date) {
      const parts = date.split('-');
      if (parts.length >= 2) {
        dateYear = parseInt(parts[0], 10) || dateYear;
        dateMonth = parseInt(parts[1], 10) || 1;
        if (parts.length >= 3) dateDay = parseInt(parts[2], 10) || 1;
      }
    }

    if (!startMonth || !startYear || startYear < dateYear || (startYear === dateYear && startMonth < dateMonth)) {
      startMonth = dateMonth;
      startYear = dateYear;
    }

    this.data.cardPurchases[index] = {
      ...currentItem,
      ...updatedData,
      totalAmount,
      installments,
      date,
      startMonth,
      startYear
    };

    this.save();
    return this.data.cardPurchases[index];
  }

  deleteCardPurchase(id) {
    this.data.cardPurchases = this.data.cardPurchases.filter(p => p.id !== id);
    if (typeof window !== 'undefined' && window.supabaseService) {
      window.supabaseService.deleteRowFromTable('compras_cartao', id);
    }
    this.save();
  }

  getCardPurchaseStatusInfo(p) {
    if (!p) return { isLiquidated: true, pendingCount: 0, paidCount: 0, totalPaid: 0, totalPending: 0, totalAmount: 0 };
    const isRecurring = (p.installments === 'recorrente' || p.isRecurring === true);
    const installments = isRecurring ? 'Recorrente' : (Number(p.installments) || 1);
    const totalAmount = Number(p.totalAmount) || 0;
    const valPerInstallment = isRecurring ? totalAmount : (installments > 0 ? (totalAmount / installments) : totalAmount);

    let dateYear = this.activeYear;
    let dateMonth = 1;
    let dateDay = 1;
    if (p.date) {
      const parts = p.date.split('-');
      if (parts.length >= 2) {
        dateYear = parseInt(parts[0], 10) || dateYear;
        dateMonth = parseInt(parts[1], 10) || 1;
        if (parts.length >= 3) dateDay = parseInt(parts[2], 10) || 1;
      }
    }

    let startMonth = Number(p.startMonth);
    let startYear = Number(p.startYear);
    if (!startMonth || !startYear || startYear < dateYear || (startYear === dateYear && startMonth < dateMonth)) {
      startMonth = dateMonth;
      startYear = dateYear;
    }

    const now = new Date();
    const currYear = now.getFullYear();
    const currMonth = now.getMonth() + 1;

    if (isRecurring) {
      const monthDiff = (currYear - startYear) * 12 + (currMonth - startMonth);
      const key = `${p.id}_m${Math.max(1, monthDiff + 1)}`;
      const mObj = (this.data.years && this.data.years[currYear]) 
        ? this.data.years[currYear][currMonth] 
        : (currYear === Number(this.activeYear) ? this.data.months[currMonth] : null);
      const isPaid = (mObj && mObj.cardInstallmentStatus && mObj.cardInstallmentStatus[key] === 'Pago');

      return {
        installments: 'Recorrente',
        isRecurring: true,
        paidCount: isPaid ? 1 : 0,
        pendingCount: isPaid ? 0 : 1,
        totalAmount,
        totalPaid: isPaid ? totalAmount : 0,
        totalPending: isPaid ? 0 : totalAmount,
        isLiquidated: false
      };
    }

    let paidCount = 0;
    let pendingCount = 0;
    let totalPaid = 0;
    let totalPending = 0;

    for (let i = 0; i < installments; i++) {
      const totalMonths = (startMonth - 1) + i;
      const dueYear = startYear + Math.floor(totalMonths / 12);
      const dueMonth = (totalMonths % 12) + 1;
      const key = `${p.id}_${i + 1}`;

      const mObj = (this.data.years && this.data.years[dueYear]) 
        ? this.data.years[dueYear][dueMonth] 
        : (dueYear === Number(this.activeYear) ? this.data.months[dueMonth] : null);

      const status = (mObj && mObj.cardInstallmentStatus && mObj.cardInstallmentStatus[key]);
      const isExplicitlyPaid = (status === 'Pago');
      const isPastMonth = (dueYear < currYear) || (dueYear === currYear && dueMonth < currMonth);

      if (isExplicitlyPaid || isPastMonth) {
        paidCount++;
        totalPaid += valPerInstallment;
      } else {
        pendingCount++;
        totalPending += valPerInstallment;
      }
    }

    const isLiquidated = (pendingCount === 0);

    return {
      installments,
      isRecurring: false,
      paidCount,
      pendingCount,
      totalAmount,
      totalPaid,
      totalPending: Math.max(0, totalPending),
      isLiquidated
    };
  }

  // --- SONHOS & COMPRAS ---
  addDream(dream) {
    dream.id = 'drm_' + Date.now();
    dream.value = Number(dream.value) || 0;
    dream.saved = Number(dream.saved) || 0;
    dream.imageUrl = dream.imageUrl || '';
    dream.deposits = Array.isArray(dream.deposits) ? dream.deposits : [];
    if (dream.saved > 0 && dream.deposits.length === 0) {
      dream.deposits.push({
        id: 'dep_' + Date.now(),
        date: new Date().toISOString().split('T')[0],
        value: dream.saved,
        notes: 'Valor inicial'
      });
    }
    this.data.dreams.push(dream);
    this.save();
    return dream;
  }

  deleteDream(id) {
    this.data.dreams = this.data.dreams.filter(d => d.id !== id);
    if (typeof window !== 'undefined' && window.supabaseService) {
      window.supabaseService.deleteRowFromTable('sonhos_metas', id);
    }
    this.save();
  }

  updateDreamProgress(id, saved) {
    const d = this.data.dreams.find(item => item.id === id);
    if (d) {
      d.saved = Number(saved) || 0;
      this.save();
    }
  }

  addDreamDeposit(dreamId, deposit) {
    const d = this.data.dreams.find(item => item.id === dreamId);
    if (d) {
      if (!Array.isArray(d.deposits)) {
        d.deposits = [];
        if (Number(d.saved) > 0) {
          d.deposits.push({
            id: 'dep_legacy_' + Date.now(),
            date: new Date().toISOString().split('T')[0],
            value: Number(d.saved),
            notes: 'Valor acumulado inicial'
          });
        }
      }
      deposit.id = deposit.id || ('dep_' + Date.now());
      deposit.value = Number(deposit.value) || 0;
      deposit.date = deposit.date || new Date().toISOString().split('T')[0];
      deposit.notes = deposit.notes || '';
      d.deposits.push(deposit);
      d.saved = d.deposits.reduce((acc, curr) => acc + (Number(curr.value) || 0), 0);
      this.save();
      return deposit;
    }
    return null;
  }

  deleteDreamDeposit(dreamId, depositId) {
    const d = this.data.dreams.find(item => item.id === dreamId);
    if (d && Array.isArray(d.deposits)) {
      d.deposits = d.deposits.filter(dep => dep.id !== depositId);
      d.saved = d.deposits.reduce((acc, curr) => acc + (Number(curr.value) || 0), 0);
      this.save();
    }
  }

  updateDreamImage(dreamId, imageUrl) {
    const d = this.data.dreams.find(item => item.id === dreamId);
    if (d) {
      d.imageUrl = imageUrl || '';
      this.save();
    }
  }

  // --- BOMBEIRO COMUNITÁRIO ---
  getFirefighterShiftValue() {
    return Number(this.data?.systemGroups?.bombeiroConfig?.shiftValue) || 125.00;
  }

  addFirefighterRecord(rec) {
    rec.id = rec.id || ('ff_' + Date.now());
    rec.shifts = rec.shifts || [];
    const shiftVal = this.getFirefighterShiftValue();
    if (rec.shifts.length > 0) {
      const contemplated = rec.shifts.filter(s => s.contemplated).length;
      rec.amount = contemplated * shiftVal;
    } else {
      rec.amount = Number(rec.amount) || 0;
    }
    this.data.firefighterRecords.push(rec);
    this.save();
    return rec;
  }

  updateFirefighterRecord(id, updatedData) {
    const idx = this.data.firefighterRecords.findIndex(r => r.id === id);
    if (idx !== -1) {
      const rec = { ...this.data.firefighterRecords[idx], ...updatedData };
      rec.shifts = rec.shifts || [];
      const shiftVal = this.getFirefighterShiftValue();
      if (rec.shifts.length > 0) {
        const contemplated = rec.shifts.filter(s => s.contemplated).length;
        rec.amount = contemplated * shiftVal;
      }
      this.data.firefighterRecords[idx] = rec;
      this.save();
      return rec;
    }
    return null;
  }

  toggleShiftContemplated(recordId, shiftId) {
    const rec = this.data.firefighterRecords.find(r => r.id === recordId);
    if (rec && rec.shifts) {
      const shift = rec.shifts.find(s => s.id === shiftId);
      if (shift) {
        shift.contemplated = !shift.contemplated;
        const contemplated = rec.shifts.filter(s => s.contemplated).length;
        rec.amount = contemplated * this.getFirefighterShiftValue();
        this.save();
        return rec;
      }
    }
    return null;
  }

  deleteFirefighterRecord(id) {
    this.data.firefighterRecords = this.data.firefighterRecords.filter(r => r.id !== id);
    if (typeof window !== 'undefined' && window.supabaseService) {
      window.supabaseService.deleteRowFromTable('bombeiro_ressarcimento', id);
    }
    this.save();
  }

  updateFirefighterStatus(id, newStatus, paymentDate = null) {
    const r = this.data.firefighterRecords.find(item => item.id === id);
    if (r) {
      r.status = newStatus;
      if (newStatus === 'Pago' && !r.datePayment) {
        r.datePayment = paymentDate || new Date().toISOString().split('T')[0];
      }
      this.save();
    }
  }

  getAllFirefighterShifts() {
    const all = [];
    (this.data.firefighterRecords || []).forEach(rec => {
      (rec.shifts || []).forEach(sh => {
        all.push({
          ...sh,
          recordId: rec.id,
          monthRef: rec.monthRef,
          status: rec.status
        });
      });
    });
    return all;
  }

  // --- JOTUR (CONFERÊNCIA DE TROCO) ---
  saveJoturCount(countData) {
    if (!this.data.jotur) {
      this.data.jotur = { baseAmount: 200.00, history: [], annualAccumulated: [] };
    }
    const record = {
      id: 'jt_' + Date.now(),
      date: new Date().toISOString(),
      baseAmount: this.data.jotur.baseAmount || 200.00,
      totalCounted: countData.totalCounted,
      diff: countData.diff,
      status: countData.status,
      details: countData.details
    };
    this.data.jotur.history.unshift(record);
    if (this.data.jotur.history.length > 250) this.data.jotur.history.pop();
    this.save();
    return record;
  }

  deleteJoturHistory(id) {
    if (!this.data.jotur) return;
    this.data.jotur.history = (this.data.jotur.history || []).filter(h => h.id !== id);
    if (typeof window !== 'undefined' && window.supabaseService) {
      window.supabaseService.deleteRowFromTable('troco_jotur', id);
    }
    this.save();
  }

  // --- CONTROLE DE TROCO MASTES (BASE R$ 400,00) ---
  saveMastesCount(countData) {
    if (!this.data.trocoMastes) {
      this.data.trocoMastes = { baseAmount: 400.00, history: [], annualAccumulated: [] };
    }
    const record = {
      id: 'ms_' + Date.now(),
      date: new Date().toISOString(),
      baseAmount: this.data.trocoMastes.baseAmount || 400.00,
      totalCounted: countData.totalCounted,
      diff: countData.diff,
      status: countData.status,
      details: countData.details
    };
    this.data.trocoMastes.history.unshift(record);
    if (this.data.trocoMastes.history.length > 250) this.data.trocoMastes.history.pop();
    this.save();
    return record;
  }

  deleteMastesHistory(id) {
    if (!this.data.trocoMastes) return;
    this.data.trocoMastes.history = (this.data.trocoMastes.history || []).filter(h => h.id !== id);
    if (typeof window !== 'undefined' && window.supabaseService) {
      window.supabaseService.deleteRowFromTable('troco_mastes', id);
    }
    this.save();
  }

  // --- ACUMULADOS ANUAIS E FECHAMENTO DE ANO (JOTUR / MASTES) ---
  getTrocoAnnualSummary(type = 'jotur') {
    const target = type === 'mastes' ? this.data.trocoMastes : this.data.jotur;
    const history = (target && Array.isArray(target.history)) ? target.history : [];
    
    let totalConferences = history.length;
    let totalSobras = 0;
    let totalFaltas = 0;
    let netDifference = 0;

    history.forEach(h => {
      const diff = Number(h.diff) || 0;
      netDifference += diff;
      if (diff > 0.005) {
        totalSobras += diff;
      } else if (diff < -0.005) {
        totalFaltas += Math.abs(diff);
      }
    });

    let status = 'Exato';
    if (netDifference > 0.009) status = 'Sobra';
    else if (netDifference < -0.009) status = 'Falta';

    return {
      totalConferences,
      totalSobras,
      totalFaltas,
      netDifference,
      status
    };
  }

  closeTrocoYear(type = 'jotur', year = null) {
    const target = type === 'mastes' ? this.data.trocoMastes : this.data.jotur;
    if (!target) return { success: false, message: 'Dados do controle não encontrados.' };
    if (!Array.isArray(target.annualAccumulated)) target.annualAccumulated = [];

    const summary = this.getTrocoAnnualSummary(type);
    if (summary.totalConferences === 0) {
      return { success: false, message: 'Nenhuma conferência salva na planilha para arquivar no acumulado.' };
    }

    const closeYearNum = year || this.activeYear || new Date().getFullYear();
    const record = {
      id: 'acc_' + Date.now(),
      year: closeYearNum,
      closedAt: new Date().toISOString(),
      type: type,
      baseAmount: target.baseAmount,
      totalConferences: summary.totalConferences,
      totalSobras: summary.totalSobras,
      totalFaltas: summary.totalFaltas,
      netDifference: summary.netDifference,
      status: summary.status
    };

    target.annualAccumulated.unshift(record);
    target.history = []; // Limpa a planilha ativa para o novo ano
    this.save();
    return { success: true, record };
  }

  deleteTrocoAnnualAccumulated(type = 'jotur', id) {
    const target = type === 'mastes' ? this.data.trocoMastes : this.data.jotur;
    if (!target || !Array.isArray(target.annualAccumulated)) return;
    target.annualAccumulated = target.annualAccumulated.filter(a => a.id !== id);
    this.save();
  }

  // --- INVESTIMENTOS ---
  _parseNum(val) {
    if (typeof val === 'number') return isNaN(val) ? 0 : val;
    if (val === null || val === undefined) return 0;
    const str = String(val).trim();
    if (!str) return 0;
    if (typeof parseMoney === 'function' && str.includes(',')) {
      return parseMoney(str);
    }
    if (str.includes(',')) {
      const cleaned = str.replace(/[R$\s]/g, '').replace(/\./g, '').replace(',', '.');
      const num = parseFloat(cleaned);
      return isNaN(num) ? 0 : num;
    }
    const num = parseFloat(str.replace(/[R$\s]/g, ''));
    return isNaN(num) ? 0 : num;
  }

  addStock(stock) {
    if (!this.data.investments) this.data.investments = { stocks: [], stockEarnings: [], nubankBoxes: [], nubankEarnings: [] };
    if (!Array.isArray(this.data.investments.stocks)) this.data.investments.stocks = [];
    stock.id = stock.id || ('stk_' + Date.now() + '_' + Math.random().toString(36).substr(2, 4));
    stock.ticker = String(stock.ticker || '').toUpperCase().trim();
    stock.shares = this._parseNum(stock.shares);
    stock.pricePerShare = this._parseNum(stock.pricePerShare);
    stock.total = Number((stock.shares * stock.pricePerShare).toFixed(2));
    stock.date = stock.date || new Date().toISOString().split('T')[0];
    stock.type = stock.type || (stock.ticker.endsWith('11') ? 'FII' : 'Ação');
    this.data.investments.stocks.push(stock);
    this.save();
    return stock;
  }

  updateStock(id, updated) {
    if (!this.data.investments || !Array.isArray(this.data.investments.stocks)) return null;
    const idx = this.data.investments.stocks.findIndex(s => s.id === id);
    if (idx === -1) return null;
    const curr = this.data.investments.stocks[idx];
    const shares = updated.shares !== undefined ? this._parseNum(updated.shares) : curr.shares;
    const pricePerShare = updated.pricePerShare !== undefined ? this._parseNum(updated.pricePerShare) : curr.pricePerShare;
    this.data.investments.stocks[idx] = {
      ...curr,
      ...updated,
      ticker: updated.ticker !== undefined ? String(updated.ticker).toUpperCase().trim() : curr.ticker,
      shares,
      pricePerShare,
      total: Number((shares * pricePerShare).toFixed(2))
    };
    this.save();
    return this.data.investments.stocks[idx];
  }

  deleteStock(id) {
    this.data.investments.stocks = this.data.investments.stocks.filter(s => s.id !== id);
    if (typeof window !== 'undefined' && window.supabaseService) {
      window.supabaseService.deleteRowFromTable('investimentos_bolsa', id);
    }
    this.save();
  }

  addNubankBox(box) {
    if (!this.data.investments) this.data.investments = { stocks: [], stockEarnings: [], nubankBoxes: [], nubankEarnings: [] };
    if (!Array.isArray(this.data.investments.nubankBoxes)) this.data.investments.nubankBoxes = [];
    box.id = box.id || ('box_' + Date.now() + '_' + Math.random().toString(36).substr(2, 4));
    box.name = String(box.name || 'Caixinha Nubank').trim();
    box.category = box.category || (box.name.toLowerCase().includes('separado') ? 'Dinheiro Separado' : 'Caixinha');
    box.amount = this._parseNum(box.amount);
    box.date = box.date || new Date().toISOString().split('T')[0];
    this.data.investments.nubankBoxes.push(box);
    this.save();
    return box;
  }

  updateNubankBox(id, updated) {
    if (!this.data.investments || !Array.isArray(this.data.investments.nubankBoxes)) return null;
    const idx = this.data.investments.nubankBoxes.findIndex(b => b.id === id);
    if (idx === -1) return null;
    const curr = this.data.investments.nubankBoxes[idx];
    this.data.investments.nubankBoxes[idx] = {
      ...curr,
      ...updated,
      name: updated.name !== undefined ? String(updated.name).trim() : curr.name,
      category: updated.category !== undefined ? updated.category : (curr.category || 'Caixinha'),
      amount: updated.amount !== undefined ? this._parseNum(updated.amount) : curr.amount,
      date: updated.date !== undefined ? updated.date : curr.date
    };
    this.save();
    return this.data.investments.nubankBoxes[idx];
  }

  toggleNubankBoxCategory(id) {
    if (!this.data.investments || !Array.isArray(this.data.investments.nubankBoxes)) return null;
    const item = this.data.investments.nubankBoxes.find(b => b.id === id);
    if (!item) return null;
    const currCat = item.category || (String(item.name || '').toLowerCase().includes('separado') ? 'Dinheiro Separado' : 'Caixinha');
    item.category = currCat === 'Dinheiro Separado' ? 'Caixinha' : 'Dinheiro Separado';
    this.save();
    return item;
  }

  deleteNubankBox(id) {
    this.data.investments.nubankBoxes = this.data.investments.nubankBoxes.filter(b => b.id !== id);
    if (typeof window !== 'undefined' && window.supabaseService) {
      window.supabaseService.deleteRowFromTable('investimentos_caixinhas', id);
    }
    this.save();
  }

  // --- RETIRADAS / VENDAS DE INVESTIMENTOS ---
  addStockWithdrawal(withdrawal) {
    if (!this.data.investments) this.data.investments = { stocks: [], stockEarnings: [], nubankBoxes: [], nubankEarnings: [] };
    if (!Array.isArray(this.data.investments.stocks)) this.data.investments.stocks = [];

    const ticker = String(withdrawal.ticker || '').toUpperCase().trim();
    const qty = Math.abs(this._parseNum(withdrawal.shares));
    const unitPrice = Math.abs(this._parseNum(withdrawal.pricePerShare));
    const totalAbs = withdrawal.total !== undefined && this._parseNum(withdrawal.total) > 0
      ? Math.abs(this._parseNum(withdrawal.total))
      : Number((qty * unitPrice).toFixed(2));

    const entry = {
      id: 'stk_ret_' + Date.now() + '_' + Math.random().toString(36).substr(2, 4),
      ticker,
      type: withdrawal.type || (ticker.endsWith('11') ? 'FII' : 'Ação'),
      date: withdrawal.date || new Date().toISOString().split('T')[0],
      shares: -qty,
      pricePerShare: unitPrice,
      total: -Number(totalAbs.toFixed(2)),
      operation: 'Venda',
      targetBank: String(withdrawal.targetBank || '').trim(),
      notes: String(withdrawal.notes || '').trim()
    };

    this.data.investments.stocks.push(entry);

    if (entry.targetBank && totalAbs > 0) {
      this._creditBankAccountByName(entry.targetBank, totalAbs);
    }

    this.save();
    return entry;
  }

  addNubankWithdrawal(withdrawal) {
    if (!this.data.investments) this.data.investments = { stocks: [], stockEarnings: [], nubankBoxes: [], nubankEarnings: [] };
    if (!Array.isArray(this.data.investments.nubankBoxes)) this.data.investments.nubankBoxes = [];

    const amountAbs = Math.abs(this._parseNum(withdrawal.amount));
    const dateStr = withdrawal.date || new Date().toISOString().split('T')[0];
    const targetBank = String(withdrawal.targetBank || '').trim();
    const notes = String(withdrawal.notes || '').trim();
    const sourceBoxId = String(withdrawal.sourceBoxId || '').trim();

    // Quando vinculado a um lançamento específico, desconta diretamente do valor daquele lançamento
    if (sourceBoxId) {
      const sourceBox = this.data.investments.nubankBoxes.find(b => b.id === sourceBoxId);
      if (sourceBox) {
        const currAmt = Number(sourceBox.amount) || 0;
        if (sourceBox.originalAmount === undefined) {
          sourceBox.originalAmount = currAmt;
        }
        const newAmt = Math.max(0, Number((currAmt - amountAbs).toFixed(2)));
        sourceBox.amount = newAmt;
        if (newAmt <= 0.001) {
          sourceBox.amount = 0;
          sourceBox.status = 'Resgatado';
        }
        if (!Array.isArray(sourceBox.withdrawals)) sourceBox.withdrawals = [];
        const wEntry = {
          id: 'w_' + Date.now() + '_' + Math.random().toString(36).substr(2, 4),
          date: dateStr,
          amount: Number(amountAbs.toFixed(2)),
          targetBank,
          notes
        };
        sourceBox.withdrawals.push(wEntry);

        if (targetBank && amountAbs > 0) {
          this._creditBankAccountByName(targetBank, amountAbs);
        }

        this.save();
        return { sourceBox, withdrawal: wEntry };
      }
    }

    const name = String(withdrawal.name || 'Caixinha Nubank').trim();
    const category = withdrawal.category || (name.toLowerCase().includes('separado') ? 'Dinheiro Separado' : 'Caixinha');

    const entry = {
      id: 'box_ret_' + Date.now() + '_' + Math.random().toString(36).substr(2, 4),
      name,
      category,
      date: dateStr,
      amount: -Number(amountAbs.toFixed(2)),
      status: 'Retirada',
      operation: 'Retirada',
      sourceBoxId,
      targetBank,
      notes
    };

    this.data.investments.nubankBoxes.push(entry);

    if (entry.targetBank && amountAbs > 0) {
      this._creditBankAccountByName(entry.targetBank, amountAbs);
    }

    this.save();
    return entry;
  }

  undoNubankItemWithdrawal(boxId, withdrawalId) {
    if (!this.data.investments || !Array.isArray(this.data.investments.nubankBoxes)) return null;
    const box = this.data.investments.nubankBoxes.find(b => b.id === boxId);
    if (!box || !Array.isArray(box.withdrawals)) return null;
    const idx = box.withdrawals.findIndex(w => w.id === withdrawalId);
    if (idx === -1) return null;
    const [removed] = box.withdrawals.splice(idx, 1);
    const amt = Math.abs(Number(removed.amount) || 0);
    box.amount = Number(((Number(box.amount) || 0) + amt).toFixed(2));
    if (box.amount > 0 && box.status === 'Resgatado') {
      box.status = 'Ativo';
    }
    if (removed.targetBank && amt > 0) {
      this._creditBankAccountByName(removed.targetBank, -amt);
    }
    this.save();
    return { box, removed };
  }

  _creditBankAccountByName(bankName, deltaAmount) {
    if (!bankName || !Array.isArray(this.data.accounts)) return;
    const norm = String(bankName).trim().toLowerCase();
    const acc = this.data.accounts.find(a => String(a.name || '').trim().toLowerCase() === norm)
      || this.data.accounts.find(a => String(a.name || '').trim().toLowerCase().includes(norm));
    if (acc) {
      acc.balance = Number(((Number(acc.balance) || 0) + Number(deltaAmount || 0)).toFixed(2));
    }
  }

  // --- RENDIMENTOS BOLSA ---
  addStockEarning(earning) {
    if (!this.data.investments) this.data.investments = { stocks: [], stockEarnings: [], nubankBoxes: [], nubankEarnings: [] };
    if (!Array.isArray(this.data.investments.stockEarnings)) this.data.investments.stockEarnings = [];
    earning.id = earning.id || ('stk_earn_' + Date.now() + '_' + Math.random().toString(36).substr(2, 4));
    earning.ticker = String(earning.ticker || '').toUpperCase().trim();
    earning.amount = this._parseNum(earning.amount);
    earning.date = earning.date || new Date().toISOString().split('T')[0];
    this.data.investments.stockEarnings.push(earning);
    if (earning.bank && earning.amount > 0) {
      this.creditToBank(earning.bank, earning.amount);
    }
    this.save();
    return earning;
  }

  updateStockEarning(id, updated) {
    if (!this.data.investments || !Array.isArray(this.data.investments.stockEarnings)) return null;
    const idx = this.data.investments.stockEarnings.findIndex(e => e.id === id);
    if (idx === -1) return null;
    const curr = this.data.investments.stockEarnings[idx];
    const oldBank = curr.bank;
    const oldAmt = Number(curr.amount) || 0;
    const newAmt = updated.amount !== undefined ? this._parseNum(updated.amount) : oldAmt;
    const newBank = updated.bank !== undefined ? updated.bank : oldBank;

    if (oldBank !== newBank) {
      if (oldBank && oldAmt > 0) this.debitFromBank(oldBank, oldAmt);
      if (newBank && newAmt > 0) this.creditToBank(newBank, newAmt);
    } else if (newBank && newAmt !== oldAmt) {
      const diff = newAmt - oldAmt;
      if (diff > 0) this.creditToBank(newBank, diff);
      else if (diff < 0) this.debitFromBank(newBank, Math.abs(diff));
    }

    this.data.investments.stockEarnings[idx] = {
      ...curr,
      ...updated,
      ticker: updated.ticker !== undefined ? String(updated.ticker).toUpperCase().trim() : curr.ticker,
      amount: newAmt,
      date: updated.date !== undefined ? updated.date : curr.date
    };
    this.save();
    return this.data.investments.stockEarnings[idx];
  }

  deleteStockEarning(id) {
    if (!this.data.investments.stockEarnings) return;
    const item = this.data.investments.stockEarnings.find(e => e.id === id);
    if (item && item.bank && item.amount > 0) {
      this.debitFromBank(item.bank, item.amount);
    }
    this.data.investments.stockEarnings = this.data.investments.stockEarnings.filter(e => e.id !== id);
    if (typeof window !== 'undefined' && window.supabaseService) {
      window.supabaseService.deleteRowFromTable('investimentos_rendimentos_bolsa', id);
    }
    this.save();
  }

  // --- RENDIMENTOS NUBANK ---
  addNubankEarning(earning) {
    if (!this.data.investments) this.data.investments = { stocks: [], stockEarnings: [], nubankBoxes: [], nubankEarnings: [] };
    if (!Array.isArray(this.data.investments.nubankEarnings)) this.data.investments.nubankEarnings = [];
    earning.id = earning.id || ('box_earn_' + Date.now() + '_' + Math.random().toString(36).substr(2, 4));
    earning.boxName = String(earning.boxName || 'Rendimento das Caixinhas').trim();
    earning.category = earning.category || (earning.boxName.toLowerCase().includes('separado') ? 'Dinheiro Separado' : 'Caixinha');
    earning.amount = this._parseNum(earning.amount);
    earning.date = earning.date || new Date().toISOString().split('T')[0];
    this.data.investments.nubankEarnings.push(earning);
    this.save();
    return earning;
  }

  updateNubankEarning(id, updated) {
    if (!this.data.investments || !Array.isArray(this.data.investments.nubankEarnings)) return null;
    const idx = this.data.investments.nubankEarnings.findIndex(e => e.id === id);
    if (idx === -1) return null;
    const curr = this.data.investments.nubankEarnings[idx];
    this.data.investments.nubankEarnings[idx] = {
      ...curr,
      ...updated,
      boxName: updated.boxName !== undefined ? String(updated.boxName).trim() : curr.boxName,
      category: updated.category !== undefined ? updated.category : (curr.category || 'Caixinha'),
      amount: updated.amount !== undefined ? this._parseNum(updated.amount) : curr.amount,
      date: updated.date !== undefined ? updated.date : curr.date
    };
    this.save();
    return this.data.investments.nubankEarnings[idx];
  }

  deleteNubankEarning(id) {
    if (!this.data.investments.nubankEarnings) return;
    this.data.investments.nubankEarnings = this.data.investments.nubankEarnings.filter(e => e.id !== id);
    this.save();
  }

  getInvestmentsSummary() {
    const stocks = this.data.investments.stocks || [];
    const boxes = this.data.investments.nubankBoxes || [];
    const stockEarnings = this.data.investments.stockEarnings || [];
    const nubankEarnings = this.data.investments.nubankEarnings || [];

    const totalStocks = stocks.reduce((acc, s) => acc + (Number(s.total) || (Number(s.shares) * Number(s.pricePerShare)) || 0), 0);
    const totalBoxes = boxes.reduce((acc, b) => acc + (Number(b.amount) || 0), 0);
    const totalInvested = totalStocks + totalBoxes;

    const totalStockEarnings = stockEarnings.reduce((acc, e) => acc + (Number(e.amount) || 0), 0);
    const totalNubankEarnings = nubankEarnings.reduce((acc, e) => acc + (Number(e.amount) || 0), 0);
    const totalEarnings = totalStockEarnings + totalNubankEarnings;

    const yieldGlobal = totalInvested > 0 ? (totalEarnings / totalInvested) * 100 : 0;
    const yieldStocks = totalStocks > 0 ? (totalStockEarnings / totalStocks) * 100 : 0;
    const yieldNubank = totalBoxes > 0 ? (totalNubankEarnings / totalBoxes) * 100 : 0;

    // Agrupamento por ativo da bolsa (Total Investido por Ativo)
    const stocksByAsset = {};
    stocks.forEach(s => {
      const ticker = (s.ticker || 'OUTROS').toUpperCase().trim();
      const val = Number(s.total) || (Number(s.shares) * Number(s.pricePerShare)) || 0;
      stocksByAsset[ticker] = (stocksByAsset[ticker] || 0) + val;
    });

    // Agrupamento de Rendimentos por Ativo da bolsa
    const earningsByStock = {};
    stockEarnings.forEach(e => {
      const ticker = (e.ticker || 'OUTROS').toUpperCase().trim();
      const val = Number(e.amount) || 0;
      earningsByStock[ticker] = (earningsByStock[ticker] || 0) + val;
    });

    // Agrupamento Nubank por Caixinha (Total Aplicado)
    const boxesByName = {};
    boxes.forEach(b => {
      const name = (b.name || 'Geral').trim();
      const val = Number(b.amount) || 0;
      boxesByName[name] = (boxesByName[name] || 0) + val;
    });

    // Agrupamento de Rendimentos Nubank por Caixinha
    const earningsByBox = {};
    nubankEarnings.forEach(e => {
      const name = (e.boxName || 'Geral').trim();
      const val = Number(e.amount) || 0;
      earningsByBox[name] = (earningsByBox[name] || 0) + val;
    });

    // Proventos e Rendimentos do Mês Atual (Ano/Mês corrente)
    const today = new Date();
    const currYearMonth = `${today.getFullYear()}-${String(today.getMonth() + 1).padStart(2, '0')}`;
    const monthStockEarnings = stockEarnings
      .filter(e => (e.date || '').startsWith(currYearMonth))
      .reduce((acc, e) => acc + (Number(e.amount) || 0), 0);
    const monthNubankEarnings = nubankEarnings
      .filter(e => (e.date || '').startsWith(currYearMonth))
      .reduce((acc, e) => acc + (Number(e.amount) || 0), 0);
    const currentMonthEarnings = monthStockEarnings + monthNubankEarnings;

    // Maior Ativo / Posição (Top Asset)
    let topAssetTicker = '-';
    let topAssetVal = 0;
    Object.entries(stocksByAsset).forEach(([ticker, val]) => {
      if (val > topAssetVal) {
        topAssetVal = val;
        topAssetTicker = ticker;
      }
    });
    // Se não houver ativo em bolsa mas houver caixinha
    if (topAssetVal === 0 && boxes.length > 0) {
      Object.entries(boxesByName).forEach(([name, val]) => {
        if (val > topAssetVal) {
          topAssetVal = val;
          topAssetTicker = name;
        }
      });
    }
    const topAssetShare = totalInvested > 0 ? (topAssetVal / totalInvested) * 100 : 0;

    return {
      stocks: totalStocks,
      boxes: totalBoxes,
      total: totalInvested,
      totalInvested: totalInvested,
      totalAccumulated: totalInvested + totalEarnings,
      totalStockEarnings,
      totalNubankEarnings,
      totalEarnings,
      currentMonthEarnings,
      stockCount: stocks.length,
      boxCount: boxes.length,
      totalPositions: stocks.length + boxes.length,
      earningsCount: stockEarnings.length + nubankEarnings.length,
      topAssetTicker,
      topAssetVal,
      topAssetShare,
      yieldGlobal,
      yieldStocks,
      yieldNubank,
      stocksByAsset,
      earningsByStock,
      boxesByName,
      earningsByBox
    };
  }

  // --- COFRE DE SENHAS ---
  addPassword(pwd) {
    if (!pwd.id) pwd.id = 'pwd_' + Date.now();
    if (!pwd.tabela) pwd.tabela = 'bancos_cartoes';
    if (!pwd.criado_em) pwd.criado_em = new Date().toISOString();
    this.data.passwords.push(pwd);
    this.save();
    return pwd;
  }

  updatePassword(id, updatedFields) {
    const idx = this.data.passwords.findIndex(p => p.id === id);
    if (idx !== -1) {
      this.data.passwords[idx] = {
        ...this.data.passwords[idx],
        ...updatedFields,
        atualizado_em: new Date().toISOString()
      };
      this.save();
      return this.data.passwords[idx];
    }
    return null;
  }

  deletePassword(id) {
    this.data.passwords = this.data.passwords.filter(p => p.id !== id);
    if (typeof window !== 'undefined' && window.supabaseService) {
      window.supabaseService.deleteRowFromTable('cofre_senhas', id);
    }
  }

  // --- MAPEANDO B3 (RADAR ONLINE DE DIVIDENDOS & OPORTUNIDADES B3) ---
  getMapeandoB3() {
    if (!this.data.mapeandoB3 || !Array.isArray(this.data.mapeandoB3.assets) || this.data.mapeandoB3.assets.length === 0) {
      this.data.mapeandoB3 = JSON.parse(JSON.stringify(INITIAL_DATABASE.mapeandoB3));
      this.save();
    }
    return this.data.mapeandoB3;
  }

  updateMapeandoB3Asset(id, data) {
    const b3 = this.getMapeandoB3();
    const item = b3.assets.find(a => a.id === id);
    if (!item) return null;
    Object.assign(item, data);
    if (data.price !== undefined || data.div12m !== undefined) {
      const p = Number(item.price) || 0;
      const d = Number(item.div12m) || 0;
      item.dy = p > 0 ? Number(((d / p) * 100).toFixed(2)) : 0;
    }
    this.save();
    return item;
  }

  addMapeandoB3Asset(asset) {
    const b3 = this.getMapeandoB3();
    const ticker = (asset.ticker || '').toUpperCase().trim();
    const p = Number(asset.price) || 0;
    const d12 = Number(asset.div12m) || 0;
    const existing = b3.assets.find(a => a.ticker.toUpperCase() === ticker);

    if (existing) {
      if (p > 0) existing.price = p;
      if (asset.change !== undefined) existing.change = Number(asset.change);
      if (asset.name && asset.name !== ticker) existing.name = asset.name;
      if (asset.type) existing.type = asset.type;
      if (asset.lastDiv !== undefined) existing.lastDiv = Number(asset.lastDiv);
      if (asset.lastDivDate) existing.lastDivDate = asset.lastDivDate;
      if (d12 > 0) existing.div12m = d12;
      if (existing.price > 0 && existing.div12m > 0) {
        existing.dy = Number(((existing.div12m / existing.price) * 100).toFixed(2));
      }
      this.save();
      return existing;
    }

    const newAsset = {
      id: 'b3_' + Date.now() + '_' + Math.random().toString(36).substr(2, 4),
      ticker,
      name: (asset.name || ticker).trim(),
      type: asset.type || (ticker.endsWith('11') ? 'FII' : 'Ação'),
      price: p,
      change: Number(asset.change) || 0,
      lastDiv: Number(asset.lastDiv) || 0,
      lastDivDate: asset.lastDivDate || null,
      div12m: d12,
      dy: (p > 0 && d12 > 0) ? Number(((d12 / p) * 100).toFixed(2)) : (Number(asset.dy) || 0)
    };
    b3.assets.push(newAsset);
    this.save();
    return newAsset;
  }

  deleteMapeandoB3Asset(id) {
    const b3 = this.getMapeandoB3();
    b3.assets = b3.assets.filter(a => a.id !== id);
    this.save();
  }

  saveMapeandoB3OnlineData(updatedList, timestamp = new Date().toISOString()) {
    const b3 = this.getMapeandoB3();
    b3.lastUpdated = timestamp;
    updatedList.forEach(up => {
      const existing = b3.assets.find(a => a.id === up.id || a.ticker.toUpperCase() === up.ticker.toUpperCase());
      if (existing) {
        if (up.price !== undefined && up.price > 0) existing.price = Number(up.price);
        if (up.change !== undefined) existing.change = Number(up.change);
        if (up.lastDiv !== undefined && up.lastDiv > 0) existing.lastDiv = Number(up.lastDiv);
        if (up.lastDivDate) existing.lastDivDate = up.lastDivDate;
        if (up.div12m !== undefined && up.div12m > 0) existing.div12m = Number(up.div12m);
        if (up.name && (!existing.name || existing.name === existing.ticker)) existing.name = up.name;

        // Se div12m for zero mas temos o último dividendo, projeta 12m
        if ((!existing.div12m || existing.div12m <= 0) && existing.lastDiv > 0) {
          existing.div12m = Number((existing.lastDiv * 12).toFixed(4));
        }

        if (existing.price > 0 && existing.div12m > 0) {
          existing.dy = Number(((existing.div12m / existing.price) * 100).toFixed(2));
        }
      }
    });
    this.save();
  }

  // --- CONFIGURAÇÕES GERAIS: BANCOS, CARTÕES, GRUPOS & PARÂMETROS ---
  getSystemGroups() {
    normalizeSystemGroupsData(this.data);
    return this.data.systemGroups;
  }

  // 1. CRUD de Bancos / Contas Bancárias
  addAccount(accData) {
    if (!accData || !accData.name) return null;
    const cleanName = String(accData.name).trim();
    const idSlug = cleanName.toLowerCase()
      .normalize('NFD').replace(/[\u0300-\u036f]/g, '')
      .replace(/[^a-z0-9]+/g, '-')
      .replace(/^-+|-+$/g, '') || ('acc_' + Date.now());
    const uniqueId = this.data.accounts.some(a => a.id === idSlug)
      ? `${idSlug}_${Date.now().toString(36)}`
      : idSlug;

    const newAcc = {
      id: accData.id || uniqueId,
      name: cleanName,
      type: (accData.type || 'Conta Corrente').trim(),
      balance: Number(accData.balance) || 0,
      color: accData.color || '#2563eb'
    };

    this.data.accounts.push(newAcc);
    this.save();
    return newAcc;
  }

  updateAccount(id, updatedData) {
    const acc = this.data.accounts.find(a => a.id === id);
    if (!acc) return null;

    const oldName = acc.name;
    const newName = updatedData.name ? String(updatedData.name).trim() : oldName;

    acc.name = newName;
    if (updatedData.type !== undefined) acc.type = String(updatedData.type).trim();
    if (updatedData.balance !== undefined) acc.balance = Number(updatedData.balance) || 0;
    if (updatedData.color !== undefined) acc.color = updatedData.color || '#2563eb';

    // Se o nome do banco mudou, atualiza referências em receitas, despesas e proventos
    if (oldName && newName && oldName !== newName) {
      const updateMonthBanks = (monthsObj) => {
        if (!monthsObj) return;
        for (let m = 1; m <= 12; m++) {
          const mo = monthsObj[m];
          if (!mo) continue;
          if (Array.isArray(mo.revenues)) {
            mo.revenues.forEach(r => { if (r.bank === oldName) r.bank = newName; });
          }
          if (Array.isArray(mo.fixedExpenses)) {
            mo.fixedExpenses.forEach(e => { if (e.bank === oldName) e.bank = newName; });
          }
          if (Array.isArray(mo.variableExpenses)) {
            mo.variableExpenses.forEach(v => { if (v.bank === oldName) v.bank = newName; });
          }
        }
      };

      if (this.data.years) {
        Object.values(this.data.years).forEach(yrMonths => updateMonthBanks(yrMonths));
      }
      updateMonthBanks(this.data.months);

      if (this.data.investments && Array.isArray(this.data.investments.stockEarnings)) {
        this.data.investments.stockEarnings.forEach(se => {
          if (se.bank === oldName) se.bank = newName;
        });
      }
    }

    this.save();
    return acc;
  }

  deleteAccount(id) {
    this.data.accounts = this.data.accounts.filter(a => a.id !== id);
    if (typeof window !== 'undefined' && window.supabaseService) {
      window.supabaseService.deleteRowFromTable('contas_bancarias', id);
    }
    this.save();
  }

  // 2. CRUD de Cartões de Crédito
  addCreditCard(cardData) {
    if (!cardData || !cardData.name) return null;
    if (!Array.isArray(this.data.creditCards)) this.data.creditCards = [];
    const cleanName = String(cardData.name).trim();
    const idSlug = cleanName.toLowerCase()
      .normalize('NFD').replace(/[\u0300-\u036f]/g, '')
      .replace(/[^a-z0-9]+/g, '_')
      .replace(/^_+|_+$/g, '') || ('card_' + Date.now());
    const uniqueId = this.data.creditCards.some(c => c.id === idSlug)
      ? `${idSlug}_${Date.now().toString(36)}`
      : idSlug;

    const newCard = {
      id: cardData.id || uniqueId,
      name: cleanName,
      limit: Number(cardData.limit) || 0,
      closingDay: Math.min(Math.max(parseInt(cardData.closingDay, 10) || 1, 1), 31),
      dueDay: Math.min(Math.max(parseInt(cardData.dueDay, 10) || 10, 1), 31),
      color: cardData.color || '#0ea5e9'
    };

    this.data.creditCards.push(newCard);
    this.save();
    return newCard;
  }

  updateCreditCard(id, updatedData) {
    if (!Array.isArray(this.data.creditCards)) return null;
    const card = this.data.creditCards.find(c => c.id === id);
    if (!card) return null;

    const oldName = card.name;
    const newName = updatedData.name ? String(updatedData.name).trim() : oldName;

    card.name = newName;
    if (updatedData.limit !== undefined) card.limit = Number(updatedData.limit) || 0;
    if (updatedData.closingDay !== undefined) card.closingDay = Math.min(Math.max(parseInt(updatedData.closingDay, 10) || 1, 1), 31);
    if (updatedData.dueDay !== undefined) card.dueDay = Math.min(Math.max(parseInt(updatedData.dueDay, 10) || 10, 1), 31);
    if (updatedData.color !== undefined) card.color = updatedData.color || '#0ea5e9';

    // Atualiza compras vinculadas ao nome antigo do cartão
    if (oldName && newName && oldName !== newName && Array.isArray(this.data.cardPurchases)) {
      this.data.cardPurchases.forEach(p => {
        if (p.card === oldName) {
          p.card = newName;
        }
      });
    }

    this.save();
    return card;
  }

  deleteCreditCard(id) {
    if (!Array.isArray(this.data.creditCards)) return;
    this.data.creditCards = this.data.creditCards.filter(c => c.id !== id);
    this.save();
  }

  // 3. CRUD de Opções de Grupos (Listas de Strings)
  addGroupOption(groupKey, optionValue) {
    const groups = this.getSystemGroups();
    if (!Array.isArray(groups[groupKey])) return false;
    const cleanVal = String(optionValue || '').trim();
    if (!cleanVal) return false;
    const exists = groups[groupKey].some(item => String(item).toLowerCase() === cleanVal.toLowerCase());
    if (exists) return false;
    groups[groupKey].push(cleanVal);
    if (this.data.settings) this.data.settings.systemGroups = groups;
    this.save();
    return true;
  }

  updateGroupOption(groupKey, index, newValue) {
    const groups = this.getSystemGroups();
    if (!Array.isArray(groups[groupKey]) || index < 0 || index >= groups[groupKey].length) return false;
    const cleanVal = String(newValue || '').trim();
    if (!cleanVal) return false;
    const oldVal = groups[groupKey][index];
    groups[groupKey][index] = cleanVal;

    // Propaga renomeação caso seja Tipo de Conta, Tipo de Ativo, Tipo de Provento ou Modalidade Nubank
    if (oldVal !== cleanVal) {
      if (groupKey === 'accountTypes' && Array.isArray(this.data.accounts)) {
        this.data.accounts.forEach(a => { if (a.type === oldVal) a.type = cleanVal; });
      } else if (groupKey === 'investmentTypes' && this.data.investments && Array.isArray(this.data.investments.stocks)) {
        this.data.investments.stocks.forEach(s => { if (s.type === oldVal) s.type = cleanVal; });
      } else if (groupKey === 'earningTypes' && this.data.investments && Array.isArray(this.data.investments.stockEarnings)) {
        this.data.investments.stockEarnings.forEach(e => { if (e.type === oldVal) e.type = cleanVal; });
      } else if (groupKey === 'nubankCategories' && this.data.investments) {
        if (Array.isArray(this.data.investments.nubankBoxes)) {
          this.data.investments.nubankBoxes.forEach(b => { if (b.category === oldVal) b.category = cleanVal; });
        }
        if (Array.isArray(this.data.investments.nubankEarnings)) {
          this.data.investments.nubankEarnings.forEach(e => { if (e.category === oldVal) e.category = cleanVal; });
        }
      }
    }

    if (this.data.settings) this.data.settings.systemGroups = groups;
    this.save();
    return true;
  }

  deleteGroupOption(groupKey, index) {
    const groups = this.getSystemGroups();
    if (!Array.isArray(groups[groupKey]) || index < 0 || index >= groups[groupKey].length) return false;
    groups[groupKey].splice(index, 1);
    if (this.data.settings) this.data.settings.systemGroups = groups;
    this.save();
    return true;
  }

  // 4. CRUD de Grupos/Abas do Cofre de Senhas
  addPasswordTab(tabData) {
    const groups = this.getSystemGroups();
    if (!Array.isArray(groups.passwordTabs)) groups.passwordTabs = [];
    const cleanName = String(tabData.name || '').trim();
    if (!cleanName) return null;
    const idSlug = cleanName.toLowerCase()
      .normalize('NFD').replace(/[\u0300-\u036f]/g, '')
      .replace(/[^a-z0-9]+/g, '_')
      .replace(/^_+|_+$/g, '') || ('tab_' + Date.now());
    const uniqueId = groups.passwordTabs.some(t => t.id === idSlug)
      ? `${idSlug}_${Date.now().toString(36)}`
      : idSlug;

    const newTab = {
      id: tabData.id || uniqueId,
      name: cleanName,
      icon: (tabData.icon || '🔐').trim()
    };
    groups.passwordTabs.push(newTab);
    if (this.data.settings) this.data.settings.systemGroups = groups;
    this.save();
    return newTab;
  }

  updatePasswordTab(id, updatedData) {
    const groups = this.getSystemGroups();
    if (!Array.isArray(groups.passwordTabs)) return null;
    const tab = groups.passwordTabs.find(t => t.id === id);
    if (!tab) return null;
    if (updatedData.name) tab.name = String(updatedData.name).trim();
    if (updatedData.icon) tab.icon = String(updatedData.icon).trim();
    if (this.data.settings) this.data.settings.systemGroups = groups;
    this.save();
    return tab;
  }

  deletePasswordTab(id) {
    const groups = this.getSystemGroups();
    if (!Array.isArray(groups.passwordTabs) || groups.passwordTabs.length <= 1) return false;
    groups.passwordTabs = groups.passwordTabs.filter(t => t.id !== id);
    if (this.data.settings) this.data.settings.systemGroups = groups;
    this.save();
    return true;
  }

  // 5. Parâmetros Operacionais (Troco Jotur, Troco Mastes e Bombeiro Comunitário)
  updateBombeiroConfig(newConfig) {
    const groups = this.getSystemGroups();
    groups.bombeiroConfig = {
      ...groups.bombeiroConfig,
      shiftValue: Number(newConfig.shiftValue) > 0 ? Number(newConfig.shiftValue) : 125.00,
      guAzul: String(newConfig.guAzul || 'Moraes').trim(),
      guAmarela: String(newConfig.guAmarela || 'Lapa').trim(),
      guVerde: String(newConfig.guVerde || 'Uitajuci').trim(),
      guVermelha: String(newConfig.guVermelha || 'Búrigo').trim()
    };
    if (this.data.settings) this.data.settings.systemGroups = groups;
    this.save();
    return groups.bombeiroConfig;
  }

  updateTrocoBase(moduleKey, newBaseAmount) {
    const val = Number(newBaseAmount);
    if (isNaN(val) || val < 0) return false;
    if (moduleKey === 'jotur') {
      if (!this.data.jotur) this.data.jotur = { baseAmount: 200.00, history: [], annualAccumulated: [] };
      this.data.jotur.baseAmount = val;
    } else if (moduleKey === 'mastes') {
      if (!this.data.trocoMastes) this.data.trocoMastes = { baseAmount: 400.00, history: [], annualAccumulated: [] };
      this.data.trocoMastes.baseAmount = val;
    }
    this.save();
    return true;
  }

  updateUserProfile(profile) {
    if (!this.data.settings) this.data.settings = {};
    if (profile.userName !== undefined && String(profile.userName).trim()) {
      this.data.settings.userName = String(profile.userName).trim();
    }
    if (profile.userEmail !== undefined && String(profile.userEmail).trim()) {
      this.data.settings.userEmail = String(profile.userEmail).trim();
    }
    if (profile.userPasswordHash !== undefined && String(profile.userPasswordHash).trim()) {
      this.data.settings.userPasswordHash = String(profile.userPasswordHash).trim();
    }
    this.save();
    return this.data.settings;
  }

  // --- TAREFAS & PENDÊNCIAS ---
  getTasks() {
    if (!Array.isArray(this.data.tasks)) this.data.tasks = [];
    return this.data.tasks;
  }

  addTask(task) {
    if (!Array.isArray(this.data.tasks)) this.data.tasks = [];
    const category = String(task.category || 'Geral').trim() || 'Geral';
    // Garante que uma nova categoria digitada também entre na lista de categorias
    const groups = this.getSystemGroups();
    if (!Array.isArray(groups.taskCategories)) groups.taskCategories = ['Geral'];
    if (!groups.taskCategories.some(c => c.toLowerCase() === category.toLowerCase())) {
      groups.taskCategories.push(category);
      if (this.data.settings) this.data.settings.systemGroups = groups;
    }

    const newTask = {
      id: 'tsk_' + Date.now() + '_' + Math.random().toString(36).substr(2, 4),
      title: String(task.title || '').trim(),
      category,
      dueDate: String(task.dueDate || '').trim(),
      priority: task.priority || 'Normal',
      notes: String(task.notes || '').trim(),
      status: 'Pendente',
      createdAt: new Date().toISOString(),
      completedAt: null
    };
    this.data.tasks.unshift(newTask);
    this.save();
    return newTask;
  }

  updateTask(id, updates) {
    const list = this.getTasks();
    const idx = list.findIndex(t => t.id === id);
    if (idx === -1) return null;
    if (updates.category) {
      const cat = String(updates.category).trim();
      const groups = this.getSystemGroups();
      if (!Array.isArray(groups.taskCategories)) groups.taskCategories = ['Geral'];
      if (cat && !groups.taskCategories.some(c => c.toLowerCase() === cat.toLowerCase())) {
        groups.taskCategories.push(cat);
        if (this.data.settings) this.data.settings.systemGroups = groups;
      }
    }
    list[idx] = { ...list[idx], ...updates };
    this.save();
    return list[idx];
  }

  completeTask(id) {
    return this.updateTask(id, {
      status: 'Concluída',
      completedAt: new Date().toISOString()
    });
  }

  reopenTask(id) {
    return this.updateTask(id, {
      status: 'Pendente',
      completedAt: null
    });
  }

  deleteTask(id) {
    if (!Array.isArray(this.data.tasks)) return;
    this.data.tasks = this.data.tasks.filter(t => t.id !== id);
    this.save();
  }

  // --- CONTRATOS (PRAZOS, VITALÍCIO, CONTATOS & ANEXOS) ---
  getContracts() {
    if (!Array.isArray(this.data.contracts)) this.data.contracts = [];
    return this.data.contracts;
  }

  addContract(contract) {
    if (!Array.isArray(this.data.contracts)) this.data.contracts = [];
    const topic = String(contract.topic || 'Outros').trim() || 'Outros';
    const groups = this.getSystemGroups();
    if (!Array.isArray(groups.contractTopics)) groups.contractTopics = ['Outros'];
    if (!groups.contractTopics.some(c => c.toLowerCase() === topic.toLowerCase())) {
      groups.contractTopics.push(topic);
      if (this.data.settings) this.data.settings.systemGroups = groups;
    }

    const newContract = {
      id: 'ctr_' + Date.now() + '_' + Math.random().toString(36).substr(2, 4),
      topic,
      title: String(contract.title || '').trim(),
      contractNumber: String(contract.contractNumber || '').trim(),
      value: Number(contract.value) || 0,
      previousValues: Array.isArray(contract.previousValues) ? contract.previousValues : [],
      periodicity: contract.periodicity || 'Mensal',
      startDate: String(contract.startDate || '').trim(),
      endDate: contract.isLifetime ? '' : String(contract.endDate || '').trim(),
      isLifetime: Boolean(contract.isLifetime),
      contactName: String(contract.contactName || '').trim(),
      contactPhone: String(contract.contactPhone || '').trim(),
      contactEmail: String(contract.contactEmail || '').trim(),
      extraInfo: String(contract.extraInfo || '').trim(),
      notes: String(contract.notes || '').trim(),
      attachments: Array.isArray(contract.attachments) ? contract.attachments : [],
      status: 'Ativo',
      createdAt: new Date().toISOString(),
      closedAt: null
    };
    this.data.contracts.unshift(newContract);
    this.save();
    return newContract;
  }

  updateContract(id, updates) {
    const list = this.getContracts();
    const idx = list.findIndex(c => c.id === id);
    if (idx === -1) return null;
    if (updates.topic) {
      const topic = String(updates.topic).trim();
      const groups = this.getSystemGroups();
      if (!Array.isArray(groups.contractTopics)) groups.contractTopics = ['Outros'];
      if (topic && !groups.contractTopics.some(t => t.toLowerCase() === topic.toLowerCase())) {
        groups.contractTopics.push(topic);
        if (this.data.settings) this.data.settings.systemGroups = groups;
      }
    }
    list[idx] = { ...list[idx], ...updates };
    if (list[idx].isLifetime) list[idx].endDate = '';
    this.save();
    return list[idx];
  }

  closeContract(id) {
    return this.updateContract(id, {
      status: 'Encerrado',
      closedAt: new Date().toISOString()
    });
  }

  reopenContract(id) {
    return this.updateContract(id, {
      status: 'Ativo',
      closedAt: null
    });
  }

  deleteContract(id) {
    if (!Array.isArray(this.data.contracts)) return;
    this.data.contracts = this.data.contracts.filter(c => c.id !== id);
    this.save();
  }

  // --- CERTIFICADOS DE CURSOS ---
  getCertificates() {
    if (!Array.isArray(this.data.certificates)) this.data.certificates = [];
    return this.data.certificates;
  }

  addCertificate(cert) {
    if (!Array.isArray(this.data.certificates)) this.data.certificates = [];
    const newCert = {
      id: 'cert_' + Date.now() + '_' + Math.random().toString(36).substr(2, 4),
      courseName: String(cert.courseName || '').trim(),
      institution: String(cert.institution || '').trim(),
      category: String(cert.category || 'Geral').trim() || 'Geral',
      completionDate: String(cert.completionDate || '').trim(),
      hours: Number(cert.hours) || 0,
      code: String(cert.code || '').trim(),
      expiryDate: String(cert.expiryDate || '').trim(),
      notes: String(cert.notes || '').trim(),
      attachments: Array.isArray(cert.attachments) ? cert.attachments : [],
      createdAt: new Date().toISOString()
    };
    this.data.certificates.unshift(newCert);
    this.save();
    return newCert;
  }

  updateCertificate(id, updates) {
    const list = this.getCertificates();
    const idx = list.findIndex(c => c.id === id);
    if (idx === -1) return null;
    list[idx] = { ...list[idx], ...updates };
    this.save();
    return list[idx];
  }

  deleteCertificate(id) {
    if (!Array.isArray(this.data.certificates)) return;
    this.data.certificates = this.data.certificates.filter(c => c.id !== id);
    this.save();
  }

  // --- NOTAS FISCAIS (PRODUTO + ANEXO) ---
  getInvoices() {
    if (!Array.isArray(this.data.invoices)) this.data.invoices = [];
    return this.data.invoices;
  }

  addInvoice(inv) {
    if (!Array.isArray(this.data.invoices)) this.data.invoices = [];
    const newInv = {
      id: 'nf_' + Date.now() + '_' + Math.random().toString(36).substr(2, 4),
      product: String(inv.product || '').trim(),
      attachments: Array.isArray(inv.attachments) ? inv.attachments : [],
      createdAt: new Date().toISOString()
    };
    this.data.invoices.unshift(newInv);
    this.save();
    return newInv;
  }

  updateInvoice(id, updates) {
    const list = this.getInvoices();
    const idx = list.findIndex(i => i.id === id);
    if (idx === -1) return null;
    list[idx] = { ...list[idx], ...updates };
    this.save();
    return list[idx];
  }

  deleteInvoice(id) {
    if (!Array.isArray(this.data.invoices)) return;
    this.data.invoices = this.data.invoices.filter(i => i.id !== id);
    this.save();
  }

  // --- BACKUP & RESTAURAÇÃO ---
  exportJSON() {
    return JSON.stringify(this.data, null, 2);
  }

  importJSON(jsonString) {
    try {
      const parsed = JSON.parse(jsonString);
      if (parsed && parsed.accounts) {
        normalizeSystemGroupsData(parsed);
        this.data = parsed;
        this.save();
        return true;
      }
    } catch (e) {
      console.error('Falha ao importar JSON', e);
    }
    return false;
  }
}

// Instância Global Única
const store = new DataStore();
