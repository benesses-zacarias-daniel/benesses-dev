import style from "./Header.module.css";
//Componetes
import Sidebar from "../sidebar/Sidebar";
import Button from "../../button/Button";
import Img from "../../img/Img";
//Funções  
import scroll from "../../../utils/scroll";
//Ícones
import AbrirMenu from "../../../assets/icones/menuBarras.svg";
//Jsons
import textosMenu from "../../../data/textosMenu.json";
import { useState } from "react";

const Header = () => {
    const [showMenu, setShowMenu] = useState<boolean>(false);

    const onClickMenu = (val: boolean) => {
        setShowMenu(val);
    }

    return (
        <>
            <header className={style.header}>
                <div className={style.autor} onClick={() => {
                    scroll("containerHero");
                }}>
                    <div className={style.ponto}></div>
                    <div className={style.nomeAutor}>
                        <code>
                            benesses-dev
                        </code>
                    </div>
                </div>
                <div className={style.menuCont}>
                    <Button children={
                        <Img src={AbrirMenu} alt={"Ícone de"} className={style.iconeMenu} />
                    } onClick={() => { onClickMenu(true) }} type={"button"} className={style.btnMenCont} />
                </div>
            </header>
            <Sidebar mostrarMenu={showMenu} onClickOcultar={() => { onClickMenu(false) }} textoBtns={textosMenu} />
        </>
    )
}

export default Header;