# Nara Beauty — Skincare Premium & Luminous Glow ✨

Este é um projeto de landing page de e-commerce de beleza premium, moderno, responsivo e totalmente interativo, desenvolvido utilizando tecnologias web nativas.

O design foi concebido com uma estética sofisticada e clean, combinando tons suaves de creme, rosa vintage, detalhes em ouro champanhe e um contraste marcante em roxo ameixa escuro, remetendo diretamente a marcas internacionais de cosméticos de luxo.

---

## 🚀 Funcionalidades e Diferenciais

### 1. 🎨 Design System e Estética Visual
* **Paleta de Cores de Luxo**: Seleção de cores harmoniosas que proporcionam excelente contraste e elegância.
* **Glassmorphism**: Aplicação de efeitos de vidro fosco (`backdrop-filter`) no cabeçalho fixo, gaveta do carrinho e modais.
* **Micro-animações**: Transições suaves e efeitos de hover interativos em cards, botões e ícones sociais.
* **Tipografia Refinada**: Integração com Google Fonts utilizando as fontes **Playfair Display** (títulos elegantes) e **Plus Jakarta Sans** (corpo de texto confortável). A fonte personalizada `Autography` foi preservada para dar um toque artístico à marca.

### 2. 🛒 Sacola de Compras Interativa (Cart Drawer)
* Gaveta lateral deslizante que abre automaticamente ao adicionar itens ou ao clicar no ícone do cabeçalho.
* **Badge Dinâmico**: Contador no cabeçalho com animação de pulso ao adicionar novos produtos.
* **Lógica Completa**: Possibilidade de ajustar quantidades (`+` / `-`), remover itens e acompanhar a atualização do valor do subtotal em tempo real.
* **Persistência**: Salvamento automático na memória local do navegador (`localStorage`), garantindo que o carrinho não se perca ao recarregar a página.
* **Simulação de Compra**: Fluxo de finalização de compra interativo com indicador de processamento e feedback de sucesso.

### 3. 📦 Modal de Detalhes do Produto (Quick View)
* Visualização detalhada ao clicar em qualquer imagem ou título de produto da grade.
* **Abas Interativas**: Alternância dinâmica entre as seções de **"Ingredientes"** e **"Como Usar"**.
* **Controle de Quantidade**: Seleção de múltiplas unidades antes de adicionar à sacola.

### 4. 📱 Navegação e Responsividade
* **Scroll Spy**: Menu com links que ativam visualmente o indicador da seção atual conforme o usuário rola a página.
* **Rolagem Suave (Smooth Scroll)**: Movimentação suave ao clicar nos links de navegação.
* **Menu Hambúrguer**: Menu lateral fluido e responsivo para celulares e tablets.
* **Grid Fluido**: Layout adaptável para resoluções de monitores ultrawide, laptops, tablets e smartphones.

### 5. 🔔 Sistema de Notificações (Toasts)
* Mensagens flutuantes elegantes para sinalizar interações de sucesso (adicionar à sacola, remover item, cadastro na newsletter, confirmação de compra).

---

## 🛠️ Tecnologias Utilizadas

* **HTML5**: Estrutura semântica e acessível.
* **CSS3 (Vanilla)**: Layout em Flexbox e CSS Grid, variáveis nativas (`:root`), transições e efeitos visuais avançados sem frameworks de terceiros.
* **JavaScript (Vanilla)**: Lógica interativa pura e manipulação do DOM.
* **Google Fonts**: Fontes tipográficas *Playfair Display* e *Plus Jakarta Sans*.
* **Font Awesome**: Ícones modernos e elegantes.

---

## 📂 Estrutura de Arquivos

```text
AtividadeCss/
│
├── font/                   # Fontes locais do projeto (ex: Autography)
├── img/                    # Imagens otimizadas do projeto
│
├── index.html              # Estrutura principal da página
├── style.css               # Estilos, variáveis e responsividade
├── main.js                 # Lógica interativa (carrinho, modal, etc.)
└── README.md               # Documentação do projeto
```

---

## 💻 Como Rodar o Projeto Localmente

Como o projeto é construído apenas com tecnologias nativas (HTML, CSS e JS puros), nenhuma instalação de dependências ou build é necessária. 

1. Faça o clone do repositório:
   ```bash
   git clone https://github.com/Jacckllima/AtividadeCss.git
   ```
2. Navegue até a pasta do projeto.
3. Abra o arquivo `index.html` diretamente em qualquer navegador web de sua escolha ou utilize extensões de servidor local (como *Live Server* no VS Code).
