import style from "./CardTituloSec.module.css";
//Componentes
import ContainerDiv from "../../common/containerDiv/ContainerDiv";
//Tipos
type CardTituloSecProps = {
    tituloSec: string;
    tituloInfo: string;
}

const CardTituloSec = ({ tituloSec, tituloInfo }: CardTituloSecProps) => {
    return (
        <ContainerDiv id={"containerCardSec"} className={style.containerCardSec} onClick={() => { }}
            children={
                <>
                    <h4>
                        {tituloSec}
                    </h4>
                    <h3>{tituloInfo}</h3>
                </>
            }
        />
    )
}

export default CardTituloSec;