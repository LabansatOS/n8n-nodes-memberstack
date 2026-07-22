import type { INodeProperties } from 'n8n-workflow';
import {
	getMissingMemberNotice,
	memberIdOrEmailField,
	rootDataPostReceive,
	simplifyField,
	simplifyMemberPostReceive,
} from '../../shared/descriptions';

const showOnlyForMemberGet = {
	resource: ['member'],
	operation: ['get'],
};

export const memberGetDescription: INodeProperties[] = [
	{
		...getMissingMemberNotice,
		displayOptions: {
			show: showOnlyForMemberGet,
		},
	},
	{
		...memberIdOrEmailField,
		displayOptions: {
			show: showOnlyForMemberGet,
		},
	},
	{
		...simplifyField,
		displayOptions: {
			show: showOnlyForMemberGet,
		},
	},
	{
		displayName: 'Additional Fields',
		name: 'additionalFields',
		type: 'collection',
		placeholder: 'Add Field',
		default: {},
		displayOptions: {
			show: showOnlyForMemberGet,
		},
		options: [
			{
				displayName: 'Include Teams',
				name: 'includeTeams',
				type: 'boolean',
				default: false,
				description: "Whether to embed the member's team memberships in the response",
				routing: {
					send: {
						type: 'query',
						property: 'include',
						value: '={{ $value ? "teams" : undefined }}',
					},
				},
			},
		],
	},
];

export const memberGetRouting = {
	request: {
		method: 'GET' as const,
		url: '=/members/{{ encodeURIComponent($parameter.memberId) }}',
	},
	output: {
		postReceive: [rootDataPostReceive, simplifyMemberPostReceive],
	},
};
