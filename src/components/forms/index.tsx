import style from './css/form.module.css'
import InputForms from "../inputs"
import Label from '../labels'
import { HtmlHTMLAttributes, useState } from 'react'
import { atualizarProduto, buscarProduto, criaProduto, deletarProduto } from '../../services/produtoService'



const Form = () => {

    const [form, setForm] = useState({
        id: '',
        marca: '',
        nome: ''
    })

    const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
        setForm({
            ...form,
            [e.target.name]: e.target.value
        })
    }

    const resetForm = () => {
         setForm({
            id: '',
            marca: '',
            nome: ''
        })
    }
       
    const handlerBuscarProduto = async (event: React.FormEvent) => {
        try {
            event.preventDefault();

            const produto = await buscarProduto(form.id)

            console.log(produto)

            setForm({
                id: String(produto.id),
                marca: produto.marca,
                nome: produto.nome
            })

            if (!produto) {
                alert("Produto não existe")
            }

        } catch (error) {
            console.log(error)
            alert("Erro ao carregar produto!")
        }
    }

    const handleCadastra = async () => {
        const {id, ...produto} = form
        
        await criaProduto(produto)

        resetForm()
    }

    const handleDelete = async () => {
        await deletarProduto(form.id)
    }

    const handleAtualiza = async () => {
        const {id, ...produto} = form

        await atualizarProduto(id, produto)
        resetForm()
    }


    return(
     
        <div className={style.formMain}>
                <form>

                    <Label nomeLabel='ID'>
                         <InputForms
                            type='text'
                            nome= 'id'
                            value={form.id}
                            placeholder='ID do produto'
                            onChange={handleChange}
                        />
                    </Label>

                    <Label nomeLabel="Nome">

                        <InputForms
                            type='text'
                            nome="nome"
                            value={form.nome}
                            placeholder="Nome do produto"
                            onChange={handleChange}
                        />
                    </Label>

                    <Label nomeLabel="Marca">
                        <InputForms 
                            type="text"
                            nome="marca"
                            value={form.marca}
                            placeholder="Nome da marca"
                            onChange={handleChange}
                        />
                    </Label>

                    <div>
                        <button onClick={handleCadastra}> Cadastra </button>
                        <button onClick={handleAtualiza}> Atualizar</button>
                        <button onClick={handleDelete}>Deletar</button>
                        <button onClick={handlerBuscarProduto}>Buscar</button>
                    </div>
            </form>
        </div>
    )
}

export default Form;