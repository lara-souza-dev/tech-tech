import style from './BenefitsSection.module.css';

function BenefitsSection(){
    return(
        <div className={style.benefits} id="benefits">
            <div className={style.titleWrapper}>
                <h1>BENEFÍCIOS</h1>
            </div>
            <div className={style.cards}>
                <div className={style.card}>
                    <h2>PERSONALIDADE</h2>
                    <p>Você monta o seu teclado do seu jeito: quase como um hambúrguer (o nosso produto é a prova de mordidas).</p>
                     <br/>
                    <p>Tem algo mais pessoal do que isso?</p>
                </div>
                <div className={style.card}>
                    <h2>QUALIDADE</h2>
                    <p>O teclado chega na sua casa com uma garantia de 2 anos, mas raramente precisa, viu?</p>
                     <br/>
                    <p>Todas as peças são dos melhores materiais, têm nosso selo de qualidade!</p>
                </div>
                <div className={style.card}>
                    <h2>DURABILIDADE</h2>
                    <p>O nosso teclado é feito para o dia a dia. </p>
                    <br/>
                    <p>Programe códigos, escreva livros, jogue quantos jogos quiser: seu novo melhor amigo te acompanhará por tudo isso. </p>
                </div>
            </div>
        </div>
    )
}

export default BenefitsSection