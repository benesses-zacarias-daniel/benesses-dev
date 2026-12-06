import style from "./CardTituloSec.module.css";
import ContainerDiv from "../../common/containerDiv/ContainerDiv";

type CardTituloSecProps = {
    tituloSec: string
}

const CardTituloSec = ({ tituloSec }: CardTituloSecProps) => {
    return (
        <ContainerDiv id={"containerCardSec"} className={style.containerCardSec} onClick={() => { }}
            children={
                <>
                    <h4>{tituloSec}</h4>
                </>
            }
        />
    )
}

export default CardTituloSec;