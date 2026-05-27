const API_URL = 'http://localhost:3001/produtos'

export async function criaProduto(produto: {
    marca:string,
    nome: string
}) {
    try {
        const response = await fetch(API_URL, {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json'
            },
            body: JSON.stringify(produto)
        })

        alert("Produto criado")
        return response

    } catch (error) {
        console.log(error)
    }
}

export async function buscarProduto(id: string) {
    const response = await fetch(`${API_URL}/${id}`)

    try {
        if(!response.ok) 
            alert("Produto não existe")
          
    } catch (error) {
        console.log(error)
    }

    return await response.json()
}

export async function atualizarProduto(id: string, 
    produto: {
        marca: string,
        nome: string
    }
) {
    try {
        if(produto.nome !== '') {
            const responde = await fetch(`${API_URL}/${id}`, {
                method: 'PUT',
                headers: {
                    'Content-Type': 'application/json'
                },

                body: JSON.stringify(produto)
            })

                alert("Produto atualizado")

            return responde

        }
    } catch (error) {
        console.log(error)
    }
}

export async function deletarProduto(id:string) {
    if(id === '') {
        alert('Digite um ID')
        return
    }

    try {
        const response = await fetch(`${API_URL}/${id}`, {
            method: 'DELETE'
        })

        if(response.status === 404) {
            alert("Produto não existe!")
            return
        }

        if(!response.ok) {
            throw new Error("Erro ao deletar um produto")
        }

        alert("Produto deletado")

        return response

    } catch (error) {
        console.log(error)
    }
}