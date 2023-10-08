import * as React from 'react';
import { observer } from 'mobx-react';

interface typeProps {
	switchState: boolean;
	switchHandler: (state: boolean) => void;
	label?: { left: string, right: string };
	additionalClass?: string;
	styleHeight?: string;
	styleWidth?: string;
}

const Switch: React.FC<typeProps> = observer(({ switchState, switchHandler, label, additionalClass, styleHeight, styleWidth }) => {
	return (
		<div className={`iltui-switch ${additionalClass ? additionalClass : ""}`} style={{ height: styleHeight, width: styleWidth }} onClick={() => switchHandler(!switchState)}>
			<div className={`iltui-switch_track ${switchState ? "switch-on" : ""}`}>
				{label ? <div>{label.left}</div> : null}
				{label ? <div>{label.right}</div> : null}
			</div>
			<div className={`iltui-switch_thumb ${switchState ? "switch-on" : ""}`} />
		</div>
	);
});

export default Switch;