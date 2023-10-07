import * as React from 'react';
import { observer } from 'mobx-react';

import * as ILTUI from './IcedLemonTeaUI';

interface typeProps {
	totalPage: number;
	currentPage: number;
	setCurrentPage: (page: number) => void;
	siblingPageButtonAmount: number;
	boundaryPageButtonAmount: number;
	additionalClass?: string;
	styleHeight?: string;
	styleWidth?: string;
}

const Pagination: React.FC<typeProps> = observer(({ totalPage, currentPage, setCurrentPage, siblingPageButtonAmount, boundaryPageButtonAmount, additionalClass, styleHeight, styleWidth }) => {
	// 根据相邻按钮数量和边界按钮数量计算显示的按钮总数（数字与省略符号）
	const totalPageButtonAmount = (boundaryPageButtonAmount + siblingPageButtonAmount) * 2 + 3;

	let view = [];

	// 判断是否符合省略条件
	if (totalPage < totalPageButtonAmount + 1) {
		// 不符合省略条件，不生成带有省略符号的按钮组
		for (let i = 0; i < totalPage; i++) {
			view.push(
				<ILTUI.Button label={String(i + 1)} handler={() => setCurrentPage(i + 1)} type='rounded' additionalClass={`iltui-pagination_button ${currentPage == i + 1 ? "currentPage" : ""}`} key={i} />
			);
		}
	} else {
		// 符合省略条件，生成带有省略符号的按钮组
		for (let i = 0, label = 1; i < totalPageButtonAmount; i++, label++) {
			if (currentPage < boundaryPageButtonAmount + siblingPageButtonAmount + 3) {
				// 如果当前选择的页码需要按钮组后半部分出现省略符号
				if (label < boundaryPageButtonAmount + siblingPageButtonAmount * 2 + 3 || label > totalPage - boundaryPageButtonAmount) {
					view.push(
						<ILTUI.Button label={String(label)} handler={() => setCurrentPage(label)} type='rounded' additionalClass={`iltui-pagination_button ${currentPage == label ? "currentPage" : ""}`} key={i} />
					);
				} else {
					view.push(
						<div className="iltui-pagination_ellipsis" key={i}>
							<i className="iconfont-three-dots" />
						</div>
					);
					label = totalPage - boundaryPageButtonAmount;
				}
			} else if (Math.abs(totalPage - currentPage) < boundaryPageButtonAmount + siblingPageButtonAmount + 2) {
				// 如果当前选择的页码需要按钮组前半部分出现省略符号
				if (label <= boundaryPageButtonAmount || label > totalPage - boundaryPageButtonAmount - siblingPageButtonAmount * 2 - 3) {
					view.push(
						<ILTUI.Button label={String(label)} handler={() => setCurrentPage(label)} type='rounded' additionalClass={`iltui-pagination_button ${currentPage == label ? "currentPage" : ""}`} key={i} />
					);
				} else {
					view.push(
						<div className="iltui-pagination_ellipsis" key={i}>
							<i className="iconfont-three-dots" />
						</div>
					);
					label = totalPage - boundaryPageButtonAmount - siblingPageButtonAmount * 2 - 3 + 1;
				}
			} else {
				// 如果当前选择的页码需要按钮组在前半和后半部分都出现省略符号
				if (label <= boundaryPageButtonAmount || label >= totalPage - boundaryPageButtonAmount || (label >= currentPage - siblingPageButtonAmount && label <= currentPage + siblingPageButtonAmount)) {
					view.push(
						<ILTUI.Button label={String(label)} handler={() => setCurrentPage(label)} type='rounded' additionalClass={`iltui-pagination_button ${currentPage == label ? "currentPage" : ""}`} key={i} />
					);
				} else {
					view.push(
						<div className="iltui-pagination_ellipsis" key={i}>
							<i className="iconfont-three-dots" />
						</div>
					);
					if (label > boundaryPageButtonAmount && label < currentPage - siblingPageButtonAmount) {
						label = currentPage - siblingPageButtonAmount - 1;
					} else if (label > currentPage + siblingPageButtonAmount && label < totalPage - boundaryPageButtonAmount) {
						label = totalPage - boundaryPageButtonAmount;
					}
				}
			}
		}
	}

	return (
		<div className={`iltui-pagination ${additionalClass}`} style={{ height: styleHeight, width: styleWidth }}>
			<ILTUI.Button label='iconfont-chevron-bar-left' handler={() => setCurrentPage(1)} type='icon' additionalClass='iltui-pagination_button' />
			<ILTUI.Button label='iconfont-chevron-left' handler={() => setCurrentPage(currentPage - 1)} type='icon' additionalClass='iltui-pagination_button' />
			{view}
			<ILTUI.Button label='iconfont-chevron-right' handler={() => setCurrentPage(currentPage + 1)} type='icon' additionalClass='iltui-pagination_button' />
			<ILTUI.Button label='iconfont-chevron-bar-right' handler={() => setCurrentPage(totalPage)} type='icon' additionalClass='iltui-pagination_button' />
		</div>
	);
});

export default Pagination;