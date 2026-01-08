import style from './FinalCall.module.css'
import { Link } from 'react-router-dom'

function FinalCall (){
    return(
        <div className={style.finalCall}>
            <div className={style.boxWrapperText}>
                <div className={style.boxBackText}></div>
                <div className={style.boxFrontText}>
                    <p>Você nunca vai achar um teclado mais parecido com você em outro lugar.</p>
                    <br/>
                    <p>Continue fazendo “tec tec” com a Tech Tech.</p>
                </div>
            </div>
            <Link to={"/productpage"}>
                <div className={style.boxWrapperWant}>
                    <div className={style.boxBackWant}></div>
                    <div className={style.boxFrontWant}>
                        <p>QUERO ADQUIRIR O MEU!</p>
                    </div>
                </div>
            </Link>
        </div>
    )
}

export default FinalCall