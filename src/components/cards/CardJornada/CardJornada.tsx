import style from "./CardJornada.module.css";
import ContainerSection from "../../common/containerSect/ContainerSection";
import CardTituloSec from "../cardTituloSec/CardTituloSec";
import ContainerDiv from "../../common/containerDiv/ContainerDiv";

const CardJornada = () => {
    return (
        <ContainerSection id={"containerJornadaGeral"} className={style.containerJornadaGeral} onClick={() => { }}
            children={
                <>
                    <CardTituloSec tituloSec={"02 / Timeline"} />
                    <ContainerDiv id={"contaienrContJor"} className={style.contaienrContJor} onClick={() => { }}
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

export default CardJornada;