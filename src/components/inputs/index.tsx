import style from './css/input.module.css'
import { InputHTMLAttributes } from "react"

interface inputProps extends InputHTMLAttributes<HTMLInputElement> {
    nome: string,
}


const inputForms = ({nome,  ...rest}: inputProps)  => {
    return(
        <>
            <input 
                className={style.inputs}
                name={nome}
                {...rest}
            />
        </>
    )
}

export default inputForms