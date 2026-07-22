import type { INodeProperties } from 'n8n-workflow';
import { rootDataPostReceive, simplifyField, simplifyMemberPostReceive } from '../../shared/descriptions';
import { memberCursorPagination } from '../../shared/pagination';

const showOnlyForMemberGetAll = {
	resource: ['member'],
	operation: ['getAll'],
};

export const memberGetAllDescription: INodeProperties[] = [
	{
		displayName: 'Return All',
		name: 'returnAll',
		type: 'boolean',
		default: false,
		description: 'Whether to return all results or only up to a given limit',
		displayOptions: {
			show: showOnlyForMemberGetAll,
		},
		routing: {
			send: {
				paginate: '={{ $value }}',
				type: 'query',
				property: 'limit',
				value: '100',
			},
			operations: {
				pagination: memberCursorPagination,
			},
		},
	},
	{
		displayName: 'Limit',
		name: 'limit',
		type: 'number',
		typeOptions: {
			minValue: 1,
			maxValue: 100,
		},
		default: 50,
		description: 'Max number of results to return',
		displayOptions: {
			show: {
				...showOnlyForMemberGetAll,
				returnAll: [false],
			},
		},
		routing: {
			send: {
				type: 'query',
				property: 'limit',
			},
		},
	},
	{
		...simplifyField,
		displayOptions: {
			show: showOnlyForMemberGetAll,
		},
	},
	{
		displayName: 'Options',
		name: 'options',
		type: 'collection',
		placeholder: 'Add Option',
		default: {},
		displayOptions: {
			show: showOnlyForMemberGetAll,
		},
		options: [
			{
				displayName: 'After',
				name: 'after',
				type: 'number',
				default: undefined,
				description:
					'Cursor after which querying should start (use endCursor from a previous response)',
				routing: {
					send: {
						type: 'query',
						property: 'after',
						value: '={{ $value || undefined }}',
					},
				},
			},
			{
				displayName: 'Include JSON',
				name: 'includeJSON',
				type: 'boolean',
				default: false,
				description: "Whether to include each member's JSON field in the response",
				routing: {
					send: {
						type: 'query',
						property: 'includeJSON',
						value: '={{ $value ? "true" : undefined }}',
					},
				},
			},
			{
				displayName: 'Order',
				name: 'order',
				type: 'options',
				options: [
					{
						name: 'Ascending',
						value: 'ASC',
					},
					{
						name: 'Descending',
						value: 'DESC',
					},
				],
				default: 'ASC',
				description: 'Order in which members should be queried',
				routing: {
					send: {
						type: 'query',
						property: 'order',
					},
				},
			},
		],
	},
];

export const memberGetAllRouting = {
	request: {
		method: 'GET' as const,
		url: '/members',
	},
	output: {
		// Used when Return All is false (non-paginated path)
		postReceive: [rootDataPostReceive, simplifyMemberPostReceive],
	},
};
