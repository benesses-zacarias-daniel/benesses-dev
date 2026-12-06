import style from "./CardContactos.module.css"
import ContainerDiv from "../../common/containerDiv/ContainerDiv";
import ContainerSection from "../../common/containerSect/ContainerSection";
import CardTituloSec from "../cardTituloSec/CardTituloSec";

const CardContactos = () => {
    return (
        <ContainerSection id={"containerContactosGeral"} className={style.containerContactosGeral} onClick={() => { }}
            children={
                <>
                    <CardTituloSec tituloSec={"05 / Contact"} />
                    <ContainerDiv id={"contaienrContactosCont"} className={style.contaienrContactosCont} onClick={() => { }}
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

export default CardContactos;