import * as React from 'react';
import { observer } from 'mobx-react';

interface typeOption {
	label: string;
	value: any;
}

interface typeProps {
	label: string;
	options: typeOption[];
	selectionLabelState: any;
	selectionStateSetter: (value: any) => void;
	styleWidth?: string;
}

const Select: React.FC<typeProps> = observer(({ label, options, selectionLabelState, selectionStateSetter, styleWidth }) => {
	const [isExpanded, setIsExpanded] = React.useState(false);
	const [isOnFocus, setIsOnFocus] = React.useState(false);
	const reference = React.useRef<HTMLDivElement | null>(null);

	const generateList = () => {
		let view = [];

		for (let i = 0; i < options.length; i++) {
			view.push(
				<div
					key={i}
					className="iltui-select_option"
					onClick={() => handleSelectionClick(options[i])}
				>
					{options[i].label}
				</div>
			);
		}

		return view;
	}

	const handleSelectionClick = (option: typeOption) => {
		selectionStateSetter(option.value);
		setIsExpanded(false);
	};

	const handleOutsideClick = (event: MouseEvent) => {
		if (reference.current && !reference.current.contains(event.target as Node)) {
			setIsExpanded(false);
		}
	};

	React.useEffect(() => {
		document.addEventListener('click', handleOutsideClick);

		return () => {
			document.removeEventListener('click', handleOutsideClick);
		};
	}, []);

	return (
		<div className="iltui-select" ref={reference}>
			<div className={`iltui-select_label ${isOnFocus ? 'focused' : ''}`}>{label}</div>
			<div className="iltui-select_container" onClick={() => setIsExpanded(!isExpanded)} onFocus={() => setIsOnFocus(true)} onBlur={() => setIsOnFocus(false)} tabIndex={0}>
				<div className="iltui-select_field">
					<div className="iltui-select_selection" style={{ width: styleWidth }}>{selectionLabelState}</div>
					<div className={`iltui-select_expand-icon ${isExpanded ? 'expanded' : ''}`}>
						<i className="iconfont-chevron-down" />
					</div>
				</div>
				<div className={`iltui-select_list ${isExpanded ? 'visible' : ''}`}>{generateList()}</div>
			</div>
		</div>
	);
});

export default Select;