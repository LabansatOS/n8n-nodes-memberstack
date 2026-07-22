import type { INodeProperties } from 'n8n-workflow';
import { memberIdField, rootDataPostReceive } from '../../shared/descriptions';

const showOnlyForMemberUpdate = {
	resource: ['member'],
	operation: ['update'],
};

export const memberUpdateDescription: INodeProperties[] = [
	{
		...memberIdField,
		displayOptions: {
			show: showOnlyForMemberUpdate,
		},
	},
	{
		displayName: 'Update Fields',
		name: 'updateFields',
		type: 'collection',
		placeholder: 'Add Field',
		default: {},
		displayOptions: {
			show: showOnlyForMemberUpdate,
		},
		options: [
			{
				displayName: 'Custom Fields',
				name: 'customFields',
				type: 'json',
				default: '{}',
				description:
					'Custom fields to shallow-merge onto the member. Only include keys you want to change.',
				routing: {
					send: {
						type: 'body',
						property: 'customFields',
						value: '={{ typeof $value === "string" ? JSON.parse($value) : $value }}',
					},
				},
			},
			{
				displayName: 'Email',
				name: 'email',
				type: 'string',
				default: '',
				placeholder: 'e.g. nathan@example.com',
				description: 'Updated email address',
				routing: {
					send: {
						type: 'body',
						property: 'email',
					},
				},
			},
			{
				displayName: 'JSON',
				name: 'json',
				type: 'json',
				default: '{}',
				description: 'JSON data for the member. Replaces the existing JSON object entirely.',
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
				description: 'Updated login redirect URL',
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
				description:
					'Metadata to shallow-merge onto the member. Falsy values remove existing keys.',
				routing: {
					send: {
						type: 'body',
						property: 'metaData',
						value: '={{ typeof $value === "string" ? JSON.parse($value) : $value }}',
					},
				},
			},
			{
				displayName: 'Profile Image',
				name: 'profileImage',
				type: 'string',
				default: '',
				placeholder: 'e.g. https://example.com/image.png',
				description: "URL of the member's profile image",
				routing: {
					send: {
						type: 'body',
						property: 'profileImage',
					},
				},
			},
			{
				displayName: 'Verified',
				name: 'verified',
				type: 'boolean',
				default: true,
				description: "Whether the member's email is verified",
				routing: {
					send: {
						type: 'body',
						property: 'verified',
					},
				},
			},
		],
	},
];

export const memberUpdateRouting = {
	request: {
		method: 'PATCH' as const,
		url: '=/members/{{ $parameter.memberId }}',
	},
	output: {
		postReceive: [rootDataPostReceive],
	},
};
