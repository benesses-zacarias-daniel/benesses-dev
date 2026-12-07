import style from "./Footer.module.css";
//Funções
import reload from "../../../utils/reload";
import scroll from "../../../utils/scroll";

const Footer = () => {
    const hora = new Date().getFullYear();

    return (
        <footer className={style.footer}>
            <div className={style.textoFooter}>
                © {hora} Todos os direitos reservados - Desenvolvido por <strong className={style.nomeAutor} onClick={() => {
                    scroll("containerHero");
                    setTimeout(() => {
                        reload();
                    }, 1000)
                }}>Benesses Zacarias Daniel</strong> -  Nampula, Moçambique
            </div>
        </footer>
    )
}

export default Footer;