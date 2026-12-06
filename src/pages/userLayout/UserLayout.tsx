import style from "./UserLayout.module.css";
import ContainerDiv from "../../components/common/containerDiv/ContainerDiv";
import Header from "../../components/layout/header/Header";
import ContainerSection from "../../components/common/containerSect/ContainerSection";
import CardHero from "../../components/cards/CardHero/CardHero";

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
                            </>
                        }
                    />
                </>
            }
        />
    )
}

export default UserLayout;