import style from "./Footer.module.css";
//Funções
import scroll from "../../../utils/scroll";

const Footer = () => {
    const hora = new Date().getFullYear();

    return (
        <footer className={style.footer}>
            <div className={style.textoFooter}>
                © {hora} Todos os direitos reservados - Desenvolvido por <strong className={style.nomeAutor} onClick={() => {
                    scroll("containerHero");
                }}>Benesses Zacarias Daniel</strong> -  Nampula, Moçambique
            </div>
        </footer>
    )
}

export default Footer;