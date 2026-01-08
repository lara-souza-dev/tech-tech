import style from './ClientsSection.module.css'
import { FaStar } from "react-icons/fa6"
import josi from '../img/josi.png'
import bernardo from '../img/bernardo.png'
import elton from '../img/elton.png'
import yumi from '../img/yumi.png'
import dora from '../img/dora.png'

function ClientsSection (){
    return(
        <div className={style.clients} id="clients">
            <div className={style.titleWrapper}>
                <h1>CLIENTES</h1>
            </div>
            <div className={style.carousel}>
                <div className={style.group}>
                    <div className={style.cardImage}>
                        <img src={josi} alt="Mulher jovem branca, com cabelos e olhos castanhos." />
                        <div className={style.cardInfo}>
                            <h2>JOSI</h2>
                            <p>“Foi amor à primeira vista. Quando ele chegou em casa simplesmente não pude acreditar.”</p>
                            <div className={style.rating}>
                                <FaStar className={style.starFilled}/>
                                <FaStar className={style.starFilled}/>
                                <FaStar className={style.starFilled}/>
                                <FaStar className={style.starFilled}/>
                                <FaStar className={style.starFilled}/>
                            </div>
                        </div>
                    </div>
                    <div className={style.cardImage}>
                        <img src={bernardo} alt="imagem aleatoria" />
                        <div className={style.cardInfo}>
                            <h2>BERNARDO</h2>
                            <p>“Estava procurando um teclado fazia muito tempo. Sinto que finalmente meu escritório ficou com a minha cara.”</p>
                            <div className={style.rating}>
                                <FaStar className={style.starFilled}/>
                                <FaStar className={style.starFilled}/>
                                <FaStar className={style.starFilled}/>
                                <FaStar className={style.starFilled}/>
                                <FaStar className={style.starUnfilled}/>
                            </div>
                        </div>
                    </div>
                    <div className={style.cardImage}>
                        <img src={elton} alt="imagem aleatoria" />
                        <div className={style.cardInfo}>
                            <h2>ELTON</h2>
                            <p>“Meu médico recomendou esta marca de teclados para a minha artrite. Muito bom.”</p>
                            <div className={style.rating}>
                                <FaStar className={style.starFilled}/>
                                <FaStar className={style.starFilled}/>
                                <FaStar className={style.starFilled}/>
                                <FaStar className={style.starFilled}/>
                                <FaStar className={style.starFilled}/>
                            </div>
                        </div>
                    </div>
                    <div className={style.cardImage}>
                        <img src={yumi} alt="imagem aleatoria" />
                        <div className={style.cardInfo}>
                            <h2>YUMI</h2>
                            <p>“Só não dou mais estrelas porque vocês não tinham opções de neon.”</p>
                            <div className={style.rating}>
                                <FaStar className={style.starFilled}/>
                                <FaStar className={style.starFilled}/>
                                <FaStar className={style.starFilled}/>
                                <FaStar className={style.starUnfilled}/>
                                <FaStar className={style.starUnfilled}/>
                            </div>
                        </div>
                    </div>
                    <div className={style.cardImage}>
                        <img src={dora} alt="imagem aleatoria" />
                        <div className={style.cardInfo}>
                            <h2>DORA</h2>
                            <p>“Sempre usei o teclado do notebook, mas quando fui na casa da minha namorada e testei seu teclado mecânico eu soube que tinha que comprar um igual para mim.”</p>
                            <div className={style.rating}>
                                <FaStar className={style.starFilled}/>
                                <FaStar className={style.starFilled}/>
                                <FaStar className={style.starFilled}/>
                                <FaStar className={style.starFilled}/>
                                <FaStar className={style.starFilled}/>
                            </div>
                        </div>
                    </div>
                </div>
                <div aria-hidden className={style.group}>
                    <div className={style.cardImage}>
                        <img src={josi} alt="imagem aleatoria" />
                        <div className={style.cardInfo}>
                            <h2>JOSI</h2>
                            <p>“Foi amor à primeira vista. Quando ele chegou em casa simplesmente não pude acreditar.”</p>
                            <div className={style.rating}>
                                <FaStar className={style.starFilled}/>
                                <FaStar className={style.starFilled}/>
                                <FaStar className={style.starFilled}/>
                                <FaStar className={style.starFilled}/>
                                <FaStar className={style.starFilled}/>
                            </div>
                        </div>
                    </div>
                    <div className={style.cardImage}>
                        <img src={bernardo} alt="imagem aleatoria" />
                        <div className={style.cardInfo}>
                            <h2>BERNARDO</h2>
                            <p>“Estava procurando um teclado fazia muito tempo. Sinto que finalmente meu escritório ficou com a minha cara.”</p>
                            <div className={style.rating}>
                                <FaStar className={style.starFilled}/>
                                <FaStar className={style.starFilled}/>
                                <FaStar className={style.starFilled}/>
                                <FaStar className={style.starFilled}/>
                                <FaStar className={style.starUnfilled}/>
                            </div>
                        </div>
                    </div>
                    <div className={style.cardImage}>
                        <img src={elton} alt="imagem aleatoria" />
                        <div className={style.cardInfo}>
                            <h2>ELTON</h2>
                            <p>“Meu médico recomendou esta marca de teclados para a minha artrite. Muito bom.”</p>
                            <div className={style.rating}>
                                <FaStar className={style.starFilled}/>
                                <FaStar className={style.starFilled}/>
                                <FaStar className={style.starFilled}/>
                                <FaStar className={style.starFilled}/>
                                <FaStar className={style.starFilled}/>
                            </div>
                        </div>
                    </div>
                    <div className={style.cardImage}>
                        <img src={yumi} alt="imagem aleatoria" />
                        <div className={style.cardInfo}>
                            <h2>YUMI</h2>
                            <p>“Só não dou mais estrelas porque vocês não tinham opções de neon.”</p>
                            <div className={style.rating}>
                                <FaStar className={style.starFilled}/>
                                <FaStar className={style.starFilled}/>
                                <FaStar className={style.starFilled}/>
                                <FaStar className={style.starUnfilled}/>
                                <FaStar className={style.starUnfilled}/>
                            </div>
                        </div>
                    </div>
                    <div className={style.cardImage}>
                        <img src={dora} alt="imagem aleatoria" />
                        <div className={style.cardInfo}>
                            <h2>DORA</h2>
                            <p>“Sempre usei o teclado do notebook, mas quando fui na casa da minha namorada e testei seu teclado mecânico eu soube que tinha que comprar um igual para mim.”</p>
                            <div className={style.rating}>
                                <FaStar className={style.starFilled}/>
                                <FaStar className={style.starFilled}/>
                                <FaStar className={style.starFilled}/>
                                <FaStar className={style.starFilled}/>
                                <FaStar className={style.starFilled}/>
                            </div>
                        </div>
                    </div>
                </div>
                <div aria-hidden className={style.group}>
                    <div className={style.cardImage}>
                        <img src={josi} alt="imagem aleatoria" />
                        <div className={style.cardInfo}>
                            <h2>JOSI</h2>
                            <p>“Foi amor à primeira vista. Quando ele chegou em casa simplesmente não pude acreditar.”</p>
                            <div className={style.rating}>
                                <FaStar className={style.starFilled}/>
                                <FaStar className={style.starFilled}/>
                                <FaStar className={style.starFilled}/>
                                <FaStar className={style.starFilled}/>
                                <FaStar className={style.starFilled}/>
                            </div>
                        </div>
                    </div>
                    <div className={style.cardImage}>
                        <img src={bernardo} alt="imagem aleatoria" />
                        <div className={style.cardInfo}>
                            <h2>BERNARDO</h2>
                            <p>“Estava procurando um teclado fazia muito tempo. Sinto que finalmente meu escritório ficou com a minha cara.”</p>
                            <div className={style.rating}>
                                <FaStar className={style.starFilled}/>
                                <FaStar className={style.starFilled}/>
                                <FaStar className={style.starFilled}/>
                                <FaStar className={style.starFilled}/>
                                <FaStar className={style.starUnfilled}/>
                            </div>
                        </div>
                    </div>
                    <div className={style.cardImage}>
                        <img src={elton} alt="imagem aleatoria" />
                        <div className={style.cardInfo}>
                            <h2>ELTON</h2>
                            <p>“Meu médico recomendou esta marca de teclados para a minha artrite. Muito bom.”</p>
                            <div className={style.rating}>
                                <FaStar className={style.starFilled}/>
                                <FaStar className={style.starFilled}/>
                                <FaStar className={style.starFilled}/>
                                <FaStar className={style.starFilled}/>
                                <FaStar className={style.starFilled}/>
                            </div>
                        </div>
                    </div>
                    <div className={style.cardImage}>
                        <img src={yumi} alt="imagem aleatoria" />
                        <div className={style.cardInfo}>
                            <h2>YUMI</h2>
                            <p>“Só não dou mais estrelas porque vocês não tinham opções de neon.”</p>
                            <div className={style.rating}>
                                <FaStar className={style.starFilled}/>
                                <FaStar className={style.starFilled}/>
                                <FaStar className={style.starFilled}/>
                                <FaStar className={style.starUnfilled}/>
                                <FaStar className={style.starUnfilled}/>
                            </div>
                        </div>
                    </div>
                    <div className={style.cardImage}>
                        <img src={dora} alt="imagem aleatoria" />
                        <div className={style.cardInfo}>
                            <h2>DORA</h2>
                            <p>“Sempre usei o teclado do notebook, mas quando fui na casa da minha namorada e testei seu teclado mecânico eu soube que tinha que comprar um igual para mim.”</p>
                            <div className={style.rating}>
                                <FaStar className={style.starFilled}/>
                                <FaStar className={style.starFilled}/>
                                <FaStar className={style.starFilled}/>
                                <FaStar className={style.starFilled}/>
                                <FaStar className={style.starFilled}/>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    )
}

export default ClientsSection   