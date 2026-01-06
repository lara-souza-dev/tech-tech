import style from './Model.module.css'

function Model(){
    return(
        <div className={style.model}>
            <div className={style.titleWrapper}>
                <h1>MODELOS PRONTOS</h1>
            </div>
            <p>Sem ideias para o seu teclado? Não se preocupe, separamos alguns modelos criados por outros clientes para servir de inspiração. Dê uma olhada e, depois, mão na massa!</p>
            <div className={style.display}>
                <div className={style.yellow}></div>
                <div className={style.green}></div>
                <div className={style.blue}></div>
                <div className={style.grey}></div>
                <div className={style.red}></div>
            </div>
        </div>
    )
}

export default Model