import style from "./CardHabilidades.module.css";
import ContainerDiv from "../../common/containerDiv/ContainerDiv";
import ContainerSection from "../../common/containerSect/ContainerSection";
import CardTituloSec from "../cardTituloSec/CardTituloSec";


const CardHabilidades = () => {
    return (
        <ContainerSection id={"containerHabilidades"} className={style.containerHabilidades} onClick={() => { }}
            children={
                <>
                    <CardTituloSec tituloSec={"04 / Stack"} />
                    <ContainerDiv id={"containerContHabs"} className={style.containerContHabs} onClick={() => { }}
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

export default CardHabilidades;