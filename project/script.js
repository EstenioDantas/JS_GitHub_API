const searchName = document.getElementById('username-input')
const buttonEnviar = document.getElementById('search-btn')

const resultName = document.getElementById('name')
const resultBio = document.getElementById('bio')
const resultAvatar = document.getElementById('avatar')



buttonEnviar.addEventListener('click', async () => {

    const usuario = searchName.value.toLowerCase()


    if (usuario === '') {
        (alert('Digite um Usuário'))
        return
    }


    try {


        const resposta = await fetch(`https://api.github.com/users/${usuario}`)
        const dados = await resposta.json()

        if (dados.message === "Not found") {
            window.alert('Digite um Usuário Válido')
            return
        }

        console.log(dados)

        resultName.innerText = dados.name
        resultBio.innerText = dados.bio
        resultAvatar.src = dados.avatar_url

        document.getElementById('profile-container').style.display = 'block'


    } catch (erro) {

        console.log('Deu Ruim !!!: ' + erro)

    }





})
