import style from './YourModel.module.css'

function YourModel(){
    return(
        <div className={style.yourModel}>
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
    )
}

export default YourModel