/* Pacheco Modas - funcionalidades da N2 */
document.addEventListener("DOMContentLoaded", () => {
    const sacola = [];
    let produtoSelecionado = null;
    const compraConfirmada = document.querySelector("#compraConfirmada");

    const formatarPreco = (valor) => new Intl.NumberFormat("pt-BR", { style: "currency", currency: "BRL" }).format(valor);
    const atualizarSacola = () => {
        const contador = document.querySelector("#contadorSacola");
        const lista = document.querySelector("#listaSacola");
        const sacolaVazia = document.querySelector("#sacolaVazia");
        const total = document.querySelector("#totalSacola");
        contador.textContent = sacola.length;
        lista.innerHTML = "";

        if (sacola.length === 0) {
            sacolaVazia.hidden = false;
        } else {
            sacolaVazia.hidden = true;
            sacola.forEach((produto) => {
                const item = document.createElement("li");
                item.className = "item-sacola";
                item.innerHTML = `<img src="${produto.imagem}" alt="${produto.nome}"><div><strong>${produto.nome}</strong><span>${formatarPreco(produto.preco)}</span></div>`;
                lista.appendChild(item);
            });
        }
        const valorTotal = sacola.reduce((soma, produto) => soma + produto.preco, 0);
        total.textContent = formatarPreco(valorTotal);
    };

    const lerProduto = (card) => ({ nome: card.dataset.nome, preco: Number(card.dataset.preco), imagem: card.dataset.imagem, descricao: card.dataset.descricao, categoria: card.dataset.categoria });

    document.querySelectorAll(".produto").forEach((card) => {
        card.querySelector(".btn-detalhes").addEventListener("click", () => {
            produtoSelecionado = lerProduto(card);
            document.querySelector("#modalProdutoImagem").src = produtoSelecionado.imagem;
            document.querySelector("#modalProdutoImagem").alt = produtoSelecionado.nome;
            const enquadramentos = {
                vestidos: "center 22%",
                blusas: "center 22%",
                calcas: "center 62%",
                saias: "center 62%",
                calcados: "center bottom",
                conjuntos: "center 22%"
            };
            document.querySelector("#modalProdutoImagem").style.objectPosition = enquadramentos[produtoSelecionado.categoria] || "center center";
            document.querySelector("#modalProdutoCategoria").textContent = produtoSelecionado.categoria;
            document.querySelector("#modalProdutoTitulo").textContent = produtoSelecionado.nome;
            document.querySelector("#modalProdutoDescricao").textContent = produtoSelecionado.descricao;
            document.querySelector("#modalProdutoPreco").textContent = formatarPreco(produtoSelecionado.preco);
        });
        card.querySelector(".btn-sacola").addEventListener("click", () => {
            sacola.push(lerProduto(card));
            compraConfirmada.textContent = "";
            atualizarSacola();
        });
    });

    document.querySelector("#modalAdicionarSacola").addEventListener("click", () => {
        if (produtoSelecionado) {
            sacola.push(produtoSelecionado);
            compraConfirmada.textContent = "";
            atualizarSacola();
        }
    });
    document.querySelector("#limparSacola").addEventListener("click", () => {
        sacola.length = 0;
        compraConfirmada.textContent = "";
        atualizarSacola();
    });

    document.querySelector("#finalizarCompra").addEventListener("click", () => {
        if (sacola.length === 0) {
            compraConfirmada.textContent = "Adicione pelo menos um produto antes de finalizar a compra.";
            compraConfirmada.style.color = "#c92a47";
            return;
        }

        const quantidade = sacola.length;
        const valorTotal = sacola.reduce((soma, produto) => soma + produto.preco, 0);
        sacola.length = 0;
        atualizarSacola();
        compraConfirmada.textContent = `Compra fictícia concluída: ${quantidade} item(ns), total de ${formatarPreco(valorTotal)}. Obrigada por escolher a Pacheco Modas!`;
        compraConfirmada.style.color = "#2f7a50";
    });

    // Navegação com rolagem animada e breve destaque da seção de destino.
    document.querySelectorAll('a[href^="#"]').forEach((link) => {
        link.addEventListener("click", (evento) => {
            const destino = document.querySelector(link.getAttribute("href"));
            if (!destino) return;

            evento.preventDefault();
            const alturaCabecalho = document.querySelector(".site-header").offsetHeight;
            const posicao = destino.getBoundingClientRect().top + window.scrollY - alturaCabecalho - 12;
            window.scrollTo({ top: posicao, behavior: "smooth" });

            window.setTimeout(() => {
                destino.classList.remove("secao-destacada");
                void destino.offsetWidth;
                destino.classList.add("secao-destacada");
            }, 550);
        });
    });

    const form = document.querySelector("#formContato");
    const campos = {
        nome: { input: document.querySelector("#nome"), erro: document.querySelector("#erroNome"), validar: (valor) => /^[A-Za-zÀ-ÿ\s]{3,}$/.test(valor.trim()), mensagem: "Digite seu nome completo (mínimo de 3 letras)." },
        email: { input: document.querySelector("#email"), erro: document.querySelector("#erroEmail"), validar: (valor) => /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(valor.trim()), mensagem: "Informe um e-mail válido." },
        mensagem: { input: document.querySelector("#mensagem"), erro: document.querySelector("#erroMensagem"), validar: (valor) => valor.trim().length >= 15, mensagem: "Escreva uma mensagem com pelo menos 15 caracteres." }
    };
    const validarCampo = (campo) => {
        const ehValido = campo.validar(campo.input.value);
        campo.input.classList.toggle("invalido", !ehValido);
        campo.erro.textContent = ehValido ? "" : campo.mensagem;
        return ehValido;
    };
    Object.values(campos).forEach((campo) => {
        campo.input.addEventListener("input", () => validarCampo(campo));
        campo.input.addEventListener("blur", () => validarCampo(campo));
    });
    form.addEventListener("submit", (evento) => {
        evento.preventDefault();
        const formularioValido = Object.values(campos).every(validarCampo);
        const sucesso = document.querySelector("#sucessoEnvio");
        if (!formularioValido) {
            sucesso.textContent = "Revise os campos destacados antes de enviar.";
            sucesso.style.color = "#c92a47";
            return;
        }
        sucesso.textContent = "Mensagem enviada com sucesso! Em breve entraremos em contato.";
        sucesso.style.color = "#2f7a50";
        form.reset();
        Object.values(campos).forEach((campo) => { campo.input.classList.remove("invalido"); campo.erro.textContent = ""; });
    });
    atualizarSacola();
});

// jQuery: filtro de categorias com efeito de transição.
$(document).ready(function () {
    $(".filtro-btn").on("click", function () {
        const filtro = $(this).data("filtro");
        let encontrados = 0;
        $(".filtro-btn").removeClass("ativo");
        $(this).addClass("ativo");
        $(".produto").each(function () {
            const produto = $(this);
            const exibir = filtro === "todos" || produto.data("categoria") === filtro;
            if (exibir) { encontrados += 1; produto.stop(true, true).fadeIn(250); }
            else { produto.stop(true, true).fadeOut(180); }
        });
        $("#semProdutos").prop("hidden", encontrados !== 0);
    });
});
