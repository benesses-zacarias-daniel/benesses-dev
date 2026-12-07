import style from "./Sidebar.module.css";
//Hooks
import { useState } from "react";
//Componentes
import ContainerDiv from "../../common/containerDiv/ContainerDiv";
import ContainerSection from "../../common/containerSect/ContainerSection";
import Img from "../../img/Img";
import Button from "../../button/Button";
//Ícones
import fechar from "../../../assets/icones/fechar.svg"
import scroll from "../../../utils/scroll";
import reload from "../../../utils/reload";
//Tipos
type textosBtns = {
    id: number;
    texto: string;
    sessao: string;
}

type SidebarProps = {
    mostrarMenu: boolean;
    onClickOcultar: (val: boolean) => void;
    textoBtns: textosBtns[];
}

const Sidebar = ({ mostrarMenu = false, onClickOcultar = () => { }, textoBtns }: SidebarProps) => {

    const [fade, setFade] = useState<boolean>(false);

    const estiloContainer = `${style.containerMenu} ${fade ? style.ocultarMenu : ""}`;

    const onClickOcultarMenu = () => {
        setTimeout(() => {
            setFade(false);
            onClickOcultar(false);
        }, 2000);

        setFade(true);
    }

    return (

        mostrarMenu && (
            <nav>

                <ContainerSection className={estiloContainer} id={"containerMenu"} onClick={(evt: React.MouseEvent<HTMLElement>) => {
                    evt.stopPropagation();
                    if (evt.currentTarget.id === "containerMenu") {
                        onClickOcultarMenu();
                    }
                }}
                    children={
                        <ContainerDiv className={style.contedeudoContaner} id={"contedeudoContaner"} onClick={() => { }}
                            children={
                                <>
                                    <ContainerDiv className={style.nomeAutor} id={"nomeAutor"}
                                        children={
                                            <>
                                                <div className={style.autorMenu} onClick={() => {
                                                    reload();
                                                }}>
                                                    <div className={style.pontoAutorMenu}></div>
                                                    <div className={style.nomeAutorMenu}>
                                                        benesses-dev
                                                    </div>
                                                </div>
                                                <div className={style.areaBtnOcuktar}>
                                                    <Button children={
                                                        <Img src={fechar} alt={"Ícone de X"} className={style.iconeMenu} />
                                                    } onClick={() => { }} type={"button"} className={style.btnMenOcult} />
                                                </div>
                                            </>
                                        }
                                    />
                                    <ContainerDiv className={style.containerSessoes} id={"containerSessoes"}
                                        children={
                                            textoBtns.map((textoBts) => {
                                                return (
                                                    <Button key={textoBts.id} type={"button"} className={style.btnMenu} onClick={() => {
                                                        onClickOcultarMenu();
                                                        scroll(textoBts.sessao);
                                                    }}
                                                        children={
                                                            <>
                                                                <p className={style.sessaoTexto}>
                                                                    {textoBts.texto}
                                                                </p>
                                                                <div className={style.sessaoLoc}>
                                                                    0{textoBts.id}
                                                                </div>
                                                            </>

                                                        }
                                                    />
                                                )
                                            })
                                        }
                                    />
                                </>
                            }
                        />
                    }
                />
            </nav>
        )

    );
}




export default Sidebar;