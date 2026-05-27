import style from './css/labels.module.css'
import {LabelHTMLAttributes} from 'react'
import { ReactNode } from 'react'

interface labelsProps extends LabelHTMLAttributes<HTMLLabelElement> {
    nomeLabel: string,
    children: ReactNode
}

const labels = ({nomeLabel, children}: labelsProps) => {
    return(
        <>
            <label className={style.labels}>
                {nomeLabel}
                {children}
            </label>
        </>
    )
}

export default labels;