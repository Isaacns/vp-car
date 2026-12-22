/* ============================================================
   VIZIO Frota · by VIZIO — Snapshot de dados (modo demonstração)
   "Movido a confiança." · um produto INPERSON
   Dinheiro: 2 casas · Datas: AAAA-MM-DD
   DEMONSTRAÇÃO: todos os dados são fictícios. NUNCA colocar dados reais
   (CPF, CNH, telefone, placa ou contrato de cliente) neste arquivo público.
   ============================================================ */
const DADOS = {
  _meta: { cliente:"Locadora Demo — Locacao de Veiculos", versao:"demo-1.5.4", gerado:"2026-07-12", moeda:"BRL" },

  _cfg: {
    produto:"VIZIO", instancia:"Locadora Demo",
    propLabel:"Locadora Demo · Locação de Veículos",
    slogan:"MOBILIDADE INTELIGENTE",
    tel:"" /* demo: sem telefone real; contato comercial fica só na landing */, cidade:"Bahia · BR",
    demo:true,                        // entrada demonstrativa sem senha; NÃO é autenticação
    // Rastreamento: enquanto não há API integrada, o sistema orquestra (decide, avisa,
    // registra) e o corte é executado no painel do fornecedor. Preencher com o painel do cliente.
    rastreadorNome:"painel do rastreador",
    rastreadorPainel:"",               // URL do painel/app do rastreador (ex.: https://painel.fornecedor.com.br)
    rastreadorApi:false                // true quando a integração real (Fase 2) estiver ativa
  },

  // Perfis GENÉRICOS de demonstração, sem senha. Isto NÃO é autenticação:
  // qualquer pessoa com o link entra na demo. Acesso real exige backend.
  _users: [
    { user:"demo-proprietario", nome:"Proprietário (demo)", inicial:"PR", cor:"#2FBF87", perfil:"admin",    roleLabel:"Proprietário", master:false, ultimoAcesso:"—" },
    { user:"demo-operacao",     nome:"Operação (demo)",     inicial:"OP", cor:"#E0A93B", perfil:"operacao", roleLabel:"Operação",     master:false, ultimoAcesso:"—" },
    { user:"demo-suporte",      nome:"Suporte (demo)",      inicial:"SU", cor:"#4F97C4", perfil:"master",   roleLabel:"Suporte",      master:true,  ultimoAcesso:"—" }
  ],

  // Registro de acessos da demonstração (fictício).
  _acessos: [
    { data:"2026-07-12", hora:"09:14", user:"demo-suporte",      nome:"Suporte (demo)",      acao:"login",    origem:"Demonstração" },
    { data:"2026-07-12", hora:"08:02", user:"demo-proprietario", nome:"Proprietário (demo)", acao:"login",    origem:"Demonstração" },
    { data:"2026-07-11", hora:"17:40", user:"demo-operacao",     nome:"Operação (demo)",     acao:"login",    origem:"Demonstração" }
  ],

  // ---- SEMENTE DA AGENDA (§16) ----
  // Atividades iniciais da pauta, usadas SÓ na primeira carga (quando não há nada
  // salvo em localStorage). O app-agenda.js (seedEV) realinha cada `dow` para a
  // semana corrente (0=Segunda ... 6=Domingo), então a agenda nunca nasce vazia
  // nem com datas velhas. Distribuídas em dias e períodos (Manhã/Tarde/Noite)
  // para o módulo aparecer bem preenchido na demo. Texto neutro (sem persona).
  _agendaSeed: [
    { dow:0, hora:"09:30", status:"pendente",  texto:"Vistoria de entrega — Renault Kwid (placa demo)", veiculoId:"V05", locatarioId:"" },
    { dow:2, hora:"15:00", status:"andamento", texto:"Revisão programada — VW Voyage (placa demo)",      veiculoId:"V06", locatarioId:"" },
    { dow:4, hora:"19:00", status:"pendente",  texto:"Renovação de contrato — Locatário Demo 01",         veiculoId:"V01", locatarioId:"L01" }
  ],

  // ---- SEMENTE DO QUADRO DE TAREFAS (§16.5) ----
  // Kanban Pendente/Em andamento/Concluída da Agenda. Usadas SÓ na 1ª carga (sem nada
  // salvo em localStorage). O app-agenda.js (seedTK) monta os stamps de cronometragem
  // conforme o status, então cada cartão nasce com um tempo plausível. Coerente com a
  // frota/locatários demo (Locatário Demo 02 inadimplente/V02, V06 em manutenção, V08).
  _agendaTarefasSeed: [
    { status:"pendente",  titulo:"Ligar para o locatário inadimplente — Locatário Demo 02 (HB20 · V02)", resp:"Operação (demo)" },
    { status:"andamento", titulo:"Levar o VW Voyage (V06) para a revisão de suspensão",                resp:"Proprietário (demo)" },
    { status:"concluida", titulo:"Renovar o seguro do Nissan Versa (V08)",                             resp:"Proprietário (demo)" }
  ],

  // ---- NOTIFICAÇÕES (central de alertas) ----
  _notificacoes: [
    { id:"N1", tipo:"report",     titulo:"Novo report de locatário", desc:"Locatário Demo 01 — Barulho na suspensão dianteira (V01)", data:"2026-07-08", hora:"14:12", lida:false },
    { id:"N2", tipo:"assinatura", titulo:"Contrato enviado para assinatura", desc:"Locatário Demo 06 — contrato enviado, aguardando assinatura eletrônica (V08)", data:"2026-07-07", hora:"10:05", lida:true }
  ],

  // ---- FROTA (10 veículos) ----
  veiculos: [
    { id:"V01", placa:"DEMO-01", modelo:"Chevrolet Onix 1.0", ano:2021, cor:"Branco",  km:78240, valorDiaria:150.00, plano:"Mensal",  statusVeic:"Alugado",    ipvaVenc:"2026-08-15", seguroMensal:210.00, rastreador:"DEMO-R01", locatarioId:"L01" },
    { id:"V02", placa:"DEMO-02", modelo:"Hyundai HB20 1.0",   ano:2020, cor:"Prata",   km:95120, valorDiaria:150.00, plano:"Mensal",  statusVeic:"Bloqueado",  ipvaVenc:"2026-07-20", seguroMensal:205.00, rastreador:"DEMO-R02", locatarioId:"L02" },
    { id:"V03", placa:"DEMO-03", modelo:"Chevrolet Prisma 1.4",ano:2019,cor:"Preto",   km:112800,valorDiaria:160.00, plano:"Semanal", statusVeic:"Alugado",    ipvaVenc:"2026-09-10", seguroMensal:198.00, rastreador:"DEMO-R03", locatarioId:"L03" },
    { id:"V04", placa:"DEMO-04", modelo:"Fiat Cronos 1.3",    ano:2022, cor:"Cinza",   km:53400, valorDiaria:180.00, plano:"Mensal",  statusVeic:"Alugado",    ipvaVenc:"2026-10-05", seguroMensal:230.00, rastreador:"DEMO-R04", locatarioId:"L04" },
    { id:"V05", placa:"DEMO-05", modelo:"Renault Kwid 1.0",   ano:2021, cor:"Vermelho",km:69950, valorDiaria:150.00, plano:"Diário",  statusVeic:"Disponível", ipvaVenc:"2026-11-12", seguroMensal:175.00, rastreador:"DEMO-R05", locatarioId:null  },
    { id:"V06", placa:"DEMO-06", modelo:"VW Voyage 1.6",      ano:2019, cor:"Branco",  km:134200,valorDiaria:170.00, plano:"Mensal",  statusVeic:"Manutenção", ipvaVenc:"2026-07-28", seguroMensal:212.00, rastreador:"DEMO-R06", locatarioId:null  },
    { id:"V07", placa:"DEMO-07", modelo:"Fiat Argo 1.0",      ano:2022, cor:"Azul",    km:41200, valorDiaria:175.00, plano:"Mensal",  statusVeic:"Alugado",    ipvaVenc:"2026-12-01", seguroMensal:222.00, rastreador:"DEMO-R07", locatarioId:"L05" },
    { id:"V08", placa:"DEMO-08", modelo:"Nissan Versa 1.6",   ano:2020, cor:"Prata",   km:88700, valorDiaria:190.00, plano:"Mensal",  statusVeic:"Alugado",    ipvaVenc:"2026-08-30", seguroMensal:240.00, rastreador:"DEMO-R08", locatarioId:"L06" },
    { id:"V09", placa:"DEMO-09", modelo:"Renault Logan 1.6",  ano:2021, cor:"Cinza",   km:76300, valorDiaria:170.00, plano:"Semanal", statusVeic:"Alugado",    ipvaVenc:"2026-09-22", seguroMensal:208.00, rastreador:"DEMO-R09", locatarioId:"L07" },
    { id:"V10", placa:"DEMO-10", modelo:"Ford Ka 1.0",        ano:2019, cor:"Branco",  km:121500,valorDiaria:150.00, plano:"Diário",  statusVeic:"Disponível", ipvaVenc:"2026-10-18", seguroMensal:180.00, rastreador:"DEMO-R10", locatarioId:null  }
  ],

  // ---- LOCATÁRIOS (motoristas de app) ----  (+ CNH/EAR — compliance)
  locatarios: [
    { id:"L01", nome:"Locatário Demo 01",   cpf:"***.***.***-**", telefone:"", app:"Uber",    cnh:"DEMO-CNH-01", cnhCat:"B", ear:true,  cnhVenc:"2028-03-10", veiculoId:"V01", plano:"Mensal",  valorAluguel:2100.00, inicio:"2026-05-02", statusLoc:"Ativo" },
    { id:"L02", nome:"Locatário Demo 02",   cpf:"***.***.***-**", telefone:"", app:"99",      cnh:"DEMO-CNH-02", cnhCat:"B", ear:true,  cnhVenc:"2027-11-22", veiculoId:"V02", plano:"Mensal",  valorAluguel:2100.00, inicio:"2026-04-18", statusLoc:"Inadimplente" },
    { id:"L03", nome:"Locatário Demo 03",    cpf:"***.***.***-**", telefone:"", app:"Uber/99", cnh:"DEMO-CNH-03", cnhCat:"B", ear:true,  cnhVenc:"2029-01-15", veiculoId:"V03", plano:"Semanal", valorAluguel:640.00,  inicio:"2026-06-10", statusLoc:"Ativo" },
    { id:"L04", nome:"Locatário Demo 04",      cpf:"***.***.***-**", telefone:"", app:"Uber",    cnh:"DEMO-CNH-04", cnhCat:"B", ear:true,  cnhVenc:"2026-09-05", veiculoId:"V04", plano:"Mensal",  valorAluguel:2400.00, inicio:"2026-03-25", statusLoc:"Ativo" },
    { id:"L05", nome:"Locatário Demo 05",     cpf:"***.***.***-**", telefone:"", app:"99",      cnh:"DEMO-CNH-05", cnhCat:"B", ear:false, cnhVenc:"2028-07-30", veiculoId:"V07", plano:"Mensal",  valorAluguel:2300.00, inicio:"2026-06-01", statusLoc:"Ativo" },
    { id:"L06", nome:"Locatário Demo 06",   cpf:"***.***.***-**", telefone:"", app:"Uber",    cnh:"DEMO-CNH-06", cnhCat:"B", ear:true,  cnhVenc:"2027-05-18", veiculoId:"V08", plano:"Mensal",  valorAluguel:2500.00, inicio:"2026-02-14", statusLoc:"Ativo" },
    { id:"L07", nome:"Locatário Demo 07",    cpf:"***.***.***-**", telefone:"", app:"Uber/99", cnh:"DEMO-CNH-07", cnhCat:"B", ear:true,  cnhVenc:"2028-12-02", veiculoId:"V09", plano:"Semanal", valorAluguel:680.00,  inicio:"2026-06-20", statusLoc:"Ativo" }
  ],


  // ---- COBRANÇAS (ciclo atual) ----
  cobrancas: [
    { id:"C01", locatarioId:"L01", veiculoId:"V01", competencia:"Jul/2026", vencimento:"2026-07-15", valor:2100.00, statusPag:"Pago",     formaPag:"PIX",     dataPagamento:"2026-07-14", bloqueio:"Não" },
    { id:"C02", locatarioId:"L02", veiculoId:"V02", competencia:"Jul/2026", vencimento:"2026-07-08", valor:2100.00, statusPag:"Atrasado", formaPag:"—",       dataPagamento:"",           bloqueio:"Bloqueado" },
    { id:"C03", locatarioId:"L03", veiculoId:"V03", competencia:"Sem 28",   vencimento:"2026-07-13", valor:640.00,  statusPag:"Pendente", formaPag:"—",       dataPagamento:"",           bloqueio:"Agendado" },
    { id:"C04", locatarioId:"L04", veiculoId:"V04", competencia:"Jul/2026", vencimento:"2026-07-25", valor:2400.00, statusPag:"Pendente", formaPag:"—",       dataPagamento:"",           bloqueio:"Não" },
    { id:"C05", locatarioId:"L05", veiculoId:"V07", competencia:"Jul/2026", vencimento:"2026-07-01", valor:2300.00, statusPag:"Pago",     formaPag:"PIX",     dataPagamento:"2026-06-30", bloqueio:"Não" },
    { id:"C06", locatarioId:"L06", veiculoId:"V08", competencia:"Jul/2026", vencimento:"2026-07-14", valor:2500.00, statusPag:"Pago",     formaPag:"Cartão",  dataPagamento:"2026-07-12", bloqueio:"Não" },
    { id:"C07", locatarioId:"L07", veiculoId:"V09", competencia:"Sem 28",   vencimento:"2026-07-20", valor:680.00,  statusPag:"Pendente", formaPag:"—",       dataPagamento:"",           bloqueio:"Não" }
  ],

  // ---- MANUTENÇÃO / DESPESAS (+ categoria, km, próxima) ----
  despesas: [
    { id:"D01", veiculoId:"V01", tipo:"Troca de Óleo",  categoria:"Preventiva", data:"2026-06-12", valor:180.00,  km:76800, proxKm:86800, fornecedor:"Oficina demonstrativa",  obs:"Óleo 5W30 + filtro" },
    { id:"D02", veiculoId:"V02", tipo:"IPVA",           categoria:"Tributo",    data:"2026-01-20", valor:1240.00, km:0,     proxKm:0,     fornecedor:"DETRAN-BA",       obs:"IPVA 2026 cota única" },
    { id:"D03", veiculoId:"V03", tipo:"Troca de Pneus", categoria:"Corretiva",  data:"2026-05-30", valor:1360.00, km:110200,proxKm:150200,fornecedor:"Loja demonstrativa",    obs:"4 pneus 185/65 R15" },
    { id:"D04", veiculoId:"V04", tipo:"Revisão",        categoria:"Preventiva", data:"2026-06-28", valor:520.00,  km:52000, proxKm:62000, fornecedor:"Concessionária demonstrativa",   obs:"Revisão 50 mil km" },
    { id:"D05", veiculoId:"V06", tipo:"Revisão",        categoria:"Corretiva",  data:"2026-07-05", valor:980.00,  km:134000,proxKm:0,     fornecedor:"Oficina demonstrativa",   obs:"Suspensão + freios" },
    { id:"D06", veiculoId:"V08", tipo:"Seguro",         categoria:"Fixo",       data:"2026-07-01", valor:240.00,  km:0,     proxKm:0,     fornecedor:"Seguradora demonstrativa",    obs:"Parcela mensal" },
    { id:"D07", veiculoId:"V02", tipo:"Troca de Óleo",  categoria:"Preventiva", data:"2026-06-02", valor:175.00,  km:94000, proxKm:104000,fornecedor:"Oficina demonstrativa",  obs:"Óleo + filtro de ar" },
    { id:"D08", veiculoId:"V09", tipo:"Revisão",        categoria:"Preventiva", data:"2026-06-15", valor:430.00,  km:75000, proxKm:85000, fornecedor:"Oficina demonstrativa",   obs:"Revisão preventiva" }
  ],

  // ---- MULTAS (infrações com o carro alugado) ----
  multas: [
    { id:"M01", veiculoId:"V01", locatarioId:"L01", orgao:"DETRAN-BA", infracao:"Velocidade acima da máxima em até 20%", data:"2026-06-20", local:"Local demonstrativo", valor:130.16, pontos:4, gravidade:"Média",   vencimento:"2026-07-30", status:"Repassada", responsavel:"Locatário" },
    { id:"M02", veiculoId:"V02", locatarioId:"L02", orgao:"PRF",       infracao:"Estacionar em local proibido",           data:"2026-06-11", local:"Local demonstrativo",                valor:88.38,  pontos:3, gravidade:"Leve",    vencimento:"2026-07-18", status:"Pendente",  responsavel:"Locatário" },
    { id:"M03", veiculoId:"V04", locatarioId:"L04", orgao:"DETRAN-BA", infracao:"Avançar sinal vermelho",                  data:"2026-05-28", local:"Local demonstrativo",valor:293.47, pontos:7, gravidade:"Gravíssima",vencimento:"2026-07-05",status:"Recorrida", responsavel:"Locatário" },
    { id:"M04", veiculoId:"V08", locatarioId:"L06", orgao:"DETRAN-BA", infracao:"Usar celular ao dirigir",                 data:"2026-06-30", local:"Local demonstrativo",     valor:293.47, pontos:7, gravidade:"Gravíssima",vencimento:"2026-08-08",status:"Paga",      responsavel:"Locatário" }
  ],

  // ---- VISTORIAS ----
  vistorias: [
    { id:"VS1", veiculoId:"V01", data:"2026-05-02", tipo:"Entrega",   km:76800, combustivel:"1/2", avarias:"Risco leve porta traseira D", fotos:8, responsavel:"Proprietário (demo)" },
    { id:"VS2", veiculoId:"V04", data:"2026-03-25", tipo:"Entrega",   km:50100, combustivel:"Cheio", avarias:"Sem avarias", fotos:10, responsavel:"Proprietário (demo)" },
    { id:"VS3", veiculoId:"V06", data:"2026-07-05", tipo:"Devolução", km:134200,combustivel:"1/4", avarias:"Retrovisor E trincado", fotos:6, responsavel:"Operação (demo)" },
    { id:"VS4", veiculoId:"V08", data:"2026-02-14", tipo:"Entrega",   km:85300, combustivel:"Cheio", avarias:"Sem avarias", fotos:9, responsavel:"Proprietário (demo)" }
  ],

  // ---- CONTRATOS (+ caução) ----
  contratos: [
    { id:"K01", locatarioId:"L01", veiculoId:"V01", plano:"Mensal", valor:2100.00, caucao:2100.00, caucaoStatus:"Retida", inicio:"2026-05-02", fim:"2027-05-02", statusContrato:"Ativo",    arquivo:"Contrato-L01.pdf" },
    { id:"K02", locatarioId:"L02", veiculoId:"V02", plano:"Mensal", valor:2100.00, caucao:2100.00, caucaoStatus:"Retida", inicio:"2026-04-18", fim:"2027-04-18", statusContrato:"Suspenso", arquivo:"Contrato-L02.pdf" },
    { id:"K03", locatarioId:"L04", veiculoId:"V04", plano:"Mensal", valor:2400.00, caucao:2400.00, caucaoStatus:"Retida", inicio:"2026-03-25", fim:"2027-03-25", statusContrato:"Ativo",    arquivo:"Contrato-L04.pdf" },
    { id:"K04", locatarioId:"L06", veiculoId:"V08", plano:"Mensal", valor:2500.00, caucao:2500.00, caucaoStatus:"Retida", inicio:"2026-02-14", fim:"2027-02-14", statusContrato:"Ativo",    arquivo:"Contrato-L06.pdf" }
  ],

  // ---- OCORRÊNCIAS reportadas pelo locatário (portal) ----
  ocorrencias: [
    { id:"O01", locatarioId:"L01", veiculoId:"V01", data:"2026-07-08", tipo:"Manutenção", descricao:"Barulho na suspensão dianteira", status:"Em análise" },
    { id:"O02", locatarioId:"L03", veiculoId:"V03", data:"2026-07-10", tipo:"Dúvida",     descricao:"Posso trocar para plano mensal?", status:"Aberto" }
  ],

  // ---- RESERVAS & FILA DE ESPERA ----
  reservas: [
    { id:"R01", nome:"Interessado Demo 01", telefone:"", veiculoDesejado:"Sedan econômico", plano:"Mensal",  data:"2026-07-09", status:"Fila",      obs:"Aguardando devolução de um sedan" },
    { id:"R02", nome:"Interessado Demo 02",  telefone:"", veiculoDesejado:"Hatch (Kwid/Ka)",  plano:"Semanal", data:"2026-07-11", status:"Reservado", obs:"Reservou o Kwid (V05)" },
    { id:"R03", nome:"Interessado Demo 03",     telefone:"", veiculoDesejado:"Qualquer",         plano:"Diário",  data:"2026-07-12", status:"Fila",      obs:"" }
  ],

  // Série de receita mensal (gráfico da HOME)
  receitaMensal: [
    { mes:"Fev", valor:9800.00 }, { mes:"Mar", valor:11200.00 }, { mes:"Abr", valor:12600.00 },
    { mes:"Mai", valor:13900.00 }, { mes:"Jun", valor:15100.00 }, { mes:"Jul", valor:16400.00 }
  ]
};
if (typeof module !== "undefined") module.exports = { DADOS };
