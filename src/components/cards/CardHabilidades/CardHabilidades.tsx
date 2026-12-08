import style from "./CardHabilidades.module.css";
//Componentes
import ContainerDiv from "../../common/containerDiv/ContainerDiv";
import ContainerSection from "../../common/containerSect/ContainerSection";
import CardTituloSec from "../cardTituloSec/CardTituloSec";
//Tipos
type habilidades = {
    id: number;
    texto: string;
}

type habs = {
    id: number;
    titulo: string;
    habilidades: habilidades[]
}

type CardHabsProps = {
    habilidades: habs[]

}

const CardHabilidades = ({ habilidades }: CardHabsProps) => {
    return (
        <ContainerSection id={"containerHabilidades"} className={style.containerHabilidades} onClick={() => { }}
            children={
                <>
                    <CardTituloSec tituloSec={"04 / Minha Stack"} tituloInfo={"Tecnologias"} />
                    <ContainerDiv id={"containerContHabs"} className={style.containerContHabs} onClick={() => { }}
                        children={
                            <>
                                {
                                    habilidades?.map((habs) => {
                                        return (
                                            <ContainerDiv key={habs?.id} id={"containerTecnologiasHabs"} className={style.containerTecnologiasHabs} onClick={() => { }}
                                                children={
                                                    <>
                                                        <h4>{habs?.titulo}</h4>
                                                        <ContainerDiv id={"containerTecs"} className={style.containerTecs} onClick={() => { }}
                                                            children={
                                                                habs?.habilidades?.map((habilidade) => {
                                                                    return (
                                                                        <ContainerDiv key={habilidade.id} id={"cardTec"} className={style.cardTec} onClick={() => { }}
                                                                            children={
                                                                                <code>
                                                                                    <p>{habilidade.texto}</p>
                                                                                </code>
                                                                            }
                                                                        />
                                                                    )
                                                                })
                                                            }
                                                        />
                                                    </>
                                                }
                                            />

                                        )
                                    })
                                }

                            </>
                        }
                    />
                </>
            }

        />
    )
}

export default CardHabilidades;