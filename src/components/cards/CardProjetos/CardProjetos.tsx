import style from "./CardProjetos.module.css"
import ContainerSection from "../../common/containerSect/ContainerSection";
import ContainerDiv from "../../common/containerDiv/ContainerDiv";
import CardTituloSec from "../cardTituloSec/CardTituloSec";

const CardProjetos = () => {
    return (
        <ContainerSection id={"contaienrProjGeral"} className={style.contaienrProjGeral} onClick={() => { }}
            children={
                <>
                    <CardTituloSec tituloSec={"03 / Selected Work"} />
                    <ContainerDiv id={"contaienrProjsCont"} className={style.contaienrProjsCont} onClick={() => { }}
                        children={
                            <>
                            </>
                        }
                    />
                </>
            }

        />
    )
}

export default CardProjetos;