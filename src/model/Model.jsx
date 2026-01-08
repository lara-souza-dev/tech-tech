import style from './Model.module.css'
import yellow from '../img/yellow.png'
import green from '../img/green.png'
import gray from '../img/gray.png'
import blue from '../img/blue.png'
import red from '../img/red.png'

function Model(){
    return(
        <div className={style.model} id="product">
            <div className={style.titleWrapper}>
                <h1>MODELOS PRONTOS</h1>
            </div>
            <p>Sem ideias para o seu teclado? Não se preocupe, separamos alguns modelos criados por outros clientes para servir de inspiração. Dê uma olhada e, depois, mão na massa!</p>
            <div className={style.bento}>
                <div className={style.column1}>
                    <div className={style.yellow}>
                        <img src={yellow} alt="teclado com base branca e teclas amarelas" />
                    </div>
                    <div className={style.green}>
                        <img src={green} alt="teclado com base branca e teclas verdes" />
                    </div>
                    <div className={style.gray}>
                        <img src={gray} alt="teclado com base preta e teclas cinzas" />
                    </div>
                </div>
                <div className={style.column2}>
                    <div className={style.blue}>
                        <img src={blue} alt="teclado com base branca e teclas azuis e brancas" />
                    </div>
                    <div className={style.red}>
                        <img src={red} alt="teclado com base preta e teclas cinzas e vermelhas" />
                    </div>
                </div>
            </div>
        </div>
    )
}

export default Model