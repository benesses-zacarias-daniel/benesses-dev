import style from "./Header.module.css";
import Button from "../../button/Button";
import Img from "../../img/Img";
import AbrirMenu from "../../../assets/icones/abrirMenu.svg";

const Header = () => {
    return (
        <header className={style.header}>
            <div className={style.autor}>
                <div className={style.ponto}></div>
                <div className={style.nomeAutor}>
                    benesses-dev
                </div>
            </div>
            <div className={style.menuCont}>
                <Button children={
                    <Img src={AbrirMenu} alt={"Ícone de"} className={style.iconeMenu} />
                } onClick={() => { }} type={"button"} className={style.btnMenCont} />
            </div>
        </header>
    )
}

export default Header;