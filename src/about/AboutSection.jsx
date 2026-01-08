import style from './AboutSection.module.css'
import { Link } from 'react-router-dom';
import { IoIosLink } from "react-icons/io";
import { AiOutlinePercentage } from "react-icons/ai";
import { TbCircuitSwitchOpen } from "react-icons/tb";
import { IoColorPalette } from "react-icons/io5";
import { SiAutohotkey } from "react-icons/si";
import { FaKeyboard } from "react-icons/fa";


function AboutSection(){
    return(
        <div className={style.about} id="about">
            <div className={style.text}>
                <div className={style.titleWrapper}>
                    <h1>SOBRE O PRODUTO</h1>
                </div>
                <p> VOCÊ que manda no NOSSO produto! Temos as mais variadas peças que podem constituir um teclado mecânico, tudo para que você possa montar o dos seus sonhos.</p>
                <br/>
                <p>Escolha a base, switches, keycaps e outros acessórios que desejar: a sua imaginação é o limite.</p>
                <br/>
                <p>Ah, e não precisa ser um expert em teclados para montar o seu não. Aqui na Tech Tech, prezamos pela acessibilidade do nosso produto. Não se preocupe, cada passo ficará bem explicadinho ;).</p>
                <br/>
                <p>Vamos fazer tech tech do seu jeito?</p>
                <Link to={"/productpage"}>
                    <div className={style.boxWrapper}>
                        <div className={style.boxBack}></div>
                        <div className={style.boxFront}>
                            <p>QUERO AGORA!</p>
                        </div>
                    </div>
                </Link>
            </div>              
            <div className={style.infographic}>
                <ul className={style.steps}>
                    <li className={`${style.step} ${style.stepRight}`}>
                        <div className={style.icon}><IoIosLink /></div>
                        <p>1.Escolha o tipo de conexão: bluetooth ou USB? </p>
                    </li>
                    <li className={`${style.step} ${style.stepDown}`}>
                        <div className={style.icon}><AiOutlinePercentage /></div>
                        <p>2. Qual configuração de teclado você precisa? </p>
                    </li>
                    <li className={`${style.step} ${style.stepDown}`}>
                        <div className={style.icon}><TbCircuitSwitchOpen /></div>
                        <p>4. Qual vai ser o seu switch? </p>
                    </li>
                    <li className={`${style.step} ${style.stepLeft}`}>
                        <div className={style.icon}><IoColorPalette /></div>
                        <p>3. Selecione a cor da base do seu teclado </p>
                    </li>
                    <li className={`${style.step} ${style.stepRight}`}>
                        <div className={style.icon}><SiAutohotkey /></div>
                        <p>5.Escolha suas teclas </p>
                    </li>
                    <li className={style.step}>
                        <div className={style.icon}><FaKeyboard /></div>
                        <p>6. Revise seu pedido </p>
                    </li>
                </ul>
            </div>
        </div>
    )
}

export default AboutSection