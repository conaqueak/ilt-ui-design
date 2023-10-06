import * as React from 'react';
import { observer } from 'mobx-react';

interface typeProps {
	children: React.ReactNode;
	additionalClass?: string;
	additionalStyle?: {};
}

const Card: React.FC<typeProps> = observer(({ children, additionalClass, additionalStyle }) => {
	return (
		<div className={`iltui-card${additionalClass ? ` ${additionalClass}` : ""}`} style={additionalStyle}>
			{children}
		</div>
	);
});

export default Card;