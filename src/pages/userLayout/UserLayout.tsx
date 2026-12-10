import style from "./UserLayout.module.css";
//Componentes
import ContainerDiv from "../../components/common/containerDiv/ContainerDiv";
import Header from "../../components/layout/header/Header";
import ContainerSection from "../../components/common/containerSect/ContainerSection";
import CardHero from "../../components/cards/CardHero/CardHero";
import CardJornada from "../../components/cards/CardJornada/CardJornada";
import CardProjetos from "../../components/cards/CardProjetos/CardProjetos";
import CardHabilidades from "../../components/cards/CardHabilidades/CardHabilidades";
import CardContactos from "../../components/cards/cardContactos/CardContactos";
import CardSobre from "../../components/cards/cardSobre/CardSobre";
import Footer from "../../components/layout/footer/Footer";
//Jsons
import jornada from "../../data/jornada.json";
import projetos from "../../data/projetos.json";
import habilidades from "../../data/habilidades.json";
import contactos from "../../data/contactos.json";
import sobre from "../../data/sobre.json";

const UserLayout = () => {

    return (
        <ContainerDiv id={"containerGeralUser"} className={style.containerGeralUser} onClick={() => { }}
            children={
                <>
                    <Header />
                    <ContainerSection id={"contianerContUser"} className={style.contianerContUser} onClick={() => { }}
                        children={
                            <>
                                <CardHero />
                                <CardSobre infosSobre={sobre} />
                                <CardJornada jornada={jornada} />
                                <CardProjetos projetos={projetos} />
                                <CardHabilidades habilidades={habilidades} />
                                <CardContactos contactos={contactos} />
                                <Footer />
                            </>
                        }
                    />
                </>
            }
        />
    )
}

export default UserLayout;