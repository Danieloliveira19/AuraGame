let cart = [];
let currentUser = null;
let currentSlide = 0;

// Validação de CPF precisa conforme regra INUDIL
function validarCPF(cpfRaw) {
    let d = cpfRaw.replace(/\D/g, '').split('').map(Number);
    if (d.length !== 11) return false;
    let soma1 = 0;
    for (let i = 0; i < 9; i++) soma1 += d[i] * (i + 1);
    let b1 = soma1 % 11;
    if (b1 === 10) b1 = 0;
    let soma2 = 0;
    for (let i = 0; i < 9; i++) soma2 += d[i] * (9 - i);
    let b2 = soma2 % 11;
    if (b2 === 10) b2 = 0;
    return (d[9] === b1 && d[10] === b2);
}

// Filtro otimizado para evitar lentidão ao digitar
let filterTimeout;
function filtrar() {
    clearTimeout(filterTimeout);
    filterTimeout = setTimeout(() => {
        const termo = document.getElementById("searchInput").value.toLowerCase();
        const cat = document.getElementById("categoryFilter").value;
        const filtrados = products.filter(p => 
            p.nome.toLowerCase().includes(termo) && (cat === "" || p.categoria === cat)
        );
        renderProducts(filtrados);
    }, 150);
}
const searchInput = document.getElementById("searchInput");

if (searchInput) {
    searchInput.oninput = filtrar;
}

const categoryFilter = document.getElementById("categoryFilter");

if (categoryFilter) {
    categoryFilter.onchange = filtrar;
}

function renderProducts(list) {
    const grid = document.getElementById("productsGrid");
    grid.innerHTML = list.map(p => `
        <div class="product-card" onclick="openProductModal(${p.id})">
            <img src="${p.imagem}" loading="lazy">
            <div class="product-info">
                <h3>${p.nome}</h3>
                <p class="product-price">R$ ${p.preco}</p>
            </div>
        </div>`).join('');
}

function openProductModal(id) {
    const addToCartButton =
    document.getElementById("addToCartButton");

if (addToCartButton) {

    addToCartButton.textContent =
        "Adicionar ao Carrinho";

    addToCartButton.style.backgroundColor = "";

}
    let p = products.find(prod => prod.id === id);
    document.getElementById("modalImage").src = p.imagem;
    document.getElementById("modalName").textContent = p.nome;
    document.getElementById("modalPrice").textContent = `R$ ${p.preco}`;
    document.getElementById("modalDetails").innerHTML = `
        <strong>Vendedor:</strong> ${p.vendedor} <br>
        <strong>Tempo de Uso:</strong> ${p.tempoUso} <br><br>
        ${p.descricao}`;
    window.selectedProduct = p;
    document.getElementById("productModal").classList.remove("hidden");
}

function initCarousel() {
    const featured = products.slice(0, 5);
    document.getElementById("carouselSlides").innerHTML = featured.map(p => `
        <div class="carousel-item" onclick="openProductModal(${p.id})">
            <img src="${p.imagem}">
            <div class="carousel-caption"><h2>${p.nome}</h2><p>Vendedor: ${p.vendedor}</p></div>
        </div>`).join('');
}

function moveCarousel(s) {
    currentSlide = (currentSlide + s + 5) % 5;
    document.getElementById("carouselSlides").style.transform = `translateX(-${currentSlide * 100}%)`;
}

window.toggleAuth = function(t) {

    const loginFields =
        document.getElementById("loginFields");

    const registerFields =
        document.getElementById("registerFields");

    if (!loginFields || !registerFields) return;

    loginFields.classList.toggle(
        "hidden",
        t === "register"
    );

    registerFields.classList.toggle(
        "hidden",
        t === "login"
    );
};

function closeModal(id) { document.getElementById(id).classList.add("hidden"); }
const logoutButton =
    document.getElementById("logoutButton");

if (logoutButton) {

    logoutButton.onclick = () => {

        window.location.href = "/";

    };

}

window.onload = () => {

    const grid =
        document.getElementById("productsGrid");

    if (grid) {

        renderProducts(products);
        initCarousel();

    }
};

function gerarParcelas(total) {

    let options = "";

    for (let i = 1; i <= 12; i++) {

        let valor =
            (total / i).toFixed(2);

        options += `

            <option value="${i}">
                ${i}x de R$ ${valor}
            </option>

        `;
    }

    return options;
}

