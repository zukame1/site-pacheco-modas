/* ==========================================================================
   Pacheco Modas - script.js (N2)
   Funcionalidades em JavaScript puro:
   1. Sacola de compras (salva no navegador e compartilhada entre as páginas)
   2. Modal de detalhes do produto
   3. Validação do formulário de contato
   4. Rolagem suave com destaque da seção de destino
   Funcionalidades com jQuery / plug-ins:
   5. Filtro de produtos com efeito de transição (jQuery)
   6. Máscara do campo de telefone (plug-in jQuery Mask)
   ========================================================================== */

/* ---------- Utilidades ---------- */
const CHAVE_SACOLA = "pachecoModasSacola";

// Formata um número como moeda brasileira (ex.: R$ 129,90).
const formatarPreco = (valor) =>
    new Intl.NumberFormat("pt-BR", { style: "currency", currency: "BRL" }).format(valor);

// Lê a sacola salva. Se não houver nada (ou o navegador bloquear), devolve lista vazia.
function carregarSacola() {
    try {
        return JSON.parse(localStorage.getItem(CHAVE_SACOLA)) || [];
    } catch (erro) {
        return [];
    }
}

// Salva a sacola para que ela continue ao trocar de página.
function salvarSacola(sacola) {
    try {
        localStorage.setItem(CHAVE_SACOLA, JSON.stringify(sacola));
    } catch (erro) {
        /* Sem armazenamento: a sacola vale apenas para a página atual. */
    }
}

