import style from "./CardTituloSec.module.css";
//Componentes
import ContainerDiv from "../../common/containerDiv/ContainerDiv";
//Tipos
type CardTituloSecProps = {
    tituloSec: string;
    tituloInfo: string;
}

const CardTituloSec = ({ tituloSec, tituloInfo }: CardTituloSecProps) => {
    const tituloDiv: string[] = tituloSec.split("/");

    return (
        <ContainerDiv id={"containerCardSec"} className={style.containerCardSec} onClick={() => { }}
            children={
                <>
                    <h4>
                        <code>
                            {tituloDiv[0]}
                        </code>
                        / {tituloDiv[1]}
                    </h4>
                    <h3>{tituloInfo}</h3>
                </>
            }
        />
    )
}

export default CardTituloSec;