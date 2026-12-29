(() => {
  // Evita duplicar o painel se o script for rodado duas vezes
  const idExistente = document.getElementById("meu-painel-flutuante");
  if (idExistente) idExistente.remove();

  // 1. Cria o container principal do painel
  const painel = document.createElement("div");
  painel.id = "meu-painel-flutuante";
  Object.assign(painel.style, {
    position: "fixed",
    top: "20px",
    right: "20px",
    width: "280px",
    backgroundColor: "#1e1e2e",
    color: "#ffffff",
    fontFamily: "Segoe UI, sans-serif",
    borderRadius: "8px",
    boxShadow: "0 8px 24px rgba(0,0,0,0.5)",
    border: "1px solid #313244",
    zIndex: "999999",
    overflow: "hidden",
    userSelect: "none"
  });

  // 2. Cria a barra de título (cabeçalho arrastável)
  const cabecalho = document.createElement("div");
  Object.assign(cabecalho.style, {
    display: "flex",
    justifyContent: "space-between",
    alignItems: "center",
    padding: "10px 14px",
    backgroundColor: "#181825",
    cursor: "grab",
    borderBottom: "1px solid #313244"
  });

  const titulo = document.createElement("span");
  titulo.innerText = "Meu Hub UI";
  titulo.style.fontWeight = "bold";
  titulo.style.fontSize = "14px";

  // Container dos botões (Minimizar e Fechar)
  const botoesBox = document.createElement("div");
  botoesBox.style.display = "flex";
  botoesBox.style.gap = "8px";

  const estiloBotaoTopo = {
    background: "none",
    border: "none",
    color: "#cdd6f4",
    fontSize: "16px",
    cursor: "pointer",
    padding: "0 4px",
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

  // 3. Cria o corpo/conteúdo do painel
  const conteudo = document.createElement("div");
  Object.assign(conteudo.style, {
    padding: "14px",
    display: "flex",
    flexDirection: "column",
    gap: "10px"
  });

  const texto = document.createElement("p");
  texto.innerText = "Painel carregado com sucesso via script externo!";
  texto.style.margin = "0";
  texto.style.fontSize = "13px";
  texto.style.color = "#a6adc8";

  // Botão de exemplo dentro do painel
  const btnAcao = document.createElement("button");
  btnAcao.innerText = "Executar Ação";
  Object.assign(btnAcao.style, {
    padding: "8px 12px",
    backgroundColor: "#89b4fa",
    color: "#11111b",
    border: "none",
    borderRadius: "6px",
    fontWeight: "bold",
    cursor: "pointer"
  });

  btnAcao.onclick = () => {
    alert("Botão clicado dentro do painel flutuante!");
  };

  conteudo.append(texto, btnAcao);
  painel.append(cabecalho, conteudo);
  document.body.appendChild(painel);

  // --- FUNCIONALIDADES ---

  // Minimizar / Maximizar
  let minimizado = false;
  btnMinimizar.onclick = () => {
    minimizado = !minimizado;
    conteudo.style.display = minimizado ? "none" : "flex";
    cabecalho.style.borderBottom = minimizado ? "none" : "1px solid #313244";
    btnMinimizar.innerText = minimizado ? "+" : "−";
  };

  // Fechar (Remove da tela)
  btnFechar.onclick = () => {
    painel.remove();
  };

  // Sistema de Arrastar (Drag & Drop)
  let arrastando = false, offsetX = 0, offsetY = 0;

  cabecalho.onmousedown = (e) => {
    if (e.target === btnMinimizar || e.target === btnFechar) return;
    arrastando = true;
    cabecalho.style.cursor = "grabbing";
    offsetX = e.clientX - painel.getBoundingClientRect().left;
    offsetY = e.clientY - painel.getBoundingClientRect().top;
  };

  document.onmousemove = (e) => {
    if (!arrastando) return;
    painel.style.left = `${e.clientX - offsetX}px`;
    painel.style.top = `${e.clientY - offsetY}px`;
    painel.style.right = "auto"; // Libera o alinhamento à direita para mover livremente
  };

  document.onmouseup = () => {
    arrastando = false;
    cabecalho.style.cursor = "grab";
  };
})();