document.addEventListener("DOMContentLoaded", () => {
    // Prefixo dos caminhos: "" na raiz (index.html) e "../" dentro de /pages.
    const base = document.querySelector('link[href$="css/style.css"]').getAttribute("href").replace("css/style.css", "");
    let sacola = carregarSacola();
    let produtoSelecionado = null;
    const compraConfirmada = document.querySelector("#compraConfirmada");

    // Posição da foto conforme a categoria, para não cortar a peça no modal.
    const enquadramentos = {
        vestidos: "center 22%",
        blusas: "center 22%",
        calcas: "center 62%",
        saias: "center 62%",
        calcados: "center bottom",
        conjuntos: "center 22%"
    };

    /* ---------- 1. Sacola de compras ---------- */
    const calcularTotal = () => sacola.reduce((soma, produto) => soma + produto.preco, 0);

    // Redesenha contador, lista e total sempre que a sacola muda.
    const atualizarSacola = () => {
        const lista = document.querySelector("#listaSacola");
        const sacolaVazia = document.querySelector("#sacolaVazia");
        document.querySelector("#contadorSacola").textContent = sacola.length;
        lista.innerHTML = "";
        sacolaVazia.hidden = sacola.length > 0;

        sacola.forEach((produto, indice) => {
            const item = document.createElement("li");
            item.className = "item-sacola";

            const foto = document.createElement("img");
            foto.src = base + produto.imagem;
            foto.alt = produto.nome;

            const texto = document.createElement("div");
            const nome = document.createElement("strong");
            nome.textContent = produto.nome;
            const preco = document.createElement("span");
            preco.textContent = formatarPreco(produto.preco);
            texto.append(nome, preco);

            const remover = document.createElement("button");
            remover.type = "button";
            remover.className = "btn-remover";
            remover.setAttribute("aria-label", "Remover " + produto.nome);
            remover.innerHTML = '<i class="bi bi-trash" aria-hidden="true"></i>';
            remover.addEventListener("click", () => {
                sacola.splice(indice, 1);
                salvarSacola(sacola);
                atualizarSacola();
            });

            item.append(foto, texto, remover);
            lista.appendChild(item);
        });
        document.querySelector("#totalSacola").textContent = formatarPreco(calcularTotal());
    };

    // Monta um objeto de produto a partir dos atributos data-* do card.
    const lerProduto = (card) => ({
        nome: card.dataset.nome,
        preco: Number(card.dataset.preco),
        // Guarda o caminho sempre a partir da raiz (img/...), para valer em qualquer página.
        imagem: card.dataset.imagem.replace(/^(\.\.\/)+/, ""),
        descricao: card.dataset.descricao,
        categoria: card.dataset.categoria
    });

    const adicionarNaSacola = (produto) => {
        sacola.push(produto);
        salvarSacola(sacola);
        compraConfirmada.textContent = "";
        atualizarSacola();
    };

    /* ---------- 2. Botões dos produtos (delegação de eventos) ---------- */
    document.addEventListener("click", (evento) => {
        const botaoSacola = evento.target.closest(".btn-sacola");
        const botaoDetalhes = evento.target.closest(".btn-detalhes");

        if (botaoSacola) {
            adicionarNaSacola(lerProduto(botaoSacola.closest(".produto")));
        }

        if (botaoDetalhes) {
            // Preenche o modal do Bootstrap com os dados do produto clicado.
            produtoSelecionado = lerProduto(botaoDetalhes.closest(".produto"));
            const imagem = document.querySelector("#modalProdutoImagem");
            imagem.src = base + produtoSelecionado.imagem;
            imagem.alt = produtoSelecionado.nome;
            imagem.style.objectPosition = enquadramentos[produtoSelecionado.categoria] || "center center";
            document.querySelector("#modalProdutoCategoria").textContent = produtoSelecionado.categoria;
            document.querySelector("#modalProdutoTitulo").textContent = produtoSelecionado.nome;
            document.querySelector("#modalProdutoDescricao").textContent = produtoSelecionado.descricao;
            document.querySelector("#modalProdutoPreco").textContent = formatarPreco(produtoSelecionado.preco);
        }
    });

    document.querySelector("#modalAdicionarSacola").addEventListener("click", () => {
        if (produtoSelecionado) adicionarNaSacola(produtoSelecionado);
    });

    document.querySelector("#limparSacola").addEventListener("click", () => {
        sacola = [];
        salvarSacola(sacola);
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
        const valorTotal = calcularTotal();
        sacola = [];
        salvarSacola(sacola);
        atualizarSacola();
        compraConfirmada.textContent = `Compra fictícia concluída: ${quantidade} item(ns), total de ${formatarPreco(valorTotal)}. Obrigada por escolher a Pacheco Modas!`;
        compraConfirmada.style.color = "#2f7a50";
    });

    // Se a sacola mudar em outra aba, esta página acompanha.
    window.addEventListener("storage", (evento) => {
        if (evento.key === CHAVE_SACOLA) {
            sacola = carregarSacola();
            atualizarSacola();
        }
    });

    atualizarSacola();

    /* ---------- 4. Rolagem suave com destaque (links internos #) ---------- */
    document.querySelectorAll('a[href^="#"]').forEach((link) => {
        link.addEventListener("click", (evento) => {
            const alvo = link.getAttribute("href");
            if (alvo.length < 2) return;
            const destino = document.querySelector(alvo);
            if (!destino) return;

            evento.preventDefault();
            const alturaCabecalho = document.querySelector(".site-header").offsetHeight;
            const posicao = destino.getBoundingClientRect().top + window.scrollY - alturaCabecalho - 12;
            window.scrollTo({ top: posicao, behavior: "smooth" });

            // Reinicia a animação de destaque da seção.
            window.setTimeout(() => {
                destino.classList.remove("secao-destacada");
                void destino.offsetWidth;
                destino.classList.add("secao-destacada");
            }, 550);
        });
    });

    /* ---------- 3. Validação do formulário de contato ---------- */
    const form = document.querySelector("#formContato");
    if (form) {
        // Cada campo tem sua regra de validação e sua mensagem de erro.
        const campos = {
            nome: {
                input: document.querySelector("#nome"),
                erro: document.querySelector("#erroNome"),
                validar: (valor) => /^[A-Za-zÀ-ÿ\s]{3,}$/.test(valor.trim()),
                mensagem: "Digite seu nome completo (mínimo de 3 letras)."
            },
            email: {
                input: document.querySelector("#email"),
                erro: document.querySelector("#erroEmail"),
                validar: (valor) => /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(valor.trim()),
                mensagem: "Informe um e-mail válido."
            },
            telefone: {
                input: document.querySelector("#telefone"),
                erro: document.querySelector("#erroTelefone"),
                // Opcional: vazio é aceito; se preenchido, precisa de DDD + 8 ou 9 dígitos.
                validar: (valor) => {
                    const digitos = valor.replace(/\D/g, "");
                    return digitos.length === 0 || digitos.length === 10 || digitos.length === 11;
                },
                mensagem: "Informe o telefone com DDD, por exemplo (62) 99999-9999."
            },
            mensagem: {
                input: document.querySelector("#mensagem"),
                erro: document.querySelector("#erroMensagem"),
                validar: (valor) => valor.trim().length >= 15,
                mensagem: "Escreva uma mensagem com pelo menos 15 caracteres."
            }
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
            // map() valida todos os campos (every pararia no primeiro erro).
            const formularioValido = Object.values(campos).map(validarCampo).every(Boolean);
            const sucesso = document.querySelector("#sucessoEnvio");

            if (!formularioValido) {
                sucesso.textContent = "Revise os campos destacados antes de enviar.";
                sucesso.style.color = "#c92a47";
                return;
            }
            sucesso.textContent = "Mensagem enviada com sucesso! Em breve entraremos em contato.";
            sucesso.style.color = "#2f7a50";
            form.reset();
            Object.values(campos).forEach((campo) => {
                campo.input.classList.remove("invalido");
                campo.erro.textContent = "";
            });
        });
    }
});

/* ---------- jQuery ---------- */
$(document).ready(function () {
    // 5. Filtro de categorias com efeito de transição (fade).
    $(".filtro-btn").on("click", function () {
        const filtro = $(this).data("filtro");
        let encontrados = 0;

        $(".filtro-btn").removeClass("ativo").attr("aria-pressed", "false");
        $(this).addClass("ativo").attr("aria-pressed", "true");

        $(".produto").each(function () {
            const coluna = $(this).closest(".col");
            const exibir = filtro === "todos" || $(this).data("categoria") === filtro;
            if (exibir) {
                encontrados += 1;
                coluna.stop(true, true).fadeIn(250);
            } else {
                coluna.stop(true, true).fadeOut(180);
            }
        });
        $("#semProdutos").prop("hidden", encontrados !== 0);
    });

    // 6. Plug-in jQuery Mask: (00) 0000-0000 ou (00) 00000-0000 conforme a digitação.
    if ($.fn.mask && $("#telefone").length) {
        const mascaraTelefone = function (valor) {
            return valor.replace(/\D/g, "").length === 11 ? "(00) 00000-0000" : "(00) 0000-00009";
        };
        $("#telefone").mask(mascaraTelefone, {
            onKeyPress: function (valor, evento, campo, opcoes) {
                campo.mask(mascaraTelefone.apply({}, arguments), opcoes);
            }
        });
    }
});
