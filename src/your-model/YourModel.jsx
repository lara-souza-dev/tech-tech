import style from './YourModel.module.css'
import keyboard from '../img/keyboard.png'

function YourModel(){
    return(
        <div className={style.yourModel}>
            <div className={style.content}>
                <div className={style.titleWrapper}>
                    <h1>SEU MODELO</h1>
                </div>
                <p>Clique no botão abaixo para ser redirecionado para o nosso site de montagem. Fique a vontade para fazer Tech Tech!</p>
                <div className={style.boxWrapper}>
                    <div className={style.boxBack}></div>
                    <div className={style.boxFront}>
                        <p>MONTAR O MEU TECLADO</p>
                    </div>
                </div>
            </div>
            <div className={style.image}>
                <img src={keyboard} alt="contorno das teclas de um teclado" />
            </div>
        </div>
    )
}

export default YourModel