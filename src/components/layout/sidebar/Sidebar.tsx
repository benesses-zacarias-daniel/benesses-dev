import style from "./Sidebar.module.css";
//Hooks
import { useState } from "react";
//Componentes
import ContainerDiv from "../../common/containerDiv/ContainerDiv";
import ContainerSection from "../../common/containerSect/ContainerSection";
import Img from "../../img/Img";
import Button from "../../button/Button";
//Funções
import scroll from "../../../utils/scroll";
//Ícones
import fechar from "../../../assets/icones/fechar.svg"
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

                <ContainerSection className={estiloContainer} id={"containerMenu"} onClick={() => {
                    onClickOcultarMenu();
                }}
                    children={
                        <ContainerDiv className={style.contedeudoContaner} id={"contedeudoContaner"} onClick={(evt) => {
                            evt.stopPropagation();
                        }}
                            children={
                                <>
                                    <ContainerDiv className={style.nomeAutor} id={"nomeAutor"} onClick={() => { }}
                                        children={
                                            <>
                                                <div className={style.autorMenu} onClick={() => {
                                                    scroll("containerHero");
                                                    onClickOcultarMenu();
                                                }}>
                                                    <div className={style.pontoAutorMenu}></div>
                                                    <div className={style.nomeAutorMenu}>
                                                        <code>
                                                            benesses-dev
                                                        </code>
                                                    </div>
                                                </div>
                                                <div className={style.areaBtnOcuktar}>
                                                    <Button onClick={() => {
                                                        onClickOcultarMenu();
                                                    }} type={"button"} className={style.btnMenOcult}
                                                        children={
                                                            <Img src={fechar} alt={"Ícone de X"} className={style.iconeMenu} />
                                                        }
                                                    />
                                                </div>
                                            </>
                                        }
                                    />
                                    <ContainerDiv className={style.containerSessoes} id={"containerSessoes"} onClick={() => { }}
                                        children={
                                            textoBtns.map((textoBts, pos) => {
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
                                                                    <code>
                                                                        0{pos}
                                                                    </code>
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