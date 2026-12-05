
interface SectionProps {
    children: React.ReactNode;
    className?: string;
    onClick?: (evt: React.MouseEvent<HTMLElement>) => void;
}

const ContainerSection = ({ className = "", onClick = () => { }, children }: SectionProps) => {
    return (
        <section className={className} onClick={(evt) => { onClick?.(evt) }}>
            {children}
        </section>
    )
}

export default ContainerSection;