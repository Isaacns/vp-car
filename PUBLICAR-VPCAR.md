# Publicar VIZIO Frota (demo) → vpcar.viziostudio.com.br

Guia de publicação da **demonstração** VIZIO Frota no GitHub Pages.
Nada aqui autoriza publicar sem aprovação expressa do Isaac, com o diff
revisado e o checklist de rollback pronto.

> **Ambiente de demonstração — dados fictícios.**
> Não há usuário, senha nem autenticação real. Não publique dados reais
> (CPF, CNH, telefone, placa, contrato ou cobrança de cliente) neste site.
> O histórico Git antigo contém credenciais já publicadas: trate-as como
> comprometidas, troque onde tiverem sido reutilizadas e nunca compartilhe
> patch/diff que mostre essas linhas removidas.

## Estado esperado após a Fase 0

- Entrada por perfis genéricos de demonstração, sem senha.
- Portal do locatário só como pré-visualização interna
  (**Portal do Locatário → Ver como**); `?p=` / `?portal=` não abrem portal.
- Pasta `validar/` inexistente no repositório e no site (deve responder 404).
- App e landing demonstrativa com `noindex,nofollow` até a fase de produto definir marca, domínio e captação.
- Nomes, documentos, telefones e placas fictícios ou mascarados.

## Publicação (somente após aprovação)

1. Revisar o diff local completo (sem anexar patch com segredos antigos).
2. Confirmar testes locais: sintaxe JS, entrada demo sem senha, portal
   fechado por URL, ausência de `validar/` e de credenciais no código atual.
3. Fazer commit na branch aprovada e push para `main` (GitHub Pages publica
   da branch `main`, raiz `/`, com `CNAME` = `vpcar.viziostudio.com.br` e
   **Enforce HTTPS** ligado).
4. Aguardar o deploy e verificar no ar:
   - `/` abre a tela “Ambiente de demonstração — dados fictícios”;
   - entrar na demonstração funciona sem senha;
   - `/?p=qualquer` e `/?portal=qualquer` **não** abrem portal;
   - `/validar/` responde 404;
   - `/landing.html` abre a página demonstrativa genérica, sem contato comercial;
   - nenhum texto anuncia usuário/senha.
5. Avisar quem usa a demo: links antigos de portal e acessos antigos
   deixaram de funcionar de propósito.

## Rollback

- Reverter o commit da Fase 0 (`git revert <commit>`) e fazer push, ou
  republicar o commit anterior aprovado.
- Atenção: rollback **reexpõe** credenciais e a pasta `validar/` se voltar
  à versão anterior. Só faça rollback para corrigir quebra grave e por
  tempo mínimo, com nova publicação da correção em seguida.
- Rollback não desfaz exposição histórica: senhas já publicadas continuam
  comprometidas e devem ser trocadas onde foram reutilizadas.

## Links

- Demonstração: **https://vpcar.viziostudio.com.br/**
- Landing: **https://vpcar.viziostudio.com.br/landing.html**

> Legado a resolver na fase de produto: nome do repositório, domínio, arquivos de logo/ícones
> e textos de marca ainda carregam a identidade anterior. Esta Fase 0 neutralizou textos,
> contatos e claims, sem fazer rebrand completo.
