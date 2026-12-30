(() => {
  // Evita duplicar o painel se o script for chamado novamente
  const idExistente = document.getElementById("meu-painel-flutuante");
  if (idExistente) idExistente.remove();

  // 1. Container principal da janela
  const painel = document.createElement("div");
  painel.id = "meu-painel-flutuante";
  Object.assign(painel.style, {
    position: "fixed",
    top: "20px",
    right: "20px",
    width: "270px",
    backgroundColor: "#1e1e2e",
    color: "#ffffff",
    fontFamily: "Segoe UI, Roboto, sans-serif",
    borderRadius: "10px",
    boxShadow: "0 10px 30px rgba(0,0,0,0.6)",
    border: "1px solid #313244",
    zIndex: "2147483647",
    overflow: "hidden",
    userSelect: "none",
    webkitUserSelect: "none"
  });

  // 2. Barra superior (Área de arraste com o nome do Hub)
  const cabecalho = document.createElement("div");
  Object.assign(cabecalho.style, {
    display: "flex",
    justifyContent: "space-between",
    alignItems: "center",
    padding: "10px 14px",
    backgroundColor: "#181825",
    cursor: "grab",
    borderBottom: "1px solid #313244",
    touchAction: "none" // Impede que a página role no celular ao arrastar o cabeçalho
  });

  const titulo = document.createElement("span");
  titulo.innerText = "Meu Hub UI";
  Object.assign(titulo.style, {
    fontWeight: "bold",
    fontSize: "14px",
    pointerEvents: "none" // Garante que tocar no texto acione o arraste do cabeçalho
  });

  // Botões de Minimizar e Fechar
  const botoesBox = document.createElement("div");
  Object.assign(botoesBox.style, {
    display: "flex",
    gap: "10px",
    alignItems: "center"
  });

  const estiloBotaoTopo = {
    background: "#2a2b3c",
    border: "none",
    color: "#cdd6f4",
    fontSize: "16px",
    fontWeight: "bold",
    cursor: "pointer",
    width: "24px",
    height: "24px",
    borderRadius: "5px",
    display: "flex",
    alignItems: "center",
    justifyContent: "center",
    lineHeight: "1"
  };

  const btnMinimizar = document.createElement("button");
  btnMinimizar.innerText = "−";
  Object.assign(btnMinimizar.style, estiloBotaoTopo);

  const btnFechar = document.createElement("button");
  btnFechar.innerText = "×";
  Object.assign(btnFechar.style, estiloBotaoTopo);

  botoesBox.append(btnMinimizar, btnFechar);
  cabecalho.append(titulo, botoesBox);

  // 3. Corpo / Conteúdo do painel
  const conteudo = document.createElement("div");
  Object.assign(conteudo.style, {
    padding: "14px",
    display: "flex",
    flexDirection: "column",
    gap: "10px"
  });

  const texto = document.createElement("p");
  texto.innerText = "Arraste pela barra superior para mover a janela livremente.";
  Object.assign(texto.style, {
    margin: "0",
    fontSize: "12px",
    color: "#a6adc8",
    lineHeight: "1.4"
  });

  const btnAcao = document.createElement("button");
  btnAcao.innerText = "Executar Ação";
  Object.assign(btnAcao.style, {
    padding: "10px 12px",
    backgroundColor: "#89b4fa",
    color: "#11111b",
    border: "none",
    borderRadius: "6px",
    fontWeight: "bold",
    fontSize: "13px",
    cursor: "pointer"
  });

  btnAcao.onclick = () => {
    alert("Ação executada pelo Hub!");
  };

  conteudo.append(texto, btnAcao);
  painel.append(cabecalho, conteudo);
  document.body.appendChild(painel);

  // ==========================================
  // MINIMIZAR E FECHAR
  // ==========================================
  let minimizado = false;
  btnMinimizar.onclick = (e) => {
    e.stopPropagation();
    minimizado = !minimizado;
    conteudo.style.display = minimizado ? "none" : "flex";
    cabecalho.style.borderBottom = minimizado ? "none" : "1px solid #313244";
    btnMinimizar.innerText = minimizado ? "+" : "−";
  };

  btnFechar.onclick = (e) => {
    e.stopPropagation();
    painel.remove();
  };

  // ==========================================
  // SISTEMA DE ARRASTE (PC + CELULAR)
  // ==========================================
  let arrastando = false;
  let offsetX = 0;
  let offsetY = 0;

  function iniciarArrasto(clientX, clientY, target) {
    // Ignora se o toque/clique foi nos botões de minimizar ou fechar
    if (target === btnMinimizar || target === btnFechar) return;

    arrastando = true;
    cabecalho.style.cursor = "grabbing";

    const rect = painel.getBoundingClientRect();
    offsetX = clientX - rect.left;
    offsetY = clientY - rect.top;

    // Converte 'right' para 'left' no primeiro movimento para evitar saltos
    painel.style.left = `${rect.left}px`;
    painel.style.top = `${rect.top}px`;
    painel.style.right = "auto";
  }

  function moverJanela(clientX, clientY) {
    if (!arrastando) return;

    let novoX = clientX - offsetX;
    let novoY = clientY - offsetY;

    // Trava para a janela não sair para fora das bordas da tela
    const maxX = window.innerWidth - painel.offsetWidth;
    const maxY = window.innerHeight - painel.offsetHeight;

    novoX = Math.max(0, Math.min(novoX, maxX));
    novoY = Math.max(0, Math.min(novoY, maxY));

    painel.style.left = `${novoX}px`;
    painel.style.top = `${novoY}px`;
  }

  function pararArrasto() {
    if (!arrastando) return;
    arrastando = false;
    cabecalho.style.cursor = "grab";
  }

  // --- Eventos de Mouse (PC) ---
  cabecalho.addEventListener("mousedown", (e) => {
    if (e.button !== 0) return; // Apenas botão esquerdo do mouse
    iniciarArrasto(e.clientX, e.clientY, e.target);
  });

  window.addEventListener("mousemove", (e) => {
    moverJanela(e.clientX, e.clientY);
  });

  window.addEventListener("mouseup", pararArrasto);

  // --- Eventos de Toque (Celular / Tablet) ---
  cabecalho.addEventListener("touchstart", (e) => {
    if (e.touches.length > 1) return;
    const toque = e.touches[0];
    iniciarArrasto(toque.clientX, toque.clientY, e.target);
  }, { passive: true });

  window.addEventListener("touchmove", (e) => {
    if (!arrastando) return;
    // Evita que a tela do navegador role enquanto arrasta o painel
    if (e.cancelable) e.preventDefault();
    const toque = e.touches[0];
    moverJanela(toque.clientX, toque.clientY);
  }, { passive: false });

  window.addEventListener("touchend", pararArrasto);
  window.addEventListener("touchcancel", pararArrasto);
})();
