import type { INodeProperties } from 'n8n-workflow';
import {
	freePlanNotice,
	memberIdField,
	planIdField,
	successPostReceive,
} from '../../shared/descriptions';

const showOnlyForMemberAddPlan = {
	resource: ['member'],
	operation: ['addPlan'],
};

export const memberAddPlanDescription: INodeProperties[] = [
	{
		...freePlanNotice,
		displayOptions: {
			show: showOnlyForMemberAddPlan,
		},
	},
	{
		...memberIdField,
		displayOptions: {
			show: showOnlyForMemberAddPlan,
		},
	},
	{
		...planIdField,
		displayOptions: {
			show: showOnlyForMemberAddPlan,
		},
	},
];

export const memberAddPlanRouting = {
	request: {
		method: 'POST' as const,
		url: '=/members/{{ $parameter.memberId }}/add-plan',
	},
	output: {
		postReceive: [successPostReceive],
	},
};
