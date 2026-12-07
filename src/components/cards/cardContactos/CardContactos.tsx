import style from "./CardContactos.module.css";
//Compontes
import ContainerDiv from "../../common/containerDiv/ContainerDiv";
import ContainerSection from "../../common/containerSect/ContainerSection";
import CardTituloSec from "../cardTituloSec/CardTituloSec";
import Img from "../../img/Img";
//Funções
import SetaCima from "../../../assets/icones/setaCima.svg";
//Tipos
type contactos = {
    id: number;
    srcCont: string;
    altCont: string;
    titulo: string;
    usuario: string;
    link: string;
}

type cardContactos = {
    contactos: contactos[]
}

const CardContactos = ({ contactos }: cardContactos) => {
    return (
        <ContainerSection id={"containerContactosGeral"} className={style.containerContactosGeral} onClick={() => { }}
            children={
                <>
                    <CardTituloSec tituloSec={"05 / Contactos"} tituloInfo={"Vamos construir algo"} />
                    <ContainerDiv id={"contaienrContactosCont"} className={style.contaienrContactosCont} onClick={() => { }}
                        children={
                            <>
                                <p>Aberto a colaborações web e mobile e a conversas técnicas.</p>
                                <ContainerDiv id={"containerContactos"} className={style.containerContactos} onClick={() => { }}
                                    children=
                                    {
                                        contactos?.map((contact) => {
                                            return (
                                                <ContainerDiv key={contact?.id} id={"cardHabs"} className={style.cardHabs} onClick={() => { }}
                                                    children={
                                                        <>
                                                            <Img src={contact?.srcCont} alt={contact?.altCont} className={style.iconeContacto} />
                                                            <div className={style.infoLink}>
                                                                <h4>{contact?.titulo}</h4>
                                                                <div className={style.info}>{contact?.usuario}</div>
                                                            </div>
                                                            <a href={contact?.link} target={"_blank"}>
                                                                <Img src={SetaCima} alt={"Ícone de seta"} className={style.setaLink} />
                                                            </a>
                                                        </>
                                                    }
                                                />
                                            )
                                        })
                                    } />
                            </>
                        }
                    />
                </>
            }

        />
    )
}

export default CardContactos;