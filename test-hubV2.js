(() => {
  const idExistente = document.getElementById("meu-painel-flutuante");
  if (idExistente) idExistente.remove();

  // 1. Container principal
  const painel = document.createElement("div");
  painel.id = "meu-painel-flutuante";
  Object.assign(painel.style, {
    position: "fixed",
    top: "60px",
    left: "20px",
    width: "260px",
    backgroundColor: "#1e1e2e",
    color: "#ffffff",
    fontFamily: "sans-serif",
    borderRadius: "10px",
    boxShadow: "0 10px 30px rgba(0,0,0,0.6)",
    border: "1px solid #313244",
    zIndex: "2147483647",
    overflow: "hidden",
    userSelect: "none",
    webkitUserSelect: "none"
  });

  // 2. Barra superior (Área de arraste)
  const cabecalho = document.createElement("div");
  Object.assign(cabecalho.style, {
    display: "flex",
    justifyContent: "space-between",
    alignItems: "center",
    padding: "12px 14px",
    backgroundColor: "#181825",
    cursor: "grab",
    borderBottom: "1px solid #313244",
    touchAction: "none" // Obrigatório para Pointer Events funcionarem no celular
  });

  const titulo = document.createElement("span");
  titulo.innerText = "Meu Hub UI v2";
  Object.assign(titulo.style, {
    fontWeight: "bold",
    fontSize: "14px",
    pointerEvents: "none"
  });

  const botoesBox = document.createElement("div");
  Object.assign(botoesBox.style, {
    display: "flex",
    gap: "10px"
  });

  const estiloBotaoTopo = {
    background: "#2a2b3c",
    border: "none",
    color: "#cdd6f4",
    fontSize: "16px",
    fontWeight: "bold",
    cursor: "pointer",
    width: "28px",
    height: "28px",
    borderRadius: "6px",
    display: "flex",
    alignItems: "center",
    justifyContent: "center"
  };

  const btnMinimizar = document.createElement("button");
  btnMinimizar.innerText = "−";
  Object.assign(btnMinimizar.style, estiloBotaoTopo);

  const btnFechar = document.createElement("button");
  btnFechar.innerText = "×";
  Object.assign(btnFechar.style, estiloBotaoTopo);

  botoesBox.append(btnMinimizar, btnFechar);
  cabecalho.append(titulo, botoesBox);

  // 3. Corpo do painel
  const conteudo = document.createElement("div");
  Object.assign(conteudo.style, {
    padding: "14px",
    display: "flex",
    flexDirection: "column",
    gap: "10px"
  });

  const texto = document.createElement("p");
  texto.innerText = "Arraste aqui pela barra superior para mover.";
  Object.assign(texto.style, {
    margin: "0",
    fontSize: "12px",
    color: "#a6adc8"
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
    cursor: "pointer"
  });

  btnAcao.onclick = () => alert("Ação executada!");

  conteudo.append(texto, btnAcao);
  painel.append(cabecalho, conteudo);
  document.body.appendChild(painel);

  // Minimizar e Fechar
  let minimizado = false;
  btnMinimizar.onpointerdown = (e) => e.stopPropagation();
  btnMinimizar.onclick = () => {
    minimizado = !minimizado;
    conteudo.style.display = minimizado ? "none" : "flex";
    cabecalho.style.borderBottom = minimizado ? "none" : "1px solid #313244";
    btnMinimizar.innerText = minimizado ? "+" : "−";
  };

  btnFechar.onpointerdown = (e) => e.stopPropagation();
  btnFechar.onclick = () => painel.remove();

  // ==========================================
  // SISTEMA DE ARRASTE UNIFICADO (POINTER EVENTS)
  // ==========================================
  let arrastando = false;
  let offsetX = 0;
  let offsetY = 0;

  cabecalho.addEventListener("pointerdown", (e) => {
    if (e.target === btnMinimizar || e.target === btnFechar) return;
    
    arrastando = true;
    cabecalho.style.cursor = "grabbing";
    // Prende o dedo/mouse ao cabeçalho mesmo se deslizar rápido para fora dele
    cabecalho.setPointerCapture(e.pointerId);

    const rect = painel.getBoundingClientRect();
    offsetX = e.clientX - rect.left;
    offsetY = e.clientY - rect.top;
  });

  cabecalho.addEventListener("pointermove", (e) => {
    if (!arrastando) return;

    let novoX = e.clientX - offsetX;
    let novoY = e.clientY - offsetY;

    const maxX = window.innerWidth - painel.offsetWidth;
    const maxY = window.innerHeight - painel.offsetHeight;

    novoX = Math.max(0, Math.min(novoX, maxX));
    novoY = Math.max(0, Math.min(novoY, maxY));

    painel.style.left = `${novoX}px`;
    painel.style.top = `${novoY}px`;
  });

  const finalizarArrasto = (e) => {
    if (!arrastando) return;
    arrastando = false;
    cabecalho.style.cursor = "grab";
    if (cabecalho.hasPointerCapture(e.pointerId)) {
      cabecalho.releasePointerCapture(e.pointerId);
    }
  };

  cabecalho.addEventListener("pointerup", finalizarArrasto);
  cabecalho.addEventListener("pointercancel", finalizarArrasto);
})();


