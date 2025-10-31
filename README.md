# Entrega Final — Projeto Acessível (WCAG 2.1 AA) + GitFlow + Deploy

## Visão Geral
Repositório com exemplo completo de entrega final: implementação de GitFlow, commits semânticos, conformidade com WCAG 2.1 nível AA, otimização para produção e deploy em GitHub Pages.

## Estrutura
- `src/` — código fonte (HTML, CSS, JS)
- `images/` — imagens (otimize antes de subir)
- `build/` — artefatos gerados (após `npm run build`)
- `.github/` — templates e workflows

## Requisitos atendidos
1. **Controle de versão (Git/GitHub)**
   - Estratégia GitFlow exemplificada.
   - Histórico de commits semântico (Conventional Commits).
   - Releases com versionamento semântico (`vX.Y.Z`).

2. **Acessibilidade (WCAG 2.1 AA)**
   - Navegação por teclado, skip-link, foco visível.
   - Estrutura semântica e roles.
   - Suporte a leitores de tela (aria-label, aria-live).
   - Contraste pensado ≥ 4.5:1 (ver nota).
   - Modo escuro e alto contraste.

3. **Otimização**
   - Minificação de JS/CSS/HTML via scripts (esbuild + html-minifier + cleancss).
   - Script para compressão de imagens (imagemin-cli).

4. **Deploy**
   - Workflow GitHub Actions para build e deploy em GitHub Pages.

## Como rodar localmente (desenvolvimento)
1. Instale dependências:
```bash
npm install
```
2. Rodar modo dev (watch):
```bash
npm run dev
```
3. Build para produção:
```bash
npm run build
```
4. Preview do conteúdo buildado:
```bash
npm run preview
# abre em http://localhost:8080
```

## GitFlow e fluxo recomendado
- `main` — branch estável / produção
- `develop` — integração de features
- `feature/*` — novas funcionalidades
- `release/vX.Y.Z` — prepara release
- `hotfix/*` — correções críticas

Exemplo de commits:
```
feat(a11y): adicionar skip-link e foco no main
fix: corrigir tabindex duplicado no menu
chore(release): preparar v1.0.0
```

## Checklist de entrega
- [ ] Repositório com branches e histórico
- [ ] PRs documentados
- [ ] Issues e milestones utilizados
- [ ] README completo
- [ ] Build funcionando e deploy configurado

## Testes recomendados (manual)
- Teste com teclado puro (tab/shift+tab/enter/space)
- Teste com leitor de tela (NVDA ou VoiceOver)
- Teste contraste com ferramentas (WebAIM, Lighthouse)

## Autoria
Desenvolvido por Pedro Henrique — entrega final acadêmica.
