interface HintBoxProps {
mode: 'hint';
children: React.ReactNode;
}   

interface WarningBoxProps {
mode:  'warning';
severity: 'low' |'medium' | 'high';
children: React.ReactNode;
}

export default function InfoBox(props: WarningBoxProps | HintBoxProps) {
    const { mode, children } = props;
    
    if(mode === 'hint') {
        return (
            <aside className="infobox infobox-hint">
               <p>{children}</p> 
            </aside>
        );
    }
    
    const { severity } = props as WarningBoxProps;
    return (
        <aside className={`infobox infobox-warning warning--${severity}`}>
          <h2>warning</h2>
          <p>{children}</p>
        </aside>
    );
}