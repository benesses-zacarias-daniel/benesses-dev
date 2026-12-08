import style from "./CardSobre.module.css";
//Componentes
import ContainerDiv from "../../common/containerDiv/ContainerDiv";
import ContainerSection from "../../common/containerSect/ContainerSection";
import CardTituloSec from "../cardTituloSec/CardTituloSec";
import Img from "../../img/Img";

const CardSobre = () => {
    return (
        <ContainerSection id={"contaienrSobreGeral"} className={style.contaienrSobreGeral} onClick={() => { }}
            children={
                <>
                    <CardTituloSec tituloSec={"01 / Sobre"} tituloInfo={"Sobre Mim"} />
                    <ContainerDiv id={"contaienrSobreCont"} className={style.contaienrSobreCont} onClick={() => { }}
                        children={
                            <>
                                <div className={style.areaImgSobre}>
                                    <Img src={"/img/img5.webp"} alt={"Imagem de Benesses Zacarias Daniel"} className={style.imgSobre} />
                                </div>
                                <div className={style.areaDescSobre}>
                                    <p>
                                        Sou Benesses Zacarias Daniel, desenvolvedor de software moçambicano que gosta de transformar ideias complexas de produtos em interfaces claras e responsivas e em sistemas de software fiáveis.
                                    </p>
                                    <p>
                                        O meu trabalho une a engenharia web moderna ao desenvolvimento mobile multiplataforma, com forte foco em código legível, fluxos de utilizador bem pensados e desempenho em dispositivos reais.
                                    </p>
                                </div>
                            </>
                        }
                    />
                </>
            }

        />
    )
}

export default CardSobre;