interface DivProps {
    children: React.ReactNode;
    id?: string;
    className?: string;
    onClick?: (evt: React.MouseEvent<HTMLDivElement>) => void;
}

const ContainerDiv = ({ id = "", className = "", onClick = () => { }, children }: DivProps) => {
    return (
        <div id={id} className={className} onClick={(evt) => { onClick?.(evt) }}>
            {children}
        </div>
    )
}

export default ContainerDiv;