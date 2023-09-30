import * as React from 'react';
import { observer } from 'mobx-react';

interface typeProps {
	label: string;
	value: any;
	valueSetter: (value: any) => void;
	styleWidth?: string;
}

const TextInput: React.FC<typeProps> = observer(({ label, value, valueSetter, styleWidth }) => {
	const [isOnFocus, setIsOnFocus] = React.useState(false);

	return (
		<div className="iltui-text-input">
			<div className={`iltui-text-input_label ${isOnFocus ? 'focused' : ''} ${value.length ? 'filled' : ''}`}>{label}</div>
			<div className={`iltui-text-input_field ${isOnFocus ? 'focused' : ''}`}>
				<input type="text" className="iltui-text-input_content" style={{ width: styleWidth }} value={value} onChange={event => valueSetter(event)} onFocus={() => setIsOnFocus(true)} onBlur={() => setIsOnFocus(false)} />
			</div>
		</div>
	);
});

export default TextInput;