/* SK Mapa — 58-playground.js (01/01) · 🧪 PLAYGROUND do Um por Um, aqui dentro
   - HTML, ⚛ React/TSX, 🐍 Python, 📑 Markdown, JS (mostra o console) — resultado ao vivo
   - ⬆ importa arquivo ou .zip · 💾 salva (vai junto no 💾 Backup) · 📂 abre os salvos
   - ⌨️ manda DIRETO para o terminal (PC ou Termux) · ↩ Chat devolve o código para a conversa */
(function (M) {
  'use strict';
  const K = 'skmapa:playground';
  const ler = () => { try { return JSON.parse(localStorage.getItem(K) || '{}') || {}; } catch (e) { return {}; } };
  const gravar = (m) => { try { localStorage.setItem(K, JSON.stringify(m)); return true; } catch (e) { M.aviso('Não consegui guardar (celular cheio?)', 'ruim'); return false; } };
  const igual = (a, b) => String(a || '').replace(/\s+/g, ' ').trim() === String(b || '').replace(/\s+/g, ' ').trim();
  const armazem = {
    listar: async () => Object.values(ler()).sort((a, b) => (b.atualizado || 0) - (a.atualizado || 0)),
    nuvem: () => false,
    async guardar(g) {
      const m = ler(); const dup = Object.values(m).find((c) => c.id !== g.id && igual(c.codigo, g.codigo)); if (dup) return 'repetido';
      const id = g.id && m[g.id] ? g.id : 'pg' + Date.now().toString(36);
      m[id] = Object.assign({}, m[id] || { criado: Date.now() }, { id, nome: g.nome, lang: g.lang, codigo: g.codigo, pg: g.pg, atualizado: Date.now() });
      return gravar(m) ? id : null;
    },
    async apagar(id) { const m = ler(); delete m[id]; gravar(m); }
  };
  function abrir(item) {
    if (!window.PlaygroundReplit) return M.aviso('O playground não carregou.', 'ruim');
    return PlaygroundReplit.abrir({
      armazem, item: item || null, chave: 'skmapa',
      terminal: (codigo, tipo) => M.termMandar(codigo, tipo),
      mandarProChat: (g) => { const c = (g && (g.codigo || g.code)) || ''; try { localStorage.setItem('skmapa:rascunhoChat', (c ? '```' + ((g && g.lang) || '') + '\n' + c + '\n```\n' : '')); } catch (e) {} M.irPara('ia'); M.aviso('↩ O código foi para a caixa do chat.'); }
    });
  }
  // código de um bloco do chat → item do playground
  function doBloco(code, ext) {
    ext = String(ext || '').toLowerCase();
    if (ext === 'py') return { mode: 'python', python: code, titulo: 'código do chat' };
    if (ext === 'tsx' || ext === 'jsx') return { mode: 'react', jsx: code, titulo: 'código do chat' };
    if (ext === 'md') return { mode: 'md', md: code, titulo: 'código do chat' };
    if (ext === 'css') return { mode: 'html', html: '<h1>Título</h1><p>Texto de teste</p><button>Botão</button>', css: code, js: '', titulo: 'código do chat' };
    if (ext === 'js') return { mode: 'html', html: '', css: '', js: code, titulo: 'código do chat' };
    return { mode: 'html', html: code, css: '', js: '', titulo: 'código do chat' };
  }
  const todos = () => Object.values(ler());
  function juntar(lista) { const m = ler(); let n = 0; for (const c of lista || []) { if (!c || !c.id || m[c.id]) continue; if (Object.values(m).some((x) => igual(x.codigo, c.codigo))) continue; m[c.id] = c; n++; } gravar(m); return n; }
  M.playground = { abrir, armazem, doBloco, todos, juntar };
  document.addEventListener('click', (e) => { if (e.target.closest('#pgAbrir')) abrir(null); });
})(window.M);
