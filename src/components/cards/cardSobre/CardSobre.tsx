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
                                <div className={style.areaDescSobre}>
                                    <p>
                                        {infosSobre?.descsSobre[0]}
                                    </p>
                                    <p>
                                        {infosSobre?.descsSobre[1]}</p>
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