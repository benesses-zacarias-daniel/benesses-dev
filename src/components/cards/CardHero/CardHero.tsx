import style from "./CardHero.module.css";
//Componentes
import ContainerSection from "../../common/containerSect/ContainerSection";
import Img from "../../img/Img";
import Button from "../../button/Button";
//Função de Scroll
import scroll from "../../../utils/scroll";
//Ícones
import setaBaixo from "../../../assets/icones/setaBaixo.svg"

const CardHero = () => {
    return (
        <ContainerSection id={"containerHero"} className={style.containerHero} onClick={() => { }}
            children={
                <>
                    <div className={style.areaProfissao}>
                        <div className={style.infoPros}>
                            <div className={style.ponto}></div>
                            <div className={style.profs}>
                                Desenvolvedor Web & Mobile
                            </div>
                        </div>
                    </div>
                    <div className={style.areaInfoCont}>
                        <div className={style.areaImg}>
                            <Img src={"/img/img2.webp"} alt={"Alt"} className={style.iconeHeroFoto} />
                        </div>
                        <div className={style.info}>
                            <h4>Benesses Developer</h4>
                            <p className={style.infoDesc}>Portifólio de <strong>Benesses Zacarias Daniel</strong>, desenvolvedor de software Moçambicano focado em desenvolvimento web e mobile.</p>
                            <div className={style.areaBtnHero}>
                                <Button children={
                                    <>
                                        <p>Explorar Projetos</p>
                                        <Img src={setaBaixo} alt={"Ícone de"} className={style.iconeExp} />
                                    </>
                                } onClick={() => {
                                    scroll("contaienrProjGeral");
                                }} type={"button"} className={style.btnExplorar} />
                                <Button children={"Entrar em contacto"} onClick={() => {
                                    scroll("containerContactosGeral");
                                }} type={"button"} className={style.btnContacto} />
                            </div>
                        </div>
                    </div>
                </>
            }
        />
    )
}

export default CardHero;