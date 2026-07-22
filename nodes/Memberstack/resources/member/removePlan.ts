import type { INodeProperties } from 'n8n-workflow';
import {
	freePlanNotice,
	memberIdField,
	planIdField,
	successPostReceive,
} from '../../shared/descriptions';

const showOnlyForMemberRemovePlan = {
	resource: ['member'],
	operation: ['removePlan'],
};

export const memberRemovePlanDescription: INodeProperties[] = [
	{
		...freePlanNotice,
		displayOptions: {
			show: showOnlyForMemberRemovePlan,
		},
	},
	{
		...memberIdField,
		displayOptions: {
			show: showOnlyForMemberRemovePlan,
		},
	},
	{
		...planIdField,
		displayOptions: {
			show: showOnlyForMemberRemovePlan,
		},
	},
];

export const memberRemovePlanRouting = {
	request: {
		method: 'POST' as const,
		url: '=/members/{{ $parameter.memberId }}/remove-plan',
	},
	output: {
		postReceive: [successPostReceive],
	},
};
