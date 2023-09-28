import * as React from 'react';
import { observer } from 'mobx-react';

interface typeProps {
	label: string;
	handler: () => void;
	type?: string;
	additionalClass?: string;
	additionalStyle?: {};
	draggable?: boolean;
}

interface RippleEffect {
	x: number;
	y: number;
	id: number;
}

const Button: React.FC<typeProps> = observer(({ label, handler, type, additionalClass, additionalStyle, draggable }) => {
	const [ripples, setRipples] = React.useState<RippleEffect[]>([]);

	const generateRippleEffect = (event: React.MouseEvent<HTMLElement>): void => {
		const { clientX, clientY } = event;
		const buttonRect = event.currentTarget.getBoundingClientRect();
		const rippleX = clientX - buttonRect.left;
		const rippleY = clientY - buttonRect.top;

		setRipples((prevRipples) => [
			...prevRipples,
			{ x: rippleX, y: rippleY, id: Date.now() },
		]);

		setTimeout(() => {
			setRipples((prevRipples) => prevRipples.slice(1));
		}, 1000);
	};

	if (type == 'icon') {
		return (
			<button className={`iltui-button icon${additionalClass ? ` ${additionalClass}` : ""}`} style={additionalStyle ? additionalStyle : {}} onClick={event => { handler(); generateRippleEffect(event); }} draggable={draggable}>
				<i className={`${label}`} />
				{ripples.map((ripple) => (
					<span
						key={ripple.id}
						className="iltui-ripple-effect-animation dark"
						style={{ left: ripple.x, top: ripple.y }}
					/>
				))}
			</button>
		);
	} else if (type == 'rounded') {
		return (
			<button className={`iltui-button icon${additionalClass ? ` ${additionalClass}` : ""}`} style={additionalStyle ? additionalStyle : {}} onClick={event => { handler(); generateRippleEffect(event); }} draggable={draggable}>
				{label}
				{ripples.map((ripple) => (
					<span
						key={ripple.id}
						className="iltui-ripple-effect-animation dark"
						style={{ left: ripple.x, top: ripple.y }}
					/>
				))}
			</button>
		);
	}

	return (
		<button className={`iltui-button standard${additionalClass ? ` ${additionalClass}` : ""}`} style={additionalStyle ? additionalStyle : {}} onClick={event => { handler(); generateRippleEffect(event); }} draggable={draggable}>
			{label}
			{ripples.map((ripple) => (
				<span
					key={ripple.id}
					className="iltui-ripple-effect-animation light"
					style={{ left: ripple.x, top: ripple.y }}
				/>
			))}
		</button>
	);
});

export default Button;