document.addEventListener("DOMContentLoaded", () => {

    const appScreen = document.getElementById("appScreen");

    if (appScreen && !appScreen.classList.contains("hidden")) {

        renderProducts(products);
        initCarousel();

    }
   const sellButton =
    document.getElementById("sellButton");

if (sellButton) {

    sellButton.addEventListener(
        "click",
        () => {
            window.location.href =
                "/products/create";
        }
    );
const paymentMethod =
    document.getElementById("paymentMethod");

if (paymentMethod) {

    paymentMethod.onchange = function () {

        const metodo = this.value;

        const fields =
            document.getElementById("paymentFields");

        let total = cart.reduce(
            (s, i) => s + i.preco,
            0
        );

        fields.innerHTML = "";
        fields.classList.add("hidden");

        if (metodo === "pix") {

    document.getElementById(
        "cartTotal"
    ).innerHTML = `
        Total:
        <span style="
            text-decoration:line-through;
            color:#94a3b8;
        ">
            R$ ${total.toFixed(2)}
        </span>
        <br>
        R$ ${(total * 0.9).toFixed(2)}
        (10% OFF)
    `;

    fields.classList.remove("hidden");

    fields.innerHTML = `

        <input
            type="text"
            id="cpfPagamento"
            placeholder="CPF"
            maxlength="14"
        >

    `;

    setTimeout(() => {

        const cpf =
            document.getElementById(
                "cpfPagamento"
            );

        if (cpf) {

            cpf.addEventListener(
                "input",
                function () {

                    let valor =
                        this.value.replace(/\D/g, "");

                    valor =
                        valor.substring(0, 11);

                    valor =
                        valor.replace(
                            /(\d{3})(\d)/,
                            "$1.$2"
                        );

                    valor =
                        valor.replace(
                            /(\d{3})(\d)/,
                            "$1.$2"
                        );

                    valor =
                        valor.replace(
                            /(\d{3})(\d{1,2})$/,
                            "$1-$2"
                        );

                    this.value = valor;
                }
            );
        }

    }, 50);
}
        if (
            metodo === "debito" ||
            metodo === "credito"
        ) {

            document.getElementById(
                "cartTotal"
            ).innerHTML =
            `Total: R$ ${total.toFixed(2)}`;

            fields.classList.remove(
                "hidden"
            );

            let html = `

    <input
    type="text"
    id="cpfPagamento"
    placeholder="CPF (000.000.000-00)"
    maxlength="14"
    >

    <input
        type="text"
        id="cardName"
        placeholder="Nome no cartão"
    >

    <input
        type="text"
        id="cardNumber"
        placeholder="0000 0000 0000 0000"
        maxlength="19"
    >

    <div
        style="
            display:flex;
            gap:10px;
        "
    >

        <input
            type="text"
            id="cardDate"
            placeholder="MM/AA"
            maxlength="5"
        >

        <input
            type="text"
            id="cardCVV"
            placeholder="CVV"
            maxlength="3"
        >

    </div>

`;

            if (metodo === "credito") {

                html += `

                    <select id="parcelamento">

                        ${gerarParcelas(total)}

                    </select>

                `;
            }

            fields.innerHTML = html;
            setTimeout(() => {

    const cardNumber =
        document.getElementById("cardNumber");

    const cardDate =
        document.getElementById("cardDate");

    const cardCVV =
        document.getElementById("cardCVV");

    const cpfPagamento =
    document.getElementById("cpfPagamento");

    if (cpfPagamento) {

    cpfPagamento.addEventListener(
        "input",
        function () {

            let valor =
                this.value.replace(/\D/g, "");

            valor = valor.substring(0, 11);

            valor = valor.replace(
                /^(\d{3})(\d)/,
                "$1.$2"
            );

            valor = valor.replace(
                /^(\d{3})\.(\d{3})(\d)/,
                "$1.$2.$3"
            );

            valor = valor.replace(
                /\.(\d{3})(\d)/,
                ".$1-$2"
            );

            this.value = valor;
        }
    );
}

    if (cardNumber) {

        cardNumber.addEventListener(
            "input",
            function () {

                let valor =
                    this.value.replace(/\D/g, "");

                valor =
                    valor.substring(0, 16);

                valor =
                    valor.replace(
                        /(\d{4})(?=\d)/g,
                        "$1 "
                    );

                this.value = valor;
            }
        );
    }

    if (cardDate) {

        cardDate.addEventListener(
            "input",
            function () {

                let valor =
                    this.value.replace(/\D/g, "");

                valor =
                    valor.substring(0, 4);

                if (valor.length > 2) {

                    valor =
                        valor.substring(0, 2)
                        + "/"
                        + valor.substring(2);
                }

                this.value = valor;
            }
        );
    }

    if (cardCVV) {

        cardCVV.addEventListener(
            "input",
            function () {

                this.value =
                    this.value
                        .replace(/\D/g, "")
                        .substring(0, 3);
            }
        );
    }

}, 50);
        }
    };
}
const finishPurchase =
    document.getElementById(
        "finishPurchase"
    );

console.log(
    "BOTAO FINALIZAR:",
    finishPurchase
);

if (finishPurchase) {

    finishPurchase.onclick = () => {

        console.log(
            "CLICOU EM FINALIZAR"
        );

    };
}

if (finishPurchase) {

    finishPurchase.onclick = () => {

        const metodo =
    document.getElementById(
        "paymentMethod"
    )?.value;

        const cpf =
    document.getElementById(
        "cpfPagamento"
    )?.value || "";

if (!metodo) {

    mostrarErro("Selecione uma forma de pagamento.");

    return;
}

if (!validarCPF(cpf)) {

mostrarErro("CPF incorreto.");

    return;
}

if (
    metodo === "debito" ||
    metodo === "credito"
) {

    const nome =
        document.getElementById(
            "cardName"
        )?.value.trim();

    const numero =
        document.getElementById(
            "cardNumber"
        )?.value.replace(/\s/g, "");

    const validade =
        document.getElementById(
            "cardDate"
        )?.value;

    const cvv =
        document.getElementById(
            "cardCVV"
        )?.value;

    if (
        !nome ||
        numero.length !== 16 ||
        validade.length !== 5 ||
        cvv.length !== 3
    ) {

mostrarErro("Preencha corretamente os dados do cartão.");

        return;
    }
}
if (cart.length === 0) {

mostrarErro("Seu carrinho está vazio.");

    return;
}

        cart = [];

        document.getElementById(
            "cartButton"
        ).textContent =
        "Carrinho (0)";

        renderCarrinho();

        closeModal("cartModal");

        const msg =
            document.getElementById(
                "purchaseSuccess"
            );

        msg.classList.remove(
            "hidden"
        );

        setTimeout(() => {

            msg.classList.add(
                "hidden"
            );

        }, 3000);
    };
}
}

const addToCartButton = document.getElementById("addToCartButton");

if (addToCartButton) {

    addToCartButton.onclick = () => {

        if (!window.selectedProduct) return;

        cart.push(window.selectedProduct);

        const cartButton =
            document.getElementById("cartButton");

        if (cartButton) {

            cartButton.textContent =
                `Carrinho (${cart.length})`;
        }

        addToCartButton.textContent =
            "Produto Adicionado ✓";

        addToCartButton.style.backgroundColor =
            "#22c55e";

    };

}
function renderCarrinho() {

    const container =
        document.getElementById("cartItems");

    if (!container) return;

    let total = 0;

    container.innerHTML = "";

    cart.forEach((item, index) => {

        total += Number(item.preco);

        container.innerHTML += `

            <div
                style="
                display:flex;
                justify-content:space-between;
                margin-bottom:10px;
                "
            >

                <span>
                    ${item.nome}
                </span>

                <button
                    onclick="removerItem(${index})"
                    class="btn btn-red"
                >
                    X
                </button>

            </div>

        `;
    });

    document.getElementById("cartTotal")
        .innerHTML =
        `Total: R$ ${total.toFixed(2)}`;
}

window.removerItem = function(index) {

    cart.splice(index, 1);

    document.getElementById("cartButton")
        .textContent =
        `Carrinho (${cart.length})`;

    renderCarrinho();
};
const cartButton =
    document.getElementById("cartButton");

if (cartButton) {

    cartButton.onclick = () => {

        renderCarrinho();

        document
            .getElementById("cartModal")
            .classList.remove("hidden");
    };
}

});

function mostrarErro(mensagem) {

    const erro =
        document.getElementById(
            "purchaseError"
        );

    if (!erro) return;

    erro.textContent =
        mensagem;

    erro.classList.remove(
        "hidden"
    );

    setTimeout(() => {

        erro.classList.add(
            "hidden"
        );

    }, 3000);
}