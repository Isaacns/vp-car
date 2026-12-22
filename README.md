# VIZIO Frota · Gestão de Frota — by VIZIO (demonstração)

Demonstração web de página única para locadoras de veículos (tenant fictício “Locadora Demo”)
gerenciar frota, locatários de aplicativo, cobrança, manutenção, contratos
e vistorias.

> **Ambiente de demonstração — dados fictícios.**
> Não há autenticação real, backend nem persistência operacional.
> Qualquer pessoa com o link entra pelos perfis genéricos de demonstração.
> **Nunca** coloque dados reais (CPF, CNH, telefone, placa, contrato ou
> cobrança de cliente) neste repositório/site estático.

## Como abrir

Abra `index.html` no navegador (ou a URL publicada) e clique em
**“Entrar na demonstração”**. Não há usuário nem senha. Os botões
“Ver como Operação (demo)” e “Ver como Suporte (demo)” mostram as visões
genéricas de cada perfil.

O portal do locatário é apenas **pré-visualização interna**: dentro da
demonstração, em **Portal do Locatário → Ver como**. Não existe link
público de portal; parâmetros antigos `?p=` / `?portal=` são ignorados.

## Módulos demonstrados

- **Visão Geral** — KPIs da frota, receita mensal, alertas de IPVA e inadimplência.
- **Frota** — veículos fictícios (placas `DEMO-##`), IPVA, seguro, status, CRUD em sessão.
- **Locatários** — motoristas fictícios, documentos mascarados, CRUD em sessão.
- **Cobrança & Bloqueio** — vencimentos e registro manual; bloqueio satelital
  **não** é executado pelo sistema.
- **Manutenção & Despesas** — IPVA, revisões, óleo, pneus, seguro; gráfico por tipo.
- **Contratos e vistorias** — documentos imprimíveis marcados como
  demonstração, sem validade contratual.
- **Saúde Financeira / Score** — heurísticas de demonstração.

## Arquivos

- `index.html` — app da demonstração (entrada sem senha, módulos, tema, movimento).
- `dados.js` — snapshot **fictício** da demonstração. Não é uma instância de cliente.
- `app-crud.js` — CRUD em sessão, cobrança/bloqueio manual, documentos, relatórios.
- `app-agenda.js` — agenda/tarefas com persistência local no navegador.
- `landing.html` — página pública de captação de locatários (contato comercial).
- `manifest.json` + ícones — metadados de PWA da demonstração (sem service worker).

## Segurança — leia antes de publicar qualquer mudança

- Front-end estático **não** entrega autenticação, autorização nem sigilo:
  tudo que está no código é público para quem abre a página.
- O **histórico Git antigo deste repositório contém credenciais que já foram
  publicadas**. Removê-las da versão atual não apaga o histórico: trate
  qualquer senha já publicada como comprometida e troque-a onde tiver sido
  reutilizada. Não anexe nem compartilhe patches/diffs antigos com essas linhas.
- A pasta `validar/` foi removida na Fase 0 (2026-12-22): não recrie cópia
  “temporária” pública do app.
- Para operar com dados reais é preciso backend com autenticação no servidor,
  banco com isolamento por empresa, storage privado, auditoria e backup —
  fora do escopo desta demonstração.

## Notas

- CRUD principal edita uma cópia da sessão; recarregar volta ao snapshot fictício.
- PIX recorrente, notificações, assinatura eletrônica e bloqueio são
  demonstrativos/manuais; não prometa automação que o código não faz.

---
_VIZIO Frota · gestão de frota para locadoras. — Sistema **by VIZIO**, um produto **INPERSON**._
_"Sua planilha virou software."_

> Legado a resolver na fase de produto: nome do repositório, domínio, arquivos de logo/ícones
> e textos de marca ainda carregam a identidade anterior. Esta Fase 0 neutralizou textos,
> contatos e claims, sem fazer rebrand completo.
