import style from "./CardProjetos.module.css";
//Componentes
import ContainerSection from "../../common/containerSect/ContainerSection";
import ContainerDiv from "../../common/containerDiv/ContainerDiv";
import CardTituloSec from "../cardTituloSec/CardTituloSec";
import Img from "../../img/Img";
//Ícones
import Visitar from "../../../assets/icones/setaCimaVisitar.svg";
//Tipos
type Projetos = {
    id: string;
    srcIconeProj: string;
    altIconeProj: string;
    platProj: string;
    nomeProj: string;
    descProj: string;
    tecnProj: string[];
    linkProj: string;
}

type CardProjetosProps = {
    projetos: Projetos[]
}

const CardProjetos = ({ projetos }: CardProjetosProps) => {

    return (
        <ContainerSection id={"contaienrProjGeral"} className={style.contaienrProjGeral} onClick={() => { }}
            children={
                <>
                    <CardTituloSec tituloSec={"03 / Projetos Selecionados"} tituloInfo={"Projetos"} />
                    <ContainerDiv id={"contaienrProjsCont"} className={style.contaienrProjsCont} onClick={() => { }}
                        children={
                            <>
                                {
                                    projetos.map((projs) => {
                                        return (
                                            <ContainerDiv key={projs.id} id={"cardProj"} className={style.cardProj} onClick={() => { }}
                                                children={
                                                    <>

                                                        <div className={style.areaIconeProj}>
                                                            <Img src={projs.srcIconeProj} alt={projs.altIconeProj} className={style.iconeProj} />
                                                            <div className={style.platProj}>
                                                                <code>
                                                                    {projs.platProj}
                                                                </code>
                                                            </div>
                                                        </div>

                                                        <div className={style.areaDescProj}>
                                                            <h4>
                                                                {projs.nomeProj}
                                                            </h4>
                                                            <div className={style.descProj}>
                                                                {projs.descProj}
                                                            </div>
                                                        </div>

                                                        <div className={style.tecProjs}>

                                                            <h4>
                                                                Tecnologias
                                                            </h4>
                                                            <ContainerDiv id={"tecProj"} className={style.tecProj} onClick={() => { }}
                                                                children={
                                                                    projs?.tecnProj?.map((tecns, pos) => {
                                                                        return (
                                                                            <div key={pos} className={style.tecnologias}>
                                                                                <div className={style.ponto}></div>
                                                                                <div className={style.tecnologia}>
                                                                                    <code>
                                                                                        {tecns}
                                                                                    </code>
                                                                                </div>
                                                                            </div>
                                                                        )
                                                                    })
                                                                } />
                                                        </div>
                                                        <div className={style.areaVisitar}>
                                                            <a href={projs.linkProj} target={"_blank"} className={style.linkVisitar}>
                                                                <p>
                                                                    Visitar Projeto
                                                                </p>
                                                                <Img src={Visitar} alt={"Ícone de seta"} className={style.iconeVisitar} />
                                                            </a>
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

export default CardProjetos;