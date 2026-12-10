import style from "./CardSobre.module.css";
//Componentes
import ContainerDiv from "../../common/containerDiv/ContainerDiv";
import ContainerSection from "../../common/containerSect/ContainerSection";
import CardTituloSec from "../cardTituloSec/CardTituloSec";
import Img from "../../img/Img";
//Tipos

type SobreProps = {
    srcSobre: string;
    altSobre: string;
    descsSobre: string[];
}

type CardSobreProps = {
    infosSobre: SobreProps;
};

const CardSobre = ({ infosSobre }: CardSobreProps) => {
    return (
        <ContainerSection id={"contaienrSobreGeral"} className={style.contaienrSobreGeral} onClick={() => { }}
            children={
                <>
                    <CardTituloSec tituloSec={"01 / Sobre"} tituloInfo={"Sobre Mim"} />
                    <ContainerDiv id={"contaienrSobreCont"} className={style.contaienrSobreCont} onClick={() => { }}
                        children={
                            <>
                                <div className={style.areaImgSobre}>
                                    <Img src={infosSobre?.srcSobre} alt={infosSobre?.altSobre} className={style.imgSobre} />
                                </div>
                                <ContainerDiv className={style.areaDescSobre} onClick={() => { }}
                                    children={

                                        <em>
                                            {infosSobre?.descsSobre?.map((desc, pos) => {
                                                if (pos === 0) {
                                                    return (
                                                        <p key={pos}>"{desc}</p>
                                                    )
                                                } else if (pos > 0 && pos < infosSobre?.descsSobre?.length - 1) {
                                                    return (
                                                        <>
                                                            <p key={pos}>
                                                                {desc}</p>
                                                        </>
                                                    )
                                                } else {
                                                    return (
                                                        <>
                                                            <p key={pos}>{desc}"</p>
                                                        </>
                                                    )
                                                }

                                            })}
                                        </em>
                                    }
                                />
                            </>
                        }
                    />
                </>
            }

        />
    )
}

export default CardSobre;