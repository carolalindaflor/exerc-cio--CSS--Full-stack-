document.addEventListener("DOMContentLoaded", () => {

  // 1. MENU MOBILE (Abrir / Fechar no botão hambúrguer)
  const menuBtn = document.getElementById("menuBtn");
  const menu = document.getElementById("menu");

  if (menuBtn && menu) {
    menuBtn.addEventListener("click", (e) => {
      e.stopPropagation(); // Evita conflitos de clique
      menu.classList.toggle("active");
    });
  }

  // Fechar o menu ao clicar em qualquer link da navegação
  const menuLinks = document.querySelectorAll("nav a");
  menuLinks.forEach(link => {
    link.addEventListener("click", () => {
      if (menu) {
        menu.classList.remove("active");
      }
    });
  });

  // 2. MODO ESCURO (Botão da Lua/Sol)
  const darkModeBtn = document.getElementById("darkMode");
  if (darkModeBtn) {
    darkModeBtn.addEventListener("click", () => {
      document.body.classList.toggle("dark-mode");
      const icon = darkModeBtn.querySelector("i");
      if (icon) {
        if (document.body.classList.contains("dark-mode")) {
          icon.classList.remove("fa-moon");
          icon.classList.add("fa-sun");
        } else {
          icon.classList.remove("fa-sun");
          icon.classList.add("fa-moon");
        }
      }
    });
  }

  // 3. AVISO: Apenas para os botões 'Ler mais'
  const botoesLerMais = document.querySelectorAll(".readMore");
  botoesLerMais.forEach(botao => {
    botao.addEventListener("click", () => {
      alert("Artigo em desenvolvimento!");
    });
  });

  // 4. BOTÃO VOLTAR AO TOPO
  const topBtn = document.getElementById("topBtn");
  if (topBtn) {
    window.addEventListener("scroll", () => {
      if (window.scrollY > 300) {
        topBtn.style.display = "block";
      } else {
        topBtn.style.display = "none";
      }
    });

    topBtn.addEventListener("click", () => {
      window.scrollTo({
        top: 0,
        behavior: "smooth"
      });
    });
  }

  // 5. FILTRO DE CATEGORIAS
  const filtros = document.querySelectorAll(".filter");
  const cards = document.querySelectorAll(".card");

  filtros.forEach(filtro => {
    filtro.addEventListener("click", () => {
      filtros.forEach(f => f.classList.remove("active"));
      filtro.classList.add("active");

      const categoriaSelecionada = filtro.getAttribute("data-category");

      cards.forEach(card => {
        const categoriaCard = card.getAttribute("data-category");
        if (categoriaSelecionada === "todos" || categoriaSelecionada === categoriaCard) {
          card.style.display = "block";
        } else {
          card.style.display = "none";
        }
      });
    });
  });

  // 6. PESQUISA EM TEMPO REAL
  const searchInput = document.getElementById("search");
  if (searchInput) {
    searchInput.addEventListener("input", (e) => {
      const termo = e.target.value.toLowerCase();
      cards.forEach(card => {
        const titulo = card.querySelector("h3").innerText.toLowerCase();
        const descricao = card.querySelector("p").innerText.toLowerCase();
        if (titulo.includes(termo) || descricao.includes(termo)) {
          card.style.display = "block";
        } else {
          card.style.display = "none";
        }
      });
    });
  }

});