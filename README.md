# 🍼 Chá Revelação — Site de Convite

Site completo e responsivo para o chá revelação do bebê.  
Feito com HTML, CSS e JavaScript puros — sem dependências externas.

---

## 📁 Arquivos

```
cha-revelacao/
├── index.html   → Página principal do site
├── style.css    → Estilos (tema bege/marrom pastel)
├── app.js       → Lógica: formulário, mapa, admin, armazenamento
└── README.md    → Este arquivo
```

---

## ✏️ Como personalizar

Abra o arquivo **`app.js`** e edite o objeto `EVENTO` no início do arquivo:

```js
const EVENTO = {
  data:    '14 de Setembro de 2025',  // Data do evento
  hora:    '15h00',                   // Horário
  local:   'Rua das Flores, 123 – São Paulo, SP', // Endereço completo
  prazo:   '1º de Setembro',          // Prazo para confirmar presença
  lat:     -23.5505,                  // Latitude do local (Google Maps)
  lng:     -46.6333,                  // Longitude do local
  zoom:    15,                        // Zoom do mapa (15 = bom para rua)
  mapsKey: 'SUA_CHAVE_AQUI',         // Chave da API do Google Maps
};
```

> 💡 **Dica de latitude/longitude:** Abra o Google Maps, clique com botão direito no local e copie as coordenadas.

---

## 🗺️ Google Maps — Chave de API

Para o mapa funcionar em produção:

1. Acesse: https://console.cloud.google.com/
2. Crie um projeto e ative a **Maps Embed API**
3. Gere uma chave de API
4. Cole a chave no campo `mapsKey` do objeto `EVENTO`

---

## 👥 Painel Administrativo (lista de convidados)

O painel admin fica **oculto** por padrão para manter o site bonito.

**Para acessar:** clique **5 vezes** no rodapé do site → o painel aparece.

No painel você pode:
- Ver todos os convidados confirmados
- Exportar a lista em CSV (Excel)
- Limpar a lista

> Os dados ficam salvos no **localStorage** do navegador onde o site é aberto.

---

## 🚀 Como publicar gratuitamente

### Opção 1 — GitHub Pages (recomendado)
1. Crie uma conta em https://github.com
2. Crie um repositório público
3. Faça upload dos 3 arquivos
4. Vá em Settings → Pages → Branch: main → Save
5. Seu site estará em: `https://seuusuario.github.io/nome-do-repo`

### Opção 2 — Netlify (arrastar e soltar!)
1. Acesse https://netlify.com
2. Arraste a pasta `cha-revelacao` para a área de deploy
3. Pronto! Link gerado instantaneamente.

---

## 🎨 Cores do tema

| Variável CSS         | Cor            |
|----------------------|----------------|
| `--bege`             | `#f5ede0`      |
| `--bege-escuro`      | `#e8d5bc`      |
| `--marrom`           | `#8b5e3c`      |
| `--marrom-claro`     | `#c8a882`      |
| `--marrom-medio`     | `#a07850`      |
| `--rosa-suave`       | `#f5dde2`      |
| `--azul-suave`       | `#daeaf5`      |

---

Feito com 💛 para celebrar a chegada do bebê!
