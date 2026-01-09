import { Swiper, SwiperSlide } from 'swiper/react'
import 'swiper/css'
import 'swiper/css/navigation'
import { Navigation } from 'swiper/modules'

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
                <Swiper
                    spaceBetween={30}
                    loop={true}
                    pagination={{
                        clickable:true,
                    }}
                    navigation={true}
                    modules={[ Navigation]}
                    className={style.mySwiper}
                    breakpoints={{
                        0: {
                            slidesPerView: 1,
                        },
                        580: {
                            slidesPerView: 2,
                        },
                        1222: {
                            slidesPerView: 3,
                        },
                    }}
                >
                    <SwiperSlide className={style.swiperSlide}>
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
                    </SwiperSlide>
                    <SwiperSlide className={style.swiperSlide}>
                        <div className={style.cardImage}>
                            <img src={bernardo} alt="homem jovem negro, com cabelo e olhos castanhos" />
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
                    </SwiperSlide>
                    <SwiperSlide className={style.swiperSlide}>
                        <div className={style.cardImage}>
                            <img src={elton} alt="homem idoso calvo com cabelos brancos" />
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
                    </SwiperSlide>
                    <SwiperSlide className={style.swiperSlide}>
                        <div className={style.cardImage}>
                            <img src={yumi} alt="mulher asiática, com cabelo e olhos escuros" />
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
                    </SwiperSlide>
                    <SwiperSlide className={style.swiperSlide}>
                        <div className={style.cardImage}>
                            <img src={dora} alt="mulher jovem, com olhos e cabelos castanhos" />
                            <div className={style.cardInfo}>
                                <h2>DORA</h2>
                                <p>“Quando fui na casa da minha namorada e testei seu Tech Tech eu soube que tinha que comprar um igual para mim.”</p>
                                <div className={style.rating}>
                                    <FaStar className={style.starFilled}/>
                                    <FaStar className={style.starFilled}/>
                                    <FaStar className={style.starFilled}/>
                                    <FaStar className={style.starFilled}/>
                                    <FaStar className={style.starFilled}/>
                                </div>
                            </div>
                        </div>
                    </SwiperSlide>
                </Swiper>
            </div>
        </div>
    )
}

export default ClientsSection   