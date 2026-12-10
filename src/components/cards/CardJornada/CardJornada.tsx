import style from "./CardJornada.module.css";
//Componentes
import ContainerSection from "../../common/containerSect/ContainerSection";
import CardTituloSec from "../cardTituloSec/CardTituloSec";
import ContainerDiv from "../../common/containerDiv/ContainerDiv";
//Tipos
type Jornada = {
    id: number;
    infoAno: string;
    titulo: string;
    desc: string;
    actual: boolean;
}

type CardJornadaProps = {
    jornada: Jornada[]
}

const CardJornada = ({ jornada }: CardJornadaProps) => {
    return (
        <ContainerSection id={"containerJornadaGeral"} className={style.containerJornadaGeral} onClick={() => { }}
            children={
                <>
                    <CardTituloSec tituloSec={"02 / Linha do Tempo"} tituloInfo={"Minha Jornada"} />
                    <ContainerDiv id={"contaienrContJor"} className={style.contaienrContJor} onClick={() => { }}
                        children={
                            <>
                                {
                                    jornada.map((jor) => {
                                        return (
                                            <ContainerDiv key={jor.id} id={"cardJor"} className={style.cardJor} onClick={() => { }}
                                                children={
                                                    <>
                                                        <div className={style.areaLinha}>
                                                            <div className={style.areaBola}>
                                                                <div className={`${style.bola} ${jor.actual ? style.presente : ""}`}></div>
                                                            </div>
                                                            <div className={style.linha}></div>
                                                        </div>
                                                        <div className={style.areaInfoJor}>
                                                            <h4>
                                                                <p className={`${style.anoJor} ${jor.actual ? style.presenteTitulo : ""}`}>
                                                                    <code className={style.code}>
                                                                        {jor.infoAno}
                                                                    </code>
                                                                </p>
                                                            </h4>
                                                            <h5>{jor.titulo}</h5>
                                                            <div className={style.descJor}>
                                                                {jor.desc}
                                                            </div>
                                                        </div>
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

export default CardJornada;