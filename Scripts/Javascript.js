function success(mensagem) {
    const Toast = Swal.mixin({
        toast: true,
        position: "top-end",
        showConfirmButton: false,
        timer: 3000,
        timerProgressBar: true,
        didOpen: (toast) => {
            toast.onmouseenter = Swal.stopTimer;
            toast.onmouseleave = Swal.resumeTimer;
        }
    });
    Toast.fire({
        icon: "success",
        title: mensagem
    });
}

function erro(mensagem) {
    const Toast = Swal.mixin({
        toast: true,
        position: "top-end",
        showConfirmButton: false,
        timer: 5000,
        timerProgressBar: true,
        didOpen: (toast) => {
            toast.onmouseenter = Swal.stopTimer;
            toast.onmouseleave = Swal.resumeTimer;
        }
    });
    Toast.fire({
        icon: "error",
        title: mensagem
    });
}
        
const doar_dinheiro = document.getElementById("doar_dinheiro");
const doar_item = document.getElementById("doar_item");
const QrCode = document.getElementById('qrcode');


function doarDin() {
    doar_dinheiro.style.display = 'block';
    QrCode.style.display = 'block'; 
    doar_item.style.display = 'none';
}

function doarItem() {
    doar_item.style.display = 'block';
    doar_dinheiro.style.display = 'none';
    QrCode.style.display = 'none';
}
function dinheiro() {
    doarDin();
}

function item() {
    doarItem();
}


const maxvalue = document.getElementById("valor_input");

maxvalue.addEventListener("input", () => {
    if (maxvalue.value.length > 5) {
        maxvalue.value = maxvalue.value.slice(0, 5);
    }
});


function Doacao(el) {
    $btn = $(el);

    let descricao = $btn.data('nome');
    let preco = $btn.data('preco');
    let valorTotal;

    var valorDoacao = parseFloat(document.getElementById("valor_input").value.replace('R$ ', '').replace(',','.'));

    if (preco == null) {
        valorTotal = valorDoacao;   
    }
    else {
        valorTotal = preco;
    }

    if (valorTotal > 0) {
        document.getElementById("qrcode").innerHTML = "";

        let px = new Pix('pix@lardeidosos.example', descricao, 'LAR DE IDOSOS', 'CIDADE EXEMPLO', '***', valorTotal);

        new QRCode(
            document.getElementById("qrcode"), px.getPayload()
        );
        success('Pix de R$' + (valorTotal) + ' gerado com sucesso. verifique-o abaixo!')
    }
    else {
        erro("Valor inválido.")
    }
}