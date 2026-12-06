import style from "./CardHero.module.css";
import ContainerSection from "../../common/containerSect/ContainerSection";
import Img from "../../img/Img";
import Button from "../../button/Button";
import SetaBaixo from "../../../assets/icones/setaBaixo.svg"

const CardHero = () => {
    return (
        <ContainerSection id={"containerHero"} className={style.containerHero} onClick={() => { }}
            children={
                <>
                    <div className={style.areaProfissao}>
                        <div className={style.infoPros}>
                            <div className={style.ponto}></div>
                            <div className={style.profs}> Desenvolvedor Web & Mobile</div>
                        </div>
                    </div>
                    <div className={style.areaInfoCont}>
                        <div className={style.areaImg}>
                            <Img src={"/img/img2.jpg"} alt={"Alt"} className={style.iconeHeroFoto} />
                        </div>
                        <div className={style.info}>
                            <h4>Benesses Zacarias Daniel</h4>
                            <p className={style.infoDesc}>Portifólio de <strong>Benesses Zacarias Daniel</strong>, desenvolvedor de software Moçambicano focado em desenvolvimento web e mobile.</p>
                            <div className={style.areaBtnHero}>
                                <Button children={
                                    <>
                                        <p>Explorar Projetos</p>
                                        <Img src={SetaBaixo} alt={"Ícone de"} className={style.iconeExp} />
                                    </>
                                } onClick={() => { }} type={"button"} className={style.btnExplorar} />
                                <Button children={"Projetos"} onClick={() => { }} type={"button"} className={style.btnContacto} />
                            </div>
                        </div>
                    </div>
                    <div className={style.areaPerfil}>
                        <div className={style.perfilCont}>
                            <div className={style.areaHeaderPerf}>
                                <div className={style.perfil}>perfil.json</div>
                                <div className={style.iconesPerfil}>
                                    {"< >"}
                                </div>
                            </div>
                            <div className={style.areaDescPerf}>
                                <div className={style.contPerf}>
                                    <p>
                                        nome
                                    </p>
                                    <p>
                                        Benesses Zacarias Daniel
                                    </p>
                                </div>
                                <div className={style.contPerf}>
                                    <p>
                                        Foco
                                    </p>
                                    <p>
                                        Web & Mobile
                                    </p>
                                </div>
                                <div className={style.contPerf}>
                                    <p>
                                        loc
                                    </p>
                                    <p>
                                        Nampula
                                    </p>
                                </div>
                            </div>
                        </div>
                    </div>
                </>
            }
        />
    )
}

export default CardHero;