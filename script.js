async function buscarCEP () {
    //TODA FUNÇÃO QUE ACESSA A API POSSUI:
    //endereço
    //try e catch
    //um await da resposta do acesso
    const cep = document.querySelector('#cep').value;
    const url = `https://viacep.com.br/ws/${cep}/json/`;
    try {
        const resposta = await fetch(url);
        const dados = await resposta.json();

        if(dados.erro){
            alert('CEP não encontrado');
        }else{
            document.querySelector('#logradouro').innerText = dados.logradouro;
            document.querySelector('#bairro').innerText = dados.bairro;
            document.querySelector('#cidade').innerText = dados.localidade;

            document.querySelector('#resultado').style.display = 'block';   
        }
    } catch (erro) {
        console.error("Erro na requisição:", erro);
        alert('Erro na requisição, confira a URL');
    }
}

document.querySelector('#btn-buscar').addEventListener('click', buscarCEP);