import * as React from 'react';
import { observer } from 'mobx-react';
import { v4 as uuidv4 } from 'uuid';

import { typeTreeview } from '../types/treeview';

interface typeProps {
	data: typeTreeview[];
	selectionHandler: (server: string, hasChildren: boolean) => void;
	nonLastLevelSelectionState: string[];
	lastLevelSelectionState: string[];
	expansionHandler: (label: string) => void;
	expansionState: { [key: string]: boolean };
}

const Treeview: React.FC<typeProps> = observer(({ data, selectionHandler, nonLastLevelSelectionState, lastLevelSelectionState, expansionHandler, expansionState }) => {
	const checked = [<i className="iconfont-checkbox-checked iltui-treeview_checkbox-icon" key={uuidv4()} />];
	const line = [<i className="iconfont-checkbox-line iltui-treeview_checkbox-icon" key={uuidv4()} />];
	const empty = [<i className="iconfont-checkbox-empty iltui-treeview_checkbox-icon" key={uuidv4()} />];

	function getChildrenByLabel(label: string, json: typeTreeview[]): typeTreeview[] | null {
		let children: typeTreeview[] | null = null;

		for (let i = 0; i < json.length; i++) {
			if (label == json[i].label) {
				if ('children' in json[i]) {
					children = json[i].children!;
				}
				break;
			}
		}

		if (!children) {
			for (let i = 0; i < json.length; i++) {
				if ('children' in json[i])
					children = getChildrenByLabel(label, json[i].children!);
				if (children)
					break;
			}
		}

		return children;
	}

	function getChildrenAmountByJSON(json: typeTreeview[]): number {
		let amount = json.length;

		for (let i = 0; i < json.length; i++) {
			if ('children' in json[i]) {
				amount += getChildrenAmountByJSON(json[i].children!);
			}
		}

		return amount;
	}

	function getSelectedChidrenAmountByJSON(json: typeTreeview[]): number {
		let amount = 0;

		for (let i = 0; i < json.length; i++) {
			if (nonLastLevelSelectionState.includes(json[i].label) || lastLevelSelectionState.includes(json[i].label)) {
				amount++;
			}
			if ('children' in json[i]) {
				amount += getSelectedChidrenAmountByJSON(json[i].children!);
			}
		}

		return amount;
	}

	function childrenSelectionState(label: string) {
		if (!getChildrenByLabel(label, data)) return null;

		switch (getSelectedChidrenAmountByJSON(getChildrenByLabel(label, data)!)) {
			case 0: return 'NONE';
			case getChildrenAmountByJSON(getChildrenByLabel(label, data)!): return 'ALL';
			default: return 'PART';
		}
	}

	let view = [];

	for (let i in data) {
		function generateCheckbox() {

			if ('children' in data[i]) {
				if (nonLastLevelSelectionState.includes(data[i].label)) {
					return checked;
				} else {
					if (childrenSelectionState(data[i].label) == 'PART') {
						return line;
					} else {
						return empty;
					}
				}
			} else {
				if (lastLevelSelectionState.includes(data[i].label)) {
					return checked;
				} else {
					return empty;
				}
			}
		}

		view.push(
			<div className="iltui-treeview_node" key={data[i].label}>
				<div className="iltui-treeview_root" onClick={(event) => { event.stopPropagation(); expansionHandler(data[i].label); }}>
					<button onClick={(event) => { event.stopPropagation(); selectionHandler(data[i].label, 'children' in data[i]); }}>
						{generateCheckbox()}
					</button>
					{!('children' in data[i]) ? null :
						<button>
							<i className={`iconfont-chevron-down iltui-treeview_expand-icon ${expansionState[data[i].label] ? 'expanded' : ''}`} />
						</button>
					}
					<div className="iltui-treeview_content">{data[i].label}</div>
				</div>
				{!('children' in data[i] && expansionState[data[i].label]) ? null :
					<div className="iltui-treeview_children">
						<Treeview
							data={data[i].children!}
							selectionHandler={selectionHandler}
							nonLastLevelSelectionState={nonLastLevelSelectionState}
							lastLevelSelectionState={lastLevelSelectionState}
							expansionHandler={expansionHandler}
							expansionState={expansionState}
							key={`${data[i].label}_${i}`}
						/>
					</div>
				}
			</div>
		);
	}

	return <>{view}</>;
});

export default Treeview;