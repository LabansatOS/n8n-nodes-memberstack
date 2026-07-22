import type { INodeProperties } from 'n8n-workflow';
import { omitEmptyPasswordPreSend, rootDataPostReceive } from '../../shared/descriptions';

const showOnlyForMemberCreate = {
	resource: ['member'],
	operation: ['create'],
};

export const memberCreateDescription: INodeProperties[] = [
	{
		displayName: 'Email',
		name: 'email',
		type: 'string',
		required: true,
		default: '',
		placeholder: 'e.g. nathan@example.com',
		description: 'The member email address',
		displayOptions: {
			show: showOnlyForMemberCreate,
		},
		routing: {
			send: {
				type: 'body',
				property: 'email',
			},
		},
	},
	{
		displayName: 'Password',
		name: 'password',
		type: 'string',
		typeOptions: { password: true },
		default: '',
		description:
			"The member's password. Required unless the app uses passwordless (email/OTP) authentication.",
		displayOptions: {
			show: showOnlyForMemberCreate,
		},
		routing: {
			send: {
				type: 'body',
				property: 'password',
			},
		},
	},
	{
		displayName: 'Additional Fields',
		name: 'additionalFields',
		type: 'collection',
		placeholder: 'Add Field',
		default: {},
		displayOptions: {
			show: showOnlyForMemberCreate,
		},
		options: [
			{
				displayName: 'Custom Fields',
				name: 'customFields',
				type: 'json',
				default: '{}',
				description: 'Custom fields for the member as a JSON object',
				routing: {
					send: {
						type: 'body',
						property: 'customFields',
						value: '={{ typeof $value === "string" ? JSON.parse($value) : $value }}',
					},
				},
			},
			{
				displayName: 'JSON',
				name: 'json',
				type: 'json',
				default: '{}',
				description: 'JSON data for the member',
				routing: {
					send: {
						type: 'body',
						property: 'json',
						value: '={{ typeof $value === "string" ? JSON.parse($value) : $value }}',
					},
				},
			},
			{
				displayName: 'Login Redirect',
				name: 'loginRedirect',
				type: 'string',
				default: '',
				placeholder: 'e.g. /dashboard',
				description: 'URL to redirect to after login',
				routing: {
					send: {
						type: 'body',
						property: 'loginRedirect',
					},
				},
			},
			{
				displayName: 'Meta Data',
				name: 'metaData',
				type: 'json',
				default: '{}',
				description: 'Metadata for the member as a JSON object',
				routing: {
					send: {
						type: 'body',
						property: 'metaData',
						value: '={{ typeof $value === "string" ? JSON.parse($value) : $value }}',
					},
				},
			},
			{
				displayName: 'Plans',
				name: 'plans',
				type: 'fixedCollection',
				typeOptions: {
					multipleValues: true,
				},
				placeholder: 'Add Plan',
				default: {},
				description: 'Free plans to assign on create (plan IDs starting with pln_)',
				options: [
					{
						name: 'planValues',
						displayName: 'Plan',
						values: [
							{
								displayName: 'Plan ID',
								name: 'planId',
								type: 'string',
								default: '',
								placeholder: 'e.g. pln_abc123',
								description: 'The free plan ID',
							},
						],
					},
				],
				routing: {
					send: {
						type: 'body',
						property: 'plans',
						value: '={{ ($value.planValues || []).map((p) => ({ planId: p.planId })) }}',
					},
				},
			},
		],
	},
];

export const memberCreateRouting = {
	request: {
		method: 'POST' as const,
		url: '/members',
	},
	send: {
		preSend: [omitEmptyPasswordPreSend],
	},
	output: {
		postReceive: [rootDataPostReceive],
	},
};
